import { useMemo, useState } from "react";
import { ExternalLink, Search, X } from "lucide-react";
import type { Language } from "../data/schemes";
import { PORTAL_CATEGORY_LABELS, PORTALS } from "../data/portals";
import type { PortalCategory } from "../data/portals";

interface PortalsDirectoryProps {
  language: Language;
}

const PORTAL_CATEGORIES: PortalCategory[] = [
  "all",
  "superapps",
  "internships",
  "jobs",
  "finance",
  "id",
  "welfare",
  "business",
];

export function PortalsDirectory({ language }: PortalsDirectoryProps) {
  const [category, setCategory] = useState<PortalCategory>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PORTALS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const hay = [
        p.name,
        p.shortLabel,
        p.description.en,
        p.description.hi,
        ...p.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [category, query]);

  return (
    <section
      id="portals"
      className="bg-[#F3F1EC] dark:bg-[#101727] border-y border-[#E4E1D9] dark:border-[#26324A] py-16 scroll-mt-16 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-[#18181B] dark:text-[#F8FAFC] tracking-tight">
              {language === "hi"
                ? "महत्वपूर्ण सरकारी पोर्टल एवं जॉब / रिजल्ट हब"
                : "Essential government portals & job/result hub"}
            </h2>
            <p className="mt-2 text-[15px] text-[#52525B] dark:text-[#94A3B8] leading-relaxed">
              {language === "hi"
                ? "UMANG, myScheme, DigiLocker, PM Internship, AICTE/NATS अप्रेंटिसशिप, आधार, EPFO से लेकर SSC, UPSC और Sarkari Result तक — एक ही जगह पर 49 उपयोगी पोर्टल।"
                : "Direct links to 49 essential portals — from UMANG, myScheme, DigiLocker, PM Internship, AICTE & NATS to Aadhaar, EPFO, SSC, UPSC, and Sarkari Result."}
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#52525B] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === "hi"
                  ? "पोर्टल खोजें — जैसे UMANG, SSC, आधार…"
                  : "Filter portals — e.g. UMANG, Sarkari, EPFO…"
              }
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#141C2E] border border-[#D4CFC3] dark:border-[#26324A] text-sm text-[#18181B] dark:text-[#F1F5F9] placeholder:text-[#71717A] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#102A54] dark:focus:border-[#F59E0B]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#71717A] hover:text-[#18181B] dark:hover:text-[#F1F5F9] cursor-pointer"
                aria-label="Clear portal search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-1">
          {PORTAL_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B] ${
                  active
                    ? "bg-[#102A54] dark:bg-[#F59E0B] text-white dark:text-[#0D1321] font-semibold"
                    : "bg-white/80 dark:bg-[#141C2E] border border-[#E4E1D9] dark:border-[#26324A] text-[#52525B] dark:text-[#94A3B8] hover:text-[#18181B] dark:hover:text-[#F1F5F9]"
                }`}
              >
                {PORTAL_CATEGORY_LABELS[cat][language]}
              </button>
            );
          })}
          <span className="ml-auto pl-3 text-xs font-mono text-[#52525B] dark:text-[#94A3B8] tabular-nums whitespace-nowrap shrink-0">
            {filtered.length}/{PORTALS.length}
          </span>
        </div>

        {/* Portals Grid */}
        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((portal) => (
              <a
                key={portal.id}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-3 rounded-xl bg-white dark:bg-[#141C2E] border border-[#E4E1D9] dark:border-[#26324A] hover:border-[#102A54] dark:hover:border-[#F59E0B] p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-[17px] font-semibold text-[#18181B] dark:text-[#F1F5F9] group-hover:text-[#102A54] dark:group-hover:text-[#F59E0B] leading-snug">
                      {portal.name}
                    </h3>
                    <ExternalLink
                      className="w-4 h-4 text-[#71717A] dark:text-[#64748B] group-hover:text-[#102A54] dark:group-hover:text-[#F59E0B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-[12px] text-[#52525B] dark:text-[#94A3B8]">
                    <span>{PORTAL_CATEGORY_LABELS[portal.category][language]}</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA] dark:text-[#475569]">·</span>
                    <span
                      className={
                        portal.isOfficialGov
                          ? "text-[#166534] dark:text-[#4ADE80] font-medium"
                          : "text-[#9A3412] dark:text-[#FB923C] font-medium"
                      }
                    >
                      {portal.isOfficialGov
                        ? language === "hi" ? "आधिकारिक पोर्टल" : "Official portal"
                        : language === "hi" ? "स्वतंत्र जॉब अलर्ट" : "Independent alerts"}
                    </span>
                  </p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#3F3F46] dark:text-[#CBD5E1]">
                    {portal.description[language]}
                  </p>
                </div>

                <span className="font-mono text-[11.5px] text-[#102A54] dark:text-[#93C5FD] truncate pt-2 border-t border-[#ECE9E2] dark:border-[#26324A]">
                  {portal.shortLabel}
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E] p-8 text-center">
            <p className="text-sm text-[#52525B] dark:text-[#94A3B8]">
              {language === "hi"
                ? "इस खोज से कोई पोर्टल नहीं मिला। दूसरा शब्द लिखकर देखें।"
                : "No matching portal found. Try words like UMANG, SSC, Sarkari, DigiLocker, or EPFO."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
