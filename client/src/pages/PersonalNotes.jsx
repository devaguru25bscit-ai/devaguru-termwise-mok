import React, { useEffect, useRef, useState } from 'react';
import { Plus, Trash2, Search, Lock, CheckCircle2, StickyNote, Loader2 } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';

const LOCAL_NOTES_KEY = 'termwise_personal_notes';
const CATEGORIES = ['All', 'Contracts', 'Privacy', 'Consumer', 'Digital Payments', 'Cyber Laws', 'General'];

const INITIAL_NOTES = [
  {
    _id: 'ln_1',
    title: 'Before signing a lease',
    category: 'Contracts',
    content: '1. Take move-in photos and video.\n2. Confirm security deposit return deadline in writing.\n3. Check notice period for termination.',
    updatedAt: new Date().toISOString(),
  },
];

export default function PersonalNotes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [saveState, setSaveState] = useState('idle'); // 'idle' | 'saving' | 'saved'
  const timerRef = useRef(null);

  useEffect(() => {
    if (user) {
      apiRequest('/notes')
        .then((data) => {
          const list = Array.isArray(data) ? data : [];
          setNotes(list);
          if (list.length > 0) setActiveId(list[0]._id);
        })
        .catch(() => loadLocal());
    } else {
      loadLocal();
    }
  }, [user]);

  function loadLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_NOTES_KEY);
      const list = raw ? JSON.parse(raw) : INITIAL_NOTES;
      setNotes(list);
      if (list.length > 0) setActiveId(list[0]._id);
    } catch {
      setNotes(INITIAL_NOTES);
      setActiveId(INITIAL_NOTES[0]._id);
    }
  }

  const persistLocal = (next) => {
    try {
      localStorage.setItem(LOCAL_NOTES_KEY, JSON.stringify(next));
    } catch {}
  };

  const activeNote = notes.find((n) => n._id === activeId) || null;

  const handleNewNote = async () => {
    const draft = {
      title: 'Untitled Note',
      category: category === 'All' ? 'General' : category,
      content: 'Start typing your legal note here...',
    };
    if (user) {
      try {
        const created = await apiRequest('/notes', {
          method: 'POST',
          body: JSON.stringify(draft),
        });
        setNotes((prev) => [created, ...prev]);
        setActiveId(created._id);
        setSaveState('saved');
        return;
      } catch {}
    }
    const localNote = { ...draft, _id: `ln_${Date.now()}`, updatedAt: new Date().toISOString() };
    const next = [localNote, ...notes];
    setNotes(next);
    setActiveId(localNote._id);
    persistLocal(next);
    setSaveState('saved');
  };

  const handleFieldChange = (field, value) => {
    if (!activeNote) return;
    const updated = { ...activeNote, [field]: value, updatedAt: new Date().toISOString() };
    const next = notes.map((n) => (n._id === activeNote._id ? updated : n));
    setNotes(next);
    setSaveState('saving');

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      if (user && !String(updated._id).startsWith('ln_')) {
        try {
          await apiRequest(`/notes/${updated._id}`, {
            method: 'PUT',
            body: JSON.stringify({
              title: updated.title || 'Untitled Note',
              category: updated.category || 'General',
              content: updated.content || ' ',
            }),
          });
        } catch {}
      } else {
        persistLocal(next);
      }
      setSaveState('saved');
    }, 600);
  };

  const handleDelete = async (id) => {
    const next = notes.filter((n) => n._id !== id);
    setNotes(next);
    if (activeId === id) {
      setActiveId(next[0]?._id || null);
    }
    if (user && !String(id).startsWith('ln_')) {
      try {
        await apiRequest(`/notes/${id}`, { method: 'DELETE' });
      } catch {}
    } else {
      persistLocal(next);
    }
  };

  const filtered = notes.filter((n) => {
    const matchCat = category === 'All' || n.category === category;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      (n.title || '').toLowerCase().includes(q) ||
      (n.content || '').toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600 flex items-center gap-1">
            <Lock className="w-3.5 h-3.5" /> Private Workspace
          </span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">Personal Notes</h1>
          <p className="text-slate-600 mt-1">
            Your private legal notebook with search, categories, instant editing, and automatic saving.
          </p>
        </div>
        <button
          onClick={handleNewNote}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-gold-400" /> New Note
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 min-h-[520px]">
        {/* Sidebar List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Categories' : c}
              </option>
            ))}
          </select>

          <div className="flex-1 overflow-y-auto space-y-2 max-h-[420px] pr-1">
            {filtered.length === 0 ? (
              <p className="text-center text-xs text-slate-500 py-8">No notes found.</p>
            ) : (
              filtered.map((n) => (
                <div
                  key={n._id}
                  onClick={() => setActiveId(n._id)}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    n._id === activeId
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-gold-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-sm truncate">{n.title || 'Untitled Note'}</p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(n._id);
                      }}
                      className={`p-0.5 rounded transition ${
                        n._id === activeId ? 'text-slate-300 hover:text-red-300' : 'text-slate-400 hover:text-red-600'
                      }`}
                      title="Delete note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className={`text-[11px] mt-1 ${n._id === activeId ? 'text-gold-300' : 'text-gold-700'}`}>
                    {n.category}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Editor */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          {activeNote ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <select
                  value={activeNote.category}
                  onChange={(e) => handleFieldChange('category', e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-700"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  {saveState === 'saving' && (
                    <span className="text-amber-600 flex items-center gap-1">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...
                    </span>
                  )}
                  {saveState === 'saved' && (
                    <span className="text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Autosaved
                    </span>
                  )}
                  <button
                    onClick={() => handleDelete(activeNote._id)}
                    className="text-red-600 hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={activeNote.title}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                placeholder="Note title..."
                className="mt-4 text-2xl font-serif font-bold text-navy-900 focus:outline-none bg-transparent"
              />

              <textarea
                value={activeNote.content}
                onChange={(e) => handleFieldChange('content', e.target.value)}
                placeholder="Write your private legal notes, reminders, or case takeaways..."
                className="mt-3 flex-1 min-h-[320px] resize-none text-sm text-slate-700 leading-relaxed focus:outline-none bg-transparent"
              />
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-500">
              <StickyNote className="w-10 h-10 text-slate-300 mb-3" />
              <p className="font-semibold text-navy-900">Select a note or create a new one</p>
              <button
                onClick={handleNewNote}
                className="mt-4 px-5 py-2 rounded-xl bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition"
              >
                Create First Note
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
