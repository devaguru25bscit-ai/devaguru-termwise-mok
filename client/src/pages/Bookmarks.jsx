import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Trash2, Plus, Search, Folder, ExternalLink } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import RiskBadge from '../components/RiskBadge';

const CUSTOM_BOOKMARKS_KEY = 'termwise_custom_bookmarks';
const FOLDERS = ['All', 'Term', 'Lesson', 'Case Study', 'Important Info'];

const STARTER_CUSTOM = [
  {
    id: 'cb1',
    title: 'UPI PIN Safety Rule',
    type: 'Important Info',
    note: 'Never enter your UPI PIN or share an OTP to receive money — PINs are only for sending.',
    to: '/notes',
  },
  {
    id: 'cb2',
    title: 'Dark-Pattern Free Trial Auto-Renewal',
    type: 'Case Study',
    note: 'Keep screenshots of missing cancel buttons and dispute unfair renewals with your bank.',
    to: '/case-studies',
  },
];

export default function Bookmarks() {
  const { user } = useAuth();
  const [termBookmarks, setTermBookmarks] = useState([]);
  const [customItems, setCustomItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOM_BOOKMARKS_KEY) || 'null');
      return Array.isArray(saved) ? saved : STARTER_CUSTOM;
    } catch {
      return STARTER_CUSTOM;
    }
  });
  const [folder, setFolder] = useState('All');
  const [query, setQuery] = useState('');

  // Quick-add form
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Lesson');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!user) return;
    apiRequest('/bookmarks')
      .then((data) => setTermBookmarks(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [user]);

  const saveCustom = (next) => {
    setCustomItems(next);
    try {
      localStorage.setItem(CUSTOM_BOOKMARKS_KEY, JSON.stringify(next));
    } catch {}
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const item = {
      id: `cb_${Date.now()}`,
      title: title.trim(),
      type,
      note: note.trim(),
      to: type === 'Case Study' ? '/case-studies' : type === 'Lesson' ? '/rights' : '/notes',
    };
    saveCustom([item, ...customItems]);
    setTitle('');
    setNote('');
  };

  const removeCustom = (id) => {
    saveCustom(customItems.filter((c) => c.id !== id));
  };

  const removeTermBookmark = async (termId) => {
    try {
      await apiRequest(`/bookmarks/${termId}`, { method: 'POST' });
      setTermBookmarks((prev) => prev.filter((b) => b.term._id !== termId));
    } catch {}
  };

  const combined = [
    ...termBookmarks.map((b) => ({
      id: b.term._id,
      kind: 'term',
      title: b.term.term,
      type: 'Term',
      note: b.term.plainMeaning,
      riskLevel: b.term.riskLevel,
      to: '/glossary',
    })),
    ...customItems.map((c) => ({ ...c, kind: 'custom' })),
  ];

  const filtered = combined.filter((item) => {
    const matchFolder = folder === 'All' || item.type === folder;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.note || '').toLowerCase().includes(q);
    return matchFolder && matchQ;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Saved Collection</span>
        <h1 className="text-3xl font-bold text-navy-900 mt-1">Bookmarks Organizer</h1>
        <p className="text-slate-600 mt-1">
          Save and organize your favorite legal terms, lessons, case studies, and important legal reminders.
        </p>
      </div>

      {/* Add Quick Bookmark */}
      <form
        onSubmit={handleAdd}
        className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm grid md:grid-cols-12 gap-3 items-end"
      >
        <div className="md:col-span-4">
          <label className="block text-xs font-semibold text-slate-600 mb-1">Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Tenant 30-day deposit rule"
            className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-600 mb-1">Folder</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
          >
            <option value="Lesson">Lesson</option>
            <option value="Case Study">Case Study</option>
            <option value="Important Info">Important Info</option>
          </select>
        </div>
        <div className="md:col-span-4">
          <label className="block text-xs font-semibold text-slate-600 mb-1">Short Note</label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Key takeaway to remember..."
            className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full py-2 px-4 rounded-lg bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-gold-400" /> Save
          </button>
        </div>
      </form>

      {/* Search & Folder Tabs */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {FOLDERS.map((f) => (
            <button
              key={f}
              onClick={() => setFolder(f)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                folder === f
                  ? 'bg-navy-900 text-gold-300 border-navy-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-navy-700'
              }`}
            >
              <Folder className="w-3.5 h-3.5" /> {f}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter bookmarks..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
          />
        </div>
      </div>

      {/* Bookmarks Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-14 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
          No bookmarks in this folder yet. Add one above or bookmark terms in the{' '}
          <Link to="/glossary" className="text-navy-700 font-semibold underline">
            Glossary
          </Link>
          .
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={`${item.kind}_${item.id}`}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:border-gold-400/50 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-navy-700 bg-navy-50 px-2.5 py-0.5 rounded-full">
                    <Bookmark className="w-3 h-3 text-gold-600" /> {item.type}
                  </span>
                  <button
                    onClick={() =>
                      item.kind === 'term' ? removeTermBookmark(item.id) : removeCustom(item.id)
                    }
                    className="p-1 text-slate-400 hover:text-red-600 transition"
                    title="Remove bookmark"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-bold text-navy-900 text-lg">{item.title}</h3>
                {item.note && <p className="text-sm text-slate-600 mt-1.5 line-clamp-3">{item.note}</p>}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                {item.riskLevel ? <RiskBadge level={item.riskLevel} /> : <span />}
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:text-navy-900 transition"
                >
                  Open <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
