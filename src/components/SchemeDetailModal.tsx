import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Download,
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildPrintableHtml(
  scheme: SchemeData,
  language: Language,
  checkedDocs: Record<string, boolean>
): string {
  const readyCount = scheme.documents.filter((d) => checkedDocs[d.id]).length;
  const docsHtml = scheme.documents
    .map((doc) => {
      const checked = !!checkedDocs[doc.id];
      const box = checked ? "&#9745;" : "&#9744;";
      const optionalLabel = !doc.required
        ? ` <span style="color:#52525b;font-size:12px;">(${language === "hi" ? "वैकल्पिक" : "optional"})</span>`
        : "";
      return `
        <tr>
          <td style="padding:10px 8px 10px 0;vertical-align:top;font-size:18px;width:28px;color:${checked ? "#166534" : "#18181b"};">${box}</td>
          <td style="padding:10px 0;border-bottom:1px solid #e4e1d9;">
            <div style="font-weight:600;font-size:14px;color:${checked ? "#166534" : "#18181b"};">${escapeHtml(doc.name[language])}${optionalLabel}</div>
            <div style="font-size:12.5px;color:#52525b;margin-top:2px;">${escapeHtml(doc.note[language])}</div>
          </td>
        </tr>`;
    })
    .join("");

  const stepsHtml = scheme.howToApply
    .map(
      (s, i) => `
      <li style="margin-bottom:8px;">
        <strong>0${i + 1}. ${escapeHtml(s.title[language])}</strong> — ${escapeHtml(s.detail[language])}
      </li>`
    )
    .join("");

  const offersHtml = scheme.whatItOffers
    .map((o) => `<li style="margin-bottom:6px;">${escapeHtml(o[language])}</li>`)
    .join("");

  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(scheme.shortName[language])} — JanSahayak AI Checklist</title>
  <style>
    @page { margin: 16mm; }
    body { font-family: system-ui, -apple-system, 'Noto Sans Devanagari', sans-serif; color: #18181b; margin: 0; padding: 24px; line-height: 1.5; background: #fff; }
    .bar { height: 4px; background: linear-gradient(90deg,#e06d14 0%,#e06d14 33%,#f4f3ef 33%,#f4f3ef 66%,#138808 66%,#138808 100%); margin-bottom: 18px; }
    .kicker { font-size: 11px; color: #52525b; letter-spacing: 0.04em; text-transform: uppercase; }
    h1 { font-size: 24px; margin: 4px 0 2px; color: #102a54; }
    h2 { font-size: 15px; margin: 22px 0 8px; padding-bottom: 6px; border-bottom: 1.5px solid #102a54; color: #102a54; }
    .meta { font-size: 13px; color: #52525b; margin: 0 0 14px; }
    .benefit { background: #f3f1ec; border: 1px solid #e4e1d9; border-radius: 8px; padding: 12px 16px; margin-bottom: 16px; }
    .benefit strong { font-size: 18px; color: #102a54; display: block; }
    table { width: 100%; border-collapse: collapse; }
    ul, ol { padding-left: 18px; margin: 6px 0 0; font-size: 13px; }
    .footer { margin-top: 28px; padding-top: 12px; border-top: 1px solid #e4e1d9; font-size: 11.5px; color: #52525b; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="bar"></div>
  <div class="kicker">JanSahayak AI · ${escapeHtml(scheme.categoryLabel[language])} · ${escapeHtml(scheme.code)}</div>
  <h1>${escapeHtml(scheme.name[language])}</h1>
  <p class="meta">${escapeHtml(scheme.ministry[language])}</p>
  <div class="benefit">
    <strong>${escapeHtml(scheme.headlineBenefit[language])}</strong>
    <span style="font-size:13px;color:#3f3f46;">${escapeHtml(scheme.benefitSubtext[language])}</span>
  </div>
  <h2>${escapeHtml(language === "hi" ? `तैयार रखने योग्य दस्तावेज (${readyCount}/${scheme.documents.length} तैयार)` : `Documents Checklist (${readyCount}/${scheme.documents.length} ready)`)}</h2>
  <table>${docsHtml}</table>
  <h2>${escapeHtml(language === "hi" ? "मुख्य लाभ" : "What This Scheme Offers")}</h2>
  <ul>${offersHtml}</ul>
  <h2>${escapeHtml(language === "hi" ? "आवेदन के सरल चरण" : "Steps to Apply")}</h2>
  <ol>${stepsHtml}</ol>
  <div class="footer">
    <span>${escapeHtml(language === "hi" ? "आधिकारिक पोर्टल:" : "Official Portal:")} ${escapeHtml(scheme.portalUrl)}</span>
    <span>${escapeHtml(language === "hi" ? "हेल्पलाइन:" : "Helpline:")} ${escapeHtml(scheme.helplines.join(" / "))}</span>
  </div>
</body>
</html>`;
}

export function SchemeDetailModal({
  scheme,
  language,
  onClose,
}: SchemeDetailModalProps) {
  const copy = UI_COPY[language];
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [checklistCopied, setChecklistCopied] = useState(false);
  const [printStatus, setPrintStatus] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setCheckedDocs({});
    setCopiedPhone(null);
    setChecklistCopied(false);
    setPrintStatus(null);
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

  const handleCopyChecklist = async () => {
    const lines = [
      `${scheme.name[language]} (${scheme.code})`,
      `${language === "hi" ? "लाभ" : "Benefit"}: ${scheme.headlineBenefit[language]} — ${scheme.benefitSubtext[language]}`,
      `${language === "hi" ? "दस्तावेज" : "Documents"} (${readyCount}/${totalDocs}):`,
      ...scheme.documents.map(
        (d) => `${checkedDocs[d.id] ? "[x]" : "[ ]"} ${d.name[language]} — ${d.note[language]}`
      ),
      `${language === "hi" ? "पोर्टल" : "Portal"}: ${scheme.portalUrl}`,
      `${language === "hi" ? "हेल्पलाइन" : "Helpline"}: ${scheme.helplines.join(" / ")}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setChecklistCopied(true);
      setTimeout(() => setChecklistCopied(false), 2000);
    } catch {
      setPrintStatus(
        language === "hi"
          ? "कॉपी नहीं हो सका — कृपया डाउनलोड बटन का उपयोग करें।"
          : "Could not copy automatically — use the Save button instead."
      );
    }
  };

  const handleDownloadChecklist = () => {
    const html = buildPrintableHtml(scheme, language, checkedDocs);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${scheme.id}-checklist.html`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    setPrintStatus(
      language === "hi"
        ? "चेकलिस्ट डाउनलोड हो गई! इसे किसी भी ब्राउज़र में खोलकर प्रिंट (Ctrl+P) करें।"
        : "Checklist downloaded! Open it anytime to print (Ctrl+P) or share."
    );
  };

  const handlePrintChecklist = () => {
    setPrintStatus(null);
    const html = buildPrintableHtml(scheme, language, checkedDocs);

    try {
      // Dedicated hidden iframe prints cleanly without dark-mode/modal clipping issues
      const frame = document.createElement("iframe");
      frame.style.position = "fixed";
      frame.style.right = "0";
      frame.style.bottom = "0";
      frame.style.width = "0";
      frame.style.height = "0";
      frame.style.border = "0";
      frame.setAttribute("aria-hidden", "true");
      document.body.appendChild(frame);

      const frameDoc = frame.contentDocument || frame.contentWindow?.document;
      if (frameDoc && frame.contentWindow) {
        frameDoc.open();
        frameDoc.write(html);
        frameDoc.close();
        setTimeout(() => {
          try {
            frame.contentWindow?.focus();
            frame.contentWindow?.print();
          } catch {
            // Fallback to native window.print()
            try {
              window.print();
            } catch {
              handleDownloadChecklist();
            }
          } finally {
            setTimeout(() => {
              if (frame.parentNode) {
                frame.parentNode.removeChild(frame);
              }
            }, 1500);
          }
        }, 120);
        return;
      }
    } catch {
      // Fall through to window.print()
    }

    try {
      window.print();
    } catch {
      handleDownloadChecklist();
    }
  };

  return (
    <div
      className="print-checklist-overlay fixed inset-0 z-50 flex items-start justify-center bg-[#060B14]/70 backdrop-blur-[2px] overflow-y-auto p-3 sm:p-6 md:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
    >
      <div
        className="print-checklist-card relative w-full max-w-4xl rounded-2xl bg-[#FAF9F6] dark:bg-[#0D1321] border border-[#E4E1D9] dark:border-[#26324A] overflow-hidden my-auto"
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
            className="no-print inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E1D9] dark:border-[#26324A] text-[#18181B] dark:text-[#F1F5F9] hover:bg-[#F3F1EC] dark:hover:bg-[#1E293B] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B]"
            aria-label={copy.modalClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 sm:px-8 py-7 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="no-print md:col-span-5 rounded-xl overflow-hidden bg-[#F3F1EC] dark:bg-[#141C2E] aspect-[4/3] md:aspect-auto md:h-full">
              {scheme.image && !imgError ? (
                <img
                  src={scheme.image}
                  alt={scheme.imageAlt[language]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F5F0] to-[#E9E6DE] dark:from-[#172136] dark:to-[#0E1525] p-6 text-center">
                  <SchemeEmblem schemeId={scheme.id} className="w-20 h-20 mb-3" />
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#102A54] dark:text-[#93C5FD]">
                    {scheme.code}
                  </p>
                  <p className="mt-1 text-xs text-[#52525B] dark:text-[#94A3B8] max-w-[200px]">
                    {scheme.ministry[language]}
                  </p>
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
            <div className="no-print">
              <BenefitCalculator
                type={scheme.calculatorType}
                language={language}
                annualRate={scheme.annualRate}
              />
            </div>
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
              <div className="flex flex-wrap items-center gap-2 no-print">
                <span className="text-sm font-mono font-medium text-[#166534] dark:text-[#4ADE80] tabular-nums mr-1">
                  {copy.modalDocsReady(readyCount, totalDocs)}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyChecklist()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E4E1D9] dark:border-[#26324A] text-xs font-medium text-[#18181B] dark:text-[#F1F5F9] hover:bg-[#F3F1EC] dark:hover:bg-[#1E293B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {checklistCopied ? (
                    <Check className="w-3.5 h-3.5 text-[#166534] dark:text-[#4ADE80]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {checklistCopied
                      ? language === "hi" ? "कॉपी हुआ" : "Copied"
                      : language === "hi" ? "कॉपी करें" : "Copy"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadChecklist}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E4E1D9] dark:border-[#26324A] text-xs font-medium text-[#18181B] dark:text-[#F1F5F9] hover:bg-[#F3F1EC] dark:hover:bg-[#1E293B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{language === "hi" ? "सेव करें" : "Save"}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrintChecklist}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#102A54] dark:bg-[#F59E0B] text-white dark:text-[#0D1321] text-xs font-semibold hover:bg-[#0B1E3D] dark:hover:bg-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{copy.modalPrint}</span>
                </button>
              </div>
            </div>

            {printStatus && (
              <p className="mt-3 text-xs text-[#166534] dark:text-[#4ADE80] no-print" role="status">
                {printStatus}
              </p>
            )}

            <div className="no-print mt-4 h-1.5 w-full rounded-full bg-[#ECE9E2] dark:bg-[#26324A] overflow-hidden">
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
