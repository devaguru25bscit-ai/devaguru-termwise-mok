import React, { useEffect, useRef, useState } from 'react';
import { Search, Clock, X, Sparkles, TrendingUp } from 'lucide-react';

const HISTORY_KEY = 'termwise_search_history';

const SUGGESTED_KEYWORDS = [
  'Arbitration',
  'Indemnification',
  'Non-Compete',
  'Automatic Renewal',
  'NDA',
  'Force Majeure',
  'Security Deposit',
  'Data Licensing',
];

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function SmartSearch({
  value,
  onChange,
  suggestions = [],
  placeholder = 'Search legal terms, meanings, or clauses...',
}) {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState(loadHistory);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const saveToHistory = (term) => {
    const clean = term.trim();
    if (!clean) return;
    const next = [clean, ...history.filter((h) => h.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {}
  };

  const removeHistoryItem = (item, e) => {
    e.stopPropagation();
    const next = history.filter((h) => h !== item);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {}
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {}
  };

  const selectTerm = (term) => {
    onChange(term);
    saveToHistory(term);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && value.trim()) {
      saveToHistory(value);
      setOpen(false);
    }
  };

  const q = value.trim().toLowerCase();
  const autoMatches = q
    ? suggestions
        .filter((s) => s.toLowerCase().includes(q) && s.toLowerCase() !== q)
        .slice(0, 5)
    : [];

  return (
    <div ref={containerRef} className="relative flex-1">
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={value}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          placeholder={placeholder}
          className="w-full pl-10 pr-9 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700 bg-white text-sm"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute z-30 left-0 right-0 mt-2 bg-white rounded-xl border border-slate-200 shadow-navy-lg overflow-hidden animate-fade-in">
          {/* Autocomplete Matches */}
          {autoMatches.length > 0 && (
            <div className="p-2 border-b border-slate-100">
              <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-gold-500" /> Autocomplete
              </p>
              {autoMatches.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => selectTerm(item)}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-800 hover:bg-navy-50 hover:text-navy-900 flex items-center gap-2 transition"
                >
                  <Search className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item}</span>
                </button>
              ))}
            </div>
          )}

          {/* Recent Search History */}
          {history.length > 0 && (
            <div className="p-2 border-b border-slate-100">
              <div className="px-2 py-1 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Recent Searches
                </p>
                <button
                  type="button"
                  onClick={clearHistory}
                  className="text-[11px] font-semibold text-red-600 hover:underline"
                >
                  Clear all
                </button>
              </div>
              {history.map((item) => (
                <div
                  key={item}
                  onClick={() => selectTerm(item)}
                  className="w-full px-3 py-1.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50 flex items-center justify-between cursor-pointer transition"
                >
                  <span className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {item}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => removeHistoryItem(item, e)}
                    className="p-0.5 text-slate-400 hover:text-red-600"
                    aria-label={`Remove ${item}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Keyword Suggestions */}
          <div className="p-3 bg-slate-50/70">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-2">
              <TrendingUp className="w-3 h-3 text-gold-600" /> Suggested Keywords
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_KEYWORDS.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => selectTerm(kw)}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:border-gold-500 hover:text-navy-900 transition"
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
