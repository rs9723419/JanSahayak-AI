<div align="center">

<img src="./public/logo.svg" alt="JanSahayak AI Logo" width="110" height="110" />

# JanSahayak AI

### Simple Bilingual Guide to Indian Government Schemes

**Type or speak a keyword in English or Hindi to discover what a scheme offers, who it is for, and which documents to keep ready.**

<br />

<!-- Top Project Status & Tech Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/React-19-102A54?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/Express-4.21-18181B?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Google_Gemini-API-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini API" />
</p>

<!-- Civic & Language Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/Languages-English%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%82%E0%A4%A6%E0%A5%80-E06D14?style=flat-square" alt="English and Hindi" />
  <img src="https://img.shields.io/badge/Schemes_Covered-6_Verified-166534?style=flat-square" alt="6 Verified Schemes" />
  <img src="https://img.shields.io/badge/Voice_Search-Web_Speech_API-102A54?style=flat-square" alt="Voice Search" />
  <img src="https://img.shields.io/badge/License-Apache_2.0-52525B?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/Maintained_by-devankit624-0B1E3D?style=flat-square&logo=github" alt="Maintained by devankit624" />
</p>

<p align="center">
  <a href="#-about-jansahayak-ai">About</a> •
  <a href="#-schemes-covered">Schemes</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-api-reference">API</a> •
  <a href="#-developer">Developer</a>
</p>

---

</div>

## ✨ About JanSahayak AI

Official government scheme information is often spread across multiple portals, PDFs, and formal circulars that are hard to read quickly. **JanSahayak AI** brings six essential Indian welfare, savings, health, and pension schemes into one calm, accessible bilingual web guide.

Whether you prefer **typing or speaking** in **English or Hindi** (or Hinglish keywords like `kheti`, `ilaj`, `gas`, `beti`, `pension`), JanSahayak AI instantly highlights matching schemes, explains benefits in plain words, provides an interactive **document readiness checklist**, and links directly to verified `.gov.in` portals and toll-free helplines.

---

## 🏛️ Schemes Covered

<div align="center">

| Emblem | Scheme | Sector | Headline Benefit | Official Portal | Toll-Free Helpline |
| :---: | :--- | :--- | :--- | :--- | :---: |
| 🌾 | **PM-KISAN** *(Pradhan Mantri Kisan Samman Nidhi)* | Farming | **₹6,000 / year** (3 × ₹2,000 DBT) | [pmkisan.gov.in](https://pmkisan.gov.in) | `155261` / `1800-180-1551` |
| 🏥 | **Ayushman Bharat PM-JAY** | Health | **₹5 Lakh / year** cashless cover | [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in) | `14555` / `1800-111-565` |
| 🔥 | **PM Ujjwala Yojana (PMUY)** | Cooking Fuel | **Free LPG connection** (₹1,600 support) | [pmuy.gov.in](https://pmuy.gov.in) | `14438` / `1800-266-6696` |
| 🏦 | **Public Provident Fund (PPF)** | Long-Term Savings | **7.1% p.a.** EEE tax-free | [indiapost.gov.in](https://www.indiapost.gov.in) | `1800-266-6868` |
| 🌸 | **Sukanya Samriddhi Yojana (SSY)** | Girl Child Savings | **8.2% p.a.** EEE tax-free | [indiapost.gov.in](https://www.indiapost.gov.in) | `1800-266-6868` |
| 🛡️ | **Atal Pension Yojana (APY)** | Pension | **₹1,000–₹5,000 / month** at age 60 | [npscra.nsdl.co.in](https://www.npscra.nsdl.co.in) | `1800-110-001` |

</div>

> **Portal Directory Integration:** Quick-launch civic marks for **India.gov.in**, **myScheme**, **PM-KISAN**, **NHA · PM-JAY**, **India Post**, and **PFRDA · APY**.

---

## 🚀 Key Features

| Feature | Description |
| :--- | :--- |
| **Bilingual Switch (EN / हिंदी)** | One-click translation across every heading, scheme card, benefit summary, eligibility rule, exclusion, document checklist, and calculator using `Noto Sans Devanagari`. |
| **Type or Speak Search** | Powered by the browser **Web Speech API** supporting both Indian English (`en-IN`) and Hindi (`hi-IN`), plus instant keyword matching across English, Hindi, and Hinglish. |
| **Grounded AI Assistant** | Optional **"Ask JanSahayak AI"** server-side guide using the **Gemini API** (`@google/genai` Interactions API) grounded strictly on the six verified schemes to answer natural-language questions. |
| **Interactive Document Checklists** | Tick off required documents (Aadhaar, Land Record, Ration Card, PAN, Birth Certificate, Passbook) with a live readiness bar and **print-friendly** view. |
| **Built-in Financial Estimators** | Interactive maturity calculators for **PPF** (15 years @ 7.1%) and **Sukanya Samriddhi** (21 years @ 8.2%), plus an official PFRDA **APY monthly contribution lookup** by age and pension slab. |
| **Side-by-Side Comparison** | Clean comparison matrix covering sector, key benefit, age/eligibility, and direct `.gov.in` portal links. |
| **One-Tap Helpline Directory** | Verified toll-free helpline numbers with instant copy-to-clipboard feedback. |
| **Dignified Civic Design** | Editorial paper canvas (`#FAF9F6`), Ashoka Navy (`#102A54`) accents, custom inline SVG ministry emblems, and bespoke documentary photography for all six schemes. |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U[Citizen Browser\nEnglish / हिंदी] -->|Type or Voice\nWeb Speech API| FE[React 19 + Vite UI\nTailwind CSS v4]
    FE -->|Instant Keyword\nFiltering| DATA[(Verified 6-Scheme\nLocal Dataset)]
    FE -->|POST /api/ask| API[Express 4 Server\nserver.ts]
    API -->|ai.interactions.create\ngemini-helium| GEM[Google Gemini API\nStructured JSON]
    GEM -->|Grounded Answer +\nScheme IDs + Docs| API
    API --> FE
```

### Project Structure

```text
jansahayak-ai/
├── public/
│   └── logo.svg                 # Custom JanSahayak AI civic emblem
├── src/
│   ├── assets/images/           # Documentary editorial photos (all 6 schemes)
│   ├── components/
│   │   ├── BenefitCalculator.tsx # PPF, SSY, and APY interactive estimators
│   │   ├── CivicEmblems.tsx      # Ashoka Chakra, civic seal & ministry SVG logos
│   │   ├── SchemeCard.tsx        # Editorial scheme summary card
│   │   └── SchemeDetailModal.tsx # Monograph view + interactive checklist + print
│   ├── data/
│   │   ├── schemes.ts            # Verified bilingual data for all 6 schemes
│   │   └── translations.ts       # English & Hindi UI copy dictionary
│   ├── App.tsx                   # Main app shell, search, voice & comparison views
│   ├── index.css                 # Tailwind v4 theme tokens & typography rules
│   └── main.tsx                  # React entry point
├── server.ts                     # Express + Vite server with /api/ask endpoint
├── index.html                    # Fonts (Fraunces, Plus Jakarta Sans, Devanagari)
├── metadata.json                 # App metadata & microphone permission
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

<p align="left">
  <img src="https://img.shields.io/badge/Frontend-React_19-102A54?style=flat-square&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Styling-Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Icons-Lucide_React-18181B?style=flat-square" />
  <img src="https://img.shields.io/badge/Fonts-Fraunces%20%7C%20Plus%20Jakarta%20Sans%20%7C%20Noto%20Devanagari-C25E00?style=flat-square" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-166534?style=flat-square&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/AI_SDK-%40google%2Fgenai-4285F4?style=flat-square&logo=google&logoColor=white" />
</p>

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** `>= 20.x` (Node 22+ recommended for native `node server.ts`)
- **npm** `>= 10.x`
- A **Gemini API Key** (optional for browsing/searching; required for the `/api/ask` AI assistant feature)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/devankit624/jansahayak-ai.git
cd jansahayak-ai

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Add your GEMINI_API_KEY inside .env

# 4. Run development server (Express + Vite on http://localhost:3000)
npm run dev
```

### Production Build

```bash
npm run build
NODE_ENV=production npm start
```

---

## 🔌 API Reference

### `POST /api/ask`

Returns a concise, plain-language explanation grounded strictly in the six verified schemes.

**Request Body:**

```json
{
  "query": "I have a 6 year old daughter, which savings scheme is best?",
  "language": "en"
}
```

**Response (`200 OK`):**

```json
{
  "answer": "Sukanya Samriddhi Yojana (SSY) is designed specifically for a girl child under 10 years of age. It currently offers 8.2% p.a. compounded annually with tax-free returns and allows up to 50% withdrawal for higher education at age 18.",
  "matchedSchemeIds": ["ssy", "ppf"],
  "keyDocuments": [
    "Girl Child's Birth Certificate",
    "Parent / Guardian Aadhaar & PAN",
    "SSY Opening Form & Photographs"
  ]
}
```

### `GET /api/health`

Simple service check returning `{ "status": "ok", "schemesCount": 6 }`.

---

## 🗺️ Roadmap

- [x] Bilingual English & Hindi interface
- [x] Voice keyword search (`en-IN` & `hi-IN`)
- [x] Six verified central schemes with interactive document checklists
- [x] PPF, SSY, and APY benefit calculators
- [x] Server-side grounded Gemini assistant (`/api/ask`)
- [ ] Add regional language packs (Marathi, Bengali, Tamil, Telugu)
- [ ] Expand coverage to housing (PMAY), business loans (Mudra), and insurance (PMJJBY / PMSBY)
- [ ] Offline-first PWA support for low-connectivity rural areas

---

## ⚖️ Disclaimer

**JanSahayak AI** is an independent citizen information project built to simplify public welfare documentation. It is **not** an official Government of India website or ministry portal. Always verify the latest interest rates, eligibility criteria, deadlines, and application steps directly on the linked official `.gov.in` portals before applying.

---

## 👨‍💻 Developer

<div align="center">

**Developed & managed by [Ankit Singh (`devankit624`)](https://github.com/devankit624)**

<p align="center">
  <a href="https://github.com/devankit624">
    <img src="https://img.shields.io/badge/GitHub-devankit624-18181B?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
</p>

<sub>Built with care for citizens across India · Licensed under Apache 2.0</sub>

</div>
