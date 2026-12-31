import React, { useState } from 'react';
import {
  BookOpenText,
  Lightbulb,
  FileText,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Search,
} from 'lucide-react';

const LEGAL_NOTES = [
  {
    id: 'arbitration',
    title: 'Forced Arbitration & Class-Action Waivers',
    category: 'Terms & Conditions',
    definition:
      'A contract clause requiring disputes to be settled privately before an arbitrator instead of a public court or jury.',
    explanation:
      'Many apps, telecom providers, and employers slip binding arbitration into fine print. It removes your right to sue in regular court and often prevents you from joining a group (class-action) lawsuit with other affected users.',
    example:
      '“All disputes arising out of this Service shall be resolved exclusively by binding arbitration, and you waive any right to participate in a class action.”',
    risks: [
      'Limited ability to appeal an unfair decision.',
      'Private hearings with no public accountability.',
      'Filing fees or inconvenient arbitration locations.',
    ],
    rights: [
      'Some agreements give you 30 days to opt out of arbitration in writing.',
      'Small claims court exceptions are often still allowed.',
      'Mandatory consumer protection laws cannot always be waived.',
    ],
    solutions: [
      'Look for an opt-out email/address within 30 days of signing up.',
      'Check whether small claims court is available for low-value disputes.',
      'Save all receipts, screenshots, and written communication as evidence.',
    ],
  },
  {
    id: 'privacy',
    title: 'Data Collection & Third-Party Sharing',
    category: 'Privacy Policies',
    definition:
      'Rules explaining what personal information a platform collects, how long it keeps it, and who else receives it.',
    explanation:
      'Free apps often monetize user data such as browsing habits, device identifiers, location, and contacts. Broad privacy policies may allow sharing or selling anonymized or profiled data to advertisers and data brokers.',
    example:
      '“We may share your usage information and device identifiers with our affiliates, analytics partners, and advertising networks.”',
    risks: [
      'Targeted profiling, spam, and unwanted marketing calls.',
      'Exposure of sensitive personal data in third-party breaches.',
      'Loss of control over how your uploaded photos or text are reused.',
    ],
    rights: [
      'Right to know what personal data a company holds about you.',
      'Right to request correction or deletion of your account data.',
      'Right to withdraw consent for optional marketing or tracking.',
    ],
    solutions: [
      'Review app permissions and disable unused camera, mic, or location access.',
      'Use privacy settings to opt out of personalized ads and data sharing.',
      'Submit a formal account/data deletion request when you stop using a service.',
    ],
  },
  {
    id: 'auto-renewal',
    title: 'Automatic Renewals & Hidden Subscription Fees',
    category: 'Consumer Rights',
    definition:
      'An “evergreen” billing clause that automatically charges you for a new term unless you cancel before a set deadline.',
    explanation:
      'Free trials and annual software plans frequently convert to paid subscriptions automatically. Companies sometimes bury cancellation steps deep in settings or require advance written notice.',
    example:
      '“Your subscription automatically renews for another 12 months unless canceled at least 30 days prior to the renewal date.”',
    risks: [
      'Unexpected annual charges on your credit card or bank account.',
      'No partial refund after the renewal charge goes through.',
      'Silent price increases on the next billing cycle.',
    ],
    rights: [
      'Right to clear disclosure of renewal price and cancellation policy.',
      'Right to cancel using an accessible method without unfair hurdles.',
      'Right to dispute unauthorized or deceptive recurring charges.',
    ],
    solutions: [
      'Set a calendar reminder 5–7 days before any free trial ends.',
      'Always save the cancellation confirmation email or screenshot.',
      'Contact your bank to revoke the recurring mandate or file a chargeback if billed unfairly.',
    ],
  },
  {
    id: 'digital-payments',
    title: 'Unauthorized Digital Payments & UPI Fraud',
    category: 'Digital Payments',
    definition:
      'Any debit, card transaction, wallet transfer, or UPI payment made without the account holder’s consent or through deception.',
    explanation:
      'Scammers use fake customer care numbers, phishing links, and fraudulent QR codes to trick users into approving payments or sharing OTPs. Quick reporting is the single most important factor in recovering funds.',
    example:
      'A buyer sends a QR code claiming you must scan it and enter your UPI PIN to “receive” a refund or payment.',
    risks: [
      'Immediate loss of bank or wallet balance.',
      'Delayed reporting can reduce bank liability protection.',
      'Compromised account credentials leading to repeat fraud.',
    ],
    rights: [
      'Right to zero or limited liability when unauthorized fraud is reported promptly.',
      'Right to receive a written complaint/reference number from your bank.',
      'Right to escalate unresolved disputes to the banking ombudsman.',
    ],
    solutions: [
      'Never enter your PIN or OTP to receive money — PINs are only for sending money.',
      'Immediately call your bank helpline to block the card/account and log the dispute.',
      'Keep screenshots of the transaction ID, scammer number, and messages to file a cybercrime report.',
    ],
  },
  {
    id: 'cyber-crime',
    title: 'Phishing, Identity Theft & Cyber Harassment',
    category: 'Cyber Laws',
    definition:
      'Illegal online activities involving deception, impersonation, unauthorized account access, or targeted digital abuse.',
    explanation:
      'Cyber laws protect individuals against attackers who steal credentials, misuse personal photos, create fake profiles, or threaten people online. Digital evidence must be preserved carefully before blocking or deleting.',
    example:
      'An email pretending to be your bank urges you to click a link within 2 hours to “avoid account suspension” and asks for your password.',
    risks: [
      'Account takeover and financial loss.',
      'Reputational harm from impersonation or leaked private content.',
      'Emotional distress and ongoing harassment.',
    ],
    rights: [
      'Right to file a cybercrime complaint and request takedown of abusive/impersonating content.',
      'Legal protection against unauthorized access and identity misuse.',
      'Right to keep your identity protected in sensitive harassment investigations.',
    ],
    solutions: [
      'Take timestamped screenshots of URLs, profiles, emails, and chats as evidence.',
      'Enable two-factor authentication (2FA) and change compromised passwords immediately.',
      'Report incidents to the official cybercrime portal and the platform’s abuse team.',
    ],
  },
  {
    id: 'non-compete',
    title: 'Non-Compete & Overbroad NDA Clauses',
    category: 'Employment',
    definition:
      'Employment restrictions that limit what you can share (NDA) or where you can work after leaving a job (non-compete).',
    explanation:
      'While protecting real trade secrets is reasonable, overly broad clauses can block you from using your general skills or earning a living in your field for years.',
    example:
      '“For 24 months after separation, Employee shall not work for any competing company worldwide.”',
    risks: [
      'Restricted future job opportunities and career mobility.',
      'Risk of cease-and-desist letters or legal threats.',
      'Indefinite gag rules that prevent normal professional communication.',
    ],
    rights: [
      'Courts in many jurisdictions strike down unreasonable or overly broad non-competes.',
      'NDAs generally cannot stop you from reporting illegal conduct to authorities.',
      'Right to request clarification or edits before signing an offer letter.',
    ],
    solutions: [
      'Ask to narrow the duration (e.g. 6–12 months), geography, and exact scope.',
      'Ensure confidential information excludes publicly known info and general skills.',
      'Keep a copy of your signed contract and consult an employment lawyer before leaving for a competitor.',
    ],
  },
];

const CATEGORIES = ['All', 'Terms & Conditions', 'Privacy Policies', 'Consumer Rights', 'Digital Payments', 'Cyber Laws', 'Employment'];

export default function LegalNotes() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(LEGAL_NOTES[0].id);

  const filtered = LEGAL_NOTES.filter((note) => {
    const matchesCat = category === 'All' || note.category === category;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      note.title.toLowerCase().includes(q) ||
      note.definition.toLowerCase().includes(q) ||
      note.explanation.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Structured Study Notes</span>
        <h1 className="text-3xl font-bold text-navy-900 mt-1">Legal Notes</h1>
        <p className="text-slate-600 mt-1">
          Easy-to-understand breakdowns with definitions, explanations, examples, risks, rights, and practical solutions.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-8 space-y-3">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search legal notes..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-700 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                category === c
                  ? 'bg-navy-900 text-gold-300 border-navy-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-navy-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Notes Accordion */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-14 bg-white rounded-2xl border border-slate-200 text-slate-500">
            No notes match your search.
          </div>
        ) : (
          filtered.map((note) => {
            const isOpen = openId === note.id;
            return (
              <div
                key={note.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : note.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-700 bg-gold-100 px-2.5 py-0.5 rounded-full">
                      {note.category}
                    </span>
                    <h2 className="text-xl font-bold text-navy-900 mt-2">{note.title}</h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gold-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-5 animate-fade-in">
                    {/* Definition & Explanation */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-navy-50 border border-navy-100">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800 flex items-center gap-1.5 mb-1.5">
                          <BookOpenText className="w-4 h-4 text-gold-600" /> Definition
                        </h3>
                        <p className="text-sm text-slate-800 leading-relaxed">{note.definition}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 mb-1.5">
                          <Lightbulb className="w-4 h-4 text-gold-600" /> Plain Explanation
                        </h3>
                        <p className="text-sm text-slate-700 leading-relaxed">{note.explanation}</p>
                      </div>
                    </div>

                    {/* Example */}
                    <div className="bg-slate-50 border-l-4 border-gold-500 p-4 rounded-r-xl">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gold-700 flex items-center gap-1.5 mb-1">
                        <FileText className="w-4 h-4" /> Real-World Example
                      </h3>
                      <p className="text-sm italic text-slate-700 font-serif">{note.example}</p>
                    </div>

                    {/* Risks, Rights, Solutions */}
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-red-700 flex items-center gap-1.5 mb-2">
                          <AlertTriangle className="w-4 h-4" /> Risks
                        </h3>
                        <ul className="space-y-1.5 text-sm text-red-900 list-disc list-inside">
                          {note.risks.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1.5 mb-2">
                          <ShieldCheck className="w-4 h-4" /> Your Rights
                        </h3>
                        <ul className="space-y-1.5 text-sm text-blue-950 list-disc list-inside">
                          {note.rights.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-2">
                          <CheckCircle2 className="w-4 h-4" /> Possible Solutions
                        </h3>
                        <ul className="space-y-1.5 text-sm text-emerald-950 list-disc list-inside">
                          {note.solutions.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
