require('dotenv').config();
const mongoose = require('mongoose');
const LegalTerm = require('./models/LegalTerm');
const RightGuide = require('./models/RightGuide');
const { QuizQuestion } = require('./models/Quiz');
const { legalTerms, rightsGuides, quizQuestions } = require('./data/seedData');

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/termwise';
  await mongoose.connect(uri);
  console.log('Connected to MongoDB for seeding...');

  for (const item of legalTerms) {
    await LegalTerm.findOneAndUpdate({ term: item.term }, item, { upsert: true, new: true });
  }
  for (const guide of rightsGuides) {
    await RightGuide.findOneAndUpdate({ title: guide.title }, guide, { upsert: true, new: true });
  }
  const existingQ = await QuizQuestion.countDocuments();
  if (existingQ === 0) {
    await QuizQuestion.insertMany(quizQuestions);
  }

  console.log('Seed completed successfully.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
