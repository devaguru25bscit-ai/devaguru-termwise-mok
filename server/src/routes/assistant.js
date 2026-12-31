const express = require('express');

const router = express.Router();

const SYSTEM_PROMPT = `You are TERMWISE AI, a friendly, accurate legal awareness assistant.
Explain legal terms, contracts, privacy policies, consumer rights, digital payments, and cyber laws in simple, plain English.
Always use clear bullet points when helpful, keep answers concise, and remind users that you provide educational information—not formal legal advice.`;

function fallbackReply(message) {
  const q = message.toLowerCase();
  if (q.includes('arbitration')) {
    return 'An **arbitration clause** requires you to resolve disputes privately with a neutral arbitrator instead of going to a public court or jury. Always check for a 30-day opt-out right or small-claims court exception.';
  }
  if (q.includes('nda') || q.includes('confidential')) {
    return 'A **Non-Disclosure Agreement (NDA)** is a promise not to share confidential information. Watch out for perpetual (never-ending) NDAs or overly broad definitions that cover everything you learn.';
  }
  if (q.includes('non-compete')) {
    return 'A **non-compete clause** limits your ability to join a competitor or start a similar business after leaving a job. Before signing, ask to narrow the duration (6–12 months), geography, and scope.';
  }
  if (q.includes('upi') || q.includes('payment') || q.includes('scam') || q.includes('fraud')) {
    return '**Digital Payment Safety:** Never enter your UPI PIN or share an OTP to *receive* money—PINs are only for sending money. If unauthorized money is debited, call your bank immediately, block the card/account, and save screenshots to file a cybercrime report.';
  }
  if (q.includes('deposit') || q.includes('landlord') || q.includes('rent') || q.includes('lease')) {
    return '**Tenant & Security Deposit Rights:** Landlords generally can only deduct for unpaid rent or documented damage beyond normal wear and tear. Always take move-in/move-out photos and request an itemized deduction list in writing.';
  }
  if (q.includes('privacy') || q.includes('data') || q.includes('cookie')) {
    return '**Privacy Tip:** Check whether an app shares or sells your personal data to third-party advertisers, uses your content to train AI models, or allows you to request account/data deletion. Disable unnecessary OS permissions like location and contacts.';
  }
  if (q.includes('renew') || q.includes('subscription') || q.includes('refund')) {
    return '**Subscription & Refund Tip:** Watch for automatic renewal deadlines and hidden cancellation steps. Set a reminder 7 days before a free trial ends, keep cancellation screenshots, and dispute unauthorized renewals with your bank.';
  }
  return `I'm **TERMWISE AI** (running in built-in educational mode until \`GEMINI_API_KEY\` is set in \`server/.env\`).\n\nI can explain concepts like **arbitration**, **NDAs**, **non-competes**, **security deposits**, **auto-renewals**, **privacy policies**, and **UPI/digital payment fraud** in simple language. Try asking about any of those!\n\n*Note: For formal legal advice, always consult a licensed attorney.*`;
}

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Please enter a question.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        reply: fallbackReply(message),
        provider: 'fallback',
      });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: 'user', parts: [{ text: message.trim() }] }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      console.error('Gemini API error:', response.status, errText);
      return res.json({ reply: fallbackReply(message), provider: 'fallback' });
    }

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || fallbackReply(message);

    res.json({ reply, provider: 'gemini' });
  } catch (err) {
    console.error('Assistant error:', err.message);
    res.json({ reply: fallbackReply(req.body?.message || ''), provider: 'fallback' });
  }
});

module.exports = router;
