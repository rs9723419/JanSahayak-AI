import express from "express";
import type { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

const SCHEME_KNOWLEDGE_BASE = `
You are JanSahayak AI, a calm, accurate, plain-language guide to 24 verified Indian government schemes and 49 citizen/internship/job portals.
Answer ONLY using the verified facts below. Respond in the requested language ("en" for plain English, "hi" for simple everyday Hindi in Devanagari script).
Also note key citizen portals when relevant (UMANG: web.umang.gov.in, myScheme: myscheme.gov.in, DigiLocker: digilocker.gov.in, India.gov.in, PM Internship: pminternship.mca.gov.in, AICTE Internship: internship.aicte-india.org, NATS: nats.education.gov.in, Apprenticeship India: apprenticeshipindia.gov.in, Digital India Intern: intern.meity.gov.in, NITI Aayog: niti.gov.in, MY Bharat: mybharat.gov.in, Sarkari Result: sarkariresult.com [independent job-alert aggregator — verify final forms on .gov.in], SSC: ssc.gov.in, UPSC: upsc.gov.in, NCS: ncs.gov.in, EPFO: epfindia.gov.in, JanSamarth: jansamarth.in, myAadhaar: myaadhaar.uidai.gov.in, Passport Seva: passportindia.gov.in, Parivahan: parivahan.gov.in).

VERIFIED 24 SCHEMES:
1. id: "pm-kisan" | PM-KISAN — ₹6,000/year (3 × ₹2,000 DBT) for landholding farmer families. Portal: pmkisan.gov.in | Helpline: 155261 / 1800-180-1551.
2. id: "pm-jay" | Ayushman Bharat PM-JAY — Up to ₹5 lakh/year cashless hospital cover per family + 70+ senior citizens. Portal: beneficiary.nha.gov.in | Helpline: 14555 / 1800-111-565.
3. id: "ujjwala" | PM Ujjwala Yojana (PMUY) — Deposit-free LPG connection with ₹1,600 support for adult women from eligible poor households. Portal: pmuy.gov.in | Helpline: 14438 / 1800-266-6696.
4. id: "ppf" | Public Provident Fund (PPF) — 7.1% p.a. EEE tax-free savings, ₹500–₹1.5L/year, 15-year maturity. Portal: indiapost.gov.in | Helpline: 1800-266-6868.
5. id: "ssy" | Sukanya Samriddhi Yojana (SSY) — 8.2% p.a. EEE tax-free girl child savings (under age 10), 21-year maturity. Portal: indiapost.gov.in | Helpline: 1800-266-6868.
6. id: "apy" | Atal Pension Yojana (APY) — Guaranteed ₹1,000–₹5,000/month pension from age 60 (join age 18–40; non-taxpayers). Portal: npscra.nsdl.co.in | Helpline: 1800-110-001.
7. id: "pm-surya-ghar" | PM Surya Ghar: Muft Bijli Yojana — Rooftop solar subsidy: ₹30k (1kW), ₹60k (2kW), ₹78k max (3kW+), up to 300 free units/month. Portal: pmsuryaghar.gov.in | Helpline: 15555.
8. id: "pm-vishwakarma" | PM Vishwakarma — Support for 18 traditional artisan trades: ₹500/day stipend, ₹15k toolkit, up to ₹3L collateral-free loan (₹1L + ₹2L) @ 5%. Portal: pmvishwakarma.gov.in | Helpline: 1800-267-7777 / 17923.
9. id: "pmay" | PMAY-U 2.0 (Housing for All) — Up to ₹2.5L assistance for pucca house (EWS ≤₹3L, LIG ₹3–6L, MIG ₹6–9L). Portal: pmaymis.gov.in.
10. id: "pm-mudra" | PM Mudra Yojana (PMMY) — Collateral-free business loans: Shishu ≤₹50k, Kishore ₹50k–₹5L, Tarun ₹5L–₹10L, Tarun Plus ≤₹20L. Portal: jansamarth.in.
11. id: "pm-svanidhi" | PM SVANidhi — Micro-credit for street vendors: ₹10k / ₹20k / ₹50k with 7% interest subsidy. Portal: pmsvanidhi.mohua.gov.in | Helpline: 1800-111-979.
12. id: "pmfby" | PM Fasal Bima Yojana (PMFBY) — Crop insurance: 2% Kharif, 1.5% Rabi, 5% commercial/horticultural crops. Portal: pmfby.gov.in | Helpline: 14447.
13. id: "kcc" | Kisan Credit Card (KCC) — Crop/working capital loan up to ₹3L @ 4% effective interest with prompt repayment. Portal: fasalrin.gov.in | Helpline: 1800-180-1551.
14. id: "pmjjby" | PM Jeevan Jyoti Bima Yojana (PMJJBY) — ₹2L life insurance cover @ ₹436/year (ages 18–50). Portal: jansuraksha.gov.in.
15. id: "pmsby" | PM Suraksha Bima Yojana (PMSBY) — ₹2L accidental death/total disability cover @ ₹20/year (ages 18–70). Portal: jansuraksha.gov.in.
16. id: "pmmvy" | PM Matru Vandana Yojana (PMMVY) — Maternity cash benefit: ₹5,000 for 1st child, ₹6,000 for 2nd girl child. Portal: pmmvy.wcd.gov.in | Helpline: 1515.
17. id: "e-shram" | e-Shram — National database for unorganised workers (ages 16–59), 12-digit UAN card. Portal: eshram.gov.in | Helpline: 14434.
18. id: "pmjdy" | PM Jan Dhan Yojana (PMJDY) — Zero-balance bank account, RuPay debit card, up to ₹10,000 overdraft. Portal: pmjdy.gov.in.
19. id: "nsp" | National Scholarship Portal (NSP) — One-stop central/state scholarships using OTR ID. Portal: scholarships.gov.in | Helpline: 0120-6619540.
20. id: "pm-vidyalaxmi" | PM Vidyalaxmi — Collateral-free education loans + 3% interest subvention up to ₹10L for QHEIs. Portal: pmvidyalaxmi.co.in | Helpline: 1800-1031.
21. id: "skill-india" | Skill India Digital Hub — Free government skill courses, certifications, apprenticeships. Portal: skillindiadigital.gov.in | Helpline: 88000-55555.
22. id: "stand-up-india" | Stand-Up India — ₹10L to ₹1Cr bank loans for SC/ST & women greenfield enterprises. Portal: standupmitra.in | Helpline: 022-67001526.
23. id: "pm-internship" | PM Internship Scheme (PMIS) — ₹9,000/month DBT stipend (₹8,100 govt + ₹900 company CSR; revised from ₹5,000 pilot) + ₹6,000 joining grant + insurance for youth aged 18–25 not in full-time job/study (family income ≤₹8L). Portal: pminternship.mca.gov.in | Helpline: 1800-11-6090.
24. id: "nats" | NATS 2.0 & Apprenticeship India (NAPS) — Paid 6–12 month industrial/PSU apprenticeship with DBT stipend share and Certificate of Proficiency for graduates, diploma holders, and ITI youth. Portals: nats.education.gov.in / apprenticeshipindia.gov.in | Toll-free: 1800-425-2239 / 1800-222-060.
`;

interface AskRequestBody {
  query?: string;
  language?: "en" | "hi";
}

interface AskCacheEntry {
  answer: string;
  matchedSchemeIds: string[];
  keyDocuments: string[];
  createdAt: number;
}

const ASK_CACHE_MAX = 100;
const ASK_CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours
const askCache = new Map<string, AskCacheEntry>();

function getCachedAnswer(key: string): AskCacheEntry | null {
  const hit = askCache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.createdAt > ASK_CACHE_TTL_MS) {
    askCache.delete(key);
    return null;
  }
  return hit;
}

function setCachedAnswer(key: string, entry: AskCacheEntry): void {
  if (askCache.size >= ASK_CACHE_MAX) {
    const oldestKey = askCache.keys().next().value;
    if (oldestKey) askCache.delete(oldestKey);
  }
  askCache.set(key, entry);
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

const app = express();
app.use(express.json({ limit: "32kb" }));

app.post("/api/ask", async (req: Request, res: Response): Promise<void> => {
  const body = (req.body || {}) as AskRequestBody;
  const query = typeof body.query === "string" ? body.query.trim() : "";
  const language = body.language === "hi" ? "hi" : "en";

  if (!query || query.length < 2) {
    res.status(400).json({
      error:
        language === "hi"
          ? "कृपया अपना प्रश्न या कीवर्ड लिखें।"
          : "Please enter a question or keyword.",
    });
    return;
  }

  if (query.length > 350) {
    res.status(400).json({
      error:
        language === "hi"
          ? "कृपया प्रश्न 350 अक्षरों से छोटा रखें।"
          : "Please keep your question under 350 characters.",
    });
    return;
  }

  const cacheKey = `${language}:${query.toLowerCase().replace(/\s+/g, " ")}`;
  const cached = getCachedAnswer(cacheKey);
  if (cached) {
    res.json({
      answer: cached.answer,
      matchedSchemeIds: cached.matchedSchemeIds,
      keyDocuments: cached.keyDocuments,
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        language === "hi"
          ? "ऑनलाइन AI सेवा अभी उपलब्ध नहीं है। आप ऊपर दी गई खोज से सभी 24 योजनाएँ और 49 पोर्टल तुरंत देख सकते हैं।"
          : "The online AI explanation service is currently unavailable. You can still use the instant offline assistant and search all 24 schemes and 49 portals above.",
    });
    return;
  }

  try {
    const langInstruction =
      language === "hi"
        ? "Respond strictly in clear, simple everyday Hindi (Devanagari). Keep short codes (PM-KISAN, PM-JAY, PPF, SSY, APY) readable."
        : "Respond strictly in clear, simple, jargon-free English.";

    const allowedList = [
      "pm-kisan",
      "pm-jay",
      "ujjwala",
      "ppf",
      "ssy",
      "apy",
      "pm-surya-ghar",
      "pm-vishwakarma",
      "pmay",
      "pm-mudra",
      "pm-svanidhi",
      "pmfby",
      "kcc",
      "pmjjby",
      "pmsby",
      "pmmvy",
      "e-shram",
      "pmjdy",
      "nsp",
      "pm-vidyalaxmi",
      "skill-india",
      "stand-up-india",
      "pm-internship",
      "nats",
    ];

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: `Q: "${query}"`,
      system_instruction: `${SCHEME_KNOWLEDGE_BASE}\n${langInstruction}\nAnswer in 2–3 concise sentences, list matching IDs strictly from ${JSON.stringify(allowedList)}, and up to 4 documents.`,
      generation_config: {
        thinking_level: "minimal",
      },
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            answer: {
              type: "string",
              description: "Concise 2-3 sentence explanation tailored to the citizen's question.",
            },
            matchedSchemeIds: {
              type: "array",
              items: { type: "string" },
              description: "Relevant scheme IDs strictly from the 24 listed scheme IDs.",
            },
            keyDocuments: {
              type: "array",
              items: { type: "string" },
              description: "Up to 4 most important documents to keep ready.",
            },
          },
          required: ["answer", "matchedSchemeIds", "keyDocuments"],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({
        error:
          language === "hi"
            ? "उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।"
            : "Could not generate an explanation. Please try again.",
      });
      return;
    }

    const parsed = JSON.parse(rawText) as {
      answer: string;
      matchedSchemeIds?: string[];
      keyDocuments?: string[];
    };

    const allowedIds = new Set(allowedList);
    const matchedSchemeIds = Array.isArray(parsed.matchedSchemeIds)
      ? parsed.matchedSchemeIds.filter((id) => typeof id === "string" && allowedIds.has(id))
      : [];
    const keyDocuments = Array.isArray(parsed.keyDocuments)
      ? parsed.keyDocuments.filter((d) => typeof d === "string").slice(0, 4)
      : [];

    setCachedAnswer(cacheKey, {
      answer: parsed.answer,
      matchedSchemeIds,
      keyDocuments,
      createdAt: Date.now(),
    });

    res.json({
      answer: parsed.answer,
      matchedSchemeIds,
      keyDocuments,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[JanSahayak /api/ask error]:", message);
    res.status(500).json({
      error:
        language === "hi"
          ? "AI सहायक से जुड़ने में समस्या आई। कृपया थोड़ी देर बाद प्रयास करें।"
          : "Unable to reach the assistant right now. Please try again in a moment.",
    });
  }
});

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", schemesCount: 24, portalsCount: 49 });
});

async function startServer(): Promise<void> {
  if (!isProduction) {
    const { createServer } = await import("vite");
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Application build not found.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JanSahayak AI server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
