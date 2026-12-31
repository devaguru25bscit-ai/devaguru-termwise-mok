import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, AlertTriangle, X } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import RiskBadge from '../components/RiskBadge';
import SmartSearch from '../components/SmartSearch';

export default function Glossary() {
  const [searchParams] = useSearchParams();
  const [terms, setTerms] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [riskLevel, setRiskLevel] = useState('All');
  const [selected, setSelected] = useState(null);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    apiRequest('/terms/categories')
      .then((cats) => setCategories(['All', ...cats]))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!user) {
      setBookmarkedIds(new Set());
      return;
    }
    apiRequest('/bookmarks')
      .then((list) => setBookmarkedIds(new Set(list.map((b) => b.term._id))))
      .catch(() => {});
  }, [user]);

  useEffect(() => {
    setLoading(true);
    setError('');
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'All') params.set('category', category);
    if (riskLevel !== 'All') params.set('riskLevel', riskLevel);

    apiRequest(`/terms?${params.toString()}`)
      .then((data) => setTerms(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query, category, riskLevel]);

  const toggleBookmark = async (termId, e) => {
    e?.stopPropagation();
    if (!user) {
      alert('Please sign in to bookmark legal terms.');
      return;
    }
    try {
      const res = await apiRequest(`/bookmarks/${termId}`, { method: 'POST' });
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        if (res.saved) next.add(termId);
        else next.delete(termId);
        return next;
      });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy-900">Legal Glossary</h1>
        <p className="text-slate-600 mt-1">
          Clear, plain-English explanations of common contract terms, risk ratings, and warning signs.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-3">
        <SmartSearch
          value={query}
          onChange={setQuery}
          suggestions={terms.map((t) => t.term)}
          placeholder="Search terms or meanings (autocomplete & history)..."
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-navy-700"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
          ))}
        </select>
        <select
          value={riskLevel}
          onChange={(e) => setRiskLevel(e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-navy-700"
        >
          <option value="All">All Risk Levels</option>
          <option value="High">High Risk</option>
          <option value="Medium">Medium Risk</option>
          <option value="Low">Low Risk</option>
        </select>
      </div>

      {error && (
        <div className="p-4 mb-6 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-16 text-slate-500">Loading legal terms...</div>
      ) : terms.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 text-slate-500">
          No legal terms match your search. Try a different keyword or filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {terms.map((t) => {
            const saved = bookmarkedIds.has(t._id);
            return (
              <div
                key={t._id}
                onClick={() => setSelected(t)}
                className="cursor-pointer bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-navy-700/30 transition flex flex-col"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-navy-700 bg-navy-50 px-2.5 py-1 rounded-md">
                    {t.category}
                  </span>
                  <button
                    onClick={(e) => toggleBookmark(t._id, e)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-gold-600 transition"
                    title={saved ? 'Remove bookmark' : 'Bookmark term'}
                  >
                    {saved ? <BookmarkCheck className="w-5 h-5 text-gold-600" /> : <Bookmark className="w-5 h-5" />}
                  </button>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-3">{t.term}</h3>
                <p className="text-sm text-slate-600 mt-2 line-clamp-3 flex-1">{t.plainMeaning}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <RiskBadge level={t.riskLevel} />
                  <span className="text-xs text-slate-500">{t.difficulty}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase text-navy-700 bg-navy-50 px-2.5 py-1 rounded-md">
                    {selected.category}
                  </span>
                  <RiskBadge level={selected.riskLevel} />
                </div>
                <h2 className="text-2xl font-bold text-navy-900">{selected.term}</h2>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Plain Meaning</h4>
                <p className="text-slate-800 mt-1 leading-relaxed">{selected.plainMeaning}</p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Detailed Context</h4>
                <p className="text-slate-700 mt-1 leading-relaxed text-sm">{selected.detailedExplanation}</p>
              </div>
              <div className="bg-slate-50 border-l-4 border-navy-700 p-4 rounded-r-xl">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-700 mb-1">Example Clause</h4>
                <p className="text-sm italic text-slate-700 font-serif">"{selected.exampleClause}"</p>
              </div>
              {selected.redFlags?.length > 0 && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-red-700 flex items-center gap-1.5 mb-2">
                    <AlertTriangle className="w-4 h-4" /> Red Flags to Watch For
                  </h4>
                  <ul className="space-y-1.5 text-sm text-red-900 list-disc list-inside">
                    {selected.redFlags.map((flag, i) => (
                      <li key={i}>{flag}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={(e) => toggleBookmark(selected._id, e)}
                className="px-4 py-2 rounded-lg bg-gold-500 text-navy-900 font-semibold text-sm hover:bg-gold-400 transition flex items-center gap-2"
              >
                {bookmarkedIds.has(selected._id) ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                {bookmarkedIds.has(selected._id) ? 'Bookmarked' : 'Bookmark Term'}
              </button>
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 font-semibold text-sm hover:bg-slate-200 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
