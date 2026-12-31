import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Language, SchemeData } from "../data/schemes";
import { UI_COPY } from "../data/translations";
import { SchemeEmblem } from "./CivicEmblems";

interface SchemeCardProps {
  scheme: SchemeData;
  language: Language;
  onSelect: (scheme: SchemeData) => void;
  highlighted?: boolean;
}

export function SchemeCard({
  scheme,
  language,
  onSelect,
  highlighted = false,
}: SchemeCardProps) {
  const copy = UI_COPY[language];
  const [imgError, setImgError] = useState(false);
  const showCrestBanner = !scheme.image || imgError;

  return (
    <article
      className={`group flex flex-col h-full rounded-xl bg-white dark:bg-[#141C2E] border transition-colors duration-200 overflow-hidden ${
        highlighted
          ? "border-[#102A54] dark:border-[#F59E0B] ring-1 ring-[#102A54]/20 dark:ring-[#F59E0B]/30"
          : "border-[#E4E1D9] dark:border-[#26324A] hover:border-[#102A54]/45 dark:hover:border-[#93C5FD]/50"
      }`}
    >
      {/* 4:3 Documentary photo for flagship 6, or intentional civic crest banner for additional schemes */}
      <button
        type="button"
        onClick={() => onSelect(scheme)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F1EC] dark:bg-[#0F172A] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B]"
        aria-label={`${scheme.shortName[language]} — ${copy.viewDetails}`}
      >
        {!showCrestBanner ? (
          <img
            src={scheme.image}
            alt={scheme.imageAlt[language]}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F5F0] via-[#F1EFE9] to-[#E9E6DE] dark:from-[#172136] dark:via-[#121A2C] dark:to-[#0E1525] p-6 text-center transition-transform duration-300 ease-out group-hover:scale-[1.02]">
            <SchemeEmblem schemeId={scheme.id} className="w-16 h-16 mb-3" />
            <p className="font-mono text-[12px] font-semibold tracking-wider text-[#102A54] dark:text-[#93C5FD]">
              {scheme.code}
            </p>
            <p className="mt-1 text-[12px] text-[#52525B] dark:text-[#94A3B8] max-w-[200px] leading-snug">
              {scheme.ministry[language]}
            </p>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[12px] text-[#52525B] dark:text-[#94A3B8] truncate">
              <span>{scheme.categoryLabel[language]}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA] dark:text-[#475569]">
                ·
              </span>
              <span className="font-mono text-[11px]">{scheme.code}</span>
            </p>
            <h3 className="mt-1 font-serif text-[21px] font-semibold leading-snug text-[#18181B] dark:text-[#F1F5F9]">
              <button
                type="button"
                onClick={() => onSelect(scheme)}
                className="text-left hover:text-[#102A54] dark:hover:text-[#F59E0B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
              >
                {scheme.shortName[language]}
              </button>
            </h3>
          </div>
          <SchemeEmblem schemeId={scheme.id} className="w-10 h-10 shrink-0" />
        </div>

        {/* Key benefit highlight */}
        <div className="mt-4 pt-3.5 border-t border-[#ECE9E2] dark:border-[#26324A]">
          <p className="text-[22px] font-serif font-semibold text-[#102A54] dark:text-[#93C5FD] tabular-nums leading-tight">
            {scheme.headlineBenefit[language]}
          </p>
          <p className="mt-0.5 text-[12px] text-[#52525B] dark:text-[#94A3B8]">
            {scheme.benefitSubtext[language]}
          </p>
        </div>

        <p className="mt-3 text-[14px] leading-relaxed text-[#3F3F46] dark:text-[#CBD5E1] line-clamp-3">
          {scheme.summary[language]}
        </p>

        {/* Footer action */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3 text-[13px]">
          <span className="text-[#52525B] dark:text-[#94A3B8] tabular-nums whitespace-nowrap">
            {copy.docsCountLabel(scheme.documents.length)}
            <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA] dark:text-[#475569]">
              ·
            </span>
            <span className="font-mono text-[11px]">{scheme.helplines[0]}</span>
          </span>
          <button
            type="button"
            onClick={() => onSelect(scheme)}
            className="inline-flex items-center gap-1.5 font-semibold text-[#102A54] dark:text-[#F59E0B] hover:text-[#C25E00] dark:hover:text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
          >
            <span>{copy.viewDetails}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
