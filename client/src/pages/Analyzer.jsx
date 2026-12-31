import React, { useEffect, useState } from 'react';
import { ShieldAlert, Sparkles, CheckCircle2, Clock } from 'lucide-react';
import { apiRequest } from '../api/client';
import RiskBadge from '../components/RiskBadge';

const SAMPLES = [
  {
    label: 'SaaS Terms of Service',
    title: 'Sample SaaS ToS',
    text: 'We reserve the right to modify these terms at any time without notice, and continued use constitutes acceptance. Any dispute shall be resolved solely by binding arbitration, and you waive any right to a jury trial or class action waiver. This subscription will automatically renew annually.',
  },
  {
    label: 'Employment Non-Compete',
    title: 'Sample Offer Letter Clause',
    text: 'Employee agrees to indemnify and hold harmless the Company for any claims. For 24 months after termination, Employee shall not engage in any competing business. All information shared is considered perpetual confidential information.',
  },
  {
    label: 'Low-Risk Refund Policy',
    title: 'Standard 30-Day Policy',
    text: 'Customers may cancel their monthly membership at any time through account settings and receive a full refund within 14 days if the product does not meet expectations.',
  },
];

export default function Analyzer() {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = () => {
    apiRequest('/analyze/history')
      .then((data) => setHistory(data))
      .catch(() => {});
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiRequest('/analyze', {
        method: 'POST',
        body: JSON.stringify({ title, text }),
      });
      setResult(data);
      loadHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const applySample = (s) => {
    setTitle(s.title);
    setText(s.text);
    setResult(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy-900">Clause Risk Analyzer</h1>
        <p className="text-slate-600 mt-1">
          Paste any contract paragraph, lease excerpt, or Terms of Service snippet to detect hidden legal watchpoints.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider self-center mr-1">
          Try a sample:
        </span>
        {SAMPLES.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => applySample(s)}
            className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-navy-700 hover:text-navy-700 transition"
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <form onSubmit={handleAnalyze} className="lg:col-span-3 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Document / Clause Label (optional)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Apartment Lease Section 12"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Paste Clause Text</label>
            <textarea
              rows={8}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste the legal text you want TERMWISE to inspect..."
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700 text-sm leading-relaxed"
              required
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Sparkles className="w-5 h-5 text-gold-400" />
            {loading ? 'Analyzing...' : 'Analyze Clause Risk'}
          </button>
        </form>

        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg text-navy-900">Analysis Result</h2>
                <RiskBadge level={result.riskLevel} />
              </div>

              <div className="mb-4">
                <div className="flex items-end justify-between mb-1">
                  <span className="text-xs font-semibold uppercase text-slate-500">Risk Score</span>
                  <span className="text-2xl font-extrabold text-navy-900">{result.riskScore}/100</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      result.riskLevel === 'High'
                        ? 'bg-red-500'
                        : result.riskLevel === 'Medium'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${result.riskScore}%` }}
                  />
                </div>
              </div>

              <p className="text-sm text-slate-700 mb-5">{result.summary}</p>

              {result.findings.length === 0 ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2 text-emerald-800 text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  No common high-risk trigger phrases found.
                </div>
              ) : (
                <div className="space-y-3">
                  {result.findings.map((f, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-slate-900 flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4 text-red-600" />
                          {f.label}
                        </span>
                        <span className="text-[11px] font-bold uppercase text-red-700">{f.severity}</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{f.explanation}</p>
                      {f.plainTranslation && (
                        <p className="text-xs text-navy-900 bg-navy-50 border border-navy-100 rounded-lg p-2 mt-2">
                          <span className="font-bold">In plain English: </span>
                          {f.plainTranslation}
                        </p>
                      )}
                      {f.recommendation && (
                        <p className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-100 rounded-lg p-2 mt-1.5">
                          <span className="font-bold">What you can do: </span>
                          {f.recommendation}
                        </p>
                      )}
                      <p className="text-[11px] mt-1.5 text-slate-500">
                        Matched: <span className="font-mono bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">{f.matchedPhrase}</span>
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-navy-50 rounded-2xl p-6 border border-navy-100 text-center text-navy-800">
              <ShieldAlert className="w-10 h-10 mx-auto text-navy-700 mb-3" />
              <p className="font-semibold">Ready to inspect your text</p>
              <p className="text-xs text-slate-600 mt-1">
                We scan for arbitration waivers, indemnification, non-competes, auto-renewals, unilateral amendments, and data licensing traps.
              </p>
            </div>
          )}

          {history.length > 0 && (
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-sm text-navy-900 flex items-center gap-1.5 mb-3">
                <Clock className="w-4 h-4" /> Recent Analyses
              </h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {history.slice(0, 5).map((item) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => setResult(item)}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 flex items-center justify-between gap-2 transition"
                  >
                    <span className="text-sm font-medium text-slate-800 truncate">{item.title}</span>
                    <RiskBadge level={item.riskLevel} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
