import type { LocalizedText } from "./schemes";

export type PortalCategory =
  | "all"
  | "superapps"
  | "internships"
  | "jobs"
  | "finance"
  | "id"
  | "welfare"
  | "business";

export interface PortalEntry {
  id: string;
  name: string;
  shortLabel: string;
  url: string;
  category: Exclude<PortalCategory, "all">;
  isOfficialGov: boolean;
  description: LocalizedText;
  keywords: string[];
}

export const PORTAL_CATEGORY_LABELS: Record<PortalCategory, LocalizedText> = {
  all: { en: "All Portals", hi: "सभी पोर्टल" },
  superapps: { en: "Super-Apps & Discovery", hi: "सुपर-ऐप व खोज" },
  internships: { en: "Internships & Youth", hi: "इंटर्नशिप व युवा" },
  jobs: { en: "Jobs, Exams & Results", hi: "नौकरी, परीक्षा व रिजल्ट" },
  finance: { en: "Finance, Tax & Pension", hi: "वित्त, टैक्स व पेंशन" },
  id: { en: "ID, Travel & Transport", hi: "पहचान, यात्रा व परिवहन" },
  welfare: { en: "Health, Edu & Welfare", hi: "स्वास्थ्य, शिक्षा व कल्याण" },
  business: { en: "Business & Farming", hi: "व्यापार व खेती" },
};

export const PORTALS: PortalEntry[] = [
  // Core Super-Apps & Discovery
  {
    id: "umang",
    name: "UMANG",
    shortLabel: "web.umang.gov.in",
    url: "https://web.umang.gov.in",
    category: "superapps",
    isOfficialGov: true,
    description: {
      en: "Single government app for EPFO, DigiLocker, gas booking, pensions, scholarships, and 1,500+ central/state services.",
      hi: "EPFO, गैस बुकिंग, पेंशन, छात्रवृत्ति और 1,500+ सरकारी सेवाओं के लिए एक ही ऐप।",
    },
    keywords: ["umang", "app", "epfo", "pf", "services", "उमंग"],
  },
  {
    id: "myscheme",
    name: "myScheme",
    shortLabel: "myscheme.gov.in",
    url: "https://www.myscheme.gov.in",
    category: "superapps",
    isOfficialGov: true,
    description: {
      en: "Official National Platform to check your personalised eligibility across hundreds of Central & State welfare schemes.",
      hi: "अपनी पात्रता के अनुसार सैकड़ों केंद्र व राज्य सरकारी योजनाएँ खोजने का आधिकारिक मंच।",
    },
    keywords: ["myscheme", "eligibility", "discover", "schemes", "माईस्कीम"],
  },
  {
    id: "india-gov",
    name: "India.gov.in",
    shortLabel: "india.gov.in",
    url: "https://www.india.gov.in",
    category: "superapps",
    isOfficialGov: true,
    description: {
      en: "Official National Portal of India — central gateway to ministries, state portals, acts, and citizen services.",
      hi: "भारत का आधिकारिक राष्ट्रीय पोर्टल — सभी मंत्रालयों और नागरिक सेवाओं का मुख्य द्वार।",
    },
    keywords: ["india.gov", "national portal", "ministry", "सरकारी पोर्टल"],
  },
  {
    id: "digilocker",
    name: "DigiLocker",
    shortLabel: "digilocker.gov.in",
    url: "https://www.digilocker.gov.in",
    category: "superapps",
    isOfficialGov: true,
    description: {
      en: "Legally valid cloud wallet for Aadhaar, PAN, Driving Licence, RC, Board Marksheets, and CoWIN/ABHA certificates.",
      hi: "आधार, पैन, ड्राइविंग लाइसेंस, RC व मार्कशीट सुरक्षित रखने का सरकारी डिजिटल लॉकर।",
    },
    keywords: ["digilocker", "documents", "dl", "marksheet", "aadhaar", "डिजिलॉकर"],
  },
  {
    id: "cpgrams",
    name: "CPGRAMS (Grievance)",
    shortLabel: "pgportal.gov.in",
    url: "https://pgportal.gov.in",
    category: "superapps",
    isOfficialGov: true,
    description: {
      en: "File and track complaints against any central or state government department online.",
      hi: "किसी भी सरकारी विभाग के खिलाफ ऑनलाइन शिकायत दर्ज और ट्रैक करें।",
    },
    keywords: ["cpgrams", "complaint", "grievance", "pgportal", "शिकायत"],
  },
  {
    id: "rti",
    name: "RTI Online",
    shortLabel: "rtionline.gov.in",
    url: "https://rtionline.gov.in",
    category: "superapps",
    isOfficialGov: true,
    description: {
      en: "Submit Right to Information (RTI) applications and first appeals to Central Government ministries online.",
      hi: "सूचना का अधिकार (RTI) आवेदन और अपील ऑनलाइन जमा करें।",
    },
    keywords: ["rti", "information", "appeal", "सूचना का अधिकार"],
  },
  {
    id: "mygov",
    name: "MyGov India",
    shortLabel: "mygov.in",
    url: "https://www.mygov.in",
    category: "superapps",
    isOfficialGov: true,
    description: {
      en: "Official citizen engagement hub for policy feedback, quizzes, competitions, and verified government updates.",
      hi: "सरकारी योजनाओं की जानकारी, क्विज़ और जन-भागीदारी का आधिकारिक मंच।",
    },
    keywords: ["mygov", "quiz", "updates", "citizen", "माईगव"],
  },

  // Jobs, Exams & Results
  {
    id: "sarkari-result",
    name: "Sarkari Result",
    shortLabel: "sarkariresult.com",
    url: "https://www.sarkariresult.com",
    category: "jobs",
    isOfficialGov: false,
    description: {
      en: "Popular independent job-alerts website for government vacancies, admit cards, answer keys, and exam results. Always verify final links on .gov.in.",
      hi: "सरकारी नौकरी, एडमिट कार्ड, आंसर-की और रिजल्ट देखने की लोकप्रिय निजी वेबसाइट। अंतिम आवेदन हमेशा .gov.in पर सत्यापित करें।",
    },
    keywords: ["sarkari result", "vacancy", "admit card", "result", "job", "bharti", "सरकारी रिजल्ट", "भर्ती", "नौकरी"],
  },
  {
    id: "freejobalert",
    name: "FreeJobAlert",
    shortLabel: "freejobalert.com",
    url: "https://www.freejobalert.com",
    category: "jobs",
    isOfficialGov: false,
    description: {
      en: "Popular independent portal aggregating daily central/state govt job notifications, bank, SSC, and railway exams.",
      hi: "केंद्र/राज्य नौकरियों, बैंक, SSC और रेलवे परीक्षा सूचनाओं की स्वतंत्र वेबसाइट।",
    },
    keywords: ["freejobalert", "job alert", "vacancy", "exam", "नौकरी अलर्ट"],
  },
  {
    id: "ncs",
    name: "National Career Service",
    shortLabel: "ncs.gov.in",
    url: "https://www.ncs.gov.in",
    category: "jobs",
    isOfficialGov: true,
    description: {
      en: "Official job portal by the Ministry of Labour offering verified private & government job listings and career counselling.",
      hi: "श्रम मंत्रालय का आधिकारिक रोजगार पोर्टल — सत्यापित नौकरियाँ और करियर मार्गदर्शन।",
    },
    keywords: ["ncs", "career", "jobs", "rozgar", "employment", "रोजगार"],
  },
  {
    id: "ssc",
    name: "SSC (Staff Selection)",
    shortLabel: "ssc.gov.in",
    url: "https://ssc.gov.in",
    category: "jobs",
    isOfficialGov: true,
    description: {
      en: "Official Staff Selection Commission portal for CGL, CHSL, MTS, GD Constable applications, admit cards & results.",
      hi: "SSC CGL, CHSL, MTS और GD भर्ती आवेदन, एडमिट कार्ड और रिजल्ट का आधिकारिक पोर्टल।",
    },
    keywords: ["ssc", "cgl", "chsl", "mts", "gd", "result", "admit card", "भर्ती"],
  },
  {
    id: "upsc",
    name: "UPSC",
    shortLabel: "upsc.gov.in",
    url: "https://www.upsc.gov.in",
    category: "jobs",
    isOfficialGov: true,
    description: {
      en: "Official Union Public Service Commission portal for IAS/IPS Civil Services, CDS, NDA, and exam results.",
      hi: "सिविल सेवा (IAS/IPS), NDA, CDS और अन्य UPSC परीक्षाओं का आधिकारिक पोर्टल।",
    },
    keywords: ["upsc", "ias", "ips", "nda", "cds", "civil services"],
  },
  {
    id: "nta",
    name: "NTA Exams",
    shortLabel: "nta.ac.in",
    url: "https://www.nta.ac.in",
    category: "jobs",
    isOfficialGov: true,
    description: {
      en: "National Testing Agency official hub for JEE Main, NEET UG, CUET, and UGC-NET exams and scorecards.",
      hi: "JEE Main, NEET, CUET और UGC-NET परीक्षाओं और रिजल्ट का आधिकारिक पोर्टल।",
    },
    keywords: ["nta", "jee", "neet", "cuet", "net", "exam", "result"],
  },
  {
    id: "ibps",
    name: "IBPS (Banking Exams)",
    shortLabel: "ibps.in",
    url: "https://www.ibps.in",
    category: "jobs",
    isOfficialGov: true,
    description: {
      en: "Official portal for public-sector bank recruitment — IBPS PO, Clerk, RRB, and Specialist Officer exams.",
      hi: "सरकारी बैंकों में PO, क्लर्क और RRB भर्ती परीक्षाओं का आधिकारिक पोर्टल।",
    },
    keywords: ["ibps", "bank job", "po", "clerk", "rrb", "बैंक भर्ती"],
  },
  {
    id: "employment-news",
    name: "Employment News",
    shortLabel: "employmentnews.gov.in",
    url: "https://employmentnews.gov.in",
    category: "jobs",
    isOfficialGov: true,
    description: {
      en: "Official weekly government publication listing verified central, PSU, defence, and university vacancies.",
      hi: "केंद्र सरकार, PSU, रक्षा और विश्वविद्यालय भर्तियों का आधिकारिक साप्ताहिक रोजगार समाचार।",
    },
    keywords: ["employment news", "rozgar samachar", "vacancy", "रोजगार समाचार"],
  },
  {
    id: "railways",
    name: "Indian Railways / RRB",
    shortLabel: "indianrailways.gov.in",
    url: "https://indianrailways.gov.in",
    category: "jobs",
    isOfficialGov: true,
    description: {
      en: "Official portal connecting all regional Railway Recruitment Boards (RRBs) and rail services.",
      hi: "सभी क्षेत्रीय रेलवे भर्ती बोर्ड (RRB) और रेल सेवाओं का आधिकारिक पोर्टल।",
    },
    keywords: ["railway", "rrb", "ntpc", "group d", "rail", "रेलवे भर्ती"],
  },

  // Finance, Tax & Pension
  {
    id: "jansamarth",
    name: "JanSamarth Portal",
    shortLabel: "jansamarth.in",
    url: "https://www.jansamarth.in",
    category: "finance",
    isOfficialGov: true,
    description: {
      en: "Apply digitally across 13+ credit-linked government loan schemes (Mudra, Education, Agri/KCC, SVANidhi, Solar).",
      hi: "मुद्रा, शिक्षा, कृषि/KCC, स्वनिधि व सोलर लोन जैसी सरकारी ऋण योजनाओं के लिए एकल डिजिटल पोर्टल।",
    },
    keywords: ["jansamarth", "loan", "mudra", "subsidy", "credit", "जनसमर्थ"],
  },
  {
    id: "epfo",
    name: "EPFO (PF Passbook)",
    shortLabel: "epfindia.gov.in",
    url: "https://www.epfindia.gov.in",
    category: "finance",
    isOfficialGov: true,
    description: {
      en: "Check PF balance, download UAN passbook, transfer accounts, and file online EPF/pension claims.",
      hi: "PF बैलेंस देखें, UAN पासबुक डाउनलोड करें और ऑनलाइन क्लेम करें।",
    },
    keywords: ["epfo", "pf", "uan", "passbook", "provident fund", "ईपीएफओ"],
  },
  {
    id: "income-tax",
    name: "Income Tax e-Filing",
    shortLabel: "incometax.gov.in",
    url: "https://www.incometax.gov.in",
    category: "finance",
    isOfficialGov: true,
    description: {
      en: "File ITR, download instant e-PAN, link Aadhaar-PAN, verify TDS (Form 26AS/AIS), and track refunds.",
      hi: "ITR फाइल करें, इंस्टेंट e-PAN बनाएँ, आधार-पैन लिंक करें व रिफंड ट्रैक करें।",
    },
    keywords: ["income tax", "itr", "pan", "epAN", "aadhaar pan link", "tds", "आयकर"],
  },
  {
    id: "india-post",
    name: "India Post",
    shortLabel: "indiapost.gov.in",
    url: "https://www.indiapost.gov.in",
    category: "finance",
    isOfficialGov: true,
    description: {
      en: "Manage PPF, Sukanya Samriddhi, NSC, SCSS savings accounts, track Speed Post, and IPPB banking.",
      hi: "PPF, सुकन्या समृद्धि, NSC, बचत खाते और स्पीड पोस्ट ट्रैकिंग पोर्टल।",
    },
    keywords: ["india post", "post office", "ppf", "ssy", "dakghar", "डाकघर"],
  },
  {
    id: "jansuraksha",
    name: "JanSuraksha",
    shortLabel: "jansuraksha.gov.in",
    url: "https://www.jansuraksha.gov.in",
    category: "finance",
    isOfficialGov: true,
    description: {
      en: "Official hub for PMJJBY (₹436 life), PMSBY (₹20 accident), and Atal Pension Yojana (APY) forms and claims.",
      hi: "PMJJBY, PMSBY और अटल पेंशन योजना (APY) की आधिकारिक जानकारी व फॉर्म।",
    },
    keywords: ["jansuraksha", "pmjjby", "pmsby", "apy", "insurance", "जनसुरक्षा"],
  },
  {
    id: "nps-cra",
    name: "NPS / PFRDA (APY)",
    shortLabel: "npscra.nsdl.co.in",
    url: "https://www.npscra.nsdl.co.in",
    category: "finance",
    isOfficialGov: true,
    description: {
      en: "Download e-PRAN card, view Atal Pension Yojana (APY) statements, and manage National Pension System.",
      hi: "e-PRAN कार्ड डाउनलोड करें और अटल पेंशन / NPS खाता विवरण देखें।",
    },
    keywords: ["nps", "pfrda", "apy", "pran", "pension", "पेंशन"],
  },
  {
    id: "rbi-sachet",
    name: "RBI Sachet",
    shortLabel: "sachet.rbi.org.in",
    url: "https://sachet.rbi.org.in",
    category: "finance",
    isOfficialGov: true,
    description: {
      en: "Verify whether a finance company is RBI-authorised and report fake loan apps or deposit fraud.",
      hi: "फर्जी लोन ऐप व वित्तीय धोखाधड़ी की रिपोर्ट करें और कंपनी की वैधता जाँचें।",
    },
    keywords: ["rbi", "sachet", "fraud", "scam", "complaint", "धोखाधड़ी"],
  },

  // ID, Travel & Transport
  {
    id: "uidai",
    name: "myAadhaar (UIDAI)",
    shortLabel: "myaadhaar.uidai.gov.in",
    url: "https://myaadhaar.uidai.gov.in",
    category: "id",
    isOfficialGov: true,
    description: {
      en: "Download e-Aadhaar, update address online, order PVC Aadhaar card, and lock/unlock biometrics.",
      hi: "e-Aadhaar डाउनलोड करें, पता अपडेट करें, PVC कार्ड मँगाएँ और बायोमेट्रिक लॉक करें।",
    },
    keywords: ["aadhaar", "uidai", "myaadhaar", "pvc", "address update", "आधार"],
  },
  {
    id: "passport",
    name: "Passport Seva",
    shortLabel: "passportindia.gov.in",
    url: "https://www.passportindia.gov.in",
    category: "id",
    isOfficialGov: true,
    description: {
      en: "Apply for a new or renewed Indian passport, book PSK appointments, and track dispatch status.",
      hi: "नए या नवीनीकरण पासपोर्ट हेतु आवेदन, अपॉइंटमेंट बुकिंग और ट्रैकिंग।",
    },
    keywords: ["passport", "psk", "visa", "travel", "पासपोर्ट"],
  },
  {
    id: "parivahan",
    name: "Parivahan Sewa",
    shortLabel: "parivahan.gov.in",
    url: "https://parivahan.gov.in",
    category: "id",
    isOfficialGov: true,
    description: {
      en: "Apply for Driving Licence (Sarathi), check Vehicle RC (Vahan), pay e-Challan, and renew fitness permits.",
      hi: "ड्राइविंग लाइसेंस (सारथी), वाहन RC (वाहन) और ऑनलाइन ई-चालान सेवाएँ।",
    },
    keywords: ["parivahan", "dl", "driving licence", "rc", "challan", "vahan", "परिवहन", "चालान"],
  },
  {
    id: "voters",
    name: "Voters' Service Portal",
    shortLabel: "voters.eci.gov.in",
    url: "https://voters.eci.gov.in",
    category: "id",
    isOfficialGov: true,
    description: {
      en: "Election Commission portal to apply for Voter ID, search your name in electoral roll, and download e-EPIC.",
      hi: "वोटर आईडी आवेदन, मतदाता सूची में नाम खोजने और e-EPIC डाउनलोड करने का पोर्टल।",
    },
    keywords: ["voter id", "eci", "epic", "election", "वोटर आईडी"],
  },
  {
    id: "irctc",
    name: "IRCTC Rail",
    shortLabel: "irctc.co.in",
    url: "https://www.irctc.co.in",
    category: "id",
    isOfficialGov: true,
    description: {
      en: "Official Indian Railways portal for booking train tickets, checking PNR, Tatkal, and catering.",
      hi: "भारतीय रेल टिकट बुकिंग, तत्काल व PNR स्थिति जाँचने का आधिकारिक पोर्टल।",
    },
    keywords: ["irctc", "train", "ticket", "pnr", "rail", "ट्रेन टिकट"],
  },
  {
    id: "nfsa",
    name: "NFSA Ration Card",
    shortLabel: "nfsa.gov.in",
    url: "https://nfsa.gov.in",
    category: "id",
    isOfficialGov: true,
    description: {
      en: "Official National Food Security Portal to verify ration card details and One Nation One Ration Card portability.",
      hi: "राशन कार्ड विवरण जाँचने और 'वन नेशन वन राशन कार्ड' सेवा का आधिकारिक पोर्टल।",
    },
    keywords: ["ration card", "nfsa", "food", "pds", "राशन कार्ड"],
  },
  {
    id: "ecourts",
    name: "e-Courts Services",
    shortLabel: "ecourts.gov.in",
    url: "https://ecourts.gov.in",
    category: "id",
    isOfficialGov: true,
    description: {
      en: "Track district and high court case status, hearing dates, cause lists, and certified orders online.",
      hi: "जिला और उच्च न्यायालय केस स्थिति, तारीख और आदेश ऑनलाइन देखें।",
    },
    keywords: ["court", "ecourts", "case status", "legal", "कोर्ट"],
  },

  // Health, Education & Welfare
  {
    id: "nha-pmjay",
    name: "PM-JAY Beneficiary",
    shortLabel: "beneficiary.nha.gov.in",
    url: "https://beneficiary.nha.gov.in",
    category: "welfare",
    isOfficialGov: true,
    description: {
      en: "Check Ayushman Bharat eligibility, complete e-KYC, and download your family's ₹5 lakh Ayushman Card.",
      hi: "आयुष्मान भारत पात्रता जाँचें, e-KYC करें और ₹5 लाख वाला आयुष्मान कार्ड डाउनलोड करें।",
    },
    keywords: ["ayushman", "pmjay", "nha", "health card", "आयुष्मान"],
  },
  {
    id: "abha",
    name: "ABHA Health ID",
    shortLabel: "abha.abdm.gov.in",
    url: "https://abha.abdm.gov.in",
    category: "welfare",
    isOfficialGov: true,
    description: {
      en: "Create your 14-digit Ayushman Bharat Health Account to store prescriptions, lab reports, and digital health records.",
      hi: "डॉक्टर के पर्चे और जांच रिपोर्ट डिजिटल रखने हेतु 14 अंकों का ABHA हेल्थ आईडी बनाएँ।",
    },
    keywords: ["abha", "health id", "abdm", "medical records", "आभा"],
  },
  {
    id: "nsp-portal",
    name: "National Scholarship Portal",
    shortLabel: "scholarships.gov.in",
    url: "https://scholarships.gov.in",
    category: "welfare",
    isOfficialGov: true,
    description: {
      en: "One-stop application hub for 100+ central, state, UGC, and AICTE student scholarships.",
      hi: "100+ सरकारी छात्रवृत्तियों के आवेदन और स्थिति देखने का एकल पोर्टल।",
    },
    keywords: ["scholarship", "nsp", "student", "छात्रवृत्ति"],
  },
  {
    id: "swayam",
    name: "SWAYAM Free Courses",
    shortLabel: "swayam.gov.in",
    url: "https://swayam.gov.in",
    category: "welfare",
    isOfficialGov: true,
    description: {
      en: "Free online courses taught by IIT, IIM, and Central University professors with transferable academic credits.",
      hi: "IIT, IIM और विश्वविद्यालय प्रोफेसरों द्वारा मुफ्त ऑनलाइन उच्च शिक्षा कोर्स।",
    },
    keywords: ["swayam", "nptel", "free courses", "iit", "study", "स्वयं"],
  },
  {
    id: "skill-india-portal",
    name: "Skill India Digital Hub",
    shortLabel: "skillindiadigital.gov.in",
    url: "https://www.skillindiadigital.gov.in",
    category: "welfare",
    isOfficialGov: true,
    description: {
      en: "Free certified skill training, PMKVY courses, apprenticeships, and verified job connections.",
      hi: "मुफ्त कौशल प्रशिक्षण, PMKVY कोर्स, अप्रेंटिसशिप और रोजगार पोर्टल।",
    },
    keywords: ["skill india", "pmkvy", "training", "skills", "स्किल इंडिया"],
  },
  {
    id: "eshram-portal",
    name: "e-Shram Portal",
    shortLabel: "eshram.gov.in",
    url: "https://eshram.gov.in",
    category: "welfare",
    isOfficialGov: true,
    description: {
      en: "Free UAN registration card connecting unorganised and gig workers to welfare schemes and insurance.",
      hi: "असंगठित कामगारों के लिए मुफ्त UAN कार्ड व कल्याण योजना लिंकिंग पोर्टल।",
    },
    keywords: ["eshram", "labour", "worker", "uan", "ई-श्रम"],
  },

  // Business & Farming
  {
    id: "udyam",
    name: "Udyam Registration (MSME)",
    shortLabel: "udyamregistration.gov.in",
    url: "https://udyamregistration.gov.in",
    category: "business",
    isOfficialGov: true,
    description: {
      en: "Free paperless MSME registration for small businesses to unlock lower loan rates and government tenders.",
      hi: "छोटे व्यापारों के लिए मुफ्त MSME उद्यम पंजीकरण और सरकारी लाभ।",
    },
    keywords: ["udyam", "msme", "business registration", "उद्यम"],
  },
  {
    id: "gem",
    name: "GeM Marketplace",
    shortLabel: "gem.gov.in",
    url: "https://gem.gov.in",
    category: "business",
    isOfficialGov: true,
    description: {
      en: "Government e-Marketplace where sellers and MSMEs supply goods & services directly to government offices.",
      hi: "सरकारी विभागों को सीधे उत्पाद व सेवाएँ बेचने का आधिकारिक ई-मार्केटप्लेस।",
    },
    keywords: ["gem", "tender", "marketplace", "seller", "जेम"],
  },
  {
    id: "startup-india",
    name: "Startup India",
    shortLabel: "startupindia.gov.in",
    url: "https://www.startupindia.gov.in",
    category: "business",
    isOfficialGov: true,
    description: {
      en: "DPIIT startup recognition, tax exemptions, seed fund schemes, and mentorship resources.",
      hi: "स्टार्टअप पहचान, टैक्स छूट, सीड फंड और मेंटरशिप के लिए आधिकारिक पोर्टल।",
    },
    keywords: ["startup", "dpiit", "seed fund", "entrepreneur", "स्टार्टअप"],
  },
  {
    id: "pmkisan-portal",
    name: "PM-KISAN Portal",
    shortLabel: "pmkisan.gov.in",
    url: "https://pmkisan.gov.in",
    category: "business",
    isOfficialGov: true,
    description: {
      en: "Farmer registration, OTP e-KYC, beneficiary status, and ₹2,000 instalment tracking.",
      hi: "किसान पंजीकरण, e-KYC और ₹2,000 किस्त की स्थिति देखने का पोर्टल।",
    },
    keywords: ["pmkisan", "farmer", "kisan", "किसान"],
  },
  {
    id: "pmfby-portal",
    name: "PM Fasal Bima (PMFBY)",
    shortLabel: "pmfby.gov.in",
    url: "https://pmfby.gov.in",
    category: "business",
    isOfficialGov: true,
    description: {
      en: "Calculate crop insurance premium, apply online, and track damage claim status.",
      hi: "फसल बीमा प्रीमियम कैलकुलेटर, ऑनलाइन आवेदन व दावा स्थिति।",
    },
    keywords: ["pmfby", "crop insurance", "fasal bima", "फसल बीमा"],
  },
  {
    id: "enam",
    name: "e-NAM Mandi Portal",
    shortLabel: "enam.gov.in",
    url: "https://www.enam.gov.in",
    category: "business",
    isOfficialGov: true,
    description: {
      en: "National Agriculture Market letting farmers check live mandi prices and sell produce online across India.",
      hi: "देश भर की मंडियों के ताजा भाव देखें और अपनी फसल ऑनलाइन बेचें।",
    },
    keywords: ["enam", "mandi", "price", "farmer", "मंडी भाव"],
  },

  // Internships, Apprenticeships & Youth Programs
  {
    id: "pm-internship-portal",
    name: "PM Internship Scheme (PMIS)",
    shortLabel: "pminternship.mca.gov.in",
    url: "https://pminternship.mca.gov.in",
    category: "internships",
    isOfficialGov: true,
    description: {
      en: "Official Ministry of Corporate Affairs portal offering paid corporate internships (₹9,000/mo stipend + ₹6,000 grant) for youth aged 18–25.",
      hi: "18–25 वर्ष के युवाओं के लिए देश की शीर्ष कंपनियों में सवैतनिक इंटर्नशिप (₹9,000/माह + ₹6,000 सहायता) का आधिकारिक पोर्टल।",
    },
    keywords: ["pm internship", "pmis", "mca", "internship", "stipend", "youth", "इंटर्नशिप"],
  },
  {
    id: "aicte-internship",
    name: "AICTE National Internship",
    shortLabel: "internship.aicte-india.org",
    url: "https://internship.aicte-india.org",
    category: "internships",
    isOfficialGov: true,
    description: {
      en: "Unified Ministry of Education platform aggregating verified internships across ministries, Smart Cities, ULBs, and industry with zero fee.",
      hi: "केंद्रीय मंत्रालयों, स्मार्ट सिटी और उद्योगों में निःशुल्क सत्यापित इंटर्नशिप का राष्ट्रीय पोर्टल।",
    },
    keywords: ["aicte", "internship", "student", "smart city", "college", "इंटर्नशिप"],
  },
  {
    id: "nats-portal",
    name: "NATS 2.0 (Apprenticeship)",
    shortLabel: "nats.education.gov.in",
    url: "https://nats.education.gov.in",
    category: "internships",
    isOfficialGov: true,
    description: {
      en: "Ministry of Education portal for paid graduate and diploma apprenticeships at PSUs and top industries with DBT stipend.",
      hi: "स्नातक एवं डिप्लोमा धारकों के लिए PSU व उद्योगों में DBT स्टाइपेंड वाली अप्रेंटिसशिप।",
    },
    keywords: ["nats", "apprenticeship", "diploma", "graduate", "psu", "अप्रेंटिसशिप"],
  },
  {
    id: "apprenticeship-india",
    name: "Apprenticeship India (NAPS)",
    shortLabel: "apprenticeshipindia.gov.in",
    url: "https://www.apprenticeshipindia.gov.in",
    category: "internships",
    isOfficialGov: true,
    description: {
      en: "MSDE portal for ITI, vocational, and Class 10/12 industrial trade apprenticeships with government stipend support.",
      hi: "ITI और 10वीं/12वीं के युवाओं के लिए औद्योगिक ट्रेड अप्रेंटिसशिप का आधिकारिक पोर्टल।",
    },
    keywords: ["naps", "apprenticeshipindia", "iti", "trade", "training", "अप्रेंटिसशिप"],
  },
  {
    id: "digital-india-internship",
    name: "Digital India Internship (MeitY)",
    shortLabel: "intern.meity.gov.in",
    url: "https://intern.meity.gov.in",
    category: "internships",
    isOfficialGov: true,
    description: {
      en: "Hands-on tech, AI, cybersecurity, and e-governance internships for engineering, MCA, and IT students under MeitY mentors.",
      hi: "इंजीनियरिंग व IT छात्रों के लिए MeitY में AI, साइबर सुरक्षा और डिजिटल इंडिया इंटर्नशिप।",
    },
    keywords: ["meity", "digital india", "tech internship", "cybersecurity", "ai", "btech"],
  },
  {
    id: "niti-internship",
    name: "NITI Aayog Internship",
    shortLabel: "niti.gov.in",
    url: "https://www.niti.gov.in",
    category: "internships",
    isOfficialGov: true,
    description: {
      en: "Policy, economics, and development research internships at India's premier public policy think tank for UG, PG, and PhD students.",
      hi: "नीति आयोग में स्नातक, स्नातकोत्तर व शोध छात्रों के लिए नीति निर्माण और रिसर्च इंटर्नशिप।",
    },
    keywords: ["niti aayog", "policy", "research", "internship", "नीति आयोग"],
  },
  {
    id: "mybharat",
    name: "MY Bharat (Mera Yuva Bharat)",
    shortLabel: "mybharat.gov.in",
    url: "https://mybharat.gov.in",
    category: "internships",
    isOfficialGov: true,
    description: {
      en: "Ministry of Youth Affairs platform for experiential learning, volunteering, leadership drives, and youth career opportunities.",
      hi: "युवा मामले मंत्रालय का अनुभवात्मक शिक्षा, इंटर्नशिप, स्वयंसेवा व करियर विकास पोर्टल।",
    },
    keywords: ["mybharat", "mera yuva bharat", "youth", "volunteer", "internship", "मेरा युवा भारत"],
  },
];
