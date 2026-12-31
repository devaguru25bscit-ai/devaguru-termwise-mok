const express = require('express');
const { QuizQuestion, QuizAttempt } = require('../models/Quiz');
const { authOptional } = require('../middleware/auth');

const router = express.Router();

router.get('/questions', async (req, res) => {
  try {
    const questions = await QuizQuestion.find().select('-correctIndex');
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/submit', authOptional, async (req, res) => {
  try {
    const { answers } = req.body; // [{ questionId, selectedIndex }]
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: 'Answers array is required' });
    }
    const questions = await QuizQuestion.find();
    const map = new Map(questions.map((q) => [String(q._id), q]));

    let score = 0;
    const review = answers.map((ans) => {
      const q = map.get(String(ans.questionId));
      if (!q) return null;
      const isCorrect = Number(ans.selectedIndex) === q.correctIndex;
      if (isCorrect) score += 1;
      return {
        questionId: q._id,
        question: q.question,
        selectedIndex: ans.selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    }).filter(Boolean);

    const total = review.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

    const attempt = await QuizAttempt.create({
      user: req.user ? req.user.id : undefined,
      score,
      total,
      percentage,
    });

    res.json({ attemptId: attempt._id, score, total, percentage, review });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/history', authOptional, async (req, res) => {
  try {
    if (!req.user) return res.json([]);
    const history = await QuizAttempt.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(10);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
