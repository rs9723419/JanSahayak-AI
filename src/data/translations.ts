import type { Language, SchemeCategory } from "./schemes";

export interface UIStrings {
  brand: string;
  navSchemes: string;
  navPortals: string;
  navHow: string;
  navCompare: string;
  navHelplines: string;
  langToggle: string;
  kicker: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  searchButton: string;
  askAiButton: string;
  askAiLoading: string;
  voiceStart: string;
  voiceStop: string;
  voiceListening: string;
  voiceUnsupported: string;
  voiceHint: string;
  tryLabel: string;
  suggestions: string[];
  categories: Record<SchemeCategory, string>;
  resultsShowing: (count: number, total: number) => string;
  clearSearch: string;
  noResultsTitle: string;
  noResultsDesc: string;
  askAiCardTitle: string;
  askAiMatchedLabel: string;
  askAiDocsLabel: string;
  askAiClose: string;
  askAiFallbackHint: string;
  viewDetails: string;
  docsCountLabel: (n: number) => string;
  howTitle: string;
  howSubtitle: string;
  howSteps: { num: string; title: string; desc: string }[];
  compareTitle: string;
  compareSubtitle: string;
  colScheme: string;
  colCategory: string;
  colBenefit: string;
  colEligibility: string;
  colPortal: string;
  helplinesTitle: string;
  helplinesSubtitle: string;
  helplineCopy: string;
  helplineCopied: string;
  modalWhatOffers: string;
  modalWhoFor: string;
  modalExclusions: string;
  modalDocsTitle: string;
  modalDocsSubtitle: string;
  modalDocsReady: (checked: number, total: number) => string;
  modalPrint: string;
  modalHowApply: string;
  modalOfficialPortal: string;
  modalHelpline: string;
  modalClose: string;
  calcTitlePpf: string;
  calcTitleSsy: string;
  calcTitleApy: string;
  calcAnnualLabel: string;
  calcInvested: string;
  calcInterest: string;
  calcMaturity: string;
  calcDisclaimer: string;
  calcApyAgeLabel: string;
  calcApyPensionLabel: string;
  calcApyMonthlyOut: string;
  calcApyCorpus: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  footerCredit: string;
}

export const UI_COPY: Record<Language, UIStrings> = {
  en: {
    brand: "JanSahayak AI",
    navSchemes: "Schemes",
    navPortals: "Portals",
    navHow: "How It Works",
    navCompare: "Compare",
    navHelplines: "Helplines",
    langToggle: "हिंदी",
    kicker: "24 Schemes · 49 Citizen Portals · English & Hindi",
    heroTitle: "Indian government schemes & portals, explained simply.",
    heroSubtitle:
      "Type or speak in English, Hindi, or Hinglish for instant answers on benefits, eligibility, documents, internships, UMANG, myScheme, and job portals.",
    searchPlaceholder: "Search schemes or ask — e.g. internship, solar, house, mudra loan, sarkari result…",
    searchButton: "Search",
    askAiButton: "Ask JanSahayak AI",
    askAiLoading: "Checking…",
    voiceStart: "Speak keyword",
    voiceStop: "Stop listening",
    voiceListening: "Listening… speak in English or Hindi",
    voiceUnsupported: "Voice search is not supported in this browser. Please type your keyword.",
    voiceHint: "Microphone searches in Indian English or Hindi.",
    tryLabel: "Try:",
    suggestions: ["internship ₹9,000", "farmer ₹6,000", "hospital 5 lakh", "solar ₹78,000", "business loan", "sarkari result"],
    categories: {
      all: "All Schemes",
      farming: "Farming",
      health: "Health & Insurance",
      cooking: "Energy & Fuel",
      housing: "Housing",
      business: "Business & Work",
      education: "Education & Skills",
      savings: "Savings",
      pension: "Pension & Welfare",
    },
    resultsShowing: (count, total) => `Showing ${count} of ${total} schemes`,
    clearSearch: "Reset search",
    noResultsTitle: "No direct scheme match found",
    noResultsDesc: "Try a simpler word like farmer, hospital, gas, savings, daughter, or pension — or ask JanSahayak AI in plain words.",
    askAiCardTitle: "JanSahayak AI Answer",
    askAiMatchedLabel: "Relevant schemes:",
    askAiDocsLabel: "Documents to keep ready:",
    askAiClose: "Dismiss",
    askAiFallbackHint: "Answer grounded in the 24 verified government schemes and 49 citizen portals listed on this page.",
    viewDetails: "Read full guide",
    docsCountLabel: (n) => `${n} documents`,
    howTitle: "How to use this guide",
    howSubtitle: "Designed so you can understand your options in under a minute before visiting a bank, post office, CSC, or official portal.",
    howSteps: [
      {
        num: "01.",
        title: "Type or speak in your language",
        desc: "Enter a plain keyword or tap the microphone to speak in English or Hindi — words like kheti, ilaj, gas, beti, or pension all work.",
      },
      {
        num: "02.",
        title: "Check benefits & who qualifies",
        desc: "Open any scheme card to read exact payouts, interest rates, eligibility criteria, and important exclusions without official jargon.",
      },
      {
        num: "03.",
        title: "Tick off documents before you go",
        desc: "Use the built-in document checklist, print it if needed, and head straight to the verified official portal or nearest helpline.",
      },
    ],
    compareTitle: "At-a-glance comparison",
    compareSubtitle: "Quick summary of benefits, eligibility age, and verified government portals across all 24 schemes.",
    colScheme: "Scheme",
    colCategory: "Sector",
    colBenefit: "Key Benefit",
    colEligibility: "Who Can Apply",
    colPortal: "Official Portal",
    helplinesTitle: "Official helplines & public portals",
    helplinesSubtitle: "Always verify final applications on official .gov.in portals or toll-free government lines.",
    helplineCopy: "Copy",
    helplineCopied: "Copied",
    modalWhatOffers: "What this scheme offers",
    modalWhoFor: "Who it is for",
    modalExclusions: "Key exclusions to note",
    modalDocsTitle: "Documents to keep ready",
    modalDocsSubtitle: "Check off each document as you gather it before applying.",
    modalDocsReady: (checked, total) => `${checked} of ${total} ready`,
    modalPrint: "Print checklist",
    modalHowApply: "Simple steps to apply",
    modalOfficialPortal: "Open official portal",
    modalHelpline: "Toll-free helpline",
    modalClose: "Close guide",
    calcTitlePpf: "15-Year PPF Savings Estimator",
    calcTitleSsy: "21-Year Sukanya Samriddhi Estimator",
    calcTitleApy: "APY Monthly Contribution Lookup",
    calcAnnualLabel: "Yearly deposit",
    calcInvested: "Total deposited",
    calcInterest: "Estimated interest",
    calcMaturity: "Estimated maturity",
    calcDisclaimer: "Illustrative estimate at current notified rate (compounded annually). Actual Government rates are reviewed quarterly.",
    calcApyAgeLabel: "Your joining age",
    calcApyPensionLabel: "Monthly pension at age 60",
    calcApyMonthlyOut: "Monthly auto-debit",
    calcApyCorpus: "Indicative nominee corpus",
    disclaimerTitle: "Independent public guide",
    disclaimerBody:
      "JanSahayak AI is an independent citizen information project built to simplify public welfare information. It is not an official Government of India website. Always verify current rates, dates, and eligibility on the linked .gov.in portals.",
    footerCredit: "Developed & managed by devankit624",
  },
  hi: {
    brand: "JanSahayak AI",
    navSchemes: "योजनाएँ",
    navPortals: "पोर्टल",
    navHow: "कैसे उपयोग करें",
    navCompare: "तुलना",
    navHelplines: "हेल्पलाइन",
    langToggle: "English",
    kicker: "24 योजनाएँ · 49 नागरिक पोर्टल · हिंदी एवं अंग्रेजी",
    heroTitle: "भारत की प्रमुख सरकारी योजनाएँ व पोर्टल, आसान भाषा में।",
    heroSubtitle:
      "हिंदी, अंग्रेजी या Hinglish में लिखें या बोलकर खोजें और तुरंत लाभ, पात्रता, दस्तावेज, इंटर्नशिप, UMANG, myScheme व नौकरी पोर्टल देखें।",
    searchPlaceholder: "खोजें या पूछें — जैसे इंटर्नशिप, सोलर, आवास, मुद्रा लोन, सरकारी रिजल्ट…",
    searchButton: "खोजें",
    askAiButton: "JanSahayak AI से पूछें",
    askAiLoading: "जाँच रहे हैं…",
    voiceStart: "बोलकर खोजें",
    voiceStop: "सुनना बंद करें",
    voiceListening: "सुन रहे हैं… हिंदी या अंग्रेजी में बोलें",
    voiceUnsupported: "इस ब्राउज़र में वॉइस खोज उपलब्ध नहीं है। कृपया शब्द टाइप करें।",
    voiceHint: "माइक्रोफ़ोन हिंदी और अंग्रेजी दोनों समझता है।",
    tryLabel: "खोजकर देखें:",
    suggestions: ["इंटर्नशिप ₹9,000", "किसान ₹6,000", "अस्पताल 5 लाख", "सोलर ₹78,000", "व्यापार लोन", "सरकारी रिजल्ट"],
    categories: {
      all: "सभी योजनाएँ",
      farming: "खेती-किसानी",
      health: "स्वास्थ्य व बीमा",
      cooking: "ऊर्जा व रसोई",
      housing: "आवास",
      business: "व्यापार व रोजगार",
      education: "शिक्षा व कौशल",
      savings: "बचत",
      pension: "पेंशन व कल्याण",
    },
    resultsShowing: (count, total) => `${total} में से ${count} योजनाएँ दिखाई जा रही हैं`,
    clearSearch: "खोज साफ करें",
    noResultsTitle: "कोई सीधी योजना नहीं मिली",
    noResultsDesc: "किसान, अस्पताल, गैस, बेटी, बचत या पेंशन जैसे सरल शब्द आज़माएँ — या ऊपर दिए बटन से AI सहायक से पूछें।",
    askAiCardTitle: "JanSahayak AI का उत्तर",
    askAiMatchedLabel: "उपयुक्त योजनाएँ:",
    askAiDocsLabel: "तैयार रखने योग्य दस्तावेज:",
    askAiClose: "बंद करें",
    askAiFallbackHint: "यह उत्तर इस पृष्ठ पर दी गई 24 सत्यापित सरकारी योजनाओं और 49 नागरिक पोर्टल की जानकारी पर आधारित है।",
    viewDetails: "पूरी जानकारी पढ़ें",
    docsCountLabel: (n) => `${n} दस्तावेज`,
    howTitle: "इस मार्गदर्शिका का उपयोग कैसे करें",
    howSubtitle: "बैंक, डाकघर, CSC या सरकारी पोर्टल जाने से पहले एक मिनट में सही जानकारी समझें।",
    howSteps: [
      {
        num: "01.",
        title: "अपनी भाषा में लिखें या बोलें",
        desc: "सामान्य कीवर्ड लिखें या माइक्रोफ़ोन दबाकर हिंदी या अंग्रेजी में बोलें — जैसे खेती, इलाज, गैस, बेटी या पेंशन।",
      },
      {
        num: "02.",
        title: "लाभ और पात्रता जाँचें",
        desc: "किसी भी योजना कार्ड पर क्लिक करके राशि, ब्याज दर, पात्रता और महत्वपूर्ण शर्तें सरल शब्दों में पढ़ें।",
      },
      {
        num: "03.",
        title: "आवेदन से पहले दस्तावेज जाँचें",
        desc: "चेकलिस्ट पर अपने तैयार कागजों को टिक करें, जरूरत हो तो प्रिंट लें और सीधे आधिकारिक पोर्टल पर जाएँ।",
      },
    ],
    compareTitle: "एक नज़र में तुलना",
    compareSubtitle: "सभी 24 योजनाओं के मुख्य लाभ, आयु सीमा और आधिकारिक पोर्टल की संक्षिप्त तालिका।",
    colScheme: "योजना",
    colCategory: "क्षेत्र",
    colBenefit: "मुख्य लाभ",
    colEligibility: "पात्रता",
    colPortal: "आधिकारिक पोर्टल",
    helplinesTitle: "आधिकारिक हेल्पलाइन और पोर्टल",
    helplinesSubtitle: "अंतिम आवेदन हमेशा सरकारी .gov.in पोर्टल या टोल-फ्री नंबर से सत्यापित करें।",
    helplineCopy: "कॉपी",
    helplineCopied: "कॉपी हुआ",
    modalWhatOffers: "यह योजना क्या लाभ देती है",
    modalWhoFor: "यह योजना किसके लिए है",
    modalExclusions: "ध्यान देने योग्य शर्तें / अपवाद",
    modalDocsTitle: "तैयार रखने योग्य दस्तावेज",
    modalDocsSubtitle: "आवेदन से पहले अपने पास मौजूद दस्तावेजों पर टिक लगाएँ।",
    modalDocsReady: (checked, total) => `${total} में से ${checked} तैयार`,
    modalPrint: "सूची प्रिंट करें",
    modalHowApply: "आवेदन के सरल चरण",
    modalOfficialPortal: "आधिकारिक पोर्टल खोलें",
    modalHelpline: "टोल-फ्री हेल्पलाइन",
    modalClose: "बंद करें",
    calcTitlePpf: "15-वर्षीय PPF बचत अनुमान",
    calcTitleSsy: "21-वर्षीय सुकन्या समृद्धि अनुमान",
    calcTitleApy: "APY मासिक किस्त तालिका",
    calcAnnualLabel: "वार्षिक जमा राशि",
    calcInvested: "कुल जमा राशि",
    calcInterest: "अनुमानित ब्याज",
    calcMaturity: "अनुमानित कुल राशि",
    calcDisclaimer: "वर्तमान दर पर अनुमानित गणना (वार्षिक चक्रवृद्धि)। सरकार हर तिमाही ब्याज दरों की समीक्षा करती है।",
    calcApyAgeLabel: "जुड़ने की आपकी उम्र",
    calcApyPensionLabel: "60 वर्ष पर मासिक पेंशन",
    calcApyMonthlyOut: "मासिक ऑटो-डेबिट",
    calcApyCorpus: "नॉमिनी हेतु सांकेतिक राशि",
    disclaimerTitle: "स्वतंत्र जन-मार्गदर्शिका",
    disclaimerBody:
      "JanSahayak AI सरकारी योजनाओं की जानकारी आसान भाषा में देने वाली एक स्वतंत्र नागरिक पहल है। यह भारत सरकार की आधिकारिक वेबसाइट नहीं है। आवेदन से पहले हमेशा संबंधित .gov.in पोर्टल पर ताजा नियमों की पुष्टि करें।",
    footerCredit: "Developed & managed by devankit624",
  },
};
