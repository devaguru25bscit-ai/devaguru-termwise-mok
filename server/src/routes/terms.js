const express = require('express');
const LegalTerm = require('../models/LegalTerm');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

// GET /api/terms?q=&category=&riskLevel=
router.get('/', async (req, res) => {
  try {
    const { q, category, riskLevel } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (riskLevel && riskLevel !== 'All') filter.riskLevel = riskLevel;
    if (q && q.trim()) {
      const regex = new RegExp(q.trim(), 'i');
      filter.$or = [{ term: regex }, { plainMeaning: regex }, { detailedExplanation: regex }, { category: regex }];
    }
    const terms = await LegalTerm.find(filter).sort({ term: 1 });
    res.json(terms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/categories', async (req, res) => {
  try {
    const categories = await LegalTerm.distinct('category');
    res.json(categories.sort());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const term = await LegalTerm.findById(req.params.id);
    if (!term) return res.status(404).json({ error: 'Term not found' });
    res.json(term);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', authRequired, async (req, res) => {
  try {
    const created = await LegalTerm.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
