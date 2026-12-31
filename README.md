# TERMWISE — Production Deployment Guide

TERMWISE is a full-stack legal awareness platform built with **React**, **Tailwind CSS**, **Node.js/Express**, and **MongoDB**.

## Architecture
- `server/` — Express REST API, Mongoose models, JWT auth, RBAC, security headers, rate limiting, Gemini AI assistant.
- `client/` — React 18 + Vite + Tailwind CSS responsive SPA (English & Tamil support).

## Included Features
- Premium **navy blue, white & gold** responsive legal-tech UI with smooth animations.
- Full-featured **Landing Page** (Hero, Features, Benefits, Learning Categories, FAQs, Get Started CTA).
- **Secure Authentication** (Register, Login, Logout, Forgot/Reset Password, Change Password, Profile Management).
- **Personalized Dashboard** (Learning Programs, Saved Notes, Quiz Scores, Recommendations).
- **Legal Library** (Terms & Conditions, Privacy Policies, Consumer Rights, Digital Payments, Cyber Laws).
- **Legal Notes** (Definitions, Explanations, Examples, Risks, Rights, Solutions).
- **Smart Search** (Autocomplete, Keyword Suggestions, Category Filters, Search History).
- **Terms & Clause Analyzer** + **Privacy Policy Analyzer** (AI risk scoring & plain-English explanations).
- **Quiz System** (Timer, instant results, explanations, score tracking).
- **Practice Activities**, **3D Flashcards**, **Case Studies**, **Progress Tracking** (charts & streaks).
- **Gemini AI Assistant Chatbot**, **Bookmarks Organizer**, **Private Personal Notes (autosave)**, **Notification Centre**.
- **English / Tamil Language Switcher**, **Admin Dashboard** (RBAC-protected), and **Indian Legal Updates & Government Resources**.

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
1. **Database (MongoDB Atlas)** — Create a cluster and copy the connection string into `MONGODB_URI`.
2. **Backend (Render / Railway)** — Deploy `server/` with environment variables:
   - `PORT=5000`
   - `MONGODB_URI=<your-atlas-uri>`
   - `JWT_SECRET=<strong-random-secret>`
   - `CLIENT_URL=<your-frontend-url>`
   - `GEMINI_API_KEY=<optional-gemini-key>`
   - Start command: `npm start`
3. **Frontend (Vercel / Netlify)** — Deploy `client/` with:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Env variable: `VITE_API_URL=https://<your-backend-url>/api`
