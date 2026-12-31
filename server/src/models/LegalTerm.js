const mongoose = require('mongoose');

const legalTermSchema = new mongoose.Schema(
  {
    term: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, index: true },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    plainMeaning: { type: String, required: true },
    detailedExplanation: { type: String, required: true },
    exampleClause: { type: String, required: true },
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    redFlags: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('LegalTerm', legalTermSchema);
