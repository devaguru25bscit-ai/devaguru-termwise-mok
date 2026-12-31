import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Glossary from './pages/Glossary';
import Analyzer from './pages/Analyzer';
import PrivacyAnalyzer from './pages/PrivacyAnalyzer';
import Rights from './pages/Rights';
import LegalNotes from './pages/LegalNotes';
import Quiz from './pages/Quiz';
import Practice from './pages/Practice';
import Flashcards from './pages/Flashcards';
import CaseStudies from './pages/CaseStudies';
import Progress from './pages/Progress';
import Assistant from './pages/Assistant';
import Bookmarks from './pages/Bookmarks';
import PersonalNotes from './pages/PersonalNotes';
import Admin from './pages/Admin';
import LegalUpdates from './pages/LegalUpdates';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/analyzer" element={<Analyzer />} />
          <Route path="/privacy-analyzer" element={<PrivacyAnalyzer />} />
          <Route path="/rights" element={<Rights />} />
          <Route path="/notes" element={<LegalNotes />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/my-notes" element={<PersonalNotes />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/updates" element={<LegalUpdates />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
