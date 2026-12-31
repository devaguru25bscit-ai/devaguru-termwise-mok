const express = require('express');
const User = require('../models/User');
const LegalTerm = require('../models/LegalTerm');
const RightGuide = require('../models/RightGuide');
const { QuizQuestion } = require('../models/Quiz');
const Note = require('../models/Note');
const ClauseAnalysis = require('../models/ClauseAnalysis');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/security');

const router = express.Router();

// Protect admin routes: requires authenticated user with 'admin' role
router.use(authRequired, requireRole('admin'));

router.get('/overview', async (req, res) => {
  try {
    const [users, terms, guides, questions, notes, analyses] = await Promise.all([
      User.countDocuments(),
      LegalTerm.countDocuments(),
      RightGuide.countDocuments(),
      QuizQuestion.countDocuments(),
      Note.countDocuments(),
      ClauseAnalysis.countDocuments(),
    ]);
    res.json({ users, terms, guides, questions, notes, analyses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash -resetTokenHash -resetTokenExpires').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/terms', async (req, res) => {
  try {
    const created = await LegalTerm.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/terms/:id', async (req, res) => {
  try {
    await LegalTerm.findByIdAndDelete(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/rights', async (req, res) => {
  try {
    const created = await RightGuide.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/rights/:id', async (req, res) => {
  try {
    await RightGuide.findByIdAndDelete(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/questions', async (req, res) => {
  try {
    const created = await QuizQuestion.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/questions/:id', async (req, res) => {
  try {
    await QuizQuestion.findByIdAndDelete(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
