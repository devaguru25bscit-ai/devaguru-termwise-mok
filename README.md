# TERMWISE

## App Name
**TERMWISE** — Full-Stack Legal Awareness & Clause Intelligence Platform

## Description
**TERMWISE** is a modern, responsive legal-tech application built with **React**, **Tailwind CSS**, **Node.js/Express**, and **MongoDB**. It turns complex legal jargon, contracts, privacy policies, and everyday digital rights into simple, plain-language guidance so anyone can understand every word before they sign. It runs seamlessly on **desktop web**, **mobile browsers (PWA)**, and **Android (APK via Capacitor)**.

## Features
- **Premium Legal-Tech UI** — Navy blue, white, and gold responsive design with Playfair Display + Inter typography and smooth animations.
- **Full Landing Page** — Hero section with quick search, features overview, benefits, learning categories, interactive FAQs, and Get Started CTA.
- **Secure Authentication & Profile Management** — Registration, login, logout, forgot/reset password, change password, and editable user profiles powered by bcrypt + JWT.
- **Personalized Dashboard** — Tracks learning programs completed, saved study notes, bookmarks, quiz scores, and tailored recommendations.
- **Legal Glossary & Smart Search** — Searchable legal dictionary with live autocomplete, keyword suggestions, category/risk filters, and persistent search history.
- **Legal Library** — Organized guides covering *Terms & Conditions*, *Privacy Policies*, *Consumer Rights*, *Digital Payments*, and *Cyber Laws*.
- **Structured Legal Notes** — Easy-to-read breakdowns with definitions, explanations, real-world examples, risks, rights, and possible solutions.
- **AI Terms & Clause Risk Analyzer** — Scans contracts for red flags, calculates a risk score (`0–100`), highlights matched phrases, and gives plain-English translations and actions.
- **AI Privacy Policy Analyzer** — Detects sensitive data collection, tracking, third-party sharing, AI training usage, retention risks, and deletion rights.
- **Interactive Quiz System** — Multiple-choice legal literacy quiz with a live countdown timer, progress bar, instant grading, explanations, and score tracking.
- **Practice Activities** — Real-life legal scenarios where users identify the issue and pick the appropriate lawful action.
- **3D Flashcards** — Interactive flip cards with category filters, shuffle, keyboard shortcuts, and mastery progress tracking.
- **Practical Case Studies** — Real-world breakdowns of online shopping, subscriptions, privacy violations, and digital payment disputes.
- **Progress Tracking** — Learning statistics, completed lessons checklist, daily streak tracker, category mastery bars, and interactive quiz performance chart.
- **Gemini AI Assistant Chatbot** — Legal awareness chatbot powered by Google Gemini (`gemini-2.0-flash`) with an intelligent built-in fallback.
- **Bookmarks Organizer & Private Personal Notes** — Folder-organized bookmarks and a private notes workspace with live autosave, search, and categories.
- **Notification Centre** — Learning reminders, quiz notifications, and daily goal progress inside the navbar.
- **Bilingual Support (English & Tamil)** — One-click language switcher across the app (`EN` / `தமிழ்`).
- **Admin Dashboard** — Role-based console to manage users, legal terms, educational guides, and quiz questions.
- **Indian Legal Updates & Government Resources** — Key Indian legal frameworks (DPDP Act, CCPA Dark Patterns, CPA 2019, RBI liability rules) and official portals (`cybercrime.gov.in`, `consumerhelpline.gov.in`, `edaakhil.nic.in`, `rbi.org.in`, `cert-in.org.in`, `meity.gov.in`) plus helplines (`1930` / `1915`).

## Endurance & Reliability
- **Graceful Offline & Fallback Support** — Built-in service worker (`sw.js`) caches the app shell for fast loading and offline access. Core features (Flashcards, Personal Notes, Bookmarks, and AI Assistant) gracefully fall back to local data/storage when offline or when optional external APIs (like `GEMINI_API_KEY`) are not configured.
- **Security Hardening** — Custom security headers (`nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`), recursive NoSQL-injection input sanitization, sliding-window API rate limiting (`180 req/min` general, `30 req/min` auth), bcrypt password hashing (cost `12`), and role-based access control (`requireRole('admin')`).
- **Cross-Platform Durability** — Single codebase optimized for **Windows/macOS desktop browsers**, **iPhone (Safari PWA — Add to Home Screen)**, and **Android (installable `TERMWISE-debug.apk` built with Capacitor & Gradle)**.
- **Automatic Database Seeding & Health Monitoring** — Express server automatically seeds legal terms, rights guides, and quiz questions on first MongoDB connection and exposes `GET /api/health` for uptime checks.

## Local Development
```powershell
# Backend
cd server
npm.cmd install
npm.cmd run seed
npm.cmd run dev

# Frontend (new terminal)
cd client
npm.cmd install
npm.cmd run dev
```

## Production Deployment
1. **Database (MongoDB Atlas)** — Set `MONGODB_URI` in `server/.env`.
2. **Backend (Render / Railway)** — Deploy `server/` with `PORT`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and optional `GEMINI_API_KEY` (`npm start`).
3. **Frontend (Vercel / Netlify)** — Deploy `client/` with root directory `client`, build command `npm run build`, output directory `dist`, and `VITE_API_URL=https://<your-backend-url>/api`.
