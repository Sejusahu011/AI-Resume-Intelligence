# AI Resume Analyzer — LLM + NLP + Zero-Code

<div align="center">
  <h3>🚀 Enterprise-Grade AI Resume Optimizer</h3>
  <p>Next.js 15 · Google Gemini API · Firebase · scikit-learn · spaCy · TF-IDF</p>
  <a href="http://localhost:3000">Demo</a> · <a href="#setup">Setup Guide</a> · <a href="#architecture">Architecture</a>
</div>

---

## ✨ Key Features

| Module | Description |
|--------|-------------|
| **ATS Score Engine (0–100)** | TF-IDF keyword matching, section completeness, action verb detection, readability |
| **Company Match Matrix** | Keyword alignment for Google, Microsoft, Amazon, Meta, TCS, Infosys, Accenture |
| **Google Gemini AI Rewriter** | Transform bullet points using Google's XYZ formula with measurable outcomes |
| **Best-Fit Role Predictor** | scikit-learn cosine similarity classifier predicting top 3 best-fit job roles |
| **NLP Skill Extractor** | spaCy NER + 500+ tech & soft skills taxonomy for automated skill mapping |
| **Resume History & Comparison** | Firebase Firestore version control with score trend tracking |

---

## 🏗️ Architecture Overview

```
User
 │
 ▼
Next.js 15 App Router (Single Codebase)
 │
 ├── /upload       →  PDF/DOCX Parser (lib/parser.ts)
 ├── /analyze      →  NLP Pipeline + spaCy Skill Extractor
 ├── /ats-score    →  TF-IDF Keyword Score + Format Score
 ├── /company-score → Company Keyword Matrix (7 companies)
 ├── /recommendation → Cosine Similarity Role Classifier
 ├── /ai           →  Google Gemini 1.5 Flash API
 └── /history      →  Firebase Firestore / localStorage
```

---

## 🛠️ Tech Stack

### Frontend + Backend (Single Codebase)
- **Next.js 15** (App Router) — Full-stack framework
- **React 19** — UI Development
- **TypeScript** — Type safety
- **Tailwind CSS** — Dark glassmorphism styling
- **Framer Motion** — Animations (imported where needed)
- **Recharts** — Score charts and visualizations

### Google Technologies
- **Google Gemini 1.5 Flash API** — AI Resume feedback and bullet rewriting
- **Firebase Authentication** — Google Sign-In + Email Login
- **Cloud Firestore** — User profiles and analysis history
- **Firebase Storage** — PDF/DOCX file uploads

### NLP & Machine Learning (Python Services)
- **scikit-learn** — TF-IDF, Cosine Similarity, Logistic Regression
- **spaCy** — Named Entity Recognition, Skill Extraction
- **NLTK** — Stopword removal, tokenization, lemmatization
- **PyPDF2 / pdfplumber** — PDF text extraction
- **python-docx** — DOCX parsing

---

## 🚀 Quick Start (Zero-Code Mode)

No API keys required. The app runs fully with built-in intelligent fallbacks.

```bash
# Clone / Navigate to project directory
cd ai-resume-analyzer

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — instantly test with built-in sample resumes.

---

## ⚙️ Setup with Live Credentials

1. Copy the example environment file:
```bash
cp .env.local.example .env.local
```

2. Fill in your credentials:
```env
# Google Gemini API (from https://aistudio.google.com/app/apikey)
GEMINI_API_KEY=AIzaSy...

# Firebase (from Firebase Console > Project Settings > Web App)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
```

3. Start the server:
```bash
npm run dev
```

---

## 🐍 Python NLP Services Setup (Optional)

```bash
# Install Python dependencies
pip install -r requirements.txt

# Download spaCy English model
python -m spacy download en_core_web_sm

# Run NLP pipeline test
python services/nlp.py

# Run TF-IDF similarity test
python services/tfidf.py

# Run role classifier test
python services/classifier.py
```

---

## 📁 Project Structure

```
ai-resume-analyzer/
├── app/                          # Next.js 15 App Router
│   ├── api/                      # Backend API Routes
│   │   ├── upload/route.ts       # PDF/DOCX Parser API
│   │   ├── analyze/route.ts      # NLP Analysis API
│   │   ├── ats-score/route.ts    # ATS Score Calculation
│   │   ├── company-score/route.ts # Company Match Matrix
│   │   ├── recommendation/route.ts # Role Predictor
│   │   ├── history/route.ts      # Firestore History
│   │   ├── auth/route.ts         # Firebase Auth Proxy
│   │   └── ai/route.ts           # Gemini AI API
│   ├── analysis/                 # Analysis Dashboard
│   ├── dashboard/                # Candidate Dashboard
│   ├── upload/                   # Resume Upload
│   ├── history/                  # Analysis History
│   ├── login/                    # Authentication
│   ├── signup/                   # Registration
│   ├── profile/                  # User Profile
│   └── settings/                 # API Key Settings
├── components/                   # Shared UI Components
│   ├── navbar.tsx
│   └── footer.tsx
├── lib/                          # Core Logic Libraries
│   ├── firebase.ts               # Firebase SDK
│   ├── gemini.ts                 # Gemini AI Client
│   ├── ats.ts                    # ATS Scoring Engine
│   ├── parser.ts                 # Document Parser
│   ├── nlp-engine.ts             # NLP + ML Engine
│   └── utils.ts                  # Utilities
├── hooks/                        # React Custom Hooks
│   ├── useAuth.ts
│   └── useResumeStore.ts
├── services/                     # Python NLP Scripts
│   ├── nlp.py                    # Text Processing Pipeline
│   ├── classifier.py             # Role Classifier
│   ├── tfidf.py                  # TF-IDF Vectorizer
│   └── skills.py                 # Skill Extractor
├── types/                        # TypeScript Definitions
│   └── index.ts
├── middleware.ts                 # Route Protection
├── requirements.txt              # Python Dependencies
└── .env.local.example            # Environment Template
```

---

## 📊 ATS Score Calculation

The ATS Score (0–100) is a weighted composite of:

| Component | Weight | Description |
|-----------|--------|-------------|
| Keyword Density | 35% | TF-IDF match against target role keywords |
| Section Formatting | 25% | Contact, Summary, Experience, Skills, Education, Projects |
| Action & Metric Impact | 25% | Action verb count × 6 + Quantifiable metrics × 12 |
| Readability | 15% | Word count density (250–750 words = optimal) |

---

## 🏢 Supported Target Companies

Google · Microsoft · Amazon · Meta · TCS · Infosys · Accenture

---

## 📜 License

MIT License — Free to use for personal and commercial projects.
