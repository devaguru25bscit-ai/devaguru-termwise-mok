import React from 'react';
import { Scale } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-gold-500/25 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-2.5 text-white font-serif font-bold text-xl">
            <span className="p-1 rounded-md bg-gold-500/15 border border-gold-500/30">
              <Scale className="w-5 h-5 text-gold-400" />
            </span>
            <span>
              TERM<span className="gold-gradient-text">WISE</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-3 max-w-md leading-relaxed">
            A modern legal awareness and plain-language education platform. Content provided by TERMWISE is for educational purposes only and does not constitute formal legal advice.
          </p>
        </div>
        <div className="flex flex-wrap gap-7 text-sm font-medium">
          <Link to="/glossary" className="text-slate-300 hover:text-gold-300 transition">Glossary</Link>
          <Link to="/analyzer" className="text-slate-300 hover:text-gold-300 transition">Clause Analyzer</Link>
          <Link to="/rights" className="text-slate-300 hover:text-gold-300 transition">Know Your Rights</Link>
          <Link to="/quiz" className="text-slate-300 hover:text-gold-300 transition">Legal Quiz</Link>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} TERMWISE Legal Awareness Platform.
      </div>
    </footer>
  );
}
