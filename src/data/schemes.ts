export type Language = "en" | "hi";

export type SchemeId =
  | "pm-kisan"
  | "pm-jay"
  | "ujjwala"
  | "ppf"
  | "ssy"
  | "apy"
  | "pm-surya-ghar"
  | "pm-vishwakarma"
  | "pmay"
  | "pm-mudra"
  | "pm-svanidhi"
  | "pmfby"
  | "kcc"
  | "pmjjby"
  | "pmsby"
  | "pmmvy"
  | "e-shram"
  | "pmjdy"
  | "nsp"
  | "pm-vidyalaxmi"
  | "skill-india"
  | "stand-up-india"
  | "pm-internship"
  | "nats";

export type SchemeCategory =
  | "all"
  | "farming"
  | "health"
  | "cooking"
  | "housing"
  | "business"
  | "education"
  | "savings"
  | "pension";

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface DocumentItem {
  id: string;
  name: LocalizedText;
  note: LocalizedText;
  required: boolean;
}

export interface SchemeStep {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface SchemeData {
  id: SchemeId;
  code: string;
  category: Exclude<SchemeCategory, "all">;
  categoryLabel: LocalizedText;
  name: LocalizedText;
  shortName: LocalizedText;
  ministry: LocalizedText;
  portalLabel: string;
  portalUrl: string;
  helplines: string[];
  launchedYear: string;
  image: string;
  imageAlt: LocalizedText;
  headlineBenefit: LocalizedText;
  benefitSubtext: LocalizedText;
  accentColor: string;
  summary: LocalizedText;
  whatItOffers: LocalizedText[];
  whoItIsFor: LocalizedText[];
  exclusions: LocalizedText[];
  documents: DocumentItem[];
  howToApply: SchemeStep[];
  ageRange: LocalizedText;
  applicationMode: LocalizedText;
  comparisonBenefit: LocalizedText;
  searchKeywords: string[];
  calculatorType?: "ppf" | "ssy" | "apy";
  annualRate?: number;
}

export const SCHEMES: SchemeData[] = [
  {
    id: "pm-kisan",
    code: "PM-KISAN",
    category: "farming",
    categoryLabel: {
      en: "Farming",
      hi: "खेती-किसानी",
    },
    name: {
      en: "Pradhan Mantri Kisan Samman Nidhi",
      hi: "प्रधानमंत्री किसान सम्मान निधि",
    },
    shortName: {
      en: "PM-KISAN",
      hi: "पीएम-किसान",
    },
    ministry: {
      en: "Ministry of Agriculture & Farmers Welfare",
      hi: "कृषि एवं किसान कल्याण मंत्रालय",
    },
    portalLabel: "pmkisan.gov.in",
    portalUrl: "https://pmkisan.gov.in",
    helplines: ["155261", "1800-180-1551"],
    launchedYear: "2019",
    image: "/src/assets/images/scheme_pm_kisan_1798692188379.jpg",
    imageAlt: {
      en: "Indian farmer overlooking golden wheat and green irrigated fields at sunrise",
      hi: "सूर्योदय के समय सुनहरे गेहूँ और सिंचित हरे खेतों का निरीक्षण करते भारतीय किसान",
    },
    headlineBenefit: {
      en: "₹6,000 / year",
      hi: "₹6,000 / वर्ष",
    },
    benefitSubtext: {
      en: "Paid in three ₹2,000 instalments",
      hi: "₹2,000 की तीन समान किस्तों में सीधे खाते में",
    },
    accentColor: "#166534",
    summary: {
      en: "Direct income support for landholding farmer families to cover seasonal seeds, fertiliser, and small household farm expenses.",
      hi: "भूमिधारक किसान परिवारों को बीज, खाद और खेती से जुड़ी जरूरतों के लिए सीधे बैंक खाते में वार्षिक आर्थिक सहायता।",
    },
    whatItOffers: [
      {
        en: "₹6,000 every year sent directly to an Aadhaar-linked bank account through DBT.",
        hi: "हर साल ₹6,000 सीधे आधार से जुड़े बैंक खाते (DBT) में भेजे जाते हैं।",
      },
      {
        en: "Released in three equal instalments of ₹2,000 roughly every four months.",
        hi: "लगभग हर चार महीने में ₹2,000 की तीन समान किस्तें जारी की जाती हैं।",
      },
      {
        en: "No middleman or application fee on the official portal; e-KYC can be completed online or at a CSC.",
        hi: "आधिकारिक पोर्टल पर कोई शुल्क या बिचौलिया नहीं; e-KYC ऑनलाइन या CSC केंद्र से हो सकता है।",
      },
    ],
    whoItIsFor: [
      {
        en: "All landholding farmer families with cultivable land recorded in their name.",
        hi: "वे सभी किसान परिवार जिनके नाम पर खेती योग्य जमीन दर्ज है।",
      },
      {
        en: "One family is counted as husband, wife, and minor children collectively.",
        hi: "एक परिवार का अर्थ पति, पत्नी और नाबालिग बच्चे हैं।",
      },
      {
        en: "Both rural and urban landholding cultivators who meet exclusion checks.",
        hi: "ग्रामीण और शहरी दोनों क्षेत्रों के पात्र भूमिधारक किसान।",
      },
    ],
    exclusions: [
      {
        en: "Institutional landholders and families where any member paid income tax in the last assessment year.",
        hi: "संस्थागत भूमिधारक या वे परिवार जिनमें कोई सदस्य पिछले वर्ष आयकरदाता रहा हो।",
      },
      {
        en: "Serving or retired government employees (except Class IV / Multi-Tasking Staff) and constitutional post holders.",
        hi: "वर्तमान या सेवानिवृत्त सरकारी अधिकारी (चतुर्थ श्रेणी/MTS को छोड़कर) एवं संवैधानिक पदधारी।",
      },
      {
        en: "Registered professionals such as doctors, engineers, lawyers, chartered accountants, and architects.",
        hi: "पंजीकृत पेशेवर जैसे डॉक्टर, इंजीनियर, वकील, चार्टर्ड अकाउंटेंट और आर्किटेक्ट।",
      },
    ],
    documents: [
      {
        id: "aadhaar",
        name: { en: "Aadhaar Card", hi: "आधार कार्ड" },
        note: {
          en: "Must match name on land records and bank account.",
          hi: "नाम जमीन के कागज और बैंक खाते से मेल खाना चाहिए।",
        },
        required: true,
      },
      {
        id: "land-record",
        name: {
          en: "Land Ownership Paper (Khasra / Khatauni)",
          hi: "जमीन के कागज (खसरा / खतौनी)",
        },
        note: {
          en: "Updated copy showing cultivable land in the applicant's name.",
          hi: "आवेदक के नाम खेती योग्य भूमि दर्शाने वाली अद्यतन नकल।",
        },
        required: true,
      },
      {
        id: "bank-passbook",
        name: {
          en: "Active Bank Account Passbook",
          hi: "बैंक पासबुक (आधार सीडेड)",
        },
        note: {
          en: "Ensure Aadhaar seeding and NPCI DBT mapping are active.",
          hi: "खाता आधार से सीड और DBT/NPCI सक्रिय होना जरूरी है।",
        },
        required: true,
      },
      {
        id: "mobile",
        name: {
          en: "Aadhaar-linked Mobile Number",
          hi: "आधार से जुड़ा मोबाइल नंबर",
        },
        note: {
          en: "Needed for OTP-based e-KYC and instalment SMS alerts.",
          hi: "OTP द्वारा e-KYC और किस्त के संदेश पाने के लिए आवश्यक।",
        },
        required: true,
      },
    ],
    howToApply: [
      {
        title: { en: "Check land & Aadhaar details", hi: "जमीन और आधार विवरण जाँचें" },
        detail: {
          en: "Confirm your name spelling matches across Aadhaar, bank passbook, and Khasra/Khatauni.",
          hi: "देखें कि आधार, बैंक पासबुक और खतौनी में आपका नाम एक जैसा लिखा है।",
        },
      },
      {
        title: { en: "Register on pmkisan.gov.in or CSC", hi: "pmkisan.gov.in या CSC पर पंजीकरण करें" },
        detail: {
          en: "Use 'New Farmer Registration' online, or visit your nearest Common Service Centre (CSC) / Patwari.",
          hi: "पोर्टल पर 'New Farmer Registration' चुनें या नजदीकी CSC केंद्र / पटवारी से संपर्क करें।",
        },
      },
      {
        title: { en: "Complete e-KYC & verify DBT", hi: "e-KYC पूरा करें और DBT जाँचें" },
        detail: {
          en: "Finish OTP or biometric e-KYC so future ₹2,000 instalments credit without delay.",
          hi: "OTP या बायोमेट्रिक e-KYC पूरा करें ताकि ₹2,000 की किस्त बिना रुकावट आए।",
        },
      },
    ],
    ageRange: {
      en: "18+ years (landholder)",
      hi: "18+ वर्ष (भूमिधारक)",
    },
    applicationMode: {
      en: "Online portal / CSC / Patwari",
      hi: "ऑनलाइन पोर्टल / CSC / पटवारी",
    },
    comparisonBenefit: {
      en: "₹6,000/yr direct bank transfer",
      hi: "₹6,000/वर्ष सीधी आर्थिक सहायता",
    },
    searchKeywords: [
      "kisan",
      "farmer",
      "farming",
      "agriculture",
      "crop",
      "kheti",
      "kisani",
      "land",
      "khasra",
      "khatauni",
      "6000",
      "2000",
      "dbt",
      "pm kisan",
      "pmkisan",
      "किसान",
      "खेती",
      "कृषि",
      "जमीन",
      "फसल",
      "किस्त",
      "खेत",
      "पीएम किसान",
      "खाद",
      "बीज",
    ],
  },
  {
    id: "pm-jay",
    code: "PM-JAY",
    category: "health",
    categoryLabel: {
      en: "Health",
      hi: "स्वास्थ्य",
    },
    name: {
      en: "Ayushman Bharat — PM Jan Arogya Yojana",
      hi: "आयुष्मान भारत — पीएम जन आरोग्य योजना",
    },
    shortName: {
      en: "Ayushman Bharat PM-JAY",
      hi: "आयुष्मान भारत PM-JAY",
    },
    ministry: {
      en: "National Health Authority, Ministry of Health",
      hi: "राष्ट्रीय स्वास्थ्य प्राधिकरण, स्वास्थ्य मंत्रालय",
    },
    portalLabel: "beneficiary.nha.gov.in",
    portalUrl: "https://beneficiary.nha.gov.in",
    helplines: ["14555", "1800-111-565"],
    launchedYear: "2018",
    image: "/src/assets/images/scheme_pm_jay_1798692188921.jpg",
    imageAlt: {
      en: "Indian doctor consulting warmly with a senior couple in a sunlit modern hospital",
      hi: "आधुनिक अस्पताल में वरिष्ठ दंपति से सम्मानपूर्वक बात करती हुई भारतीय डॉक्टर",
    },
    headlineBenefit: {
      en: "₹5 Lakh / year",
      hi: "₹5 लाख / वर्ष",
    },
    benefitSubtext: {
      en: "Cashless family hospital cover across India",
      hi: "पूरे भारत में परिवार के लिए कैशलेस अस्पताल इलाज",
    },
    accentColor: "#102A54",
    summary: {
      en: "Free cashless hospital treatment for serious illnesses, surgeries, diagnostics, and medicines at government and empanelled private hospitals.",
      hi: "सरकारी और सूचीबद्ध निजी अस्पतालों में गंभीर बीमारियों, सर्जरी, जाँच और दवाओं के लिए कैशलेस उपचार सुविधा।",
    },
    whatItOffers: [
      {
        en: "Up to ₹5 lakh per eligible family every year for secondary and tertiary hospitalisation.",
        hi: "हर पात्र परिवार को प्रति वर्ष ₹5 लाख तक का कैशलेस अस्पताल सुरक्षा कवच।",
      },
      {
        en: "Covers pre-existing illnesses from day one, medicines, diagnostics, room charges, and 3 days pre- & 15 days post-hospitalisation.",
        hi: "पहले से मौजूद बीमारियाँ पहले दिन से कवर; दवाएँ, जाँच, भर्ती से 3 दिन पहले और 15 दिन बाद तक का खर्च शामिल।",
      },
      {
        en: "No cap on family size or age; usable across any empanelled hospital anywhere in India (portability).",
        hi: "परिवार के आकार या उम्र की कोई सीमा नहीं; देश भर के सूचीबद्ध अस्पतालों में इलाज संभव।",
      },
    ],
    whoItIsFor: [
      {
        en: "Families listed under SECC 2011 rural deprivation and urban occupational categories.",
        hi: "SECC 2011 के ग्रामीण व शहरी मानदंडों में शामिल पात्र परिवार।",
      },
      {
        en: "Antyodaya Anna Yojana (AAY) / eligible NFSA ration card families as notified by states.",
        hi: "राज्यों द्वारा अधिसूचित अंत्योदय अन्न योजना (AAY) एवं पात्र राशन कार्डधारक परिवार।",
      },
      {
        en: "All senior citizens aged 70 years and above under the expanded Ayushman Vay Vandana cover.",
        hi: "70 वर्ष और उससे अधिक आयु के सभी वरिष्ठ नागरिक (आयुष्मान वय वंदना कार्ड)।",
      },
    ],
    exclusions: [
      {
        en: "Does not cover routine outpatient (OPD) clinic visits unless linked to hospitalisation.",
        hi: "सामान्य OPD परामर्श (बिना भर्ती) सामान्यतः इसमें शामिल नहीं हैं।",
      },
      {
        en: "Not available at private hospitals that are not empanelled under PM-JAY.",
        hi: "गैर-सूचीबद्ध (non-empanelled) निजी अस्पतालों में कैशलेस लाभ लागू नहीं होता।",
      },
      {
        en: "Non-eligible households outside SECC/state criteria (other than citizens aged 70+).",
        hi: "70+ वरिष्ठ नागरिकों को छोड़कर, SECC या राज्य सूची से बाहर के परिवार पात्र नहीं।",
      },
    ],
    documents: [
      {
        id: "aadhaar",
        name: { en: "Aadhaar Card", hi: "आधार कार्ड" },
        note: {
          en: "Required for identity verification and issuing the Ayushman Card.",
          hi: "पहचान सत्यापन और आयुष्मान कार्ड बनाने के लिए अनिवार्य।",
        },
        required: true,
      },
      {
        id: "ration-card",
        name: {
          en: "Ration Card / State Family ID / PM Letter",
          hi: "राशन कार्ड / परिवार आईडी / पीएम पत्र",
        },
        note: {
          en: "Used to confirm family members in the beneficiary database.",
          hi: "परिवार के सभी सदस्यों की पात्रता की पुष्टि के लिए।",
        },
        required: true,
      },
      {
        id: "mobile",
        name: {
          en: "Active Mobile Number",
          hi: "सक्रिय मोबाइल नंबर",
        },
        note: {
          en: "For OTP verification on beneficiary.nha.gov.in or Ayushman App.",
          hi: "पोर्टल या आयुष्मान ऐप पर OTP सत्यापन के लिए।",
        },
        required: true,
      },
    ],
    howToApply: [
      {
        title: { en: "Verify eligibility online or by phone", hi: "ऑनलाइन या फोन पर पात्रता जाँचें" },
        detail: {
          en: "Search your name by mobile/ration card on beneficiary.nha.gov.in or call 14555.",
          hi: "beneficiary.nha.gov.in पर मोबाइल/राशन कार्ड से नाम खोजें या 14555 पर कॉल करें।",
        },
      },
      {
        title: { en: "Create your Ayushman Card", hi: "अपना आयुष्मान कार्ड बनवाएँ" },
        detail: {
          en: "Complete free e-KYC via the Ayushman App, a CSC, or the Ayushman Mitra desk at a hospital.",
          hi: "आयुष्मान ऐप, CSC केंद्र या अस्पताल के आयुष्मान मित्र डेस्क से मुफ्त e-KYC कराएँ।",
        },
      },
      {
        title: { en: "Show card at admission", hi: "भर्ती के समय कार्ड दिखाएँ" },
        detail: {
          en: "Present your Ayushman Card and Aadhaar at any empanelled hospital for cashless admission.",
          hi: "कैशलेस इलाज के लिए सूचीबद्ध अस्पताल में आयुष्मान कार्ड और आधार कार्ड दिखाएँ।",
        },
      },
    ],
    ageRange: {
      en: "All ages (special 70+ cover)",
      hi: "सभी आयु (70+ के लिए विशेष कवर)",
    },
    applicationMode: {
      en: "Ayushman App / Portal / Hospital desk",
      hi: "आयुष्मान ऐप / पोर्टल / अस्पताल डेस्क",
    },
    comparisonBenefit: {
      en: "₹5 lakh/yr cashless health cover",
      hi: "₹5 लाख/वर्ष कैशलेस स्वास्थ्य बीमा",
    },
    searchKeywords: [
      "health",
      "hospital",
      "doctor",
      "medical",
      "insurance",
      "treatment",
      "ilaj",
      "dawa",
      "ayushman",
      "pmjay",
      "pm-jay",
      "card",
      "surgery",
      "5 lakh",
      "senior",
      "70",
      "स्वास्थ्य",
      "अस्पताल",
      "इलाज",
      "बीमा",
      "आयुष्मान",
      "दवा",
      "डॉक्टर",
      "ऑपरेशन",
      "बीमारी",
      "वरिष्ठ",
      "5 लाख",
    ],
  },
  {
    id: "ujjwala",
    code: "PMUY",
    category: "cooking",
    categoryLabel: {
      en: "Cooking Fuel",
      hi: "रसोई गैस",
    },
    name: {
      en: "Pradhan Mantri Ujjwala Yojana",
      hi: "प्रधानमंत्री उज्ज्वला योजना",
    },
    shortName: {
      en: "PM Ujjwala Yojana",
      hi: "पीएम उज्ज्वला योजना",
    },
    ministry: {
      en: "Ministry of Petroleum & Natural Gas",
      hi: "पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय",
    },
    portalLabel: "pmuy.gov.in",
    portalUrl: "https://pmuy.gov.in",
    helplines: ["14438", "1800-266-6696"],
    launchedYear: "2016",
    image: "/src/assets/images/scheme_ujjwala_1798692189434.jpg",
    imageAlt: {
      en: "Indian woman cooking comfortably on a clean blue LPG gas flame in a sunlit kitchen",
      hi: "रोशन रसोई में स्वच्छ नीली LPG गैस की लौ पर आराम से खाना बनाती भारतीय महिला",
    },
    headlineBenefit: {
      en: "Free LPG Connection",
      hi: "मुफ्त LPG गैस कनेक्शन",
    },
    benefitSubtext: {
      en: "₹1,600 deposit support for cylinder & regulator",
      hi: "सिलेंडर व रेगुलेटर के लिए ₹1,600 की सहायता",
    },
    accentColor: "#C25E00",
    summary: {
      en: "Provides deposit-free clean LPG cooking gas connections to adult women from low-income households, replacing firewood and coal smoke.",
      hi: "जरूरतमंद परिवारों की वयस्क महिलाओं को धुएँ से मुक्ति और स्वच्छ रसोई ईंधन हेतु बिना सिक्योरिटी डिपॉजिट LPG कनेक्शन।",
    },
    whatItOffers: [
      {
        en: "₹1,600 financial support per connection covering security deposit for 14.2 kg or 5 kg cylinder, pressure regulator, Suraksha hose, and DGCC booklet.",
        hi: "प्रति कनेक्शन ₹1,600 सहायता, जिसमें सिलेंडर सुरक्षा जमा, प्रेशर रेगुलेटर, सुरक्षा होज़ और पासबुक शामिल है।",
      },
      {
        en: "Connection is issued exclusively in the name of the adult woman of the household.",
        hi: "यह कनेक्शन केवल परिवार की वयस्क महिला के नाम जारी किया जाता है।",
      },
      {
        en: "Option to choose a 14.2 kg cylinder, 5 kg cylinder, or 5 kg double-bottle connection (DBC) based on budget.",
        hi: "अपनी सुविधा के अनुसार 14.2 किग्रा, 5 किग्रा या डबल बॉटल (5 किग्रा) कनेक्शन चुनने की सुविधा।",
      },
    ],
    whoItIsFor: [
      {
        en: "Adult woman (18 years or older) belonging to an eligible poor household.",
        hi: "पात्र गरीब परिवार की 18 वर्ष या उससे अधिक आयु की महिला।",
      },
      {
        en: "SC/ST households, PMAY (Gramin), AAY, Most Backward Classes, Forest Dwellers, Tea Garden tribes, Islands/River Islands, or SECC/14-point declaration.",
        hi: "SC/ST, PMAY ग्रामीण, अंत्योदय (AAY), अति पिछड़ा वर्ग, वनवासी, चाय बागान जनजाति एवं SECC परिवार।",
      },
      {
        en: "Household must not already hold any existing LPG connection in any member's name.",
        hi: "परिवार में किसी भी सदस्य के नाम पहले से कोई LPG गैस कनेक्शन नहीं होना चाहिए।",
      },
    ],
    exclusions: [
      {
        en: "Households that already own an active LPG connection from any oil marketing company.",
        hi: "जिन परिवारों में पहले से किसी कंपनी का सक्रिय LPG कनेक्शन मौजूद है।",
      },
      {
        en: "Male applicants or minors under 18 years of age.",
        hi: "पुरुष आवेदक या 18 वर्ष से कम आयु की बालिकाएँ।",
      },
    ],
    documents: [
      {
        id: "kyc",
        name: { en: "Ujjwala KYC Application Form", hi: "उज्ज्वला KYC आवेदन फॉर्म" },
        note: {
          en: "Available free at Indane, Bharatgas, or HP Gas distributors and pmuy.gov.in.",
          hi: "इंडेन, भारतगैस या एचपी गैस वितरक और pmuy.gov.in पर मुफ्त उपलब्ध।",
        },
        required: true,
      },
      {
        id: "aadhaar",
        name: {
          en: "Aadhaar Card (Applicant & Adult Members)",
          hi: "आधार कार्ड (आवेदक व वयस्क सदस्य)",
        },
        note: {
          en: "Required for identity proof and de-duplication check.",
          hi: "पहचान और पुराने कनेक्शन की जाँच के लिए आवश्यक।",
        },
        required: true,
      },
      {
        id: "ration",
        name: {
          en: "Ration Card / Address Proof",
          hi: "राशन कार्ड / पते का प्रमाण",
        },
        note: {
          en: "State-issued ration card showing family composition or self-declaration for migrants.",
          hi: "परिवार के सदस्यों वाला राशन कार्ड (प्रवासियों के लिए स्व-घोषणा पत्र मान्य)।",
        },
        required: true,
      },
      {
        id: "bank",
        name: {
          en: "Bank Account Passbook",
          hi: "बैंक खाता पासबुक",
        },
        note: {
          en: "Required for receiving LPG refill subsidy directly in the bank.",
          hi: "रीफिल सब्सिडी सीधे बैंक खाते में पाने के लिए।",
        },
        required: true,
      },
    ],
    howToApply: [
      {
        title: { en: "Choose a nearby distributor", hi: "नजदीकी गैस एजेंसी चुनें" },
        detail: {
          en: "Apply online at pmuy.gov.in (Indane / Bharatgas / HP Gas) or visit your local distributor.",
          hi: "pmuy.gov.in पर ऑनलाइन आवेदन करें या अपने क्षेत्र की गैस एजेंसी जाएँ।",
        },
      },
      {
        title: { en: "Submit KYC & family Aadhaar", hi: "KYC व परिवार के आधार जमा करें" },
        detail: {
          en: "Hand over the signed KYC form with Aadhaar, ration card, and bank passbook copy.",
          hi: "हस्ताक्षरित KYC फॉर्म के साथ आधार, राशन कार्ड और बैंक पासबुक की प्रति दें।",
        },
      },
      {
        title: { en: "Receive connection & safety demo", hi: "कनेक्शन और सुरक्षा जानकारी लें" },
        detail: {
          en: "After verification, the distributor installs the cylinder and explains safe usage.",
          hi: "सत्यापन के बाद एजेंसी कनेक्शन देती है और सुरक्षित उपयोग समझाती है।",
        },
      },
    ],
    ageRange: {
      en: "Women aged 18+ years",
      hi: "18+ वर्ष की महिलाएँ",
    },
    applicationMode: {
      en: "pmuy.gov.in / LPG distributor",
      hi: "pmuy.gov.in / LPG गैस एजेंसी",
    },
    comparisonBenefit: {
      en: "Free LPG connection (₹1,600 support)",
      hi: "मुफ्त LPG कनेक्शन (₹1,600 सहायता)",
    },
    searchKeywords: [
      "gas",
      "lpg",
      "cylinder",
      "cooking",
      "fuel",
      "stove",
      "chulha",
      "kitchen",
      "ujjwala",
      "pmuy",
      "women",
      "rasoi",
      "indane",
      "bharatgas",
      "hp gas",
      "गैस",
      "सिलेंडर",
      "रसोई",
      "उज्ज्वला",
      "चूल्हा",
      "खाना",
      "ईंधन",
      "महिला",
      "मुफ्त गैस",
    ],
  },
  {
    id: "ppf",
    code: "PPF",
    category: "savings",
    categoryLabel: {
      en: "Savings",
      hi: "बचत",
    },
    name: {
      en: "Public Provident Fund",
      hi: "पब्लिक प्रोविडेंट फंड (PPF)",
    },
    shortName: {
      en: "Public Provident Fund",
      hi: "पब्लिक प्रोविडेंट फंड",
    },
    ministry: {
      en: "Ministry of Finance · India Post & Banks",
      hi: "वित्त मंत्रालय · भारतीय डाक एवं बैंक",
    },
    portalLabel: "indiapost.gov.in",
    portalUrl: "https://www.indiapost.gov.in",
    helplines: ["1800-266-6868"],
    launchedYear: "1968",
    image: "/src/assets/images/scheme_ppf_1798692190172.jpg",
    imageAlt: {
      en: "Classic Indian sandstone bank desk with a fountain pen and savings passbook in morning light",
      hi: "सुबह की धूप में क्लासिक भारतीय बैंक डेस्क पर रखी पासबुक और पेन",
    },
    headlineBenefit: {
      en: "7.1% p.a. Tax-Free",
      hi: "7.1% वार्षिक कर-मुक्त",
    },
    benefitSubtext: {
      en: "Government-backed 15-year compound savings",
      hi: "सरकारी गारंटी वाली 15 साल की सुरक्षित बचत",
    },
    accentColor: "#102A54",
    summary: {
      en: "Safe, sovereign-backed long-term savings account with tax-free compound interest for salaried, self-employed, and family savers.",
      hi: "नौकरीपेशा, स्व-रोजगार और परिवारों के लिए सरकारी सुरक्षा व चक्रवृद्धि ब्याज वाली दीर्घकालिक कर-मुक्त बचत योजना।",
    },
    whatItOffers: [
      {
        en: "Current interest rate of 7.1% per annum, compounded annually and reviewed quarterly by the Ministry of Finance.",
        hi: "वर्तमान में 7.1% वार्षिक चक्रवृद्धि ब्याज (वित्त मंत्रालय द्वारा हर तिमाही समीक्षित)।",
      },
      {
        en: "Deposit ₹500 to ₹1,50,000 per financial year in a lump sum or up to multiple instalments.",
        hi: "हर वित्तीय वर्ष में ₹500 से ₹1,50,000 तक एकमुश्त या किस्तों में जमा कर सकते हैं।",
      },
      {
        en: "Full Exempt-Exempt-Exempt (EEE) status: interest and maturity are tax-free; deposits qualify under Section 80C (Old Tax Regime).",
        hi: "EEE कर-छूट: ब्याज और परिपक्वता राशि पूरी तरह कर-मुक्त; पुरानी कर व्यवस्था में धारा 80C का लाभ।",
      },
      {
        en: "Loan facility from Year 3–6 and partial withdrawal permitted from Year 7 onwards; 15-year maturity extendable in 5-year blocks.",
        hi: "तीसरे से छठे वर्ष में ऋण और सातवें वर्ष से आंशिक निकासी सुविधा; 15 वर्ष बाद 5-5 वर्ष बढ़ाने का विकल्प।",
      },
    ],
    whoItIsFor: [
      {
        en: "Any resident Indian citizen (salaried, self-employed, homemaker, or student).",
        hi: "कोई भी निवासी भारतीय नागरिक (नौकरीपेशा, व्यवसायी, गृहिणी या छात्र)।",
      },
      {
        en: "A parent or legal guardian can open a PPF account on behalf of a minor child.",
        hi: "माता-पिता या कानूनी अभिभावक नाबालिग बच्चे के नाम भी खाता खोल सकते हैं।",
      },
      {
        en: "Only one PPF account is permitted per individual across all banks and post offices.",
        hi: "एक व्यक्ति पूरे देश में केवल एक ही PPF खाता खोल सकता है।",
      },
    ],
    exclusions: [
      {
        en: "Non-Resident Indians (NRIs) and Hindu Undivided Families (HUFs) cannot open new PPF accounts.",
        hi: "अनिवासी भारतीय (NRI) और HUF नया PPF खाता नहीं खोल सकते।",
      },
      {
        en: "Joint accounts are not allowed; you may add nominees instead.",
        hi: "संयुक्त (joint) खाता नहीं खोला जा सकता; नामांकन (nomination) की सुविधा उपलब्ध है।",
      },
    ],
    documents: [
      {
        id: "ppf-form",
        name: { en: "PPF Account Opening Form", hi: "PPF खाता खोलने का फॉर्म" },
        note: {
          en: "Available online via net banking or at any authorised bank / post office.",
          hi: "बैंक/डाकघर शाखा या नेट बैंकिंग में उपलब्ध।",
        },
        required: true,
      },
      {
        id: "pan",
        name: { en: "PAN Card", hi: "पैन कार्ड (PAN)" },
        note: {
          en: "Mandatory for opening a PPF account in India.",
          hi: "PPF खाता खोलने के लिए अनिवार्य।",
        },
        required: true,
      },
      {
        id: "id-address",
        name: {
          en: "Aadhaar / Voter ID / Passport",
          hi: "आधार / वोटर आईडी / पासपोर्ट",
        },
        note: {
          en: "Accepted as identity and current address proof.",
          hi: "पहचान और वर्तमान पते के प्रमाण के रूप में मान्य।",
        },
        required: true,
      },
      {
        id: "photos",
        name: { en: "Passport-Size Photographs", hi: "पासपोर्ट साइज फोटो" },
        note: {
          en: "Usually two recent photos for branch/post office opening.",
          hi: "शाखा या डाकघर में आवेदन के लिए दो ताजा फोटो।",
        },
        required: false,
      },
    ],
    howToApply: [
      {
        title: { en: "Pick your bank or post office", hi: "बैंक या डाकघर चुनें" },
        detail: {
          en: "Log into an authorised bank app/net banking, or visit your nearest India Post branch.",
          hi: "अधिकृत बैंक की नेट बैंकिंग से ऑनलाइन खोलें या नजदीकी डाकघर जाएँ।",
        },
      },
      {
        title: { en: "Submit KYC & nominee", hi: "KYC व नॉमिनी विवरण दें" },
        detail: {
          en: "Complete PAN/Aadhaar verification and add a nominee for family safety.",
          hi: "पैन व आधार सत्यापन करें और परिवार की सुरक्षा के लिए नॉमिनी जोड़ें।",
        },
      },
      {
        title: { en: "Deposit before the 5th of each month", hi: "हर महीने की 5 तारीख से पहले जमा करें" },
        detail: {
          en: "Depositing between the 1st and 5th ensures that month's balance earns full interest.",
          hi: "महीने की 1 से 5 तारीख तक जमा करने पर उसी महीने से पूरा ब्याज मिलता है।",
        },
      },
    ],
    ageRange: {
      en: "Any age (guardian for minors)",
      hi: "कोई भी आयु (नाबालिग हेतु अभिभावक)",
    },
    applicationMode: {
      en: "Authorised Banks & India Post",
      hi: "अधिकृत बैंक व भारतीय डाकघर",
    },
    comparisonBenefit: {
      en: "7.1% p.a. EEE tax-free savings",
      hi: "7.1% वार्षिक कर-मुक्त ब्याज (EEE)",
    },
    searchKeywords: [
      "ppf",
      "savings",
      "tax",
      "80c",
      "investment",
      "interest",
      "post office",
      "bank",
      "deposit",
      "15 year",
      "bachat",
      "public provident fund",
      "बचत",
      "निवेश",
      "टैक्स",
      "कर",
      "ब्याज",
      "डाकघर",
      "बैंक",
      "पीपीएफ",
      "फंड",
    ],
    calculatorType: "ppf",
    annualRate: 7.1,
  },
  {
    id: "ssy",
    code: "SSY",
    category: "savings",
    categoryLabel: {
      en: "Savings",
      hi: "बचत",
    },
    name: {
      en: "Sukanya Samriddhi Yojana",
      hi: "सुकन्या समृद्धि योजना",
    },
    shortName: {
      en: "Sukanya Samriddhi",
      hi: "सुकन्या समृद्धि",
    },
    ministry: {
      en: "Ministry of Finance · Beti Bachao, Beti Padhao",
      hi: "वित्त मंत्रालय · बेटी बचाओ, बेटी पढ़ाओ",
    },
    portalLabel: "indiapost.gov.in",
    portalUrl: "https://www.indiapost.gov.in",
    helplines: ["1800-266-6868"],
    launchedYear: "2015",
    image: "/src/assets/images/scheme_ssy_1798692191374.jpg",
    imageAlt: {
      en: "Young Indian schoolgirl smiling while studying beside a bright window with marigold flowers",
      hi: "खिड़की के पास गेंदे के फूलों और किताबों के साथ मुस्कुराती हुई भारतीय छात्रा",
    },
    headlineBenefit: {
      en: "8.2% p.a. Tax-Free",
      hi: "8.2% वार्षिक कर-मुक्त",
    },
    benefitSubtext: {
      en: "Highest small-savings rate for a daughter's future",
      hi: "बेटी की शिक्षा व भविष्य के लिए उच्चतम सरकारी ब्याज",
    },
    accentColor: "#9A3412",
    summary: {
      en: "A dedicated government-backed savings account under Beti Bachao, Beti Padhao to build an education and future fund for a girl child.",
      hi: "बेटी बचाओ, बेटी पढ़ाओ अभियान के अंतर्गत बालिका की उच्च शिक्षा और सुरक्षित भविष्य के लिए उच्च ब्याज वाली सरकारी बचत योजना।",
    },
    whatItOffers: [
      {
        en: "Current interest rate of 8.2% per annum, compounded annually (reviewed quarterly by the Government of India).",
        hi: "वर्तमान में 8.2% वार्षिक चक्रवृद्धि ब्याज (सरकार द्वारा प्रति तिमाही समीक्षित)।",
      },
      {
        en: "Start with just ₹250 per year and save up to ₹1,50,000 per year for 15 years; full maturity at 21 years from account opening.",
        hi: "सिर्फ ₹250 वार्षिक से शुरुआत, अधिकतम ₹1.5 लाख/वर्ष; 15 साल जमा और 21 वर्ष में परिपक्वता।",
      },
      {
        en: "Up to 50% partial withdrawal allowed for higher education once the girl turns 18 or passes Class 10.",
        hi: "बेटी के 18 वर्ष के होने या 10वीं पास करने पर उच्च शिक्षा हेतु 50% तक निकासी की सुविधा।",
      },
      {
        en: "Complete EEE tax exemption (Old Regime Section 80C deduction up to ₹1.5 lakh, plus tax-free interest and maturity).",
        hi: "पूर्ण EEE कर-छूट: जमा, ब्याज और परिपक्वता राशि तीनों कर-मुक्त।",
      },
    ],
    whoItIsFor: [
      {
        en: "Parents or legal guardians of a resident Indian girl child below 10 years of age at the time of opening.",
        hi: "10 वर्ष से कम आयु की भारतीय बालिका के माता-पिता या कानूनी अभिभावक।",
      },
      {
        en: "Up to 2 accounts per family (one per daughter); extended for twin or triplet girl births.",
        hi: "एक परिवार में अधिकतम 2 बेटियों के खाते (जुड़वाँ/तिड़वाँ बेटियों पर विशेष छूट)।",
      },
    ],
    exclusions: [
      {
        en: "Cannot be opened once the girl child has completed 10 years of age.",
        hi: "बेटी की आयु 10 वर्ष पूरी होने के बाद नया खाता नहीं खोला जा सकता।",
      },
      {
        en: "Not available for non-resident Indian (NRI) girl children.",
        hi: "अनिवासी भारतीय (NRI) बालिकाओं के लिए उपलब्ध नहीं।",
      },
    ],
    documents: [
      {
        id: "birth-cert",
        name: {
          en: "Girl Child's Birth Certificate",
          hi: "बेटी का जन्म प्रमाण पत्र",
        },
        note: {
          en: "Confirms the daughter is under 10 years of age.",
          hi: "यह प्रमाणित करने के लिए कि बेटी की आयु 10 वर्ष से कम है।",
        },
        required: true,
      },
      {
        id: "guardian-id",
        name: {
          en: "Parent / Guardian Aadhaar & PAN",
          hi: "माता-पिता / अभिभावक का आधार व पैन",
        },
        note: {
          en: "Identity and address proof of the guardian operating the account.",
          hi: "खाता संचालित करने वाले अभिभावक की पहचान व पते का प्रमाण।",
        },
        required: true,
      },
      {
        id: "ssy-form",
        name: {
          en: "SSY Opening Form & Photos",
          hi: "SSY आवेदन फॉर्म एवं फोटो",
        },
        note: {
          en: "Available free at India Post or authorised commercial banks.",
          hi: "डाकघर या अधिकृत बैंक शाखा में मुफ्त उपलब्ध।",
        },
        required: true,
      },
    ],
    howToApply: [
      {
        title: { en: "Visit India Post or an authorised bank", hi: "डाकघर या अधिकृत बैंक जाएँ" },
        detail: {
          en: "Most public-sector banks and major private banks offer SSY alongside India Post.",
          hi: "भारतीय डाकघर और सभी प्रमुख सरकारी व अधिकृत बैंकों में खाता खुलता है।",
        },
      },
      {
        title: { en: "Submit birth certificate & KYC", hi: "जन्म प्रमाण पत्र व KYC जमा करें" },
        detail: {
          en: "Provide the daughter's birth certificate and parent/guardian Aadhaar & PAN.",
          hi: "बेटी का जन्म प्रमाण पत्र तथा माता-पिता के आधार/पैन की प्रति दें।",
        },
      },
      {
        title: { en: "Deposit at least ₹250 yearly", hi: "प्रति वर्ष न्यूनतम ₹250 जमा करें" },
        detail: {
          en: "Keep the account active with annual deposits for 15 years via cash, UPI, or standing order.",
          hi: "15 वर्षों तक हर साल नकद, UPI या ऑटो-डेबिट से जमा जारी रखें।",
        },
      },
    ],
    ageRange: {
      en: "Girl child under 10 years",
      hi: "10 वर्ष से कम आयु की बेटी",
    },
    applicationMode: {
      en: "India Post & Authorised Banks",
      hi: "भारतीय डाकघर व अधिकृत बैंक",
    },
    comparisonBenefit: {
      en: "8.2% p.a. girl child fund (EEE)",
      hi: "8.2% वार्षिक ब्याज (बेटी के लिए)",
    },
    searchKeywords: [
      "sukanya",
      "ssy",
      "samriddhi",
      "beti",
      "girl",
      "daughter",
      "education",
      "marriage",
      "child",
      "8.2",
      "savings",
      "tax",
      "post office",
      "सुकन्या",
      "बेटी",
      "बालिका",
      "पढ़ाई",
      "शिक्षा",
      "बचत",
      "समृद्धि",
      "लड़की",
      "बेटी बचाओ",
    ],
    calculatorType: "ssy",
    annualRate: 8.2,
  },
  {
    id: "apy",
    code: "APY",
    category: "pension",
    categoryLabel: {
      en: "Pension",
      hi: "पेंशन",
    },
    name: {
      en: "Atal Pension Yojana",
      hi: "अटल पेंशन योजना",
    },
    shortName: {
      en: "Atal Pension Yojana",
      hi: "अटल पेंशन योजना",
    },
    ministry: {
      en: "PFRDA · Ministry of Finance",
      hi: "PFRDA · वित्त मंत्रालय",
    },
    portalLabel: "npscra.nsdl.co.in",
    portalUrl: "https://www.npscra.nsdl.co.in",
    helplines: ["1800-110-001", "1800-889-1030"],
    launchedYear: "2015",
    image: "/src/assets/images/scheme_apy_1798692192205.jpg",
    imageAlt: {
      en: "Peaceful senior Indian couple sharing morning tea on a sunny courtyard veranda",
      hi: "धूप से भरे आँगन बरामदे में सुबह की चाय का आनंद लेते वरिष्ठ भारतीय दंपति",
    },
    headlineBenefit: {
      en: "₹1,000–₹5,000 / mo",
      hi: "₹1,000–₹5,000 / माह",
    },
    benefitSubtext: {
      en: "Guaranteed lifelong pension starting at age 60",
      hi: "60 वर्ष की आयु से जीवन भर गारंटीशुदा पेंशन",
    },
    accentColor: "#1E3A5F",
    summary: {
      en: "Guaranteed monthly retirement pension designed especially for workers in the unorganised sector, starting from age 60.",
      hi: "असंगठित क्षेत्र के कामगारों व आम नागरिकों के लिए 60 वर्ष की आयु के बाद जीवन भर निश्चित मासिक पेंशन योजना।",
    },
    whatItOffers: [
      {
        en: "Choose a guaranteed monthly pension slab of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 starting at age 60.",
        hi: "60 साल की उम्र से ₹1,000, ₹2,000, ₹3,000, ₹4,000 या ₹5,000 मासिक पेंशन का विकल्प।",
      },
      {
        en: "Monthly contribution depends on your age at joining — joining at 18 costs as little as ₹42/month for ₹1,000 pension or ₹210/month for ₹5,000 pension.",
        hi: "मासिक किस्त जुड़ने की उम्र पर निर्भर — 18 की उम्र में ₹5,000 पेंशन हेतु सिर्फ ₹210/माह।",
      },
      {
        en: "After the subscriber's lifetime, the same pension continues to the spouse; after both pass away, the accumulated corpus goes to the nominee.",
        hi: "अभिदाता के बाद जीवनसाथी को वही पेंशन मिलती है और अंत में जमा राशि नॉमिनी को लौटा दी जाती है।",
      },
    ],
    whoItIsFor: [
      {
        en: "Any Indian citizen aged between 18 and 40 years (unorganised workers, shopkeepers, drivers, artisans, domestic staff).",
        hi: "18 से 40 वर्ष का कोई भी भारतीय नागरिक (मजदूर, दुकानदार, चालक, कारीगर आदि)।",
      },
      {
        en: "Must hold an active savings bank account or post office savings account with auto-debit enabled.",
        hi: "बैंक या डाकघर में सक्रिय बचत खाता होना चाहिए जहाँ से ऑटो-डेबिट हो सके।",
      },
    ],
    exclusions: [
      {
        en: "Anyone who is or has been an income-tax payer cannot join APY on or after 1 October 2022.",
        hi: "1 अक्टूबर 2022 से आयकरदाता (income tax payer) APY में शामिल होने के पात्र नहीं हैं।",
      },
      {
        en: "Citizens below 18 years or above 40 years cannot enrol.",
        hi: "18 वर्ष से कम या 40 वर्ष से अधिक आयु के नागरिक इसमें नहीं जुड़ सकते।",
      },
    ],
    documents: [
      {
        id: "aadhaar",
        name: { en: "Aadhaar Card", hi: "आधार कार्ड" },
        note: {
          en: "Primary KYC and age verification document.",
          hi: "पहचान और आयु सत्यापन हेतु प्राथमिक दस्तावेज।",
        },
        required: true,
      },
      {
        id: "savings-account",
        name: {
          en: "Savings Bank Account / Passbook",
          hi: "बचत बैंक खाता / पासबुक",
        },
        note: {
          en: "Monthly, quarterly, or half-yearly contribution is auto-debited.",
          hi: "किस्त मासिक, तिमाही या छमाही रूप से अपने-आप कटती है।",
        },
        required: true,
      },
      {
        id: "mobile",
        name: { en: "Active Mobile Number", hi: "सक्रिय मोबाइल नंबर" },
        note: {
          en: "For SMS confirmation of contributions and PRAN card updates.",
          hi: "PRAN कार्ड और किस्त कटने के संदेश प्राप्त करने के लिए।",
        },
        required: true,
      },
      {
        id: "nominee",
        name: {
          en: "Spouse & Nominee Details",
          hi: "जीवनसाथी और नॉमिनी का विवरण",
        },
        note: {
          en: "Name, relationship, and date of birth to protect family payouts.",
          hi: "परिवार को पेंशन व जमा राशि सुरक्षित दिलाने के लिए आवश्यक।",
        },
        required: false,
      },
    ],
    howToApply: [
      {
        title: { en: "Apply via your bank or online", hi: "अपने बैंक या ऑनलाइन आवेदन करें" },
        detail: {
          en: "Use your bank's mobile app / net banking (under Social Security / APY) or visit your branch.",
          hi: "बैंक ऐप/नेट बैंकिंग में 'Social Security / APY' चुनें या बैंक शाखा में जाएँ।",
        },
      },
      {
        title: { en: "Choose pension slab & frequency", hi: "पेंशन राशि व किस्त अवधि चुनें" },
        detail: {
          en: "Pick ₹1,000–₹5,000 monthly pension and choose monthly, quarterly, or half-yearly auto-debit.",
          hi: "₹1,000–₹5,000 पेंशन चुनें और मासिक, तिमाही या छमाही ऑटो-डेबिट तय करें।",
        },
      },
      {
        title: { en: "Save your PRAN number", hi: "अपना PRAN नंबर संभाल कर रखें" },
        detail: {
          en: "Download your e-PRAN from npscra.nsdl.co.in once activated to track contributions.",
          hi: "खाता चालू होने पर npscra.nsdl.co.in से अपना e-PRAN डाउनलोड करें।",
        },
      },
    ],
    ageRange: {
      en: "18 to 40 years (non-taxpayer)",
      hi: "18 से 40 वर्ष (गैर-आयकरदाता)",
    },
    applicationMode: {
      en: "Bank Branch / Net Banking / e-APY",
      hi: "बैंक शाखा / नेट बैंकिंग / e-APY",
    },
    comparisonBenefit: {
      en: "₹1,000–₹5,000/mo pension at 60",
      hi: "60 के बाद ₹1,000–₹5,000/माह पेंशन",
    },
    searchKeywords: [
      "pension",
      "atal",
      "apy",
      "retirement",
      "old age",
      "senior",
      "60",
      "5000",
      "1000",
      "monthly",
      "worker",
      "unorganised",
      "pfrda",
      "pran",
      "पेंशन",
      "अटल",
      "बुढ़ापा",
      "रिटायरमेंट",
      "60 साल",
      "मासिक",
      "मजदूर",
      "असंगठित",
      "5000",
    ],
    calculatorType: "apy",
  },
];

// Official PFRDA APY illustrative monthly contribution chart (for ages 18, 20, 25, 30, 35, 40)
export const APY_CONTRIBUTION_TABLE: Record<
  number,
  Record<1000 | 2000 | 3000 | 4000 | 5000, number>
> = {
  18: { 1000: 42, 2000: 84, 3000: 126, 4000: 168, 5000: 210 },
  20: { 1000: 50, 2000: 100, 3000: 150, 4000: 198, 5000: 248 },
  25: { 1000: 76, 2000: 151, 3000: 226, 4000: 301, 5000: 376 },
  30: { 1000: 116, 2000: 231, 3000: 347, 4000: 462, 5000: 577 },
  35: { 1000: 181, 2000: 362, 3000: 543, 4000: 722, 5000: 902 },
  40: { 1000: 291, 2000: 582, 3000: 873, 4000: 1164, 5000: 1454 },
};
