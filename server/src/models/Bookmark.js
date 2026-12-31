const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    term: { type: mongoose.Schema.Types.ObjectId, ref: 'LegalTerm', required: true },
  },
  { timestamps: true }
);

bookmarkSchema.index({ user: 1, term: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);
