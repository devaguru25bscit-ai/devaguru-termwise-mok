import React, { createContext, useContext, useState } from 'react';

const LANG_KEY = 'termwise_lang';

const TRANSLATIONS = {
  en: {
    brandSub: 'Legal Tech · Plain-Language Intelligence',
    heroTitle1: 'Understand Every Word',
    heroTitle2: 'Before You Sign.',
    heroDesc:
      'TERMWISE turns intimidating legal jargon into clear, actionable insight. Spot risky clauses, know your everyday rights, and sign with confidence.',
    searchPlaceholder: 'Search a legal term (Arbitration, NDA, Indemnity)...',
    searchBtn: 'Search',
    getStartedFree: 'Get Started Free',
    tryAnalyzer: 'Try Clause Analyzer',
    signIn: 'Sign In',
    logout: 'Logout',
    nav: {
      glossary: 'Glossary',
      notes: 'Legal Notes',
      analyzer: 'Clause Analyzer',
      privacy: 'Privacy Analyzer',
      rights: 'Legal Library',
      quiz: 'Legal Quiz',
      practice: 'Practice',
      flashcards: 'Flashcards',
      caseStudies: 'Case Studies',
      progress: 'Progress',
      assistant: 'AI Assistant',
      bookmarks: 'Bookmarks',
      myNotes: 'My Notes',
    },
    whyTitle: 'Clarity, Confidence, and Protection',
    categoriesTitle: 'Learning Categories',
    faqTitle: 'Frequently Asked Questions',
    ctaTitle1: 'Ready to Become',
    ctaTitle2: 'Legally Confident?',
    getStarted: 'Get Started',
    browseGlossary: 'Browse Glossary',
  },
  ta: {
    brandSub: 'சட்டத் தொழில்நுட்பம் · எளிய மொழி விளக்கம்',
    heroTitle1: 'கையெழுத்திடும் முன்',
    heroTitle2: 'ஒவ்வொரு வார்த்தையையும் புரிந்து கொள்ளுங்கள்.',
    heroDesc:
      'TERMWISE கடினமான சட்டச் சொற்களை எளிய தமிழில் விளக்குகிறது. ஆபத்தான விதிமுறைகளைக் கண்டறியவும், உங்கள் உரிமைகளை அறியவும், நம்பிக்கையுடன் செயல்படவும்.',
    searchPlaceholder: 'சட்டச் சொல்லைத் தேடுங்கள் (Arbitration, NDA, Indemnity)...',
    searchBtn: 'தேடு',
    getStartedFree: 'இலவசமாகத் தொடங்குங்கள்',
    tryAnalyzer: 'விதிமுறை பகுப்பாய்வி',
    signIn: 'உள்நுழைக',
    logout: 'வெளியேறு',
    nav: {
      glossary: 'சொற்களஞ்சியம்',
      notes: 'சட்டக் குறிப்புகள்',
      analyzer: 'விதிமுறை பகுப்பாய்வி',
      privacy: 'தனியுரிமை பகுப்பாய்வி',
      rights: 'சட்ட நூலகம்',
      quiz: 'சட்ட வினாடி வினா',
      practice: 'பயிற்சி',
      flashcards: 'ஃபிளாஷ்கார்டுகள்',
      caseStudies: 'வழக்கு ஆய்வுகள்',
      progress: 'முன்னேற்றம்',
      assistant: 'AI உதவியாளர்',
      bookmarks: 'புக்மார்க்குகள்',
      myNotes: 'என் குறிப்புகள்',
    },
    whyTitle: 'தெளிவு, நம்பிக்கை மற்றும் பாதுகாப்பு',
    categoriesTitle: 'கற்றல் வகைகள்',
    faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    ctaTitle1: 'சட்ட விழிப்புணர்வுடன்',
    ctaTitle2: 'தயாரா?',
    getStarted: 'தொடங்குங்கள்',
    browseGlossary: 'சொற்களஞ்சியம் பார்க்க',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = (next) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {}
  };

  const toggleLang = () => setLang(lang === 'en' ? 'ta' : 'en');

  const t = (path) => {
    const keys = path.split('.');
    let cur = TRANSLATIONS[lang];
    for (const k of keys) {
      cur = cur?.[k];
    }
    return cur ?? TRANSLATIONS.en[path] ?? path;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
