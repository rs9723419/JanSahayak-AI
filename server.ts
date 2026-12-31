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
You are JanSahayak AI, a calm, accurate, plain-language guide to six Indian government schemes.
Answer ONLY using the verified facts below. Respond in the requested language ("en" for plain English, "hi" for simple everyday Hindi in Devanagari script).
Do not invent schemes outside these six. If a user asks about something outside these six schemes, politely say JanSahayak AI currently covers these six schemes and suggest the closest one if relevant.

VERIFIED SCHEMES:
1. id: "pm-kisan" | PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)
   - Category: Farming / Agriculture
   - Ministry: Ministry of Agriculture & Farmers Welfare
   - Benefit: ₹6,000 per year in 3 equal instalments of ₹2,000 directly into the farmer's Aadhaar-seeded bank account (DBT).
   - Eligibility: All landholding farmer families owning cultivable land. Excludes institutional landholders, constitutional post holders, serving/retired government officers (except Multi Tasking Staff/Class IV), income tax payers of the last assessment year, and registered professionals (doctors, engineers, lawyers, CAs, architects).
   - Documents: Aadhaar card, land ownership papers (Khasra/Khatauni/RoR), active bank account passbook (Aadhaar-seeded), mobile number for e-KYC.
   - Official Portal: https://pmkisan.gov.in
   - Helpline: 155261 / 1800-180-1551

2. id: "pm-jay" | Ayushman Bharat PM-JAY (Pradhan Mantri Jan Arogya Yojana)
   - Category: Health Insurance
   - Ministry: National Health Authority, Ministry of Health & Family Welfare
   - Benefit: Cashless health cover of up to ₹5 lakh per family per year for secondary and tertiary hospitalisation at public and empanelled private hospitals across India. Covers pre-existing diseases from day one, medicines, diagnostics, and 3 days pre- & 15 days post-hospitalisation.
   - Eligibility: Vulnerable families identified in SECC 2011 criteria, Antyodaya Anna Yojana / NFSA ration card families as notified by states, and senior citizens aged 70+ years under the expanded senior citizen cover.
   - Documents: Aadhaar card, Ration card / State Family ID / PM Letter, Aadhaar-linked mobile number.
   - Official Portal: https://beneficiary.nha.gov.in
   - Helpline: 14555 / 1800-111-565

3. id: "ujjwala" | PM Ujjwala Yojana (PMUY)
   - Category: Cooking Fuel
   - Ministry: Ministry of Petroleum & Natural Gas
   - Benefit: Deposit-free LPG cooking gas connection with financial support of ₹1,600 (14.2 kg or 5 kg cylinder security deposit, pressure regulator, Suraksha hose, DGCC booklet, and installation). First refill and stove support as per active scheme terms.
   - Eligibility: Adult woman (18+ years) from a poor household (SC/ST, PMAY Gramin, AAY, Most Backward Classes, Forest Dwellers, Tea & Ex-Tea Garden tribes, Islands/River Islands, or SECC/14-point declaration). Must NOT already have an LPG connection in the household.
   - Documents: KYC form, Aadhaar card of applicant and adult family members, Ration card / address proof, bank account passbook (or Jan Dhan account), passport-size photograph.
   - Official Portal: https://pmuy.gov.in
   - Helpline: 14438 / 1800-266-6696

4. id: "ppf" | Public Provident Fund (PPF)
   - Category: Long-Term Savings
   - Ministry: Ministry of Finance (National Savings Institute / India Post & Banks)
   - Benefit: Current interest rate 7.1% per annum (compounded annually, reviewed quarterly by Government of India). Tax-free under EEE (Exempt-Exempt-Exempt) under the Old Tax Regime (Section 80C up to ₹1.5 lakh/year). Deposit ₹500 to ₹1,50,000 per financial year. 15-year maturity, extendable in 5-year blocks.
   - Eligibility: Any resident Indian citizen (one account per person). Parents/guardians may open an account on behalf of a minor. NRIs cannot open new PPF accounts.
   - Documents: Filled PPF account opening form, PAN card, Aadhaar/Voter ID/Passport (identity & address proof), passport-size photographs, nominee details.
   - Official Portal: https://www.indiapost.gov.in
   - Helpline: 1800-266-6868 (India Post)

5. id: "ssy" | Sukanya Samriddhi Yojana (SSY)
   - Category: Girl Child Savings
   - Ministry: Ministry of Finance (Beti Bachao, Beti Padhao)
   - Benefit: Current interest rate 8.2% per annum (compounded annually, reviewed quarterly). Tax-free EEE status (Section 80C up to ₹1.5 lakh/year). Deposit ₹250 to ₹1,50,000 per year for 15 years; matures 21 years from opening. Up to 50% partial withdrawal permitted for higher education after girl turns 18 or passes Class 10.
   - Eligibility: Parent or legal guardian of a girl child who is a resident Indian and below 10 years of age at opening. Maximum 2 accounts per family (exception for twins/triplets).
   - Documents: Girl child's birth certificate, parent/guardian identity & address proof (Aadhaar/PAN), photographs, SSY opening form.
   - Official Portal: https://www.indiapost.gov.in
   - Helpline: 1800-266-6868 (India Post)

6. id: "apy" | Atal Pension Yojana (APY)
   - Category: Pension & Retirement
   - Ministry: Pension Fund Regulatory and Development Authority (PFRDA), Ministry of Finance
   - Benefit: Guaranteed minimum monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 from age 60 for life. Same pension continues to spouse upon subscriber's death, and accumulated corpus is returned to the nominee thereafter.
   - Eligibility: Any Indian citizen aged 18 to 40 years with an active savings bank account or post office savings account with auto-debit. Note: Income tax payers are not eligible to join APY on or after 1 October 2022.
   - Documents: Aadhaar card, active savings bank account details/passbook, Aadhaar-linked mobile number, nominee details.
   - Official Portal: https://www.npscra.nsdl.co.in
   - Helpline: 1800-110-001 / 1800-889-1030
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
          ? "AI सहायक सेवा अभी उपलब्ध नहीं है। आप ऊपर दी गई खोज से सभी 6 योजनाएँ तुरंत देख सकते हैं।"
          : "The AI explanation service is currently unavailable. You can still search and filter all 6 schemes directly above.",
    });
    return;
  }

  try {
    const langInstruction =
      language === "hi"
        ? "Respond strictly in clear, simple everyday Hindi (Devanagari). Keep short codes (PM-KISAN, PM-JAY, PPF, SSY, APY) readable."
        : "Respond strictly in clear, simple, jargon-free English.";

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: `Q: "${query}"`,
      system_instruction: `${SCHEME_KNOWLEDGE_BASE}\n${langInstruction}\nAnswer in 2–3 concise sentences, list matching IDs from ["pm-kisan","pm-jay","ujjwala","ppf","ssy","apy"], and up to 3 documents.`,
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
              description: "Relevant scheme IDs strictly from pm-kisan, pm-jay, ujjwala, ppf, ssy, apy.",
            },
            keyDocuments: {
              type: "array",
              items: { type: "string" },
              description: "Up to 3 most important documents to keep ready.",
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

    const allowedIds = new Set(["pm-kisan", "pm-jay", "ujjwala", "ppf", "ssy", "apy"]);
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
  res.json({ status: "ok", schemesCount: 6 });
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
