import { GoogleGenAI } from "@google/genai";

interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

interface AskRequestBody {
  query?: string;
  language?: "en" | "hi";
}

const ALLOWED_IDS = [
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

export default async function handler(req: VercelReq, res: VercelRes): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  let body: AskRequestBody = {};
  if (typeof req.body === "string") {
    try {
      body = JSON.parse(req.body) as AskRequestBody;
    } catch {
      res.status(400).json({ error: "Invalid JSON request body." });
      return;
    }
  } else if (req.body && typeof req.body === "object") {
    body = req.body as AskRequestBody;
  }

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

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    res.status(503).json({
      error:
        language === "hi"
          ? "ऑनलाइन AI सेवा अभी उपलब्ध नहीं है। आप ऊपर दी गई खोज से सभी 24 योजनाएँ और 49 पोर्टल तुरंत देख सकते हैं।"
          : "The online AI explanation service is currently unavailable. Add GEMINI_API_KEY in Vercel Environment Variables to enable online replies. Your instant offline assistant still works.",
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const langInstruction =
      language === "hi"
        ? "Respond strictly in clear, simple everyday Hindi (Devanagari). Keep short codes (PM-KISAN, PM-JAY, PPF, SSY, APY, PMIS, NATS) readable."
        : "Respond strictly in clear, simple, jargon-free English.";

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: `Q: "${query}"`,
      system_instruction: `${SCHEME_KNOWLEDGE_BASE}\n${langInstruction}\nAnswer in 2–3 concise sentences, list matching IDs strictly from ${JSON.stringify(ALLOWED_IDS)}, and up to 4 documents.`,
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

    const allowedSet = new Set(ALLOWED_IDS);
    const matchedSchemeIds = Array.isArray(parsed.matchedSchemeIds)
      ? parsed.matchedSchemeIds.filter((id) => typeof id === "string" && allowedSet.has(id))
      : [];
    const keyDocuments = Array.isArray(parsed.keyDocuments)
      ? parsed.keyDocuments.filter((d) => typeof d === "string").slice(0, 4)
      : [];

    res.status(200).json({
      answer: parsed.answer,
      matchedSchemeIds,
      keyDocuments,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[JanSahayak Vercel /api/ask error]:", message);
    res.status(500).json({
      error:
        language === "hi"
          ? "AI सहायक से जुड़ने में समस्या आई। कृपया थोड़ी देर बाद प्रयास करें।"
          : "Unable to reach the assistant right now. Please try again in a moment.",
    });
  }
}
