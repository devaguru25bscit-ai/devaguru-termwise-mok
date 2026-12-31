import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Users, BookOpen, FileText, HelpCircle, Trash2, Plus } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';

const TABS = [
  { key: 'overview', label: 'Overview', icon: ShieldCheck },
  { key: 'users', label: 'Users', icon: Users },
  { key: 'terms', label: 'Legal Terms', icon: BookOpen },
  { key: 'rights', label: 'Educational Guides', icon: FileText },
  { key: 'quiz', label: 'Quiz Questions', icon: HelpCircle },
];

export default function Admin() {
  const { user } = useAuth();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState({ users: 0, terms: 0, guides: 0, questions: 0, notes: 0, analyses: 0 });
  const [users, setUsers] = useState([]);
  const [terms, setTerms] = useState([]);
  const [guides, setGuides] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');

  // Quick-add forms
  const [newTerm, setNewTerm] = useState({
    term: '',
    category: 'Contracts',
    riskLevel: 'Medium',
    plainMeaning: '',
    detailedExplanation: '',
    exampleClause: '',
  });
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    category: 'Contracts',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctIndex: 0,
    explanation: '',
  });

  const loadAll = async () => {
    try {
      const [ov, us, ts, gs, qs] = await Promise.all([
        apiRequest('/admin/overview'),
        apiRequest('/admin/users'),
        apiRequest('/terms'),
        apiRequest('/rights'),
        apiRequest('/quizzes/questions'),
      ]);
      setStats(ov);
      setUsers(us);
      setTerms(ts);
      setGuides(gs);
      setQuestions(qs);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (user) loadAll();
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <ShieldCheck className="w-12 h-12 text-navy-900 mx-auto mb-3" />
        <h1 className="text-2xl font-bold text-navy-900">Sign in to access Admin Dashboard</h1>
        <p className="text-slate-600 mt-2 text-sm">Manage users, legal terms, educational content, and quiz questions.</p>
        <Link
          to="/auth"
          className="inline-block mt-6 px-6 py-3 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const handleAddTerm = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await apiRequest('/admin/terms', { method: 'POST', body: JSON.stringify(newTerm) });
      setNewTerm({ term: '', category: 'Contracts', riskLevel: 'Medium', plainMeaning: '', detailedExplanation: '', exampleClause: '' });
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await apiRequest('/admin/questions', {
        method: 'POST',
        body: JSON.stringify({
          question: newQuestion.question,
          category: newQuestion.category,
          options: [newQuestion.optionA, newQuestion.optionB, newQuestion.optionC, newQuestion.optionD],
          correctIndex: Number(newQuestion.correctIndex),
          explanation: newQuestion.explanation,
        }),
      });
      setNewQuestion({ question: '', category: 'Contracts', optionA: '', optionB: '', optionC: '', optionD: '', correctIndex: 0, explanation: '' });
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const removeItem = async (path) => {
    try {
      await apiRequest(path, { method: 'DELETE' });
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Administration</span>
        <h1 className="text-3xl font-bold text-navy-900 mt-1">Admin Dashboard</h1>
        <p className="text-slate-600 mt-1">Manage users, legal terms, educational guides, and quiz questions.</p>
      </div>

      {error && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition ${
                tab === t.key
                  ? 'bg-navy-900 text-gold-300 border-navy-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-navy-700'
              }`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {[
            ['Registered Users', stats.users],
            ['Legal Terms', stats.terms],
            ['Educational Guides', stats.guides],
            ['Quiz Questions', stats.questions],
            ['User Notes', stats.notes],
            ['Clause Analyses', stats.analyses],
          ].map(([label, val]) => (
            <div key={label} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
              <p className="text-4xl font-extrabold text-navy-900 mt-2">{val}</p>
            </div>
          ))}
        </div>
      )}

      {/* Users */}
      {tab === 'users' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-navy-900 text-white text-xs uppercase">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-semibold text-navy-900">{u.name}</td>
                  <td className="px-5 py-3 text-slate-600">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className="text-xs font-bold uppercase px-2 py-0.5 rounded bg-navy-50 text-navy-700">{u.role}</span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button onClick={() => removeItem(`/admin/users/${u._id}`)} className="text-red-600 hover:underline inline-flex items-center gap-1 text-xs font-semibold">
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Legal Terms */}
      {tab === 'terms' && (
        <div className="space-y-6">
          <form onSubmit={handleAddTerm} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm grid md:grid-cols-2 gap-4">
            <h2 className="md:col-span-2 font-bold text-lg text-navy-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-gold-600" /> Add Legal Term
            </h2>
            <input required placeholder="Term name" value={newTerm.term} onChange={(e) => setNewTerm({ ...newTerm, term: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Category" value={newTerm.category} onChange={(e) => setNewTerm({ ...newTerm, category: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Plain meaning" value={newTerm.plainMeaning} onChange={(e) => setNewTerm({ ...newTerm, plainMeaning: e.target.value })} className="md:col-span-2 px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Detailed explanation" value={newTerm.detailedExplanation} onChange={(e) => setNewTerm({ ...newTerm, detailedExplanation: e.target.value })} className="md:col-span-2 px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Example clause" value={newTerm.exampleClause} onChange={(e) => setNewTerm({ ...newTerm, exampleClause: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <select value={newTerm.riskLevel} onChange={(e) => setNewTerm({ ...newTerm, riskLevel: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm">
              <option value="Low">Low Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="High">High Risk</option>
            </select>
            <button type="submit" className="md:col-span-2 py-2.5 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800">
              Save Term
            </button>
          </form>

          <div className="grid md:grid-cols-2 gap-4">
            {terms.map((t) => (
              <div key={t._id} className="bg-white rounded-xl p-4 border border-slate-200 flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-navy-900">{t.term}</p>
                  <p className="text-xs text-slate-500">{t.category} · {t.riskLevel} Risk</p>
                </div>
                <button onClick={() => removeItem(`/admin/terms/${t._id}`)} className="text-slate-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Educational Guides */}
      {tab === 'rights' && (
        <div className="grid md:grid-cols-2 gap-4">
          {guides.map((g) => (
            <div key={g._id} className="bg-white rounded-2xl p-5 border border-slate-200 flex items-start justify-between gap-3">
              <div>
                <p className="font-bold text-navy-900">{g.title}</p>
                <p className="text-xs text-gold-700 font-semibold mt-0.5">{g.category}</p>
                <p className="text-xs text-slate-600 mt-1">{g.summary}</p>
              </div>
              <button onClick={() => removeItem(`/admin/rights/${g._id}`)} className="text-slate-400 hover:text-red-600">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Quiz Questions */}
      {tab === 'quiz' && (
        <div className="space-y-6">
          <form onSubmit={handleAddQuestion} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm grid md:grid-cols-2 gap-3">
            <h2 className="md:col-span-2 font-bold text-lg text-navy-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-gold-600" /> Add Quiz Question
            </h2>
            <input required placeholder="Question text" value={newQuestion.question} onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })} className="md:col-span-2 px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Option 1" value={newQuestion.optionA} onChange={(e) => setNewQuestion({ ...newQuestion, optionA: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Option 2" value={newQuestion.optionB} onChange={(e) => setNewQuestion({ ...newQuestion, optionB: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Option 3" value={newQuestion.optionC} onChange={(e) => setNewQuestion({ ...newQuestion, optionC: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Option 4" value={newQuestion.optionD} onChange={(e) => setNewQuestion({ ...newQuestion, optionD: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <input required placeholder="Category" value={newQuestion.category} onChange={(e) => setNewQuestion({ ...newQuestion, category: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <select value={newQuestion.correctIndex} onChange={(e) => setNewQuestion({ ...newQuestion, correctIndex: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm">
              <option value={0}>Correct: Option 1</option>
              <option value={1}>Correct: Option 2</option>
              <option value={2}>Correct: Option 3</option>
              <option value={3}>Correct: Option 4</option>
            </select>
            <input required placeholder="Explanation" value={newQuestion.explanation} onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })} className="md:col-span-2 px-3.5 py-2 rounded-lg border border-slate-200 text-sm" />
            <button type="submit" className="md:col-span-2 py-2.5 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800">
              Add Question
            </button>
          </form>

          <div className="space-y-3">
            {questions.map((q) => (
              <div key={q._id} className="bg-white rounded-xl p-4 border border-slate-200 flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-sm text-navy-900">{q.question}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{q.category}</p>
                </div>
                <button onClick={() => removeItem(`/admin/questions/${q._id}`)} className="text-slate-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
