import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Scale, Menu, X, LogOut, User, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import NotificationCentre from './NotificationCentre';

const navLinks = [
  { to: '/glossary', label: 'Glossary' },
  { to: '/notes', label: 'Legal Notes' },
  { to: '/analyzer', label: 'Clause Analyzer' },
  { to: '/privacy-analyzer', label: 'Privacy Analyzer' },
  { to: '/rights', label: 'Legal Library' },
  { to: '/quiz', label: 'Legal Quiz' },
  { to: '/practice', label: 'Practice' },
  { to: '/flashcards', label: 'Flashcards' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/progress', label: 'Progress' },
  { to: '/assistant', label: 'AI Assistant' },
  { to: '/bookmarks', label: 'Bookmarks' },
  { to: '/my-notes', label: 'My Notes' },
  { to: '/admin', label: 'Admin' },
  { to: '/updates', label: 'Updates' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { lang, toggleLang, t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-navy-900/95 backdrop-blur-md text-white border-b border-gold-500/20 shadow-navy-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5 font-serif font-bold text-xl tracking-wide">
          <span className="p-1.5 rounded-lg bg-gradient-to-br from-gold-300 to-gold-600 text-navy-950 shadow-gold-glow transition-transform duration-300 group-hover:scale-105">
            <Scale className="w-5 h-5" />
          </span>
          <span>
            TERM<span className="gold-gradient-text">WISE</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-gold-400 after:transition-all after:duration-300 ${
                  isActive
                    ? 'text-gold-300 after:w-full'
                    : 'text-slate-200 hover:text-white after:w-0 hover:after:w-full'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gold-400/30 bg-white/5 hover:bg-white/10 text-xs font-bold text-gold-300 transition"
            title="Switch Language (English / தமிழ்)"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === 'en' ? 'தமிழ்' : 'EN'}
          </button>
          <NotificationCentre />
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 text-sm font-medium text-slate-100 hover:text-gold-300 transition"
              >
                <User className="w-4 h-4 text-gold-400" />
                {user.name}
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 text-sm font-semibold hover:from-gold-300 hover:to-gold-400 transition-all duration-200 shadow-gold-glow hover:-translate-y-0.5"
            >
              Sign In
            </Link>
          )}
        </div>

        <button className="md:hidden p-2 text-slate-200 hover:text-gold-300 transition" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-navy-950/98 border-t border-gold-500/20 px-4 py-4 space-y-3 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block py-1.5 text-sm font-medium text-slate-100 hover:text-gold-300 transition"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10">
            {user ? (
              <div className="flex items-center justify-between">
                <Link to="/dashboard" onClick={() => setOpen(false)} className="text-sm font-medium text-gold-300">
                  Dashboard ({user.name})
                </Link>
                <button onClick={handleLogout} className="text-xs px-3 py-1 rounded bg-white/10">
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="block text-center py-2.5 rounded-lg bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 text-sm font-semibold"
              >
                Sign In / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
