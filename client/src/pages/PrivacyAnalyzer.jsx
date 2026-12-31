import React, { useState } from 'react';
import { Lock, ShieldAlert, CheckCircle2, Sparkles, Eye, Share2, Database, Clock } from 'lucide-react';
import { apiRequest } from '../api/client';
import RiskBadge from '../components/RiskBadge';

const SAMPLES = [
  {
    label: 'Ad-Supported Social App',
    title: 'Sample Social App Privacy Policy',
    text: 'We collect your precise location, contacts, and device identifier. We use cookies and tracking pixels with analytics partners to deliver behavioral ads. We may share or sell personal data to third-party data brokers and retain information indefinitely even after you delete your account.',
  },
  {
    label: 'AI Productivity Tool',
    title: 'Sample AI Workspace Policy',
    text: 'We may use your uploaded documents and prompts to train our machine learning models and improve our algorithms. You may request deletion of your account data or opt out of optional marketing at any time.',
  },
  {
    label: 'Privacy-First Service',
    title: 'Minimal Collection Policy',
    text: 'We collect only the email address required to operate your account. We do not sell personal information, and you have the right to request deletion or withdraw consent at any time.',
  },
];

const CAT_ICONS = {
  'Data Collection': Database,
  Tracking: Eye,
  Sharing: Share2,
  'AI Training': Sparkles,
  Retention: Clock,
};

export default function PrivacyAnalyzer() {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiRequest('/analyze/privacy', {
        method: 'POST',
        body: JSON.stringify({ title, text }),
      });
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-600">AI Privacy Tool</span>
        <h1 className="text-3xl font-bold text-navy-900 mt-1">Privacy Policy Analyzer</h1>
        <p className="text-slate-600 mt-1">
          Inspect privacy policies for data collection, tracking, third-party sharing, AI training, and retention risks.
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
            onClick={() => {
              setTitle(s.title);
              setText(s.text);
              setResult(null);
            }}
            className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-navy-700 hover:text-navy-700 transition"
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <form onSubmit={handleAnalyze} className="lg:col-span-3 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">App / Policy Name (optional)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Example App Privacy Policy"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Paste Privacy Policy Text</label>
            <textarea
              rows={8}
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste the privacy policy excerpt you want TERMWISE to inspect..."
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700 text-sm leading-relaxed"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Lock className="w-5 h-5 text-gold-400" />
            {loading ? 'Scanning Policy...' : 'Analyze Privacy Risks'}
          </button>
        </form>

        <div className="lg:col-span-2 space-y-5">
          {result ? (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg text-navy-900">Privacy Report</h2>
                <RiskBadge level={result.riskLevel} />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-xl bg-navy-50 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-500">Privacy Score</p>
                  <p className="text-2xl font-extrabold text-navy-900">{result.privacyScore}/100</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-500">Deletion Right</p>
                  <p className={`text-sm font-bold mt-1.5 ${result.hasDeletionRight ? 'text-emerald-700' : 'text-red-700'}`}>
                    {result.hasDeletionRight ? 'Mentioned' : 'Not Found'}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-700 mb-4">{result.summary}</p>

              {result.findings.length === 0 ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2 text-emerald-800 text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  Minimal privacy risk detected in this excerpt.
                </div>
              ) : (
                <div className="space-y-3">
                  {result.findings.map((f, i) => {
                    const Icon = CAT_ICONS[f.category] || ShieldAlert;
                    return (
                      <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-navy-900 flex items-center gap-1.5">
                            <Icon className="w-4 h-4 text-gold-600" />
                            {f.label}
                          </span>
                          <span className="text-[10px] font-bold uppercase text-red-700">{f.severity}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{f.explanation}</p>
                        <p className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-100 rounded-lg p-2 mt-2">
                          <span className="font-bold">Action: </span>
                          {f.recommendation}
                        </p>
                        <p className="text-[11px] mt-1.5 text-slate-500">
                          Matched: <span className="font-mono bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">{f.matchedPhrase}</span>
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-navy-50 rounded-2xl p-6 border border-navy-100 text-center text-navy-800">
              <Lock className="w-10 h-10 mx-auto text-navy-700 mb-3" />
              <p className="font-semibold">Ready to scan privacy policies</p>
              <p className="text-xs text-slate-600 mt-1">
                Detects sensitive data collection, cookies/tracking, third-party selling, AI training usage, indefinite retention, and missing deletion rights.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
