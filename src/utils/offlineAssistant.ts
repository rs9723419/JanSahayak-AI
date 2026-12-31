import { APY_CONTRIBUTION_TABLE } from "../data/schemes";
import { ALL_SCHEMES } from "../data/allSchemes";
import type { Language, SchemeId } from "../data/schemes";

export type ReplyTone = "english" | "hinglish" | "hindi";

export interface OfflineAiResult {
  answer: string;
  answerEnglish: string;
  answerHinglish: string;
  answerHindi: string;
  matchedSchemeIds: SchemeId[];
  keyDocuments: string[];
  quickTip: string;
  isOffline: true;
  responseTimeMs: number;
}

interface IntentRule {
  id: SchemeId;
  weight: number;
  patterns: RegExp[];
}

const INTENT_RULES: IntentRule[] = [
  {
    id: "pm-kisan",
    weight: 3,
    patterns: [
      /\b(kisan|kisani|farmer|farming|farm|crop|agri|agriculture|kheti|khet|zameen|jamin|land|patwari|khasra|khatauni|pm[-\s]?kisan|6000|2000|dbt|acre|hectare|bigha)\b/i,
      /(किसान|खेती|कृषि|जमीन|खेत|फसल|किस्त|बीज|खाद|पीएम[-\s]?किसान)/i,
    ],
  },
  {
    id: "pmfby",
    weight: 3.4,
    patterns: [
      /\b(fasal\s*bima|pmfby|crop\s*insurance|drought|flood|hailstorm|barish|nuksan|14447)\b/i,
      /(फसल\s*बीमा|सूखा|बाढ़|ओलावृष्टि|मुआवजा)/i,
    ],
  },
  {
    id: "kcc",
    weight: 3.4,
    patterns: [
      /\b(kcc|kisan\s*credit|farm\s*loan|agri\s*loan|kisan\s*rin|dairy\s*loan|4\s*percent|4%)\b/i,
      /(केसीसी|किसान\s*क्रेडिट|कृषि\s*लोन)/i,
    ],
  },
  {
    id: "pm-jay",
    weight: 3,
    patterns: [
      /\b(health|hospital|doctor|medical|dawa|dawai|ilaj|ilaaj|treatment|surgery|operation|bimari|ayushman|pm[-\s]?jay|pmjay|cashless|5\s*lakh|70\+|buzurg|bujurg)\b/i,
      /(स्वास्थ्य|अस्पताल|इलाज|आयुष्मान|दवा|डॉक्टर|ऑपरेशन|बीमारी|5\s*लाख)/i,
    ],
  },
  {
    id: "pmjjby",
    weight: 3.5,
    patterns: [
      /\b(pmjjby|jeevan\s*jyoti|life\s*insurance|term\s*insurance|436)\b/i,
      /(जीवन\s*ज्योति|जीवन\s*बीमा|436)/i,
    ],
  },
  {
    id: "pmsby",
    weight: 3.5,
    patterns: [
      /\b(pmsby|suraksha\s*bima|accident\s*insurance|20\s*r(s|upee)|durghatna)\b/i,
      /(सुरक्षा\s*बीमा|दुर्घटना\s*बीमा|20\s*रुप)/i,
    ],
  },
  {
    id: "pmmvy",
    weight: 3.5,
    patterns: [
      /\b(pmmvy|matru\s*vandana|pregnan(t|cy)|maternity|baby|new\s*mother|delivery|garbh|anganwadi)\b/i,
      /(मातृ\s*वंदना|गर्भवती|प्रसव|आंगनवाड़ी)/i,
    ],
  },
  {
    id: "ujjwala",
    weight: 3,
    patterns: [
      /\b(gas|lpg|cylinder|cooking|khana|rasoi|kitchen|stove|chulha|ujjwala|ujwala|pmuy|free\s*gas|muft\s*gas)\b/i,
      /(गैस|सिलेंडर|रसोई|उज्ज्वला|चूल्हा|मुफ्त\s*गैस)/i,
    ],
  },
  {
    id: "pm-surya-ghar",
    weight: 3.6,
    patterns: [
      /\b(solar|bijli|electricity|muft\s*bijli|surya\s*ghar|rooftop|300\s*unit|78000|78,000|panel|light\s*bill)\b/i,
      /(सोलर|बिजली|मुफ्त\s*बिजली|सूर्य\s*घर|300\s*यूनिट)/i,
    ],
  },
  {
    id: "pmay",
    weight: 3.5,
    patterns: [
      /\b(awas|pmay|house|home|ghar|makan|housing|flat|pucca|home\s*loan|2\.5\s*lakh)\b/i,
      /(आवास|घर|मकान|पक्का\s*मकान)/i,
    ],
  },
  {
    id: "pm-vishwakarma",
    weight: 3.6,
    patterns: [
      /\b(vishwakarma|artisan|carpenter|badhai|potter|kumhar|tailor|darzi|blacksmith|lohar|barber|nai|mason|mistri|toolkit|15000)\b/i,
      /(विश्वकर्मा|कारीगर|बढ़ई|दर्जी|कुम्हार|टूलकिट|राजमिस्त्री)/i,
    ],
  },
  {
    id: "pm-svanidhi",
    weight: 3.6,
    patterns: [
      /\b(svanidhi|street\s*vendor|thela|hawker|rehdi|patri|vendor\s*loan)\b/i,
      /(स्वनिधि|रेहड़ी|पटरी|ठेला|विक्रेता)/i,
    ],
  },
  {
    id: "pm-mudra",
    weight: 3.3,
    patterns: [
      /\b(mudra|pmmy|business\s*loan|shop|dukan|business|vyapar|shishu|kishore|tarun|20\s*lakh|10\s*lakh|jansamarth)\b/i,
      /(मुद्रा|व्यापार\s*लोन|दुकान|बिजनेस|स्वरोजगार|तरुण)/i,
    ],
  },
  {
    id: "stand-up-india",
    weight: 3.4,
    patterns: [
      /\b(stand[-\s]?up|women\s*entrepreneur|sc\s*st\s*loan|1\s*crore|factory|greenfield)\b/i,
      /(स्टैंड[-\s]?अप|महिला\s*उद्यमी|1\s*करोड़)/i,
    ],
  },
  {
    id: "ssy",
    weight: 3.5,
    patterns: [
      /\b(sukanya|ssy|samriddhi|beti|betiyan|daughter|girl|ladki|balika|shaadi|shadi|8\.2)\b/i,
      /(सुकन्या|बेटी|बालिका|लड़की|समृद्धि)/i,
    ],
  },
  {
    id: "ppf",
    weight: 2.9,
    patterns: [
      /\b(ppf|provident|savings?|bachat|invest|nivesh|tax|80c|tax[-\s]?free|post\s*office|dakghar|15\s*year|7\.1)\b/i,
      /(बचत|निवेश|टैक्स|ब्याज|डाकघर|पीपीएफ)/i,
    ],
  },
  {
    id: "pmjdy",
    weight: 3.4,
    patterns: [
      /\b(jan\s*dhan|pmjdy|zero\s*balance|bank\s*account|rupay|overdraft)\b/i,
      /(जन\s*धन|जीरो\s*बैलेंस|बैंक\s*खाता)/i,
    ],
  },
  {
    id: "nsp",
    weight: 3.5,
    patterns: [
      /\b(scholarship|nsp|student|college|school|merit|pre\s*matric|post\s*matric|ugc|aicte)\b/i,
      /(छात्रवृत्ति|विद्यार्थी|स्कूल|कॉलेज)/i,
    ],
  },
  {
    id: "pm-vidyalaxmi",
    weight: 3.6,
    patterns: [
      /\b(vidyalaxmi|education\s*loan|student\s*loan|higher\s*education|btech|mbbs|mba|nirf|tuition)\b/i,
      /(विद्यालक्ष्मी|शिक्षा\s*ऋण|स्टूडेंट\s*लोन)/i,
    ],
  },
  {
    id: "pm-internship",
    weight: 3.8,
    patterns: [
      /\b(internship|intern|pm[-\s]?internship|pmis|mca\s*internship|mybharat|aicte\s*internship|niti\s*aayog|meity\s*intern|digital\s*india\s*intern|9000)\b/i,
      /(इंटर्नशिप|इंटर्न|पीएम\s*इंटर्नशिप|मेरा\s*युवा\s*भारत)/i,
    ],
  },
  {
    id: "nats",
    weight: 3.7,
    patterns: [
      /\b(nats|naps|apprenticeship|apprentice|iti\s*training|diploma\s*training|psu\s*training)\b/i,
      /(अप्रेंटिसशिप|अप्रेंटिस|औद्योगिक\s*प्रशिक्षण)/i,
    ],
  },
  {
    id: "skill-india",
    weight: 3.3,
    patterns: [
      /\b(skill\s*india|pmkvy|sidh|training|course|certificate|rozgar)\b/i,
      /(स्किल\s*इंडिया|प्रशिक्षण|कोर्स|कौशल)/i,
    ],
  },
  {
    id: "e-shram",
    weight: 3.5,
    patterns: [
      /\b(eshram|e[-\s]?shram|shramik|labour|gig\s*worker|uan\s*card|majdoor|mazdoor|14434)\b/i,
      /(ई[-\s]?श्रम|श्रमिक|मजदूर|कामगार)/i,
    ],
  },
  {
    id: "apy",
    weight: 3.1,
    patterns: [
      /\b(pension|atal|apy|retirement|retire|budhapa|budhape|old\s*age|60\s*saal|pfrda|pran|5000)\b/i,
      /(पेंशन|अटल|बुढ़ापा|रिटायरमेंट|60\s*साल)/i,
    ],
  },
];

function extractAge(text: string): number | null {
  const m =
    text.match(/\b(?:age|umar|umra|old|saal|years?|yrs?)\s*(?:is|hai|of|:)?\s*(\d{1,2})\b/i) ??
    text.match(/\b(\d{1,2})\s*(?:saal|sal|years?|yrs?|year[-\s]?old|वर्ष|साल)\b/i);
  if (!m) return null;
  const age = Number(m[1]);
  return Number.isNaN(age) || age < 1 || age > 100 ? null : age;
}

function closestApyAge(age: number): 18 | 20 | 25 | 30 | 35 | 40 {
  const valid: (18 | 20 | 25 | 30 | 35 | 40)[] = [18, 20, 25, 30, 35, 40];
  return valid.reduce((best, v) => (Math.abs(v - age) < Math.abs(best - age) ? v : best), valid[0]);
}

function docsForSchemes(ids: SchemeId[], lang: Language): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const id of ids) {
    const scheme = ALL_SCHEMES.find((s) => s.id === id);
    if (!scheme) continue;
    for (const d of scheme.documents) {
      const label = d.name[lang];
      if (!seen.has(label)) {
        seen.add(label);
        out.push(label);
      }
      if (out.length >= 4) return out;
    }
  }
  return out;
}

function wrapResult(
  english: string,
  hinglish: string,
  hindi: string,
  tipEn: string,
  tipHinglish: string,
  tipHi: string,
  matchedIds: SchemeId[],
  tone: ReplyTone,
  start: number,
  fallbackDocs?: string[]
): OfflineAiResult {
  const elapsed = Math.max(
    1,
    Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - start)
  );
  return {
    answer: tone === "hinglish" ? hinglish : tone === "hindi" ? hindi : english,
    answerEnglish: english,
    answerHinglish: hinglish,
    answerHindi: hindi,
    matchedSchemeIds: matchedIds,
    keyDocuments: fallbackDocs ?? docsForSchemes(matchedIds, tone === "hindi" ? "hi" : "en"),
    quickTip: tone === "hinglish" ? tipHinglish : tone === "hindi" ? tipHi : tipEn,
    isOffline: true,
    responseTimeMs: elapsed,
  };
}

/**
 * Instant offline assistant covering all 24 verified government schemes + 49 portals.
 */
export function runOfflineAssistant(rawQuery: string, tone: ReplyTone): OfflineAiResult {
  const start = typeof performance !== "undefined" ? performance.now() : Date.now();
  const query = rawQuery.trim();
  const qLower = query.toLowerCase();
  const age = extractAge(query);

  // Internship & Apprenticeship instant portal + scheme handler
  if (/(internship|intern|apprentice|pmis|\bnats\b|\bnaps\b|aicte\s*intern|meity|niti\s*aayog|mybharat|इंटर्नशिप|अप्रेंटिसशिप)/i.test(qLower)) {
    return wrapResult(
      "For paid internships and apprenticeships, apply to **PM Internship Scheme (PMIS)** (`pminternship.mca.gov.in` — **₹9,000/month** + ₹6,000 grant, age 18–25) or **NATS 2.0 / Apprenticeship India** (`nats.education.gov.in` / `apprenticeshipindia.gov.in`). More official listings are under **Portals Hub → Internships & Youth** (AICTE, Digital India MeitY, NITI Aayog, MY Bharat).",
      "Paid internship aur apprenticeship ke liye **PM Internship Scheme** (**₹9,000/month + ₹6,000 joining grant**, age 18–25) aur **NATS 2.0 / Apprenticeship India** best hain! Neeche **Portals Hub → Internships & Youth** mein **AICTE, Digital India (MeitY), NITI Aayog** aur **MY Bharat** ke official links bhi milenge.",
      "सवैतनिक इंटर्नशिप व अप्रेंटिसशिप के लिए **पीएम इंटर्नशिप योजना** (**₹9,000/माह + ₹6,000 ग्रांट**, आयु 18–25) और **NATS 2.0 / अप्रेंटिसशिप इंडिया** देखें। नीचे **पोर्टल हब → इंटर्नशिप व युवा** में **AICTE, Digital India (MeitY), NITI Aayog** और **MY Bharat** के आधिकारिक लिंक भी हैं।",
      "PMIS helpline: 1800-11-6090 · NATS toll-free: 1800-425-2239 / 1800-222-060.",
      "PMIS helpline: **1800-11-6090** · NATS toll-free: **1800-425-2239** — Aadhaar e-KYC aur marksheets ready rakhein!",
      "PMIS हेल्पलाइन: **1800-11-6090** · NATS टोल-फ्री: **1800-425-2239**।",
      ["pm-internship", "nats", "skill-india"],
      tone,
      start
    );
  }

  // Special portal queries (Sarkari Result, UMANG, myScheme, DigiLocker, SSC, UPSC, Aadhaar, Passport, EPFO, Parivahan)
  if (/(sarkari\s*result|freejobalert|vacancy|admit\s*card|answer\s*key|\bssc\b|\bupsc\b|\brrb\b|\bibps\b|\bnta\b|exam\s*result|govt\s*job|bharti|सरकारी\s*रिजल्ट|भर्ती|नौकरी)/i.test(qLower)) {
    return wrapResult(
      "For government job vacancies, admit cards, and exam results, scroll to the **Portals Hub** below under **Jobs, Exams & Results**. You will find official portals (**NCS, SSC, UPSC, NTA, IBPS, Railways, Employment News**) alongside popular alert sites (**Sarkari Result & FreeJobAlert**).",
      "Govt jobs, admit card aur exam result ke liye neeche **Portals Hub → Jobs, Exams & Results** section dekhein! Wahan **Sarkari Result** aur **FreeJobAlert** ke saath official **SSC, UPSC, NTA, IBPS, Railways (RRB)** aur **NCS** portals ek jagah milenge.",
      "सरकारी नौकरी, एडमिट कार्ड और रिजल्ट के लिए नीचे **पोर्टल हब → नौकरी, परीक्षा व रिजल्ट** देखें। वहाँ **Sarkari Result** व **FreeJobAlert** के साथ आधिकारिक **SSC, UPSC, NTA, IBPS, रेलवे** और **NCS** पोर्टल उपलब्ध हैं।",
      "Tip: Always submit final applications and fees only on official .gov.in portals after checking any alert site.",
      "Tip: Sarkari Result jaise alert sites par notification dekh kar final form hamesha official **.gov.in** website par hi bharein.",
      "सुझाव: किसी भी अलर्ट साइट पर सूचना देखने के बाद अंतिम आवेदन और शुल्क केवल आधिकारिक .gov.in पोर्टल पर ही जमा करें।",
      ["skill-india"],
      tone,
      start,
      tone === "hindi" ? ["आधार कार्ड", "शैक्षणिक मार्कशीट", "जाति/आय प्रमाणपत्र"] : ["Aadhaar Card", "Educational Marksheets", "Category / Income Certificate"]
    );
  }

  if (/(umang|myscheme|digilocker|uidai|aadhaar\s*update|passport|parivahan|epfo|pf\s*balance|challan|voter\s*id|उमंग|डिजिलॉकर|पासपोर्ट|ईपीएफओ)/i.test(qLower)) {
    return wrapResult(
      "All major citizen portals — **UMANG**, **myScheme**, **DigiLocker**, **myAadhaar (UIDAI)**, **Passport Seva**, **Parivahan Sewa**, **EPFO**, **Voter Portal**, **Income Tax**, and **CPGRAMS** — are linked directly in our searchable **Portals Hub** below.",
      "**UMANG, myScheme, DigiLocker, myAadhaar, Passport Seva, Parivahan (DL/RC/Challan), EPFO, Voter ID** aur **Income Tax** sabhi portals neeche **Portals Hub** mein search aur open karne ke liye ready hain!",
      "**UMANG, myScheme, DigiLocker, myAadhaar, Passport Seva, Parivahan, EPFO, Voter ID** और **आयकर** जैसे सभी 49 पोर्टल नीचे **पोर्टल हब** में सीधे उपलब्ध हैं।",
      "Scroll down to the Portals section and type the portal name to open the official website directly.",
      "Neeche **Portals** par click karein aur seedha official link open karein — koi fake website ka darr nahi.",
      "नीचे पोर्टल अनुभाग में जाकर सीधा आधिकारिक लिंक खोलें।",
      [],
      tone,
      start,
      tone === "hindi" ? ["आधार कार्ड", "पैन कार्ड", "मोबाइल नंबर (OTP हेतु)"] : ["Aadhaar Card", "PAN Card", "Active Mobile Number"]
    );
  }

  // Greeting
  if (/^(hi|hello|hey|namaste|namaskar|help|madad|all|sab|schemes?|yojana)\b/i.test(qLower) && query.split(/\s+/).length <= 3) {
    return wrapResult(
      "Namaste! I am JanSahayak AI (instant offline mode). Ask me about any of our **24 verified Indian government schemes** or **49 citizen portals** — farming, health, solar, housing, business loans, internships, scholarships, savings, pension, or exam/job portals.",
      "Namaste! Main **JanSahayak AI** hoon (instant offline mode). Aap mujhse **24 govt schemes** aur **49 portals** (PM Internship, UMANG, myScheme, Sarkari Result, SSC, DigiLocker) ke baare mein seedhe pooch sakte hain!",
      "नमस्ते! मैं **JanSahayak AI** हूँ (ऑफलाइन सहायक)। आप **24 सरकारी योजनाओं** और **49 पोर्टलों** के बारे में हिंदी, अंग्रेजी या Hinglish में पूछ सकते हैं।",
      "Try: \"solar 78000\", \"mudra loan\", \"sarkari result\", \"beti ke liye 8.2%\", or \"age 25 pension\".",
      "Try karein: \"solar 78000\", \"mudra loan\", \"sarkari result\", \"beti ki padhai\", ya \"age 25 pension\".",
      "आजमाएँ: \"सोलर सब्सिडी\", \"मुद्रा लोन\", \"सरकारी रिजल्ट\", या \"बेटी की बचत\"।",
      ["pm-kisan", "pm-jay", "pm-surya-ghar"],
      tone,
      start
    );
  }

  // Score all 22 scheme rules
  const scored: { id: SchemeId; score: number }[] = [];
  for (const rule of INTENT_RULES) {
    let score = 0;
    for (const pattern of rule.patterns) {
      if (pattern.test(query)) score += rule.weight;
    }
    if (score > 0) scored.push({ id: rule.id, score });
  }
  scored.sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return wrapResult(
      "I currently cover **24 flagship schemes** (farming, health, insurance, solar, LPG, housing, Mudra/business, internships, scholarships, savings, pension) and **49 portals** including PM Internship, AICTE, NATS, UMANG, myScheme, DigiLocker, and Sarkari Result. Try typing a simpler keyword like internship, solar, house, loan, kisan, or beti.",
      "Abhi mere paas **24 verified govt schemes** aur **49 portals** (PM Internship, NATS, UMANG, myScheme, Sarkari Result, etc.) ki puri jaankari hai. Try karein simple words jaise: **internship, solar, house, mudra, kisan, hospital, gas, beti,** ya **pension**!",
      "अभी मेरे पास **24 सरकारी योजनाओं** और **49 पोर्टलों** की जानकारी है। कृपया सरल शब्द लिखें जैसे: **इंटर्नशिप, सोलर, आवास, मुद्रा, किसान, अस्पताल, गैस, बेटी,** या **पेंशन**।",
      "You can also scroll directly to the Portals Hub to browse all 49 websites.",
      "Neeche scroll karke **Portals Hub** mein saare 49 websites browse kar sakte hain.",
      "नीचे पोर्टल हब में जाकर सभी 49 वेबसाइटें देख सकते हैं।",
      [],
      tone,
      start
    );
  }

  const primaryId = scored[0].id;
  const matchedIds = scored.slice(0, 3).map((s) => s.id);
  const primary = ALL_SCHEMES.find((s) => s.id === primaryId)!;

  // Custom age-aware reply for SSY & APY
  if (primaryId === "ssy" && age !== null && age > 10) {
    return wrapResult(
      `Sukanya Samriddhi Yojana (SSY) can only be opened for a girl child **below 10 years**, so age ${age} is not eligible. Open a **PPF account (7.1% p.a. tax-free)** instead for long-term education savings.`,
      `**SSY (Sukanya Samriddhi)** sirf **10 saal se chhoti beti** ke liye khulta hai, isliye age ${age} par ye nahi khulega. Iski jagah **PPF (7.1% tax-free)** khol sakte hain!`,
      `**सुकन्या समृद्धि** केवल **10 वर्ष से कम की बेटी** के लिए है। ${age} वर्ष की आयु के लिए आप **PPF (7.1% कर-मुक्त)** चुन सकते हैं।`,
      "Existing SSY accounts opened before age 10 can still continue deposits for 15 years.",
      "Agar 10 saal se pehle account khul chuka hai to 15 saal tak jama jaari rakh sakte hain.",
      "10 वर्ष से पहले खुले खाते में 15 साल तक जमा जारी रह सकता है।",
      ["ssy", "ppf"],
      tone,
      start
    );
  }

  if (primaryId === "apy") {
    if (age !== null && age > 40) {
      return wrapResult(
        `Atal Pension Yojana (APY) accepts new members aged **18 to 40 years** only, so age ${age} cannot join. Consider **PPF (7.1% p.a. tax-free)** for retirement savings.`,
        `**APY** ki age limit **18 se 40 saal** hai, isliye age ${age} par naya account nahi khulega. Retirement ke liye **PPF (7.1% tax-free)** dekhein.`,
        `**APY** में जुड़ने की आयु **18 से 40 वर्ष** है। इसके बजाय आप **PPF (7.1% कर-मुक्त)** चुन सकते हैं।`,
        "PFRDA helpline: 1800-110-001.",
        "PFRDA helpline: **1800-110-001**.",
        "PFRDA हेल्पलाइन: **1800-110-001**।",
        ["apy", "ppf"],
        tone,
        start
      );
    }
    const lookupAge = age !== null && age >= 18 && age <= 40 ? closestApyAge(age) : 25;
    const m5k = APY_CONTRIBUTION_TABLE[lookupAge][5000];
    const m1k = APY_CONTRIBUTION_TABLE[lookupAge][1000];
    return wrapResult(
      `**Atal Pension Yojana (APY)** guarantees **₹1,000–₹5,000/month pension** for life from age 60. At around age ${lookupAge}, ₹1,000 pension costs **₹${m1k}/mo** and ₹5,000 costs **₹${m5k}/mo**.`,
      `**APY (Atal Pension Yojana)** mein 60 ke baad life-time **₹1,000–₹5,000 guaranteed pension** milti hai! Age ${lookupAge} par ₹1,000 ke liye **₹${m1k}/mo** aur ₹5,000 ke liye **₹${m5k}/mo** lagta hai.`,
      `**अटल पेंशन योजना (APY)** में 60 के बाद आजीवन **₹1,000–₹5,000 मासिक पेंशन** मिलती है। आयु ${lookupAge} पर ₹5,000 पेंशन हेतु **₹${m5k}/माह** किस्त होती है।`,
      "Apply inside your bank app under Social Security / APY. Helpline: 1800-110-001.",
      "Apne bank app mein 'Social Security / APY' se 2 min mein join karein (helpline 1800-110-001).",
      "बैंक ऐप के 'Social Security / APY' से आवेदन करें (हेल्पलाइन 1800-110-001)।",
      matchedIds,
      tone,
      start
    );
  }

  // Generic ultra-accurate grounded reply for every single one of the 22 schemes!
  const english = `**${primary.shortName.en}** (${primary.headlineBenefit.en}) — ${primary.summary.en} ${primary.whatItOffers[0]?.en ?? ""}`;
  const hinglish = `Aapke liye **${primary.shortName.en}** sabse best option hai — **${primary.headlineBenefit.en}** (${primary.benefitSubtext.en}). ${primary.summary.en}`;
  const hindi = `आपके लिए **${primary.shortName.hi}** सबसे उपयुक्त योजना है — **${primary.headlineBenefit.hi}**। ${primary.summary.hi}`;
  const tipEn = `Official portal: ${primary.portalLabel} · Helpline: ${primary.helplines[0]}. Click the scheme card below for full rules & printable document checklist.`;
  const tipHinglish = `Official portal: **${primary.portalLabel}** · Helpline: **${primary.helplines[0]}**. Neeche card kholkar printable document checklist dekhein!`;
  const tipHi = `आधिकारिक पोर्टल: **${primary.portalLabel}** · हेल्पलाइन: **${primary.helplines[0]}**। नीचे कार्ड खोलकर प्रिंटेबल दस्तावेज सूची देखें।`;

  return wrapResult(
    english,
    hinglish,
    hindi,
    tipEn,
    tipHinglish,
    tipHi,
    matchedIds,
    tone,
    start
  );
}
