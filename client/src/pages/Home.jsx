import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import {
  BookOpen,
  ShieldAlert,
  FileCheck2,
  BrainCircuit,
  Search,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Scale,
  Briefcase,
  Home as HomeIcon,
  ShoppingBag,
  Lock,
  Gavel,
  ChevronDown,
  Clock,
  ShieldCheck,
  Users,
} from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Plain-English Glossary',
    desc: 'Search common contract and legal terms with clear definitions, risk ratings, and real example clauses.',
    to: '/glossary',
    delay: 'delay-100',
  },
  {
    icon: ShieldAlert,
    title: 'Clause Risk Analyzer',
    desc: 'Paste any contract paragraph or Terms of Service snippet to detect hidden red flags and compute a risk score.',
    to: '/analyzer',
    delay: 'delay-200',
  },
  {
    icon: FileCheck2,
    title: 'Know Your Rights Guides',
    desc: 'Practical legal literacy guides covering tenant rights, workplace protections, consumer refunds, and digital privacy.',
    to: '/rights',
    delay: 'delay-300',
  },
  {
    icon: BrainCircuit,
    title: 'Interactive Legal Quiz',
    desc: 'Test your knowledge with instant feedback, clear explanations, and score tracking saved to your account.',
    to: '/quiz',
    delay: 'delay-400',
  },
];

const benefits = [
  {
    icon: Clock,
    title: 'Save Hours Reading Fine Print',
    desc: 'Get instant plain-English summaries and automated red-flag scans in seconds instead of deciphering dense legalese.',
  },
  {
    icon: ShieldCheck,
    title: 'Spot Unfair Terms Early',
    desc: 'Catch binding arbitration waivers, non-compete traps, auto-renewals, and broad indemnity clauses before you sign.',
  },
  {
    icon: Users,
    title: 'Built for Everyday People',
    desc: 'Designed for students, renters, freelancers, employees, and consumers — no law degree required.',
  },
];

const categories = [
  { name: 'Contracts', icon: Scale, desc: 'Indemnity, force majeure, liability caps & severability.' },
  { name: 'Employment', icon: Briefcase, desc: 'NDAs, non-competes, offer letters & workplace rights.' },
  { name: 'Housing', icon: HomeIcon, desc: 'Security deposits, lease clauses & tenant protections.' },
  { name: 'Consumer', icon: ShoppingBag, desc: 'Auto-renewals, refund policies & hidden fees.' },
  { name: 'Digital Rights', icon: Lock, desc: 'Data licensing, privacy policies & unilateral updates.' },
  { name: 'Dispute Resolution', icon: Gavel, desc: 'Arbitration clauses, waivers & settlement basics.' },
];

const faqs = [
  {
    q: 'Is TERMWISE free to use?',
    a: 'Yes. You can browse the legal glossary, read Know Your Rights guides, run clause analyses, and take legal literacy quizzes for free. Creating an account lets you save bookmarks and track your history.',
  },
  {
    q: 'Does TERMWISE replace a licensed lawyer?',
    a: 'No. TERMWISE is a legal awareness and education platform designed to help you understand common terms and spot potential red flags. For formal legal advice or high-stakes disputes, always consult a qualified attorney.',
  },
  {
    q: 'How does the Clause Risk Analyzer work?',
    a: 'Paste any contract paragraph or Terms of Service excerpt into the analyzer. It scans for high- and medium-risk legal patterns — such as binding arbitration, broad indemnification, non-competes, and unilateral amendments — and computes a risk score from 0 to 100.',
  },
  {
    q: 'Can I save my favorite legal terms and quiz scores?',
    a: 'Yes! Register for a free account to bookmark terms in the glossary, revisit your past clause analyses, and view your quiz score history on your personal dashboard.',
  },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/glossary${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="gradient-hero relative overflow-hidden text-white pt-20 pb-28 px-4">
        <div className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl animate-float-slow" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <span className="animate-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-gold-400/30 text-gold-300 text-xs font-semibold uppercase tracking-widest mb-7 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" /> {t('brandSub')}
          </span>

          <h1 className="animate-fade-up text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12]">
            {t('heroTitle1')} <br />
            <span className="gold-gradient-text">{t('heroTitle2')}</span>
          </h1>

          <p className="animate-fade-up delay-100 mt-6 text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t('heroDesc')}
          </p>

          <form onSubmit={handleSearch} className="animate-fade-up delay-200 mt-9 max-w-xl mx-auto flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a legal term (Arbitration, NDA, Indemnity)..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-400 shadow-navy-lg"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 font-semibold hover:from-gold-300 hover:to-gold-400 transition-all duration-200 shadow-gold-glow shrink-0"
            >
              Search
            </button>
          </form>

          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-navy-900 font-semibold text-sm hover:bg-gold-100 transition-all duration-200 shadow-md hover:-translate-y-0.5"
            >
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/analyzer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gold-400/40 bg-white/5 text-white font-semibold text-sm hover:bg-white/10 hover:border-gold-300 transition-all duration-200"
            >
              Try Clause Analyzer
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.title}
                to={f.to}
                className={`opacity-0 animate-fade-up ${f.delay} group bg-white rounded-2xl p-6 shadow-navy-lg border border-slate-100 hover:border-gold-400/50 hover:-translate-y-1.5 transition-all duration-300`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-navy-900 text-gold-400 mb-5 group-hover:bg-gradient-to-br group-hover:from-gold-400 group-hover:to-gold-500 group-hover:text-navy-950 transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-navy-900 text-lg group-hover:text-navy-700 transition">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 mt-4">
                  Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Why TERMWISE</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
            Clarity, Confidence, and Protection
          </h2>
          <p className="text-slate-600 mt-3">
            Everything you need to navigate everyday agreements without getting lost in fine print.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-gold-400/40 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-100 text-gold-700 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-navy-900">{b.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Stats Band */}
        <div className="mt-14 bg-navy-900 text-white rounded-3xl p-8 md:p-12 border border-gold-500/20 shadow-navy-lg relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text">12+</p>
              <p className="text-sm font-medium text-slate-300 mt-2">Core Legal Terms Explained</p>
            </div>
            <div className="md:border-x md:border-white/10">
              <p className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text">9</p>
              <p className="text-sm font-medium text-slate-300 mt-2">Automated Red-Flag Detectors</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text">4</p>
              <p className="text-sm font-medium text-slate-300 mt-2">Everyday Rights Action Guides</p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap justify-center gap-6 text-xs text-slate-300">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-gold-400" /> Plain-Language First</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-gold-400" /> Instant Clause Screening</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-gold-400" /> Responsive Across Devices</span>
          </div>
        </div>
      </section>

      {/* 4. Learning Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Curriculum</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-2">Learning Categories</h2>
          </div>
          <Link to="/glossary" className="text-sm font-semibold text-navy-800 hover:text-gold-600 inline-flex items-center gap-1 transition">
            View Full Glossary <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/glossary?category=${encodeURIComponent(cat.name)}`}
                className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-navy-700 hover:shadow-md transition flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-navy-50 text-navy-900 group-hover:bg-navy-900 group-hover:text-gold-400 transition shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-navy-900 text-lg group-hover:text-navy-700 transition">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{cat.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-2">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-navy-900 hover:bg-slate-50 transition"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-fade-in">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Get Started CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="gradient-hero rounded-3xl p-10 md:p-16 text-center text-white border border-gold-500/25 shadow-navy-lg relative overflow-hidden">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to Become <span className="gold-gradient-text">Legally Confident?</span>
          </h2>
          <p className="text-slate-300 mt-4 max-w-xl mx-auto text-base leading-relaxed">
            Create your free TERMWISE account to bookmark legal terms, analyze contracts, and track your legal literacy progress.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 font-bold text-sm hover:from-gold-300 hover:to-gold-400 transition-all duration-200 shadow-gold-glow hover:-translate-y-0.5"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/glossary"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition"
            >
              Browse Glossary
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
