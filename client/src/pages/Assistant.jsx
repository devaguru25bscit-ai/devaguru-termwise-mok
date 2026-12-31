import React, { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, Scale, User, Info } from 'lucide-react';
import { apiRequest } from '../api/client';

const STARTERS = [
  'What is a binding arbitration clause?',
  'Can my landlord keep my security deposit for repainting?',
  'What should I do if someone scams me via a UPI QR code?',
  'What are red flags in an employment non-compete clause?',
];

export default function Assistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am **TERMWISE AI**, your legal awareness assistant. Ask me to explain any contract clause, legal term, privacy policy rule, or digital payment right in simple language.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textToSend) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: clean }]);
    setInput('');
    setLoading(true);
    try {
      const data = await apiRequest('/assistant/chat', {
        method: 'POST',
        body: JSON.stringify({ message: clean }),
      });
      setProvider(data.provider || '');
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: `Sorry, I couldn't reach the assistant server: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Gemini-Powered Assistant
          </span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">TERMWISE AI Chatbot</h1>
        </div>
        {provider && (
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-navy-50 text-navy-700 border border-navy-100 self-start sm:self-auto">
            Mode: {provider === 'gemini' ? 'Google Gemini Live' : 'Built-in Fallback'}
          </span>
        )}
      </div>

      {/* Chat Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-navy-lg flex flex-col h-[540px] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  m.role === 'user'
                    ? 'bg-gold-500 text-navy-950'
                    : 'bg-navy-900 text-gold-400'
                }`}
              >
                {m.role === 'user' ? <User className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
              </div>
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-navy-900 text-white rounded-tr-sm'
                    : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-sm'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center">
                <Scale className="w-4 h-4" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-500 animate-pulse">
                Thinking...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Starter Questions */}
        {messages.length <= 1 && (
          <div className="px-5 pb-3 flex flex-wrap gap-2">
            {STARTERS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-navy-50 text-navy-800 border border-navy-100 hover:border-gold-500 transition"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-slate-50 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a legal question in plain English..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-2.5 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition flex items-center gap-1.5 disabled:opacity-50"
          >
            <Send className="w-4 h-4 text-gold-400" /> Send
          </button>
        </form>
      </div>

      <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
        <Info className="w-3.5 h-3.5 shrink-0" />
        TERMWISE AI provides general legal awareness for educational purposes only and is not formal legal advice.
      </p>
    </div>
  );
}
