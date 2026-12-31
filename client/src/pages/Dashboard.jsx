import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  ShieldAlert,
  Award,
  UserCog,
  Lock,
  CheckCircle2,
  BookOpen,
  StickyNote,
  Sparkles,
  Trash2,
  Plus,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import RiskBadge from '../components/RiskBadge';

export default function Dashboard() {
  const { user, loading: authLoading, updateProfile, changePassword } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);
  const [analyses, setAnalyses] = useState([]);
  const [quizHistory, setQuizHistory] = useState([]);
  const [notes, setNotes] = useState([]);

  // New note form
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteCategory, setNoteCategory] = useState('Contracts');
  const [noteErr, setNoteErr] = useState('');

  // Profile form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdMsg, setPwdMsg] = useState('');
  const [pwdErr, setPwdErr] = useState('');

  useEffect(() => {
    if (!user) return;
    setName(user.name || '');
    setPhone(user.phone || '');
    setBio(user.bio || '');
    apiRequest('/bookmarks').then(setBookmarks).catch(() => {});
    apiRequest('/analyze/history').then(setAnalyses).catch(() => {});
    apiRequest('/quizzes/history').then(setQuizHistory).catch(() => {});
    apiRequest('/notes').then(setNotes).catch(() => {});
  }, [user]);

  const handleAddNote = async (e) => {
    e.preventDefault();
    setNoteErr('');
    try {
      const created = await apiRequest('/notes', {
        method: 'POST',
        body: JSON.stringify({ title: noteTitle, content: noteContent, category: noteCategory }),
      });
      setNotes((prev) => [created, ...prev]);
      setNoteTitle('');
      setNoteContent('');
    } catch (err) {
      setNoteErr(err.message);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await apiRequest(`/notes/${id}`, { method: 'DELETE' });
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      setNoteErr(err.message);
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');
    try {
      const res = await updateProfile({ name, phone, bio });
      setProfileMsg(res.message || 'Profile updated!');
    } catch (err) {
      setProfileErr(err.message);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwdMsg('');
    setPwdErr('');
    if (newPassword !== confirmPassword) {
      setPwdErr('New passwords do not match.');
      return;
    }
    try {
      const res = await changePassword(currentPassword, newPassword);
      setPwdMsg(res.message || 'Password updated!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPwdErr(err.message);
    }
  };

  if (authLoading) {
    return <div className="text-center py-20 text-slate-500">Loading dashboard...</div>;
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-900">Sign in to view your dashboard</h1>
        <p className="text-slate-600 mt-2">Track your learning programs, saved notes, quiz scores, and recommendations.</p>
        <Link
          to="/auth"
          className="inline-block mt-6 px-6 py-3 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition"
        >
          Sign In / Register
        </Link>
      </div>
    );
  }

  // Derived Learning Programs progress
  const programs = [
    {
      title: 'Contract Essentials',
      completed: bookmarks.length >= 2,
      progress: Math.min(100, bookmarks.length * 50),
      desc: 'Bookmark at least 2 key terms in the Glossary.',
      to: '/glossary?category=Contracts',
    },
    {
      title: 'Clause Risk Mastery',
      completed: analyses.length >= 1,
      progress: analyses.length > 0 ? 100 : 0,
      desc: 'Run a clause risk scan on a real or sample contract.',
      to: '/analyzer',
    },
    {
      title: 'Legal Literacy Assessment',
      completed: quizHistory.some((q) => q.percentage >= 70),
      progress: quizHistory.length > 0 ? Math.max(...quizHistory.map((q) => q.percentage)) : 0,
      desc: 'Score 70% or higher on the Legal Literacy Quiz.',
      to: '/quiz',
    },
    {
      title: 'Personal Study Journal',
      completed: notes.length >= 1,
      progress: notes.length > 0 ? 100 : 0,
      desc: 'Save your first legal takeaway note below.',
      to: '#notes',
    },
  ];
  const completedCount = programs.filter((p) => p.completed).length;

  const avgQuiz =
    quizHistory.length > 0
      ? Math.round(quizHistory.reduce((acc, q) => acc + q.percentage, 0) / quizHistory.length)
      : 0;
  const bestQuiz = quizHistory.length > 0 ? Math.max(...quizHistory.map((q) => q.percentage)) : 0;

  // Dynamic recommendations
  const recommendations = [];
  if (bookmarks.length < 3) {
    recommendations.push({
      title: 'Build your Legal Glossary',
      reason: 'Bookmark essential high-risk terms like Arbitration Clause and Indemnification for quick reference.',
      to: '/glossary',
      cta: 'Browse Glossary',
    });
  }
  if (analyses.length === 0) {
    recommendations.push({
      title: 'Scan your first contract clause',
      reason: 'Test the Clause Risk Analyzer with our sample SaaS Terms of Service or Employment Non-Compete.',
      to: '/analyzer',
      cta: 'Open Analyzer',
    });
  }
  if (quizHistory.length === 0 || bestQuiz < 80) {
    recommendations.push({
      title: 'Boost your Legal Literacy Score',
      reason:
        quizHistory.length === 0
          ? 'Take the 8-question quiz to establish your baseline legal awareness score.'
          : `Your best score is ${bestQuiz}%. Review the Rights guides and retake to reach 80%+.`,
      to: '/quiz',
      cta: 'Take Quiz',
    });
  }
  recommendations.push({
    title: 'Explore Know Your Rights Guides',
    reason: 'Learn actionable steps for tenant deposits, workplace protections, and digital privacy.',
    to: '/rights',
    cta: 'Read Guides',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Personal Dashboard</span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">Welcome back, {user.name}</h1>
          <p className="text-slate-600 text-sm mt-1">{user.email}</p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 text-white text-sm font-semibold shadow-sm">
          <GraduationCap className="w-4 h-4 text-gold-400" />
          {completedCount} / {programs.length} Programs Completed
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-navy-700 font-semibold text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-gold-600" /> Completed
          </div>
          <p className="text-3xl font-extrabold text-navy-900 mt-2">
            {completedCount}/{programs.length}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-navy-700 font-semibold text-xs uppercase tracking-wider">
            <StickyNote className="w-4 h-4 text-gold-600" /> Saved Notes
          </div>
          <p className="text-3xl font-extrabold text-navy-900 mt-2">{notes.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-navy-700 font-semibold text-xs uppercase tracking-wider">
            <Bookmark className="w-4 h-4 text-gold-600" /> Bookmarks
          </div>
          <p className="text-3xl font-extrabold text-navy-900 mt-2">{bookmarks.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-700 font-semibold text-xs uppercase tracking-wider">
            <Award className="w-4 h-4" /> Avg Quiz Score
          </div>
          <p className="text-3xl font-extrabold text-navy-900 mt-2">{quizHistory.length ? `${avgQuiz}%` : '—'}</p>
        </div>
      </div>

      {/* Learning Programs + Recommendations */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="font-bold text-lg text-navy-900 flex items-center gap-2 mb-5">
            <GraduationCap className="w-5 h-5 text-gold-600" /> Learning Programs
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {programs.map((p) => (
              <div key={p.title} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-bold text-sm text-navy-900">{p.title}</h3>
                    {p.completed ? (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Done
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-600">{p.progress}%</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mb-3">{p.desc}</p>
                </div>
                <div>
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mb-2">
                    <div
                      className={`h-full transition-all duration-500 ${p.completed ? 'bg-emerald-500' : 'bg-gold-500'}`}
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                  {p.to.startsWith('#') ? (
                    <a href={p.to} className="text-xs font-semibold text-navy-700 hover:text-gold-600 inline-flex items-center gap-1">
                      Go to Notes <ArrowRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <Link to={p.to} className="text-xs font-semibold text-navy-700 hover:text-gold-600 inline-flex items-center gap-1">
                      Continue <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-navy-900 text-white rounded-2xl p-6 border border-gold-500/25 shadow-navy-lg">
          <h2 className="font-bold text-lg flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-gold-400" /> Recommended For You
          </h2>
          <div className="space-y-3">
            {recommendations.slice(0, 3).map((rec) => (
              <div key={rec.title} className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                <h3 className="font-semibold text-sm text-gold-300">{rec.title}</h3>
                <p className="text-xs text-slate-300 mt-1">{rec.reason}</p>
                <Link
                  to={rec.to}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-gold-300 mt-2"
                >
                  {rec.cta} <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Saved Notes */}
      <div id="notes" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <h2 className="font-bold text-lg text-navy-900 flex items-center gap-2 mb-5">
          <StickyNote className="w-5 h-5 text-gold-600" /> Saved Study Notes
        </h2>
        <div className="grid lg:grid-cols-5 gap-6">
          <form onSubmit={handleAddNote} className="lg:col-span-2 space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <input
              type="text"
              required
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Note title (e.g. Lease deposit checklist)"
              className="w-full px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
            <select
              value={noteCategory}
              onChange={(e) => setNoteCategory(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
            >
              <option value="Contracts">Contracts</option>
              <option value="Employment">Employment</option>
              <option value="Housing">Housing</option>
              <option value="Consumer">Consumer</option>
              <option value="Digital Rights">Digital Rights</option>
              <option value="General">General</option>
            </select>
            <textarea
              rows={3}
              required
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write your takeaway or reminder..."
              className="w-full px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
            {noteErr && <p className="text-xs text-red-600">{noteErr}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Save Note
            </button>
          </form>

          <div className="lg:col-span-3 space-y-3 max-h-80 overflow-y-auto pr-1">
            {notes.length === 0 ? (
              <div className="text-center py-12 text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl">
                No notes saved yet. Add your first legal takeaway on the left.
              </div>
            ) : (
              notes.map((n) => (
                <div key={n._id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm text-navy-900">{n.title}</span>
                      <span className="text-[10px] font-bold uppercase text-navy-700 bg-navy-100 px-2 py-0.5 rounded">
                        {n.category}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 whitespace-pre-line">{n.content}</p>
                    <p className="text-[11px] text-slate-400 mt-1.5">{new Date(n.createdAt).toLocaleDateString()}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteNote(n._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                    title="Delete note"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Bookmarks, Analyses & Quiz Scores */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="font-bold text-lg text-navy-900 mb-4">Bookmarked Terms</h2>
          {bookmarks.length === 0 ? (
            <p className="text-sm text-slate-500">
              No bookmarks yet. Visit the <Link to="/glossary" className="text-navy-700 font-semibold underline">Glossary</Link> to save terms.
            </p>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((b) => (
                <div key={b._id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-slate-900">{b.term.term}</span>
                    <RiskBadge level={b.term.riskLevel} />
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{b.term.plainMeaning}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="font-bold text-lg text-navy-900 mb-4">Recent Clause Analyses</h2>
          {analyses.length === 0 ? (
            <p className="text-sm text-slate-500">
              No analyses yet. Try the <Link to="/analyzer" className="text-navy-700 font-semibold underline">Clause Analyzer</Link>.
            </p>
          ) : (
            <div className="space-y-3">
              {analyses.map((a) => (
                <div key={a._id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-slate-900 truncate">{a.title}</p>
                    <p className="text-xs text-slate-500">Score: {a.riskScore}/100</p>
                  </div>
                  <RiskBadge level={a.riskLevel} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg text-navy-900">Quiz Scores</h2>
            {quizHistory.length > 0 && (
              <span className="text-xs font-bold text-gold-700 bg-gold-100 px-2.5 py-1 rounded-full">
                Best: {bestQuiz}%
              </span>
            )}
          </div>
          {quizHistory.length === 0 ? (
            <p className="text-sm text-slate-500">
              No quizzes taken yet. Start the <Link to="/quiz" className="text-navy-700 font-semibold underline">Legal Quiz</Link>.
            </p>
          ) : (
            <div className="space-y-3">
              {quizHistory.map((q) => (
                <div key={q._id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-slate-900">{q.score} / {q.total} correct</p>
                    <p className="text-xs text-slate-500">{new Date(q.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="font-extrabold text-navy-900">{q.percentage}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Profile & Security Management */}
      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={handleProfileSave} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h2 className="font-bold text-lg text-navy-900 flex items-center gap-2">
            <UserCog className="w-5 h-5 text-gold-600" /> Profile Management
          </h2>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Phone (optional)</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 555 0100"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Bio (optional)</label>
            <textarea
              rows={3}
              maxLength={300}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="A brief note about yourself..."
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700 text-sm"
            />
          </div>
          {profileMsg && (
            <p className="text-sm text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> {profileMsg}
            </p>
          )}
          {profileErr && <p className="text-sm text-red-600">{profileErr}</p>}
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition"
          >
            Save Profile
          </button>
        </form>

        <form onSubmit={handlePasswordChange} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h2 className="font-bold text-lg text-navy-900 flex items-center gap-2">
            <Lock className="w-5 h-5 text-gold-600" /> Change Password
          </h2>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Current Password</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">New Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Confirm New Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>
          {pwdMsg && (
            <p className="text-sm text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> {pwdMsg}
            </p>
          )}
          {pwdErr && <p className="text-sm text-red-600">{pwdErr}</p>}
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 font-semibold text-sm hover:from-gold-300 hover:to-gold-400 transition"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
