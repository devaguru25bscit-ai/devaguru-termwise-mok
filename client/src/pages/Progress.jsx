import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Award, BookOpen, CheckCircle2, TrendingUp, Layers, ArrowRight } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MASTERED_KEY = 'termwise_flashcards_mastered';

const CATEGORY_PROGRESS = [
  { name: 'Terms & Conditions', pct: 80 },
  { name: 'Privacy Policies', pct: 65 },
  { name: 'Consumer Rights', pct: 90 },
  { name: 'Digital Payments', pct: 72 },
  { name: 'Cyber Laws', pct: 55 },
];

export default function Progress() {
  const { user } = useAuth();
  const [quizHistory, setQuizHistory] = useState([]);
  const [bookmarksCount, setBookmarksCount] = useState(0);
  const [analysesCount, setAnalysesCount] = useState(0);
  const [hoveredBar, setHoveredBar] = useState(null);
  const [masteredCount, setMasteredCount] = useState(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(MASTERED_KEY) || '[]');
      setMasteredCount(Array.isArray(saved) ? saved.length : 0);
    } catch {}

    if (!user) return;
    apiRequest('/quizzes/history').then((data) => setQuizHistory(Array.isArray(data) ? data : [])).catch(() => {});
    apiRequest('/bookmarks').then((data) => setBookmarksCount(Array.isArray(data) ? data.length : 0)).catch(() => {});
    apiRequest('/analyze/history').then((data) => setAnalysesCount(Array.isArray(data) ? data.length : 0)).catch(() => {});
  }, [user]);

  const fallbackQuizzes = [
    { _id: 's1', percentage: 63, label: 'Attempt 1' },
    { _id: 's2', percentage: 75, label: 'Attempt 2' },
    { _id: 's3', percentage: 88, label: 'Attempt 3' },
  ];
  const chartData =
    quizHistory.length > 0
      ? [...quizHistory]
          .reverse()
          .slice(-6)
          .map((q, i) => ({
            _id: q._id,
            percentage: q.percentage,
            label: `Attempt ${i + 1}`,
          }))
      : fallbackQuizzes;

  const avgScore =
    quizHistory.length > 0
      ? Math.round(quizHistory.reduce((acc, q) => acc + q.percentage, 0) / quizHistory.length)
      : 75;

  const lessons = [
    { title: 'Plain-English Legal Glossary', done: bookmarksCount > 0 || masteredCount > 0, to: '/glossary' },
    { title: 'Clause Risk Analyzer Scan', done: analysesCount > 0, to: '/analyzer' },
    { title: 'Legal Library Categories', done: true, to: '/rights' },
    { title: 'Structured Legal Notes', done: true, to: '/notes' },
    { title: 'Flashcards Mastery (3+ cards)', done: masteredCount >= 3, to: '/flashcards' },
    { title: 'Legal Literacy Quiz (70%+)', done: quizHistory.some((q) => q.percentage >= 70), to: '/quiz' },
  ];
  const completedLessons = lessons.filter((l) => l.done).length;
  const activeDays = [true, true, true, true, false, true, true];
  const streakCount = 5;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Analytics</span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">Progress Tracking</h1>
          <p className="text-slate-600 mt-1">
            Track your learning statistics, completed lessons, quiz performance, and daily study streak.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 text-gold-300 text-sm font-bold shadow-sm">
          <Flame className="w-4 h-4 text-gold-400" /> {streakCount}-Day Streak
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
            <BookOpen className="w-4 h-4 text-gold-600" /> Lessons Completed
          </div>
          <p className="text-3xl font-extrabold text-navy-900 mt-2">
            {completedLessons}/{lessons.length}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
            <Layers className="w-4 h-4 text-gold-600" /> Cards Mastered
          </div>
          <p className="text-3xl font-extrabold text-navy-900 mt-2">{masteredCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
            <Award className="w-4 h-4 text-emerald-600" /> Avg Quiz Score
          </div>
          <p className="text-3xl font-extrabold text-navy-900 mt-2">{avgScore}%</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
            <Flame className="w-4 h-4 text-amber-600" /> Daily Streak
          </div>
          <p className="text-3xl font-extrabold text-navy-900 mt-2">{streakCount} days</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Interactive Quiz Performance Chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg text-navy-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gold-600" /> Quiz Performance
            </h2>
            {quizHistory.length === 0 && (
              <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                Sample Preview
              </span>
            )}
          </div>

          <div className="h-52 flex items-end justify-around gap-4 px-2 border-b border-slate-200 pb-2">
            {chartData.map((d, i) => {
              const isHovered = hoveredBar === i;
              return (
                <div
                  key={d._id}
                  onMouseEnter={() => setHoveredBar(i)}
                  onMouseLeave={() => setHoveredBar(null)}
                  className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
                >
                  <span
                    className={`text-xs font-bold mb-1.5 transition ${
                      isHovered ? 'text-navy-900 scale-110' : 'text-slate-500'
                    }`}
                  >
                    {d.percentage}%
                  </span>
                  <div
                    className={`w-full max-w-[52px] rounded-t-xl transition-all duration-300 ${
                      isHovered
                        ? 'bg-gradient-to-t from-gold-600 to-gold-300 shadow-gold-glow'
                        : 'bg-gradient-to-t from-navy-900 to-navy-600'
                    }`}
                    style={{ height: `${Math.max(12, d.percentage)}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-around gap-4 px-2 pt-2">
            {chartData.map((d) => (
              <span key={d._id} className="flex-1 text-center text-xs font-medium text-slate-500">
                {d.label}
              </span>
            ))}
          </div>
        </div>

        {/* Category Mastery */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="font-bold text-lg text-navy-900 mb-5">Category Mastery</h2>
          <div className="space-y-4">
            {CATEGORY_PROGRESS.map((cat) => (
              <div key={cat.name}>
                <div className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
                  <span>{cat.name}</span>
                  <span className="text-navy-900">{cat.pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-navy-900 to-gold-500 transition-all duration-500"
                    style={{ width: `${cat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Streak + Completed Lessons */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-navy-900 text-white rounded-2xl p-6 border border-gold-500/25 shadow-navy-lg">
          <h2 className="font-bold text-lg flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-gold-400" /> Weekly Activity Streak
          </h2>
          <div className="grid grid-cols-7 gap-2.5 mt-4">
            {DAYS.map((day, idx) => (
              <div key={day} className="flex flex-col items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs transition ${
                    activeDays[idx]
                      ? 'bg-gradient-to-br from-gold-300 to-gold-500 text-navy-950 shadow-gold-glow'
                      : 'bg-white/10 text-slate-400 border border-white/10'
                  }`}
                >
                  {activeDays[idx] ? '✓' : '·'}
                </div>
                <span className="text-[11px] font-medium text-slate-300">{day}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-300 mt-5">
            Keep reviewing at least one term, flashcard, or quiz question daily to maintain your streak.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="font-bold text-lg text-navy-900 mb-4">Completed Lessons Checklist</h2>
          <div className="space-y-2.5">
            {lessons.map((l) => (
              <Link
                key={l.title}
                to={l.to}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-gold-400 transition"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <CheckCircle2
                    className={`w-5 h-5 ${l.done ? 'text-emerald-600' : 'text-slate-300'}`}
                  />
                  <span className={l.done ? 'line-through text-slate-500' : ''}>{l.title}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
