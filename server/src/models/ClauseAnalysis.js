const mongoose = require('mongoose');

const clauseAnalysisSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    title: { type: String, default: 'Untitled Clause' },
    inputText: { type: String, required: true },
    riskScore: { type: Number, required: true },
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
    findings: [
      {
        label: String,
        severity: String,
        explanation: String,
        matchedPhrase: String,
      },
    ],
    summary: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ClauseAnalysis', clauseAnalysisSchema);
