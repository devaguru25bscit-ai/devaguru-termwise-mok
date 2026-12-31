const express = require('express');
const ClauseAnalysis = require('../models/ClauseAnalysis');
const { authOptional } = require('../middleware/auth');

const router = express.Router();

const RISK_RULES = [
  {
    label: 'Binding Arbitration / Jury Waiver',
    pattern: /\b(binding arbitration|waive.*jury|class action waiver|solely by arbitration)\b/i,
    weight: 28,
    severity: 'High',
    explanation: 'You may be giving up your right to go to court or join a class-action lawsuit.',
    plainTranslation: 'Instead of suing in a public court with a judge or jury, you must settle disagreements in a private arbitration hearing.',
    recommendation: 'Check if the agreement includes a 30-day opt-out email or a small-claims court exception.',
  },
  {
    label: 'Broad Indemnification',
    pattern: /\b(indemnif|hold harmless|defend and indemnify)\b/i,
    weight: 24,
    severity: 'High',
    explanation: 'You could be required to pay the other party’s legal fees and damages.',
    plainTranslation: 'If someone sues the company because of something linked to you, you promise to pay their lawyer bills and losses.',
    recommendation: 'Ask to limit indemnification strictly to your own intentional misconduct or cap the amount.',
  },
  {
    label: 'Non-Compete Restriction',
    pattern: /\b(non-compete|not engage in any.*business|competing business)\b/i,
    weight: 22,
    severity: 'High',
    explanation: 'This may restrict where you can work after leaving a job or ending a contract.',
    plainTranslation: 'After you leave, you are restricted from working for competitors or starting a similar business for a period of time.',
    recommendation: 'Negotiate a shorter duration (6–12 months max) and a narrow geographic or industry scope.',
  },
  {
    label: 'Unilateral Amendment',
    pattern: /\b(modify these terms at any time|reserve the right to change|continued use constitutes acceptance)\b/i,
    weight: 20,
    severity: 'High',
    explanation: 'The other party can alter the agreement without getting your fresh signature.',
    plainTranslation: 'The company can rewrite the rules or raise fees later, and simply keeping the app open counts as saying "yes."',
    recommendation: 'Look for a promise of advance email notice and the right to cancel with a refund if you disagree.',
  },
  {
    label: 'Automatic Renewal',
    pattern: /\b(automatically renew|evergreen|auto-renew|successive.*terms)\b/i,
    weight: 16,
    severity: 'Medium',
    explanation: 'Watch the cancellation deadline to avoid being billed for another term.',
    plainTranslation: 'Your plan charges you again automatically unless you cancel before the deadline.',
    recommendation: 'Set a calendar reminder 7 days before renewal and save your cancellation confirmation.',
  },
  {
    label: 'Broad Data / Content License',
    pattern: /\b(irrevocable.*license|perpetual.*license|royalty-free.*transferable|sell.*personal data)\b/i,
    weight: 22,
    severity: 'High',
    explanation: 'The platform claims wide rights to reuse, distribute, or monetize your content or data.',
    plainTranslation: 'Even if you delete your account later, the platform may still keep permission to reuse or share what you uploaded.',
    recommendation: 'Check privacy settings to opt out of third-party sharing, advertising, or AI training.',
  },
  {
    label: 'Non-Refundable Fee / Deposit',
    pattern: /\b(non-refundable|no refunds|forfeit.*deposit)\b/i,
    weight: 15,
    severity: 'Medium',
    explanation: 'You may not be able to recover your money if you cancel or face issues.',
    plainTranslation: 'Once you pay, you generally cannot get that money back even if you change your mind early.',
    recommendation: 'Confirm exact refund exceptions for defective service or early cancellation before paying.',
  },
  {
    label: 'Limitation of Liability',
    pattern: /\b(limitation of liability|in no event shall.*liable|total liability exceed)\b/i,
    weight: 14,
    severity: 'Medium',
    explanation: 'Caps how much compensation you can claim even if significant loss occurs.',
    plainTranslation: 'If something goes seriously wrong, the company puts a strict ceiling on how much money they owe you.',
    recommendation: 'Verify that gross negligence and data breaches are excluded from overly low liability caps.',
  },
  {
    label: 'Perpetual Confidentiality',
    pattern: /\b(perpetual.*confidential|indefinitely.*confidential|all information.*confidential)\b/i,
    weight: 16,
    severity: 'Medium',
    explanation: 'An overly broad or permanent confidentiality rule may restrict normal communication.',
    plainTranslation: 'You must keep everything secret forever, with no clear expiration date.',
    recommendation: 'Ask for a clear time limit (e.g., 2–3 years) and a carve-out for legally required disclosures.',
  },
];

function analyzeText(text) {
  const findings = [];
  let score = 8;

  for (const rule of RISK_RULES) {
    const match = text.match(rule.pattern);
    if (match) {
      score += rule.weight;
      findings.push({
        label: rule.label,
        severity: rule.severity,
        explanation: rule.explanation,
        plainTranslation: rule.plainTranslation,
        recommendation: rule.recommendation,
        matchedPhrase: match[0],
      });
    }
  }

  const riskScore = Math.min(100, score);
  const riskLevel = riskScore >= 60 ? 'High' : riskScore >= 30 ? 'Medium' : 'Low';

  const summary =
    findings.length === 0
      ? 'No common high-risk phrases were detected in this excerpt. Always review full context or consult a qualified lawyer for critical agreements.'
      : `Detected ${findings.length} potential legal watchpoint${findings.length > 1 ? 's' : ''} (${riskLevel} overall risk). Review each plain-language translation and recommended action below before signing.`;

  return { riskScore, riskLevel, findings, summary };
}

router.post('/', authOptional, async (req, res) => {
  try {
    const { title, text } = req.body;
    if (!text || text.trim().length < 15) {
      return res.status(400).json({ error: 'Please provide at least 15 characters of contract or clause text.' });
    }
    const result = analyzeText(text);
    const saved = await ClauseAnalysis.create({
      user: req.user ? req.user.id : undefined,
      title: title?.trim() || 'Clause Review',
      inputText: text.trim(),
      riskScore: result.riskScore,
      riskLevel: result.riskLevel,
      findings: result.findings.map(({ label, severity, explanation, matchedPhrase }) => ({
        label,
        severity,
        explanation,
        matchedPhrase,
      })),
      summary: result.summary,
    });
    res.status(201).json({ ...saved.toObject(), findings: result.findings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/history', authOptional, async (req, res) => {
  try {
    const filter = req.user ? { user: req.user.id } : {};
    const list = await ClauseAnalysis.find(filter).sort({ createdAt: -1 }).limit(10);
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PRIVACY_RULES = [
  {
    category: 'Data Collection',
    label: 'Sensitive Location / Biometric / Contact Data',
    pattern: /\b(precise location|gps|contacts|address book|biometric|voice recording|health data|camera|microphone)\b/i,
    weight: 18,
    severity: 'High',
    explanation: 'The policy allows collecting sensitive personal or device-level data beyond basic account info.',
    recommendation: 'Revoke unnecessary OS permissions (location, contacts, mic) unless essential to the app.',
  },
  {
    category: 'Tracking',
    label: 'Cross-Site Tracking & Ad Profiling',
    pattern: /\b(cookies|tracking pixels|web beacons|device identifier|advertising id|behavioral|cross-site|analytics partners)\b/i,
    weight: 16,
    severity: 'Medium',
    explanation: 'Your browsing or app usage may be tracked across sessions to build an advertising profile.',
    recommendation: 'Block third-party cookies and disable personalized ads in your account/browser settings.',
  },
  {
    category: 'Sharing',
    label: 'Third-Party Data Sharing or Selling',
    pattern: /\b(third[- ]party|share.*partners|sell.*personal|data brokers|monetize|affiliates.*marketing)\b/i,
    weight: 24,
    severity: 'High',
    explanation: 'Your personal information may be shared with or sold to external companies and advertisers.',
    recommendation: 'Look for a "Do Not Sell or Share My Personal Information" opt-out toggle.',
  },
  {
    category: 'AI Training',
    label: 'Content Used for AI / Model Training',
    pattern: /\b(train.*model|machine learning|artificial intelligence|improve our algorithms|automated decision)\b/i,
    weight: 18,
    severity: 'High',
    explanation: 'Your uploaded content or prompts could be used to train automated systems or AI models.',
    recommendation: 'Avoid uploading confidential documents and opt out of model training where available.',
  },
  {
    category: 'Retention',
    label: 'Indefinite Data Retention',
    pattern: /\b(indefinitely|as long as necessary|retain.*after termination|even after you delete)\b/i,
    weight: 14,
    severity: 'Medium',
    explanation: 'The company does not commit to a clear deadline for deleting your personal data.',
    recommendation: 'Submit a formal data deletion request when closing your account.',
  },
];

router.post('/privacy', authOptional, async (req, res) => {
  try {
    const { title, text } = req.body;
    if (!text || text.trim().length < 15) {
      return res.status(400).json({ error: 'Please paste at least 15 characters of a privacy policy.' });
    }

    const findings = [];
    let riskPoints = 6;
    for (const rule of PRIVACY_RULES) {
      const match = text.match(rule.pattern);
      if (match) {
        riskPoints += rule.weight;
        findings.push({
          category: rule.category,
          label: rule.label,
          severity: rule.severity,
          explanation: rule.explanation,
          recommendation: rule.recommendation,
          matchedPhrase: match[0],
        });
      }
    }

    const hasDeletionRight = /\b(delete your data|right to erasure|request deletion|opt[- ]out|withdraw consent)\b/i.test(text);
    if (hasDeletionRight) {
      riskPoints = Math.max(5, riskPoints - 10);
    }

    const riskScore = Math.min(100, riskPoints);
    const privacyScore = Math.max(0, 100 - riskScore);
    const riskLevel = riskScore >= 60 ? 'High' : riskScore >= 30 ? 'Medium' : 'Low';

    res.json({
      title: title?.trim() || 'Privacy Policy Scan',
      riskScore,
      privacyScore,
      riskLevel,
      hasDeletionRight,
      findings,
      summary:
        findings.length === 0
          ? 'No major tracking or data-sharing red flags detected in this excerpt.'
          : `Detected ${findings.length} privacy concern${findings.length > 1 ? 's' : ''} (${riskLevel} privacy risk).`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
