import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Mic,
  MicOff,
  Moon,
  Phone,
  RotateCcw,
  Search,
  Send,
  Sun,
  X,
} from "lucide-react";
import { ALL_SCHEMES } from "./data/allSchemes";
import type { Language, SchemeCategory, SchemeData } from "./data/schemes";
import { PORTALS } from "./data/portals";
import { UI_COPY } from "./data/translations";
import {
  AshokaChakraMark,
  NationalCivicSeal,
  PortalDirectoryMarks,
} from "./components/CivicEmblems";
import { SchemeCard } from "./components/SchemeCard";
import { SchemeDetailModal } from "./components/SchemeDetailModal";
import { PortalsDirectory } from "./components/PortalsDirectory";
import { runOfflineAssistant } from "./utils/offlineAssistant";
import type { OfflineAiResult, ReplyTone } from "./utils/offlineAssistant";

interface AiGuideResult {
  answer: string;
  answerEnglish?: string;
  answerHinglish?: string;
  answerHindi?: string;
  quickTip?: string;
  matchedSchemeIds: string[];
  keyDocuments: string[];
  isOffline?: boolean;
}

function renderBoldText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#102A54] dark:text-[#F8FAFC]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: { transcript: string };
    };
  };
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const CATEGORIES: SchemeCategory[] = [
  "all",
  "farming",
  "health",
  "cooking",
  "housing",
  "business",
  "education",
  "savings",
  "pension",
];

// Precomputed once at module load for sub-millisecond instant keyword matching
const SCHEME_SEARCH_INDEX = new Map<string, string>(
  ALL_SCHEMES.map((scheme) => [
    scheme.id,
    [
      scheme.code,
      scheme.name.en,
      scheme.name.hi,
      scheme.shortName.en,
      scheme.shortName.hi,
      scheme.categoryLabel.en,
      scheme.categoryLabel.hi,
      scheme.ministry.en,
      scheme.ministry.hi,
      scheme.summary.en,
      scheme.summary.hi,
      scheme.headlineBenefit.en,
      scheme.headlineBenefit.hi,
      ...scheme.searchKeywords,
    ]
      .join(" ")
      .toLowerCase(),
  ])
);

function scoreSchemeMatch(scheme: SchemeData, normalizedQuery: string): number {
  if (!normalizedQuery) return 1;
  const haystack = SCHEME_SEARCH_INDEX.get(scheme.id) ?? "";
  if (haystack.includes(normalizedQuery)) return 10;

  const tokens = normalizedQuery.split(/\s+/);
  let hits = 0;
  for (const token of tokens) {
    if (token.length >= 2 && haystack.includes(token)) {
      hits += 1;
    }
  }
  return hits;
}

function getInitialTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  try {
    const saved = localStorage.getItem("jansahayak-theme");
    if (saved === "dark" || saved === "light") return saved;
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
  } catch {
    // Ignore storage access errors
  }
  return "light";
}

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<SchemeCategory>("all");
  const [selectedScheme, setSelectedScheme] = useState<SchemeData | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [copiedHelpline, setCopiedHelpline] = useState<string | null>(null);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AiGuideResult | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [replyTone, setReplyTone] = useState<ReplyTone>("hinglish");

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const aiAbortRef = useRef<AbortController | null>(null);
  const aiCacheRef = useRef<Map<string, AiGuideResult>>(new Map());
  const copy = UI_COPY[language];

  useEffect(() => {
    document.documentElement.lang = language === "hi" ? "hi" : "en";
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("jansahayak-theme", theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      aiAbortRef.current?.abort();
    };
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase().replace(/\s+/g, " ");

  const filteredSchemes = useMemo(() => {
    const list: { scheme: SchemeData; score: number }[] = [];
    for (const scheme of ALL_SCHEMES) {
      if (activeCategory !== "all" && scheme.category !== activeCategory) {
        continue;
      }
      const score = scoreSchemeMatch(scheme, normalizedQuery);
      if (score > 0) {
        list.push({ scheme, score });
      }
    }
    if (normalizedQuery) {
      list.sort((a, b) => b.score - a.score);
    }
    return list.map((item) => item.scheme);
  }, [activeCategory, normalizedQuery]);

  const highlightedIds = useMemo(() => {
    return new Set(aiResult?.matchedSchemeIds ?? []);
  }, [aiResult]);

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
    setVoiceError(null);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleVoiceToggle = () => {
    setVoiceError(null);
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceError(copy.voiceUnsupported);
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = language === "hi" ? "hi-IN" : "en-IN";
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let combined = "";
        let isFinal = false;
        for (let i = 0; i < event.results.length; i++) {
          const result = event.results[i];
          combined += result[0]?.transcript ?? "";
          if (result.isFinal) isFinal = true;
        }
        const cleaned = combined.trim();
        if (cleaned) {
          setSearchQuery(cleaned);
          setActiveCategory("all");
          setAiError(null);
          if (isFinal) {
            document
              .getElementById("schemes")
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setVoiceError(
          language === "hi"
            ? "आवाज़ सुनाई नहीं दी। कृपया माइक्रोफ़ोन अनुमति जाँचें या टाइप करें।"
            : "Could not capture speech. Please check microphone permission or type your keyword."
        );
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceError(copy.voiceUnsupported);
    }
  };

  const handleAskOffline = (customQuery?: string, toneOverride?: ReplyTone) => {
    const q = (customQuery ?? searchQuery).trim();
    if (!q) {
      searchInputRef.current?.focus();
      return;
    }
    aiAbortRef.current?.abort();
    setAiLoading(false);
    setAiError(null);
    const activeTone = toneOverride ?? (language === "hi" ? "hindi" : replyTone);
    const offline: OfflineAiResult = runOfflineAssistant(q, activeTone);
    setAiResult({
      answer: offline.answer,
      answerEnglish: offline.answerEnglish,
      answerHinglish: offline.answerHinglish,
      answerHindi: offline.answerHindi,
      quickTip: offline.quickTip,
      matchedSchemeIds: offline.matchedSchemeIds,
      keyDocuments: offline.keyDocuments,
      isOffline: true,
    });
  };

  const handleToneChange = (nextTone: ReplyTone) => {
    setReplyTone(nextTone);
    if (aiResult?.isOffline && searchQuery.trim()) {
      handleAskOffline(searchQuery, nextTone);
    } else if (aiResult?.isOffline) {
      setAiResult((prev) =>
        prev
          ? {
              ...prev,
              answer:
                nextTone === "hinglish"
                  ? prev.answerHinglish ?? prev.answer
                  : nextTone === "hindi"
                  ? prev.answerHindi ?? prev.answer
                  : prev.answerEnglish ?? prev.answer,
            }
          : null
      );
    }
  };

  const handleAskAi = async (customQuery?: string) => {
    const q = (customQuery ?? searchQuery).trim();
    if (!q) {
      searchInputRef.current?.focus();
      return;
    }

    const cacheKey = `${language}:${q.toLowerCase().replace(/\s+/g, " ")}`;
    const cached = aiCacheRef.current.get(cacheKey);
    if (cached) {
      aiAbortRef.current?.abort();
      setAiError(null);
      setAiResult(cached);
      setAiLoading(false);
      return;
    }

    // Cancel any previous in-flight request so the newest query always wins
    aiAbortRef.current?.abort();
    const controller = new AbortController();
    aiAbortRef.current = controller;

    setAiLoading(true);
    setAiError(null);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, language }),
        signal: controller.signal,
      });

      const data = (await response.json()) as AiGuideResult & { error?: string };
      if (!response.ok) {
        setAiError(
          data.error ||
            (language === "hi"
              ? "ऑनलाइन उत्तर अभी उपलब्ध नहीं है। ऊपर ऑफलाइन उत्तर तुरंत देख सकते हैं।"
              : "Online AI reply is unavailable right now. Your instant offline reply stays visible.")
        );
        return;
      }

      const result: AiGuideResult = {
        answer: data.answer,
        matchedSchemeIds: Array.isArray(data.matchedSchemeIds)
          ? data.matchedSchemeIds
          : [],
        keyDocuments: Array.isArray(data.keyDocuments) ? data.keyDocuments : [],
        isOffline: false,
      };
      aiCacheRef.current.set(cacheKey, result);
      setAiResult(result);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      setAiError(
        language === "hi"
          ? "ऑनलाइन सर्वर से संपर्क नहीं हो सका — ऑफलाइन उत्तर ऊपर उपलब्ध है।"
          : "Could not reach the online server — your instant offline answer is ready above."
      );
    } finally {
      if (aiAbortRef.current === controller) {
        setAiLoading(false);
      }
    }
  };

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setActiveCategory("all");
    handleAskOffline(trimmed);
  };

  const handleSuggestionClick = (term: string) => {
    setSearchQuery(term);
    setActiveCategory("all");
    handleAskOffline(term);
  };

  const handleClear = () => {
    aiAbortRef.current?.abort();
    setAiLoading(false);
    setSearchQuery("");
    setActiveCategory("all");
    setAiResult(null);
    setAiError(null);
    searchInputRef.current?.focus();
  };

  const handleCopyHelpline = async (number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedHelpline(number);
      setTimeout(() => setCopiedHelpline(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B] dark:bg-[#0D1321] dark:text-[#F1F5F9] transition-colors duration-200 ${
        language === "hi" ? "hindi-text" : ""
      }`}
    >
      {/* Subtle 3px Indian Civic Tricolor Top Rule */}
      <div className="tricolor-rule h-[3px] w-full" aria-hidden="true" />

      {/* Top Navigation Bar — 3-zone contract */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 dark:bg-[#0D1321]/95 backdrop-blur-sm border-b border-[#E4E1D9] dark:border-[#26324A] transition-colors duration-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-[20px] font-bold tracking-tight text-[#102A54] dark:text-[#F1F5F9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B] rounded"
          >
            JanSahayak AI
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-[14px] font-medium text-[#52525B] dark:text-[#CBD5E1]"
          >
            <a
              href="#schemes"
              className="hover:text-[#102A54] dark:hover:text-[#F59E0B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navSchemes}
            </a>
            <a
              href="#portals"
              className="hover:text-[#102A54] dark:hover:text-[#F59E0B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navPortals}
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#102A54] dark:hover:text-[#F59E0B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navHow}
            </a>
            <a
              href="#compare"
              className="hover:text-[#102A54] dark:hover:text-[#F59E0B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navCompare}
            </a>
            <a
              href="#helplines"
              className="hover:text-[#102A54] dark:hover:text-[#F59E0B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navHelplines}
            </a>
          </nav>

          {/* Zone 3: Theme toggle icon + primary language button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleTheme}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E] text-[#18181B] dark:text-[#F59E0B] hover:border-[#102A54] dark:hover:border-[#F59E0B] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B]"
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleLanguage}
              className="px-4 py-2 rounded-lg bg-[#102A54] dark:bg-[#F59E0B] text-white dark:text-[#0D1321] text-[13px] font-semibold hover:bg-[#0B1E3D] dark:hover:bg-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B] dark:focus-visible:ring-offset-[#0D1321]"
              aria-label={
                language === "en"
                  ? "Switch language to Hindi"
                  : "Switch language to English"
              }
            >
              {copy.langToggle}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Masthead & Dominant Voice/Text Search Anchor */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-10 md:pt-16 md:pb-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-5">
              <NationalCivicSeal className="w-16 h-16" />
            </div>

            <p className="text-[13px] font-medium text-[#52525B] dark:text-[#94A3B8] tracking-wide">
              {copy.kicker}
            </p>

            <h1
              className="mt-3 font-serif font-semibold text-[#18181B] dark:text-[#F8FAFC] tracking-tight leading-[1.12]"
              style={{
                fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)",
                textWrap: "balance",
              }}
            >
              {copy.heroTitle}
            </h1>

            <p className="mt-4 text-[16px] sm:text-[17px] text-[#52525B] dark:text-[#CBD5E1] leading-relaxed max-w-2xl mx-auto">
              {copy.heroSubtitle}
            </p>

            {/* Primary Search & Voice Input */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-8 rounded-2xl bg-white dark:bg-[#141C2E] border border-[#D4CFC3] dark:border-[#2E3C59] focus-within:border-[#102A54] dark:focus-within:border-[#F59E0B] focus-within:ring-2 focus-within:ring-[#102A54]/15 dark:focus-within:ring-[#F59E0B]/20 transition-all p-2"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex items-center flex-1 min-w-0 px-3">
                  <Search
                    className="w-5 h-5 text-[#52525B] dark:text-[#94A3B8] shrink-0"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (aiError) setAiError(null);
                    }}
                    placeholder={copy.searchPlaceholder}
                    className="w-full h-12 px-3 bg-transparent text-[15px] sm:text-[16px] text-[#18181B] dark:text-[#F1F5F9] placeholder:text-[#71717A] dark:placeholder:text-[#64748B] focus:outline-none"
                    aria-label={copy.searchPlaceholder}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="p-1.5 text-[#71717A] dark:text-[#94A3B8] hover:text-[#18181B] dark:hover:text-[#F1F5F9] cursor-pointer"
                      aria-label={copy.clearSearch}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleVoiceToggle}
                    className={`inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B] ${
                      isListening
                        ? "bg-[#C25E00] text-white"
                        : "bg-[#F3F1EC] dark:bg-[#1E293B] text-[#18181B] dark:text-[#F1F5F9] hover:bg-[#E7E3D9] dark:hover:bg-[#29374F]"
                    }`}
                    aria-pressed={isListening}
                    aria-label={isListening ? copy.voiceStop : copy.voiceStart}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-4 h-4" />
                        <span className="inline-flex items-end gap-[2px] h-3.5" aria-hidden="true">
                          <span className="w-[2px] h-3 bg-white animate-listening-bar" />
                          <span
                            className="w-[2px] h-3.5 bg-white animate-listening-bar"
                            style={{ animationDelay: "150ms" }}
                          />
                          <span
                            className="w-[2px] h-2.5 bg-white animate-listening-bar"
                            style={{ animationDelay: "300ms" }}
                          />
                        </span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4 text-[#102A54] dark:text-[#F59E0B]" />
                        <span>{language === "hi" ? "बोलें" : "Speak"}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAskOffline()}
                    disabled={!searchQuery.trim()}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#102A54] dark:bg-[#F59E0B] text-white dark:text-[#0D1321] text-[13px] font-semibold hover:bg-[#0B1E3D] dark:hover:bg-[#FBBF24] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B]"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{copy.askAiButton}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Voice status / error feedback */}
            {isListening && (
              <p className="mt-3 text-sm font-medium text-[#C25E00] dark:text-[#F59E0B]" role="status">
                {copy.voiceListening}
              </p>
            )}
            {voiceError && (
              <p className="mt-3 text-sm text-[#9A3412] dark:text-[#FB923C]" role="alert">
                {voiceError}
              </p>
            )}

            {/* Quick keyword buttons */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[13px]">
              <span className="text-[#52525B] dark:text-[#94A3B8] mr-1">{copy.tryLabel}</span>
              {copy.suggestions.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleSuggestionClick(term)}
                  className="px-3 py-1.5 rounded-lg border border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E] text-[#27272A] dark:text-[#E2E8F0] hover:border-[#102A54] dark:hover:border-[#F59E0B] hover:text-[#102A54] dark:hover:text-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* AI Plain-Language Answer Card */}
            {aiError && (
              <div
                className="mt-6 text-left rounded-xl border border-[#E4C2B2] dark:border-[#7C2D12] bg-[#FDF5F1] dark:bg-[#2A1510] px-5 py-4 flex items-start justify-between gap-4"
                role="alert"
              >
                <p className="text-sm text-[#9A3412] dark:text-[#FDBA74] leading-relaxed">{aiError}</p>
                <button
                  type="button"
                  onClick={() => setAiError(null)}
                  className="text-[#9A3412] dark:text-[#FDBA74] hover:opacity-75 cursor-pointer shrink-0"
                  aria-label={copy.askAiClose}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {aiResult && (
              <div className="mt-6 text-left rounded-xl border border-[#102A54]/30 dark:border-[#F59E0B]/40 bg-white dark:bg-[#141C2E] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#ECE9E2] dark:border-[#26324A]">
                  <div className="flex items-center gap-2.5">
                    <AshokaChakraMark className="w-5 h-5 text-[#102A54] dark:text-[#F59E0B]" />
                    <h2 className="font-serif text-lg font-semibold text-[#102A54] dark:text-[#F1F5F9]">
                      {copy.askAiCardTitle}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    {aiResult.isOffline && (
                      <div
                        className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[#F3F1EC] dark:bg-[#101727] border border-[#E4E1D9] dark:border-[#26324A]"
                        role="group"
                        aria-label="Reply tone"
                      >
                        {(["hinglish", "english", "hindi"] as ReplyTone[]).map((tone) => (
                          <button
                            key={tone}
                            type="button"
                            onClick={() => handleToneChange(tone)}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              replyTone === tone
                                ? "bg-white dark:bg-[#24324B] text-[#102A54] dark:text-[#F8FAFC] font-semibold"
                                : "text-[#52525B] dark:text-[#94A3B8] hover:text-[#18181B] dark:hover:text-[#F1F5F9]"
                            }`}
                          >
                            {tone === "hinglish" ? "Hinglish" : tone === "english" ? "English" : "हिंदी"}
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setAiResult(null)}
                      className="text-xs font-medium text-[#52525B] dark:text-[#94A3B8] hover:text-[#18181B] dark:hover:text-[#F1F5F9] cursor-pointer whitespace-nowrap"
                    >
                      {copy.askAiClose}
                    </button>
                  </div>
                </div>

                <p className="mt-3.5 text-[15px] leading-relaxed text-[#18181B] dark:text-[#E2E8F0]">
                  {renderBoldText(aiResult.answer)}
                </p>

                {aiResult.isOffline && replyTone === "hinglish" && aiResult.answerEnglish && (
                  <p className="mt-2.5 pt-2.5 border-t border-dashed border-[#ECE9E2] dark:border-[#26324A] text-[14px] leading-relaxed text-[#52525B] dark:text-[#CBD5E1]">
                    <span className="font-semibold text-[#18181B] dark:text-[#F1F5F9] mr-1.5">
                      English:
                    </span>
                    {renderBoldText(aiResult.answerEnglish)}
                  </p>
                )}

                {aiResult.quickTip && (
                  <p className="mt-3 text-[13px] text-[#166534] dark:text-[#4ADE80] leading-relaxed">
                    {renderBoldText(aiResult.quickTip)}
                  </p>
                )}

                {aiResult.matchedSchemeIds.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-[#52525B] dark:text-[#94A3B8]">{copy.askAiMatchedLabel}</span>
                    {aiResult.matchedSchemeIds.map((id) => {
                      const found = ALL_SCHEMES.find((s) => s.id === id);
                      if (!found) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setSelectedScheme(found)}
                          className="px-3 py-1 rounded-md bg-[#EEF2F8] dark:bg-[#1E293B] text-[#102A54] dark:text-[#93C5FD] font-semibold hover:bg-[#102A54] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0D1321] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {found.shortName[language]}
                        </button>
                      );
                    })}
                  </div>
                )}

                {aiResult.keyDocuments.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#ECE9E2] dark:border-[#26324A]">
                    <p className="text-xs font-medium text-[#52525B] dark:text-[#94A3B8] mb-1.5">
                      {copy.askAiDocsLabel}
                    </p>
                    <p className="text-[14px] text-[#27272A] dark:text-[#CBD5E1]">
                      {aiResult.keyDocuments.join("  ·  ")}
                    </p>
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#71717A] dark:text-[#64748B]">
                  <span>
                    {aiResult.isOffline
                      ? language === "hi"
                        ? `तुरंत ऑफलाइन सहायक · ${ALL_SCHEMES.length} योजनाएँ एवं ${PORTALS.length} पोर्टल`
                        : `Instant offline assistant · ${ALL_SCHEMES.length} schemes & ${PORTALS.length} portals`
                      : copy.askAiFallbackHint}
                  </span>
                  {aiResult.isOffline && (
                    <button
                      type="button"
                      onClick={() => void handleAskAi()}
                      disabled={aiLoading}
                      className="font-medium text-[#102A54] dark:text-[#F59E0B] hover:underline disabled:opacity-50 cursor-pointer whitespace-nowrap"
                    >
                      {aiLoading
                        ? copy.askAiLoading
                        : language === "hi"
                        ? "विस्तृत ऑनलाइन उत्तर लें"
                        : "Get detailed online reply"}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Official Government Portals & Ministries Strip */}
          <div className="mt-14">
            <PortalDirectoryMarks />
          </div>
        </section>

        {/* Schemes Directory Section */}
        <section
          id="schemes"
          className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#E4E1D9] dark:border-[#26324A]">
            {/* Interactive Category Filter Segmented Bar */}
            <div
              className="flex items-center gap-1 p-1 rounded-xl bg-[#F3F1EC] dark:bg-[#141C2E] border border-transparent dark:border-[#26324A] overflow-x-auto max-w-full"
              role="tablist"
              aria-label="Filter schemes by category"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B] ${
                      active
                        ? "bg-white dark:bg-[#24324B] text-[#102A54] dark:text-[#F8FAFC] font-semibold"
                        : "text-[#52525B] dark:text-[#94A3B8] hover:text-[#18181B] dark:hover:text-[#F1F5F9]"
                    }`}
                  >
                    {copy.categories[category]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-[13px] text-[#52525B] dark:text-[#94A3B8] shrink-0">
              <span className="tabular-nums">
                {copy.resultsShowing(filteredSchemes.length, ALL_SCHEMES.length)}
              </span>
              {(searchQuery || activeCategory !== "all") && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 font-medium text-[#102A54] dark:text-[#F59E0B] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.clearSearch}</span>
                </button>
              )}
            </div>
          </div>

          {filteredSchemes.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  language={language}
                  onSelect={setSelectedScheme}
                  highlighted={highlightedIds.has(scheme.id)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E] px-6 py-14 text-center">
              <AshokaChakraMark className="w-10 h-10 text-[#102A54]/35 dark:text-[#93C5FD]/35 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#18181B] dark:text-[#F1F5F9]">
                {copy.noResultsTitle}
              </h3>
              <p className="mt-2 text-sm text-[#52525B] dark:text-[#94A3B8] max-w-md mx-auto leading-relaxed">
                {copy.noResultsDesc}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleAskOffline()}
                  className="px-4 py-2.5 rounded-lg bg-[#102A54] dark:bg-[#F59E0B] text-white dark:text-[#0D1321] text-sm font-semibold hover:bg-[#0B1E3D] dark:hover:bg-[#FBBF24] transition-colors cursor-pointer"
                >
                  {copy.askAiButton}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="px-4 py-2.5 rounded-lg border border-[#E4E1D9] dark:border-[#26324A] text-sm font-medium text-[#18181B] dark:text-[#F1F5F9] hover:bg-[#F3F1EC] dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
                >
                  {copy.clearSearch}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Government Portals & Job/Result Hub (42 Portals) */}
        <PortalsDirectory language={language} />

        {/* How It Works — Editorial Numbered Sequence */}
        <section
          id="how-it-works"
          className="bg-[#F3F1EC] dark:bg-[#101727] border-y border-[#E4E1D9] dark:border-[#26324A] py-16 scroll-mt-16 transition-colors duration-200"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold text-[#18181B] dark:text-[#F8FAFC] tracking-tight">
                {copy.howTitle}
              </h2>
              <p className="mt-2 text-[16px] text-[#52525B] dark:text-[#94A3B8] leading-relaxed">
                {copy.howSubtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
              {copy.howSteps.map((step) => (
                <div key={step.num} className="pt-5 border-t border-[#D4CFC3] dark:border-[#26324A]">
                  <span className="font-mono text-sm font-semibold text-[#C25E00] dark:text-[#F59E0B] tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#18181B] dark:text-[#F1F5F9]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#3F3F46] dark:text-[#CBD5E1]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Side-by-Side Comparison Matrix */}
        <section
          id="compare"
          className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 scroll-mt-16"
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-[#18181B] dark:text-[#F8FAFC] tracking-tight">
              {copy.compareTitle}
            </h2>
            <p className="mt-2 text-[16px] text-[#52525B] dark:text-[#94A3B8] leading-relaxed">
              {copy.compareSubtitle}
            </p>
          </div>

          <div className="mt-8 overflow-auto max-h-[560px] rounded-xl border border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E]">
            <table className="w-full min-w-[720px] text-left border-collapse">
              <thead className="sticky top-0 z-10">
                <tr className="border-b border-[#E4E1D9] dark:border-[#26324A] bg-[#F8F6F2] dark:bg-[#101727] text-[12px] font-semibold text-[#52525B] dark:text-[#94A3B8]">
                  <th className="py-3.5 px-5">{copy.colScheme}</th>
                  <th className="py-3.5 px-4">{copy.colCategory}</th>
                  <th className="py-3.5 px-4">{copy.colBenefit}</th>
                  <th className="py-3.5 px-4">{copy.colEligibility}</th>
                  <th className="py-3.5 px-5 text-right">{copy.colPortal}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE9E2] dark:divide-[#26324A] text-[13.5px]">
                {ALL_SCHEMES.map((scheme) => (
                  <tr
                    key={scheme.id}
                    className="hover:bg-[#FAF9F6] dark:hover:bg-[#1A243B] transition-colors"
                  >
                    <td className="py-4 px-5 font-semibold text-[#18181B] dark:text-[#F1F5F9]">
                      <button
                        type="button"
                        onClick={() => setSelectedScheme(scheme)}
                        className="text-left hover:text-[#102A54] dark:hover:text-[#F59E0B] hover:underline cursor-pointer"
                      >
                        {scheme.shortName[language]}
                      </button>
                    </td>
                    <td className="py-4 px-4 text-[#52525B] dark:text-[#94A3B8]">
                      {scheme.categoryLabel[language]}
                    </td>
                    <td className="py-4 px-4 font-medium text-[#102A54] dark:text-[#93C5FD] tabular-nums">
                      {scheme.comparisonBenefit[language]}
                    </td>
                    <td className="py-4 px-4 text-[#3F3F46] dark:text-[#CBD5E1]">
                      {scheme.ageRange[language]}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <a
                        href={scheme.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#102A54] dark:text-[#F59E0B] hover:text-[#C25E00] dark:hover:text-[#FBBF24] hover:underline whitespace-nowrap"
                      >
                        <span>{scheme.portalLabel}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Official Helplines Directory */}
        <section
          id="helplines"
          className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-20 scroll-mt-20"
        >
          <div className="rounded-2xl border border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E] p-6 sm:p-8">
            <div className="max-w-2xl pb-6 border-b border-[#ECE9E2] dark:border-[#26324A]">
              <h2 className="font-serif text-3xl font-semibold text-[#18181B] dark:text-[#F8FAFC] tracking-tight">
                {copy.helplinesTitle}
              </h2>
              <p className="mt-2 text-[15px] text-[#52525B] dark:text-[#94A3B8] leading-relaxed">
                {copy.helplinesSubtitle}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {ALL_SCHEMES.map((scheme) => {
                const primaryPhone = scheme.helplines[0];
                const isCopied = copiedHelpline === primaryPhone;
                return (
                  <div
                    key={scheme.id}
                    className="flex flex-col justify-between gap-3 pb-5 border-b border-[#ECE9E2] dark:border-[#26324A]"
                  >
                    <div>
                      <p className="text-[12px] text-[#52525B] dark:text-[#94A3B8]">
                        {scheme.categoryLabel[language]}
                      </p>
                      <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#18181B] dark:text-[#F1F5F9]">
                        {scheme.shortName[language]}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[15px] font-semibold text-[#102A54] dark:text-[#93C5FD] tabular-nums">
                        <Phone className="w-4 h-4 text-[#166534] dark:text-[#4ADE80]" aria-hidden="true" />
                        {primaryPhone}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopyHelpline(primaryPhone)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#E4E1D9] dark:border-[#26324A] text-xs font-medium text-[#18181B] dark:text-[#F1F5F9] hover:border-[#102A54] dark:hover:border-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#166534] dark:text-[#4ADE80]" />
                            <span>{copy.helplineCopied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#52525B] dark:text-[#94A3B8]" />
                            <span>{copy.helplineCopy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-[#E4E1D9] dark:border-[#26324A] bg-[#F3F1EC] dark:bg-[#101727] transition-colors duration-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <AshokaChakraMark className="w-6 h-6 text-[#102A54] dark:text-[#93C5FD]" />
                <span className="font-serif text-lg font-bold text-[#102A54] dark:text-[#F1F5F9]">
                  JanSahayak AI
                </span>
              </div>
              <p className="text-[13px] font-semibold text-[#18181B] dark:text-[#E2E8F0]">
                {copy.disclaimerTitle}
              </p>
              <p className="text-[13px] leading-relaxed text-[#52525B] dark:text-[#94A3B8] max-w-md">
                {copy.disclaimerBody}
              </p>
            </div>

            <div className="md:col-span-5 space-y-2 text-[13px]">
              <p className="font-semibold text-[#18181B] dark:text-[#E2E8F0] mb-2">
                {language === "hi"
                  ? `शामिल योजनाएँ (${ALL_SCHEMES.length})`
                  : `Covered schemes (${ALL_SCHEMES.length})`}
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[#52525B] dark:text-[#94A3B8]">
                {ALL_SCHEMES.map((s) => (
                  <li key={s.id} className="truncate">
                    <button
                      type="button"
                      onClick={() => setSelectedScheme(s)}
                      className="text-left hover:text-[#102A54] dark:hover:text-[#F59E0B] hover:underline cursor-pointer truncate max-w-full"
                    >
                      {s.shortName[language]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2 text-[13px] text-[#52525B] dark:text-[#94A3B8]">
              <p className="font-semibold text-[#18181B] dark:text-[#E2E8F0]">
                {language === "hi" ? "परियोजना विवरण" : "Project"}
              </p>
              <p>{copy.footerCredit}</p>
              <p>
                <a
                  href="https://github.com/devankit624"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#102A54] dark:text-[#F59E0B] hover:underline inline-flex items-center gap-1"
                >
                  <span>github.com/devankit624</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#DFDBD0] dark:border-[#26324A] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#52525B] dark:text-[#94A3B8]">
            <span>© {new Date().getFullYear()} JanSahayak AI</span>
            <span>{copy.footerCredit}</span>
          </div>
        </div>
      </footer>

      {/* Scheme Monograph Modal */}
      <SchemeDetailModal
        scheme={selectedScheme}
        language={language}
        onClose={() => setSelectedScheme(null)}
      />
    </div>
  );
}
