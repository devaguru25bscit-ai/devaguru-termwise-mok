import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, BookOpen, Award, Target, Check, X } from 'lucide-react';

const NOTIF_KEY = 'termwise_notifications';

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'goal',
    title: 'Daily Goal: 2 of 3 Done',
    message: 'Review 1 more flashcard or term today to keep your 5-day streak alive!',
    time: 'Just now',
    to: '/flashcards',
    read: false,
  },
  {
    id: 'n2',
    type: 'quiz',
    title: 'Quiz Reminder',
    message: 'Ready to beat your previous score? Take the 3-minute Legal Literacy Quiz.',
    time: '2h ago',
    to: '/quiz',
    read: false,
  },
  {
    id: 'n3',
    type: 'reminder',
    title: 'Learning Reminder',
    message: 'Explore the new Digital Payments & UPI Safety guide in the Legal Library.',
    time: 'Yesterday',
    to: '/rights',
    read: false,
  },
];

const ICONS = {
  goal: Target,
  quiz: Award,
  reminder: BookOpen,
};

export default function NotificationCentre() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(NOTIF_KEY) || 'null');
      return Array.isArray(saved) ? saved : DEFAULT_NOTIFICATIONS;
    } catch {
      return DEFAULT_NOTIFICATIONS;
    }
  });
  const ref = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const persist = (next) => {
    setItems(next);
    try {
      localStorage.setItem(NOTIF_KEY, JSON.stringify(next));
    } catch {}
  };

  const unreadCount = items.filter((n) => !n.read).length;

  const markRead = (id) => {
    persist(items.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    persist(items.map((n) => ({ ...n, read: true })));
  };

  const dismiss = (id, e) => {
    e.stopPropagation();
    persist(items.filter((n) => n.id !== id));
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-lg text-slate-200 hover:text-gold-300 hover:bg-white/10 transition"
        aria-label="Notification Centre"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-gold-500 text-navy-950 text-[10px] font-extrabold flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-navy-lg overflow-hidden z-50 animate-fade-in">
          <div className="px-4 py-3 bg-navy-900 text-white flex items-center justify-between">
            <span className="font-bold text-sm">Notification Centre</span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs font-semibold text-gold-300 hover:underline flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" /> Mark all read
              </button>
            )}
          </div>

          {/* Daily Goal Mini Progress */}
          <div className="px-4 py-3 bg-gold-100/50 border-b border-gold-200/60">
            <div className="flex items-center justify-between text-xs font-bold text-navy-900 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-gold-700" /> Today&apos;s Learning Goal
              </span>
              <span>2 / 3 (67%)</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-navy-900 to-gold-500" />
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
            {items.length === 0 ? (
              <p className="py-10 text-center text-xs text-slate-500">You&apos;re all caught up!</p>
            ) : (
              items.map((n) => {
                const Icon = ICONS[n.type] || BookOpen;
                return (
                  <div
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={`p-3.5 flex items-start gap-3 hover:bg-slate-50 transition cursor-pointer ${
                      n.read ? 'opacity-70' : 'bg-navy-50/40'
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-navy-900 text-gold-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-navy-900 truncate">{n.title}</p>
                        <button
                          type="button"
                          onClick={(e) => dismiss(n.id, e)}
                          className="text-slate-400 hover:text-red-600 p-0.5"
                          aria-label="Dismiss"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5 leading-snug">{n.message}</p>
                      <div className="mt-1.5 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">{n.time}</span>
                        <Link
                          to={n.to}
                          onClick={() => {
                            markRead(n.id);
                            setOpen(false);
                          }}
                          className="font-semibold text-gold-700 hover:underline"
                        >
                          Open →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
