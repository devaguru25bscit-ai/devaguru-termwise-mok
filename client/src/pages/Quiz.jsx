import React, { useCallback, useEffect, useState } from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw, Clock, Play, TrendingUp } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';

const QUIZ_DURATION_SEC = 180; // 3 minutes

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function Quiz() {
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_SEC);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = useCallback(() => {
    if (!user) return;
    apiRequest('/quizzes/history').then(setHistory).catch(() => {});
  }, [user]);

  useEffect(() => {
    apiRequest('/quizzes/questions')
      .then((data) => setQuestions(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    loadHistory();
  }, [loadHistory]);

  const handleSubmit = useCallback(async () => {
    if (submitting || result || questions.length === 0) return;
    const payload = questions.map((q) => ({
      questionId: q._id,
      selectedIndex: answers[q._id] ?? -1,
    }));
    setSubmitting(true);
    setError('');
    try {
      const res = await apiRequest('/quizzes/submit', {
        method: 'POST',
        body: JSON.stringify({ answers: payload }),
      });
      setResult({ ...res, timeTaken: QUIZ_DURATION_SEC - timeLeft });
      loadHistory();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }, [answers, loadHistory, questions, result, submitting, timeLeft]);

  // Countdown timer
  useEffect(() => {
    if (!started || result || loading) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [started, result, loading, timeLeft, handleSubmit]);

  const handleSelect = (questionId, idx) => {
    if (result) return;
    setAnswers((prev) => ({ ...prev, [questionId]: idx }));
  };

  const handleStart = () => {
    setAnswers({});
    setResult(null);
    setTimeLeft(QUIZ_DURATION_SEC);
    setStarted(true);
  };

  const answeredCount = Object.keys(answers).length;
  const progressPct = questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Interactive Assessment</span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">Legal Literacy Quiz</h1>
          <p className="text-slate-600 mt-1">
            Test how well you can spot red flags, understand contracts, and protect your rights.
          </p>
        </div>

        {started && !result && questions.length > 0 && (
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold border ${
                timeLeft <= 30
                  ? 'bg-red-50 text-red-700 border-red-200 animate-pulse'
                  : 'bg-navy-900 text-gold-300 border-navy-900'
              }`}
            >
              <Clock className="w-4 h-4" /> {formatTime(timeLeft)}
            </span>
            <span className="text-sm font-semibold text-navy-700 bg-navy-50 px-3 py-2 rounded-xl">
              {answeredCount}/{questions.length}
            </span>
          </div>
        )}
      </div>

      {error && <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm mb-6">{error}</div>}

      {/* Intro / Start Screen */}
      {!started && !result && (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-navy-lg text-center">
          <div className="w-16 h-16 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center mx-auto mb-4 shadow-gold-glow">
            <Award className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-bold text-navy-900">Ready to Test Your Legal Awareness?</h2>
          <p className="text-slate-600 mt-2 max-w-lg mx-auto text-sm">
            Answer {questions.length || 8} multiple-choice questions within 3 minutes. You&apos;ll receive instant results, explanations for every question, and automatic score tracking.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-xs font-semibold text-slate-700">
            <span className="px-3 py-1.5 rounded-full bg-slate-100">{questions.length || 8} Questions</span>
            <span className="px-3 py-1.5 rounded-full bg-slate-100">03:00 Timer</span>
            <span className="px-3 py-1.5 rounded-full bg-slate-100">Instant Explanations</span>
          </div>
          <button
            onClick={handleStart}
            disabled={loading || questions.length === 0}
            className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 font-bold text-sm hover:from-gold-300 hover:to-gold-400 transition shadow-gold-glow disabled:opacity-50"
          >
            <Play className="w-4 h-4" /> {loading ? 'Loading Quiz...' : 'Start Quiz'}
          </button>

          {history.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-100 text-left">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-3">
                <TrendingUp className="w-4 h-4 text-gold-600" /> Recent Attempts
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {history.slice(0, 3).map((h) => (
                  <div key={h._id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="text-xs text-slate-600">{new Date(h.createdAt).toLocaleDateString()}</span>
                    <span className="font-extrabold text-navy-900 text-sm">{h.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results Banner */}
      {result && (
        <div className="bg-navy-900 text-white rounded-2xl p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-navy-lg border border-gold-500/25">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 text-navy-950 flex items-center justify-center shrink-0">
              <Award className="w-9 h-9" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-gold-400 font-bold">Quiz Complete</p>
              <h2 className="text-3xl font-extrabold">
                {result.score} / {result.total} ({result.percentage}%)
              </h2>
              <p className="text-sm text-slate-300">
                Time taken: {formatTime(result.timeTaken || 0)} ·{' '}
                {result.percentage >= 80
                  ? 'Excellent legal awareness!'
                  : result.percentage >= 50
                  ? 'Good progress — review the explanations below.'
                  : 'Keep learning — check the Glossary and Legal Library.'}
              </p>
            </div>
          </div>
          <button
            onClick={handleStart}
            className="px-5 py-2.5 rounded-xl bg-white text-navy-900 font-semibold text-sm hover:bg-gold-100 transition flex items-center gap-2 shrink-0"
          >
            <RotateCcw className="w-4 h-4" /> Retake Quiz
          </button>
        </div>
      )}

      {/* Active Quiz / Review */}
      {started && (
        <div className="space-y-6">
          {!result && (
            <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-navy-900 to-gold-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}

          {questions.map((q, qIdx) => {
            const reviewItem = result?.review?.find((r) => r.questionId === q._id);
            return (
              <div key={q._id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase text-navy-700 bg-navy-50 px-2.5 py-0.5 rounded">
                    Question {qIdx + 1} · {q.category}
                  </span>
                  {reviewItem &&
                    (reviewItem.isCorrect ? (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-red-700 flex items-center gap-1">
                        <XCircle className="w-4 h-4" /> Incorrect
                      </span>
                    ))}
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-4">{q.question}</h3>
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => {
                    const isSelected = answers[q._id] === idx;
                    let cls = 'border-slate-200 hover:border-navy-700 bg-white';
                    if (result && reviewItem) {
                      if (idx === reviewItem.correctIndex)
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
                      else if (isSelected && !reviewItem.isCorrect)
                        cls = 'border-red-400 bg-red-50 text-red-900';
                    } else if (isSelected) {
                      cls = 'border-navy-900 bg-navy-50 text-navy-900 font-medium';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelect(q._id, idx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {reviewItem && (
                  <p className="mt-4 text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <span className="font-bold text-navy-900">Explanation: </span>
                    {reviewItem.explanation}
                  </p>
                )}
              </div>
            );
          })}

          {!result && questions.length > 0 && (
            <button
              onClick={handleSubmit}
              disabled={submitting || answeredCount === 0}
              className="w-full py-3.5 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition disabled:opacity-50"
            >
              {submitting ? 'Grading Quiz...' : 'Submit Answers'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
