import React, { useEffect, useState } from 'react';
import { CheckCircle2, ClipboardList, Shield, FileText, Lock, ShoppingBag, CreditCard, ShieldAlert } from 'lucide-react';
import { apiRequest } from '../api/client';

const LIBRARY_CATEGORIES = [
  { key: 'All', label: 'All Topics', icon: Shield },
  { key: 'Terms & Conditions', label: 'Terms & Conditions', icon: FileText },
  { key: 'Privacy Policies', label: 'Privacy Policies', icon: Lock },
  { key: 'Consumer', label: 'Consumer Rights', icon: ShoppingBag },
  { key: 'Digital Payments', label: 'Digital Payments', icon: CreditCard },
  { key: 'Cyber Laws', label: 'Cyber Laws', icon: ShieldAlert },
];

export default function Rights() {
  const [guides, setGuides] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    const query = activeCategory !== 'All' ? `?category=${encodeURIComponent(activeCategory)}` : '';
    apiRequest(`/rights${query}`)
      .then((data) => setGuides(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Legal Library</span>
        <h1 className="text-3xl font-bold text-navy-900 mt-1">Know Your Rights & Learning Library</h1>
        <p className="text-slate-600 mt-1">
          Organized guides covering Terms & Conditions, Privacy Policies, Consumer Rights, Digital Payments, and Cyber Laws.
        </p>
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap gap-2.5 mb-8">
        {LIBRARY_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition ${
                active
                  ? 'bg-navy-900 text-gold-300 border-navy-900 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-navy-700 hover:text-navy-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              {cat.label}
            </button>
          );
        })}
      </div>

      {error && <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm mb-6">{error}</div>}

      {loading ? (
        <div className="text-center py-16 text-slate-500">Loading legal library guides...</div>
      ) : guides.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 text-slate-500">
          No guides found for this category yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {guides.map((g) => (
            <div key={g._id} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md hover:border-gold-400/40 transition flex flex-col">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-700 bg-navy-50 px-3 py-1 rounded-full self-start mb-3">
                <Shield className="w-3.5 h-3.5 text-gold-600" /> {g.category}
              </div>
              <h2 className="text-2xl font-bold text-navy-900">{g.title}</h2>
              <p className="text-sm text-slate-600 mt-2">{g.summary}</p>

              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Key Protections</h3>
                <ul className="space-y-2.5">
                  {g.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-3">
                  <ClipboardList className="w-4 h-4 text-gold-600" /> Practical Action Steps
                </h3>
                <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside">
                  {g.actionSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
