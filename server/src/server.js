require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const LegalTerm = require('./models/LegalTerm');
const RightGuide = require('./models/RightGuide');
const { QuizQuestion } = require('./models/Quiz');
const { legalTerms, rightsGuides, quizQuestions } = require('./data/seedData');

const authRoutes = require('./routes/auth');
const termsRoutes = require('./routes/terms');
const rightsRoutes = require('./routes/rights');
const quizzesRoutes = require('./routes/quizzes');
const analyzeRoutes = require('./routes/analyze');
const bookmarksRoutes = require('./routes/bookmarks');
const notesRoutes = require('./routes/notes');
const assistantRoutes = require('./routes/assistant');
const adminRoutes = require('./routes/admin');
const { securityHeaders, sanitizeInput, createRateLimiter } = require('./middleware/security');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/termwise';

app.use(securityHeaders);
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(sanitizeInput);
app.use('/api', createRateLimiter({ windowMs: 60_000, max: 180 }));
app.use('/api/auth', createRateLimiter({ windowMs: 60_000, max: 30, message: 'Too many auth attempts. Please wait a minute.' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'TERMWISE API',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/terms', termsRoutes);
app.use('/api/rights', rightsRoutes);
app.use('/api/quizzes', quizzesRoutes);
app.use('/api/analyze', analyzeRoutes);
app.use('/api/bookmarks', bookmarksRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/assistant', assistantRoutes);
app.use('/api/admin', adminRoutes);

async function autoSeedIfEmpty() {
  const termCount = await LegalTerm.countDocuments();
  if (termCount === 0) {
    await LegalTerm.insertMany(legalTerms);
    console.log('Seeded default legal terms.');
  }
  const guideCount = await RightGuide.countDocuments();
  if (guideCount === 0) {
    await RightGuide.insertMany(rightsGuides);
    console.log('Seeded default rights guides.');
  }
  const qCount = await QuizQuestion.countDocuments();
  if (qCount === 0) {
    await QuizQuestion.insertMany(quizQuestions);
    console.log('Seeded default quiz questions.');
  }
}

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('MongoDB connected:', MONGODB_URI);
    await autoSeedIfEmpty();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    console.log('Ensure MongoDB is running or update MONGODB_URI in server/.env');
  });

app.listen(PORT, () => {
  console.log(`TERMWISE server running on http://localhost:${PORT}`);
});
