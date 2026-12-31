const express = require('express');
const Bookmark = require('../models/Bookmark');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.get('/', authRequired, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id }).populate('term').sort({ createdAt: -1 });
    res.json(bookmarks.filter((b) => b.term));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:termId', authRequired, async (req, res) => {
  try {
    const existing = await Bookmark.findOne({ user: req.user.id, term: req.params.termId });
    if (existing) {
      await existing.deleteOne();
      return res.json({ saved: false, termId: req.params.termId });
    }
    await Bookmark.create({ user: req.user.id, term: req.params.termId });
    res.status(201).json({ saved: true, termId: req.params.termId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
