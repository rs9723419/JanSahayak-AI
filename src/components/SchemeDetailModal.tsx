import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Phone,
  Printer,
  X,
} from "lucide-react";
import type { Language, SchemeData } from "../data/schemes";
import { UI_COPY } from "../data/translations";
import { BenefitCalculator } from "./BenefitCalculator";
import { SchemeEmblem } from "./CivicEmblems";

interface SchemeDetailModalProps {
  scheme: SchemeData | null;
  language: Language;
  onClose: () => void;
}

export function SchemeDetailModal({
  scheme,
  language,
  onClose,
}: SchemeDetailModalProps) {
  const copy = UI_COPY[language];
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setCheckedDocs({});
    setCopiedPhone(null);
    setImgError(false);
  }, [scheme?.id]);

  useEffect(() => {
    if (!scheme) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [scheme, onClose]);

  if (!scheme) return null;

  const readyCount = scheme.documents.filter((d) => checkedDocs[d.id]).length;
  const totalDocs = scheme.documents.length;

  const toggleDoc = (docId: string) => {
    setCheckedDocs((prev) => ({ ...prev, [docId]: !prev[docId] }));
  };

  const handleCopy = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedPhone(num);
      setTimeout(() => setCopiedPhone(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#060B14]/70 backdrop-blur-[2px] overflow-y-auto p-3 sm:p-6 md:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-[#FAF9F6] dark:bg-[#0D1321] border border-[#E4E1D9] dark:border-[#26324A] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tricolor-rule h-1 w-full" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-8 pt-6 pb-5 border-b border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E]">
          <div className="flex items-start gap-4 min-w-0">
            <SchemeEmblem schemeId={scheme.id} className="w-12 h-12 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[12px] text-[#52525B] dark:text-[#94A3B8]">
                <span>{scheme.categoryLabel[language]}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA] dark:text-[#475569]">·</span>
                <span className="font-mono text-[11px]">{scheme.code}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA] dark:text-[#475569]">·</span>
                <span>{scheme.launchedYear}</span>
              </p>
              <h2
                id="scheme-modal-title"
                className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] dark:text-[#F1F5F9] leading-tight"
              >
                {scheme.name[language]}
              </h2>
              <p className="mt-1 text-sm text-[#52525B] dark:text-[#94A3B8]">
                {scheme.ministry[language]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E1D9] dark:border-[#26324A] text-[#18181B] dark:text-[#F1F5F9] hover:bg-[#F3F1EC] dark:hover:bg-[#1E293B] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B]"
            aria-label={copy.modalClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 sm:px-8 py-7 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 rounded-xl overflow-hidden bg-[#F3F1EC] dark:bg-[#141C2E] aspect-[4/3] md:aspect-auto md:h-full">
              {!imgError ? (
                <img
                  src={scheme.image}
                  alt={scheme.imageAlt[language]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6">
                  <SchemeEmblem schemeId={scheme.id} className="w-16 h-16" />
                </div>
              )}
            </div>

            <div className="md:col-span-7 flex flex-col justify-between gap-5 rounded-xl border border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E] p-5">
              <div>
                <p className="text-[12px] text-[#52525B] dark:text-[#94A3B8]">
                  {language === "hi" ? "प्रमुख लाभ" : "Headline benefit"}
                </p>
                <p className="mt-1 font-serif text-3xl font-semibold text-[#102A54] dark:text-[#93C5FD] tabular-nums">
                  {scheme.headlineBenefit[language]}
                </p>
                <p className="mt-1 text-sm text-[#52525B] dark:text-[#94A3B8]">
                  {scheme.benefitSubtext[language]}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#27272A] dark:text-[#E2E8F0]">
                  {scheme.summary[language]}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#ECE9E2] dark:border-[#26324A] text-sm">
                <div>
                  <dt className="text-[12px] text-[#52525B] dark:text-[#94A3B8]">
                    {language === "hi" ? "आयु / पात्रता" : "Age / group"}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#18181B] dark:text-[#F1F5F9]">
                    {scheme.ageRange[language]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#52525B] dark:text-[#94A3B8]">
                    {language === "hi" ? "आवेदन का माध्यम" : "Where to apply"}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#18181B] dark:text-[#F1F5F9]">
                    {scheme.applicationMode[language]}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h3 className="font-serif text-xl font-semibold text-[#18181B] dark:text-[#F1F5F9] pb-2.5 border-b border-[#E4E1D9] dark:border-[#26324A]">
                {copy.modalWhatOffers}
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#27272A] dark:text-[#CBD5E1]">
                {scheme.whatItOffers.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#102A54] dark:bg-[#93C5FD] shrink-0" aria-hidden="true" />
                    <span>{item[language]}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-serif text-xl font-semibold text-[#18181B] dark:text-[#F1F5F9] pb-2.5 border-b border-[#E4E1D9] dark:border-[#26324A]">
                {copy.modalWhoFor}
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#27272A] dark:text-[#CBD5E1]">
                {scheme.whoItIsFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#166534] dark:text-[#4ADE80] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item[language]}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 text-sm font-semibold text-[#9A3412] dark:text-[#FB923C]">
                {copy.modalExclusions}
              </h4>
              <ul className="mt-2.5 space-y-2 text-[14px] leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                {scheme.exclusions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#9A3412] dark:text-[#FB923C] font-bold">–</span>
                    <span>{item[language]}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {scheme.calculatorType && (
            <BenefitCalculator
              type={scheme.calculatorType}
              language={language}
              annualRate={scheme.annualRate}
            />
          )}

          {/* Document Readiness Checklist */}
          <section className="rounded-xl border border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#ECE9E2] dark:border-[#26324A]">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#18181B] dark:text-[#F1F5F9]">
                  {copy.modalDocsTitle}
                </h3>
                <p className="mt-0.5 text-sm text-[#52525B] dark:text-[#94A3B8]">
                  {copy.modalDocsSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-4 no-print">
                <span className="text-sm font-mono font-medium text-[#166534] dark:text-[#4ADE80] tabular-nums">
                  {copy.modalDocsReady(readyCount, totalDocs)}
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E4E1D9] dark:border-[#26324A] text-xs font-medium text-[#18181B] dark:text-[#F1F5F9] hover:bg-[#F3F1EC] dark:hover:bg-[#1E293B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{copy.modalPrint}</span>
                </button>
              </div>
            </div>

            <div className="mt-4 h-1.5 w-full rounded-full bg-[#ECE9E2] dark:bg-[#26324A] overflow-hidden">
              <div
                className="h-full bg-[#166534] dark:bg-[#22C55E] transition-transform duration-200 origin-left"
                style={{
                  transform: `scaleX(${totalDocs > 0 ? readyCount / totalDocs : 0})`,
                }}
              />
            </div>

            <div className="mt-4 divide-y divide-[#ECE9E2] dark:divide-[#26324A]">
              {scheme.documents.map((doc) => {
                const isChecked = !!checkedDocs[doc.id];
                return (
                  <label
                    key={doc.id}
                    className="flex items-start gap-3.5 py-3.5 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleDoc(doc.id)}
                      className="mt-1 h-4 w-4 rounded border-[#A1A1AA] dark:border-[#475569] accent-[#166534] dark:accent-[#22C55E] cursor-pointer shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-[15px] font-medium transition-colors ${
                          isChecked
                            ? "text-[#166534] dark:text-[#4ADE80] line-through"
                            : "text-[#18181B] dark:text-[#F1F5F9] group-hover:text-[#102A54] dark:group-hover:text-[#F59E0B]"
                        }`}
                      >
                        {doc.name[language]}
                        {!doc.required && (
                          <span className="ml-2 text-xs font-normal text-[#52525B] dark:text-[#94A3B8]">
                            ({language === "hi" ? "वैकल्पिक" : "optional"})
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#52525B] dark:text-[#94A3B8]">
                        {doc.note[language]}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          <section>
            <h3 className="font-serif text-xl font-semibold text-[#18181B] dark:text-[#F1F5F9] pb-2.5 border-b border-[#E4E1D9] dark:border-[#26324A]">
              {copy.modalHowApply}
            </h3>
            <ol className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              {scheme.howToApply.map((step, index) => (
                <li key={index} className="space-y-1.5">
                  <span className="font-mono text-xs font-semibold text-[#C25E00] dark:text-[#F59E0B] tabular-nums">
                    0{index + 1}.
                  </span>
                  <h4 className="font-serif text-lg font-semibold text-[#18181B] dark:text-[#F1F5F9]">
                    {step.title[language]}
                  </h4>
                  <p className="text-[14px] leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                    {step.detail[language]}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-5 border-t border-[#E4E1D9] dark:border-[#26324A] bg-white dark:bg-[#141C2E] no-print">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 text-[#52525B] dark:text-[#94A3B8]">
              <Phone className="w-4 h-4 text-[#102A54] dark:text-[#93C5FD]" />
              <span>{copy.modalHelpline}:</span>
            </span>
            {scheme.helplines.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleCopy(num)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E4E1D9] dark:border-[#26324A] font-mono text-xs font-medium text-[#18181B] dark:text-[#F1F5F9] hover:border-[#102A54] dark:hover:border-[#F59E0B] transition-colors cursor-pointer tabular-nums"
              >
                <span>{num}</span>
                {copiedPhone === num ? (
                  <Check className="w-3.5 h-3.5 text-[#166534] dark:text-[#4ADE80]" />
                ) : (
                  <Copy className="w-3 h-3 text-[#52525B] dark:text-[#94A3B8]" />
                )}
              </button>
            ))}
          </div>

          <a
            href={scheme.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#102A54] dark:bg-[#F59E0B] text-white dark:text-[#0D1321] text-sm font-semibold hover:bg-[#0B1E3D] dark:hover:bg-[#FBBF24] transition-colors whitespace-nowrap"
          >
            <span>{copy.modalOfficialPortal}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
