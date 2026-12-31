import React, { useState } from 'react';
import { Newspaper, ShieldAlert, Landmark, ExternalLink, CheckCircle2, PhoneCall } from 'lucide-react';

const UPDATES = [
  {
    id: 'dpdp',
    category: 'Indian Legal Updates',
    date: 'Active Framework',
    title: 'Digital Personal Data Protection (DPDP) Act, 2023',
    summary:
      'Establishes rules for how digital platforms in India collect, store, and process personal data, requiring clear consent and giving citizens the right to access, correct, or erase their personal information.',
  },
  {
    id: 'dark-patterns',
    category: 'Consumer Awareness',
    date: 'CCPA Guidelines',
    title: 'Guidelines for Prevention of Dark Patterns (2023)',
    summary:
      'Prohibits deceptive UI practices on e-commerce and app platforms—including false urgency, basket sneaking, forced subscriptions, and hidden cancellation flows.',
  },
  {
    id: 'cpa-2019',
    category: 'Consumer Awareness',
    date: 'Active Framework',
    title: 'Consumer Protection Act, 2019 & E-Commerce Rules',
    summary:
      'Strengthens online buyer rights, requires transparent pricing and refund disclosures, establishes the Central Consumer Protection Authority (CCPA), and enables online dispute filing via e-Daakhil.',
  },
  {
    id: 'rbi-liability',
    category: 'Cybersecurity',
    date: 'RBI Directive',
    title: 'Zero-Liability Protection for Unauthorized Electronic Payments',
    summary:
      'Customers who promptly report unauthorized card, net banking, or UPI debits caused by third-party breaches or fraud (within 3 working days) are protected under RBI liability guidelines.',
  },
  {
    id: 'cyber-1930',
    category: 'Cybersecurity',
    date: 'Helpline Advisory',
    title: 'Golden Hour Reporting via Helpline 1930',
    summary:
      'Report online financial fraud immediately by calling 1930 or submitting a complaint on the National Cyber Crime Reporting Portal to maximize the chance of freezing stolen funds.',
  },
];

const RESOURCES = [
  {
    name: 'National Cyber Crime Reporting Portal',
    desc: 'Report online financial fraud, phishing, and cyber harassment (Helpline: 1930).',
    url: 'https://cybercrime.gov.in',
  },
  {
    name: 'National Consumer Helpline (NCH)',
    desc: 'File consumer grievances for defective products, refunds, and e-commerce issues (1915).',
    url: 'https://consumerhelpline.gov.in',
  },
  {
    name: 'e-Daakhil Consumer Portal',
    desc: 'Online filing platform for consumer commission complaints across India.',
    url: 'https://edaakhil.nic.in',
  },
  {
    name: 'Reserve Bank of India (RBI)',
    desc: 'Digital payment guidelines, banking ombudsman, and fraud awareness advisories.',
    url: 'https://www.rbi.org.in',
  },
  {
    name: 'CERT-In',
    desc: 'Indian Computer Emergency Response Team — cybersecurity alerts and advisories.',
    url: 'https://www.cert-in.org.in',
  },
  {
    name: 'MeitY',
    desc: 'Ministry of Electronics and Information Technology — IT rules & DPDP updates.',
    url: 'https://www.meity.gov.in',
  },
];

const CATEGORIES = ['All', 'Indian Legal Updates', 'Consumer Awareness', 'Cybersecurity'];

export default function LegalUpdates() {
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? UPDATES : UPDATES.filter((u) => u.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Verified Reference</span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">Indian Legal Updates & Resources</h1>
          <p className="text-slate-600 mt-1">
            Key Indian legal frameworks, consumer awareness advisories, cybersecurity alerts, and official government portals.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold self-start sm:self-auto">
          <PhoneCall className="w-4 h-4" /> Cyber Fraud: 1930 · Consumer: 1915
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
              cat === c
                ? 'bg-navy-900 text-gold-300 border-navy-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-navy-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Updates Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((u) => (
          <div key={u.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-gold-400/50 transition">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy-700 bg-navy-50 px-2.5 py-1 rounded-full">
                {u.category === 'Cybersecurity' ? (
                  <ShieldAlert className="w-3.5 h-3.5 text-gold-600" />
                ) : (
                  <Newspaper className="w-3.5 h-3.5 text-gold-600" />
                )}
                {u.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" /> {u.date}
              </span>
            </div>
            <h2 className="text-xl font-bold text-navy-900">{u.title}</h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{u.summary}</p>
          </div>
        ))}
      </div>

      {/* Official Government Resources */}
      <div>
        <h2 className="text-2xl font-bold text-navy-900 flex items-center gap-2 mb-5">
          <Landmark className="w-6 h-6 text-gold-600" /> Official Government Resources
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {RESOURCES.map((r) => (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-navy-900 text-white rounded-2xl p-5 border border-gold-500/20 hover:border-gold-400 transition shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-base text-gold-300 group-hover:text-gold-200 transition">
                  {r.name}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{r.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white mt-4">
                Visit Official Portal <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
