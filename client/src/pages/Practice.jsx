import React, { useState } from 'react';
import { Scale, CheckCircle2, XCircle, RotateCcw, ArrowRight, ShieldCheck } from 'lucide-react';

const SCENARIOS = [
  {
    id: 'deposit',
    category: 'Housing',
    title: 'The Withheld Security Deposit',
    situation:
      'You moved out of your apartment after 12 months. The place was clean with only minor scuff marks from normal living. Two weeks later, your landlord refuses to return your security deposit, claiming the entire amount is needed to repaint the whole apartment.',
    problem: 'Unlawful deduction for normal wear and tear',
    options: [
      {
        label: 'Send a polite written demand citing move-in/move-out photos and requesting an itemized deduction list.',
        correct: true,
        feedback: 'Correct! Documenting the condition and requesting an itemized breakdown in writing is the strongest lawful first step.',
      },
      {
        label: 'Break back into the apartment to remove fixtures worth the deposit.',
        correct: false,
        feedback: 'Incorrect. Damaging or removing property can expose you to criminal and civil liability.',
      },
      {
        label: 'Ignore it and forfeit the deposit permanently.',
        correct: false,
        feedback: 'Incorrect. You have the legal right to recover deposits withheld for ordinary wear and tear.',
      },
    ],
  },
  {
    id: 'upi-scam',
    category: 'Digital Payments',
    title: 'The QR Code Refund Trick',
    situation:
      'You are selling a used laptop online. A buyer says they want to send a token amount immediately and sends you a QR code on WhatsApp, asking you to scan it and enter your UPI PIN to "receive" the payment.',
    problem: 'Fraudulent request trying to debit money instead of crediting it',
    options: [
      {
        label: 'Scan the QR code and enter your PIN so the payment arrives faster.',
        correct: false,
        feedback: 'Never do this! Entering your UPI PIN always sends money out of your account — never to receive it.',
      },
      {
        label: 'Refuse to scan the QR code, screenshot the chat/number, block the buyer, and report the fraud attempt.',
        correct: true,
        feedback: 'Correct! Protecting your PIN and preserving evidence keeps your funds safe and helps authorities track scammers.',
      },
      {
        label: 'Share your OTP instead of your PIN to verify your bank account.',
        correct: false,
        feedback: 'Incorrect. Sharing an OTP gives scammers direct authorization to drain your account.',
      },
    ],
  },
  {
    id: 'auto-renew',
    category: 'Consumer Rights',
    title: 'The Surprise Annual Renewal',
    situation:
      'You signed up for a 14-day free trial of a productivity app. You tried to cancel inside the app, but there was no cancel button—only an email address that never replied. Today, you were charged for a full annual plan.',
    problem: 'Deceptive automatic renewal and unfair cancellation barrier',
    options: [
      {
        label: 'Dispute the charge with your bank using proof of your cancellation email and disable the recurring mandate.',
        correct: true,
        feedback: 'Correct! Banks and consumer laws protect you when merchants obstruct cancellation or hide renewal charges.',
      },
      {
        label: 'Create a second account to see if the cancel button appears there.',
        correct: false,
        feedback: 'Incorrect. That wastes time and could create another active subscription.',
      },
      {
        label: 'Accept the annual charge even though you canceled during the trial.',
        correct: false,
        feedback: 'Incorrect. You have a valid dispute supported by your written cancellation attempt.',
      },
    ],
  },
  {
    id: 'non-compete',
    category: 'Employment',
    title: 'The Overbroad Non-Compete Offer',
    situation:
      'You receive a job offer with a great salary. Buried on page 7 is a clause saying: "For 3 years after leaving, you may not work for any technology company anywhere in the country, even if laid off without cause."',
    problem: 'Unreasonably broad non-compete restricting your future career',
    options: [
      {
        label: 'Sign immediately so you do not lose the offer.',
        correct: false,
        feedback: 'Incorrect. Signing without reviewing could lock you into costly legal disputes later.',
      },
      {
        label: 'Politely ask HR in writing to remove or narrow the duration, geography, and layoff trigger before signing.',
        correct: true,
        feedback: 'Correct! Negotiating terms before signing is standard, lawful, and protects your future career mobility.',
      },
      {
        label: 'Sign it and assume you can ignore every clause of the contract.',
        correct: false,
        feedback: 'Incorrect. Even if some parts are unenforceable, litigation threats can still be expensive and stressful.',
      },
    ],
  },
  {
    id: 'phishing',
    category: 'Cyber Laws',
    title: 'The Urgent Bank Suspension Email',
    situation:
      'You receive an email claiming your bank account will be frozen in 2 hours unless you click a link to "verify your KYC" by entering your password and debit card details.',
    problem: 'Phishing attack attempting identity theft and account takeover',
    options: [
      {
        label: 'Do not click the link; take a screenshot, check your account directly via the official bank app, and report the email.',
        correct: true,
        feedback: 'Correct! Banks never ask for passwords or card details through urgent email links.',
      },
      {
        label: 'Click the link quickly so your account is not frozen.',
        correct: false,
        feedback: 'Incorrect. Clicking phishing links can steal credentials or install malware.',
      },
      {
        label: 'Reply to the email asking the sender to confirm they are real.',
        correct: false,
        feedback: 'Incorrect. Replying confirms your email is active and invites more targeted scams.',
      },
    ],
  },
];

export default function Practice() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const scenario = SCENARIOS[index];
  const chosenOption = selected !== null ? scenario.options[selected] : null;

  const handleChoose = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (scenario.options[optIdx].correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= SCENARIOS.length) {
      setCompleted(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setCompleted(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Practice Activities</span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">Real-Life Legal Scenarios</h1>
          <p className="text-slate-600 mt-1">
            Identify the legal issue and choose the most appropriate lawful action in everyday situations.
          </p>
        </div>
        {!completed && (
          <span className="text-sm font-semibold text-navy-900 bg-gold-100 border border-gold-300 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
            Scenario {index + 1} / {SCENARIOS.length} · Score: {score}
          </span>
        )}
      </div>

      {completed ? (
        <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 text-center shadow-navy-lg border border-gold-500/25">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 text-navy-950 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <h2 className="text-3xl font-bold">Practice Complete!</h2>
          <p className="text-slate-300 mt-2">
            You chose the right lawful action in <strong className="text-gold-300">{score} out of {SCENARIOS.length}</strong> scenarios.
          </p>
          <button
            onClick={handleReset}
            className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-navy-900 font-semibold text-sm hover:bg-gold-100 transition"
          >
            <RotateCcw className="w-4 h-4" /> Practice Again
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 animate-fade-in">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-700 bg-navy-50 px-3 py-1 rounded-full flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-gold-600" /> {scenario.category}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-navy-900">{scenario.title}</h2>
            <p className="text-slate-700 mt-3 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {scenario.situation}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              What is the best lawful action?
            </h3>
            <div className="space-y-3">
              {scenario.options.map((opt, idx) => {
                const isSelected = selected === idx;
                let cls = 'border-slate-200 hover:border-navy-700 bg-white text-slate-800';
                if (selected !== null) {
                  if (opt.correct) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                  else if (isSelected) cls = 'border-red-400 bg-red-50 text-red-900';
                  else cls = 'border-slate-200 bg-slate-50 text-slate-500';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChoose(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-sm transition flex items-start gap-3 ${cls}`}
                  >
                    <span className="shrink-0 mt-0.5">
                      {selected !== null && opt.correct ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : selected !== null && isSelected ? (
                        <XCircle className="w-5 h-5 text-red-600" />
                      ) : (
                        <span className="w-5 h-5 rounded-full border-2 border-slate-300 inline-block" />
                      )}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {chosenOption && (
            <div
              className={`p-4 rounded-xl border text-sm space-y-1.5 animate-fade-in ${
                chosenOption.correct
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <p className="font-bold">Identified Issue: {scenario.problem}</p>
              <p>{chosenOption.feedback}</p>
            </div>
          )}

          {selected !== null && (
            <div className="flex justify-end">
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition"
              >
                {index + 1 >= SCENARIOS.length ? 'View Final Score' : 'Next Scenario'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
