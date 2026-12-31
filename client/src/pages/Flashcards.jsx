import React, { useEffect, useMemo, useState } from 'react';
import { RotateCw, Shuffle, ChevronLeft, ChevronRight, CheckCircle2, Layers, RotateCcw } from 'lucide-react';
import { apiRequest } from '../api/client';
import RiskBadge from '../components/RiskBadge';

const MASTERED_KEY = 'termwise_flashcards_mastered';

const FALLBACK_CARDS = [
  { _id: 'f1', term: 'Indemnification', category: 'Contracts', riskLevel: 'High', plainMeaning: 'A promise to cover another party’s losses, damages, or legal costs if a claim arises.' },
  { _id: 'f2', term: 'Arbitration Clause', category: 'Dispute Resolution', riskLevel: 'High', plainMeaning: 'Requires resolving disputes privately outside of court, usually waiving a jury trial.' },
  { _id: 'f3', term: 'Force Majeure', category: 'Contracts', riskLevel: 'Low', plainMeaning: 'Excuses performance when extraordinary events like natural disasters or war occur.' },
  { _id: 'f4', term: 'NDA', category: 'Employment', riskLevel: 'Medium', plainMeaning: 'A legal promise not to share confidential information learned during work or business.' },
  { _id: 'f5', term: 'Non-Compete Clause', category: 'Employment', riskLevel: 'High', plainMeaning: 'Restricts an employee from joining a competitor for a set time after leaving.' },
  { _id: 'f6', term: 'Automatic Renewal', category: 'Consumer', riskLevel: 'Medium', plainMeaning: 'Automatically extends a subscription unless canceled before a set deadline.' },
  { _id: 'f7', term: 'Security Deposit', category: 'Housing', riskLevel: 'Low', plainMeaning: 'Upfront money paid to a landlord to cover unpaid rent or damage beyond wear and tear.' },
  { _id: 'f8', term: 'Unilateral Amendment', category: 'Digital Rights', riskLevel: 'High', plainMeaning: 'Allows one party to change contract terms at any time without explicit new agreement.' },
];

export default function Flashcards() {
  const [allCards, setAllCards] = useState([]);
  const [category, setCategory] = useState('All');
  const [order, setOrder] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(MASTERED_KEY) || '[]'));
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    apiRequest('/terms')
      .then((data) => {
        const list = Array.isArray(data) && data.length > 0 ? data : FALLBACK_CARDS;
        setAllCards(list);
        setOrder(list.map((c) => c._id));
      })
      .catch(() => {
        setAllCards(FALLBACK_CARDS);
        setOrder(FALLBACK_CARDS.map((c) => c._id));
      });
  }, []);

  const categories = useMemo(() => {
    const set = new Set(allCards.map((c) => c.category));
    return ['All', ...Array.from(set).sort()];
  }, [allCards]);

  const deck = useMemo(() => {
    const byId = new Map(allCards.map((c) => [c._id, c]));
    return order
      .map((id) => byId.get(id))
      .filter((c) => c && (category === 'All' || c.category === category));
  }, [allCards, order, category]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [category]);

  const current = deck[index];
  const masteredInDeck = deck.filter((c) => mastered.has(c._id)).length;
  const progressPct = deck.length > 0 ? Math.round((masteredInDeck / deck.length) * 100) : 0;

  const saveMastered = (next) => {
    setMastered(next);
    try {
      localStorage.setItem(MASTERED_KEY, JSON.stringify(Array.from(next)));
    } catch {}
  };

  const toggleMastered = () => {
    if (!current) return;
    const next = new Set(mastered);
    if (next.has(current._id)) next.delete(current._id);
    else next.add(current._id);
    saveMastered(next);
  };

  const handleShuffle = () => {
    const copy = [...order];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrder(copy);
    setIndex(0);
    setFlipped(false);
  };

  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % deck.length);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (deck.length === 0) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        goNext();
      } else if (e.code === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const resetProgress = () => {
    saveMastered(new Set());
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Interactive Study</span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">Legal Terminology Flashcards</h1>
          <p className="text-slate-600 mt-1">
            Click a card (or press Space) to flip. Use arrow keys to navigate and mark terms you&apos;ve mastered.
          </p>
        </div>
        <button
          onClick={handleShuffle}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-navy-900 hover:border-gold-500 transition self-start sm:self-auto"
        >
          <Shuffle className="w-4 h-4 text-gold-600" /> Shuffle Deck
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              category === c
                ? 'bg-navy-900 text-gold-300 border-navy-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-navy-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
          <span className="flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-gold-600" /> Mastery Progress: {masteredInDeck} / {deck.length} ({progressPct}%)
          </span>
          {mastered.size > 0 && (
            <button onClick={resetProgress} className="text-red-600 hover:underline flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          )}
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-navy-900 to-gold-500 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 3D Flip Card */}
      {current ? (
        <div className="space-y-6">
          <div
            onClick={() => setFlipped((f) => !f)}
            className="perspective w-full h-72 sm:h-80 cursor-pointer select-none"
          >
            <div
              className={`relative w-full h-full transition-transform duration-500 preserve-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden bg-navy-900 text-white rounded-3xl p-8 border border-gold-500/30 shadow-navy-lg flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-3">
                  {current.category}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold">{current.term}</h2>
                <p className="text-xs text-slate-400 mt-6 flex items-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" /> Tap or press Space to reveal meaning
                </p>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white text-slate-900 rounded-3xl p-8 border-2 border-gold-400/60 shadow-navy-lg flex flex-col items-center justify-center text-center">
                <div className="mb-3">
                  <RiskBadge level={current.riskLevel || 'Medium'} />
                </div>
                <p className="text-lg sm:text-xl font-medium text-navy-900 leading-relaxed max-w-xl">
                  {current.plainMeaning}
                </p>
                <p className="text-xs text-slate-400 mt-6 flex items-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" /> Tap to flip back
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-600">
                {index + 1} / {deck.length}
              </span>
              <button
                onClick={toggleMastered}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition border ${
                  mastered.has(current._id)
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 border-gold-500 hover:from-gold-300'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {mastered.has(current._id) ? 'Mastered' : 'Mark Mastered'}
              </button>
            </div>

            <button
              onClick={goNext}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 text-slate-500">
          Loading flashcards...
        </div>
      )}
    </div>
  );
}
