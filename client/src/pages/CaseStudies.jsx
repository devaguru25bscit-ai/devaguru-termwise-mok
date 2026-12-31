import React, { useState } from 'react';
import { ShoppingBag, RefreshCw, Lock, CreditCard, AlertTriangle, Scale, CheckCircle2, ChevronDown } from 'lucide-react';

const CASE_STUDIES = [
  {
    id: 'online-shopping',
    category: 'Online Shopping',
    icon: ShoppingBag,
    title: 'Defective Electronics & “No Refund” Fine Print',
    background:
      'A consumer ordered a laptop from an online marketplace listing it as “Brand New with 1-Year Warranty.” It arrived refurbished with a faulty battery. When the buyer requested a refund, the seller pointed to a buried line saying “All sales are final.”',
    legalIssue:
      'Misrepresentation of product condition and unfair “no-refund” terms overriding statutory consumer guarantees.',
    outcome:
      'Because the seller delivered a product materially different from its description, consumer protection rules override blanket “no-refund” disclaimers.',
    takeaways: [
      'Take unboxing videos and screenshots of the original product listing.',
      'Escalate through the marketplace buyer-protection team before contacting your bank.',
      'File a chargeback with your card issuer if the platform refuses to resolve a defective delivery.',
    ],
  },
  {
    id: 'subscriptions',
    category: 'Subscriptions',
    icon: RefreshCw,
    title: 'Dark-Pattern Free Trial That Auto-Renewed Yearly',
    background:
      'A student activated a 7-day free trial for a design app. Inside the dashboard, there was no cancellation toggle—only a chatbot loop and a phone line open 2 hours a day. On day 8, the full annual fee was charged automatically.',
    legalIssue:
      'Deceptive subscription practices (“dark patterns”) and unreasonable cancellation barriers.',
    outcome:
      'By submitting screenshots of the missing cancel option and the support tickets to their bank, the user successfully disputed the recurring charge and revoked the mandate.',
    takeaways: [
      'Read renewal price and cancellation instructions before starting any free trial.',
      'Use virtual cards or set calendar reminders 5–7 days before trial expiration.',
      'Keep timestamped screenshots proving you attempted to cancel on time.',
    ],
  },
  {
    id: 'privacy-violation',
    category: 'Privacy Violations',
    icon: Lock,
    title: 'Fitness App Selling Location Data Without Clear Consent',
    background:
      'Users of a free fitness tracker noticed targeted ads from local insurance and health brokers. An audit revealed the app shared precise GPS routes and workout habits with third-party data brokers under a vague “analytics partners” clause.',
    legalIssue:
      'Lack of informed, specific consent for selling sensitive location and behavioral data.',
    outcome:
      'Regulators and privacy advocates forced the platform to introduce clear opt-out controls, disclose third-party recipients, and allow full account/data deletion.',
    takeaways: [
      'Set location permissions to “While Using the App” or disable them if unnecessary.',
      'Review privacy settings immediately after installing free apps.',
      'Exercise your right to request data deletion when you stop using a service.',
    ],
  },
  {
    id: 'payment-dispute',
    category: 'Digital Payment Disputes',
    icon: CreditCard,
    title: 'Unauthorized Debit Reported Within 2 Hours',
    background:
      'A working professional received two SMS alerts for international online transactions they never made. They immediately called the bank’s 24/7 fraud helpline, froze the card, and submitted a written dispute with a complaint reference number.',
    legalIssue:
      'Unauthorized electronic banking transactions and customer liability limits.',
    outcome:
      'Because the unauthorized debits were reported promptly and the customer had not shared their OTP or PIN, the bank reversed the disputed amount under zero-liability protection.',
    takeaways: [
      'Always keep SMS/email transaction alerts turned on for every card and bank account.',
      'Report unauthorized charges immediately to preserve maximum liability protection.',
      'Save the bank’s complaint ticket number and follow up in writing if delayed.',
    ],
  },
];

export default function CaseStudies() {
  const [openId, setOpenId] = useState(CASE_STUDIES[0].id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Applied Learning</span>
        <h1 className="text-3xl font-bold text-navy-900 mt-1">Practical Case Studies</h1>
        <p className="text-slate-600 mt-1">
          Real-world breakdowns of online shopping disputes, subscription traps, privacy violations, and digital payment conflicts.
        </p>
      </div>

      <div className="space-y-4">
        {CASE_STUDIES.map((cs) => {
          const Icon = cs.icon;
          const isOpen = openId === cs.id;
          return (
            <div
              key={cs.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : cs.id)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-700 bg-gold-100 px-2.5 py-0.5 rounded-full">
                      {cs.category}
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-navy-900 mt-1">{cs.title}</h2>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gold-600 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-3 border-t border-slate-100 space-y-5 animate-fade-in">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">What Happened</h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{cs.background}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5 mb-1.5">
                        <AlertTriangle className="w-4 h-4" /> Legal Issue
                      </h3>
                      <p className="text-sm text-amber-950">{cs.legalIssue}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-navy-50 border border-navy-100">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800 flex items-center gap-1.5 mb-1.5">
                        <Scale className="w-4 h-4 text-gold-600" /> Resolution & Lesson
                      </h3>
                      <p className="text-sm text-slate-800">{cs.outcome}</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="w-4 h-4" /> Key Takeaways
                    </h3>
                    <ul className="space-y-1.5 text-sm text-emerald-950 list-disc list-inside">
                      {cs.takeaways.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
