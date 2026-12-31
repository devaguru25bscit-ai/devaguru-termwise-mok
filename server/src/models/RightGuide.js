const mongoose = require('mongoose');

const rightGuideSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    category: { type: String, required: true, index: true },
    summary: { type: String, required: true },
    keyPoints: [{ type: String }],
    actionSteps: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('RightGuide', rightGuideSchema);
