import { useState } from "react";
import { APY_CONTRIBUTION_TABLE } from "../data/schemes";
import type { Language } from "../data/schemes";
import { UI_COPY } from "../data/translations";

interface BenefitCalculatorProps {
  type: "ppf" | "ssy" | "apy";
  language: Language;
  annualRate?: number;
}

const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const APY_AGES = [18, 20, 25, 30, 35, 40] as const;
const APY_SLABS = [1000, 2000, 3000, 4000, 5000] as const;

function calculateSavingsMaturity(
  yearlyDeposit: number,
  annualRatePercent: number,
  depositYears: number,
  totalYears: number
): { invested: number; interest: number; maturity: number } {
  const r = annualRatePercent / 100;
  let balance = 0;
  for (let year = 1; year <= totalYears; year++) {
    if (year <= depositYears) {
      balance += yearlyDeposit;
    }
    balance *= 1 + r;
  }
  const invested = yearlyDeposit * depositYears;
  const maturity = Math.round(balance);
  return {
    invested,
    interest: maturity - invested,
    maturity,
  };
}

export function BenefitCalculator({
  type,
  language,
  annualRate,
}: BenefitCalculatorProps) {
  const copy = UI_COPY[language];
  const [yearlyDeposit, setYearlyDeposit] = useState<number>(
    type === "ssy" ? 24000 : 36000
  );
  const [apyAge, setApyAge] = useState<(typeof APY_AGES)[number]>(25);
  const [apySlab, setApySlab] = useState<(typeof APY_SLABS)[number]>(5000);

  if (type === "apy") {
    const monthly = APY_CONTRIBUTION_TABLE[apyAge][apySlab];
    const corpus = apySlab * 170;

    return (
      <div className="rounded-xl border border-[#E4E1D9] dark:border-[#26324A] bg-[#F6F4EF] dark:bg-[#101727] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E4E1D9] dark:border-[#26324A]">
          <h4 className="font-serif text-lg font-semibold text-[#18181B] dark:text-[#F1F5F9]">
            {copy.calcTitleApy}
          </h4>
          <span className="text-xs font-mono text-[#52525B] dark:text-[#94A3B8] tabular-nums">
            {language === "hi" ? "PFRDA चार्ट" : "PFRDA Chart"}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <p className="text-xs font-medium text-[#52525B] dark:text-[#94A3B8] mb-2">
              {copy.calcApyAgeLabel}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {APY_AGES.map((age) => (
                <button
                  key={age}
                  type="button"
                  onClick={() => setApyAge(age)}
                  className={`py-2 px-3 rounded-lg text-sm font-mono tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                    apyAge === age
                      ? "bg-[#102A54] dark:bg-[#F59E0B] text-white dark:text-[#0D1321] font-semibold"
                      : "bg-white dark:bg-[#141C2E] text-[#18181B] dark:text-[#E2E8F0] border border-[#E4E1D9] dark:border-[#26324A] hover:border-[#102A54] dark:hover:border-[#F59E0B]"
                  }`}
                >
                  {age} {language === "hi" ? "वर्ष" : "yrs"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-[#52525B] dark:text-[#94A3B8] mb-2">
              {copy.calcApyPensionLabel}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {APY_SLABS.map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => setApySlab(slab)}
                  className={`py-2 px-2 rounded-lg text-sm font-mono tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                    apySlab === slab
                      ? "bg-[#102A54] dark:bg-[#F59E0B] text-white dark:text-[#0D1321] font-semibold"
                      : "bg-white dark:bg-[#141C2E] text-[#18181B] dark:text-[#E2E8F0] border border-[#E4E1D9] dark:border-[#26324A] hover:border-[#102A54] dark:hover:border-[#F59E0B]"
                  }`}
                >
                  ₹{slab.toLocaleString("en-IN")}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 pt-4 border-t border-[#E4E1D9] dark:border-[#26324A]">
          <div>
            <p className="text-xs text-[#52525B] dark:text-[#94A3B8]">{copy.calcApyMonthlyOut}</p>
            <p className="mt-1 text-2xl font-serif font-semibold text-[#102A54] dark:text-[#93C5FD] tabular-nums">
              {INR_FORMATTER.format(monthly)}
              <span className="text-xs font-sans font-normal text-[#52525B] dark:text-[#94A3B8]">
                {language === "hi" ? " / माह" : " / mo"}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-[#52525B] dark:text-[#94A3B8]">{copy.calcApyCorpus}</p>
            <p className="mt-1 text-2xl font-serif font-semibold text-[#166534] dark:text-[#4ADE80] tabular-nums">
              {INR_FORMATTER.format(corpus)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const rate = annualRate ?? (type === "ssy" ? 8.2 : 7.1);
  const depositYears = 15;
  const totalYears = type === "ssy" ? 21 : 15;
  const result = calculateSavingsMaturity(
    yearlyDeposit,
    rate,
    depositYears,
    totalYears
  );

  return (
    <div className="rounded-xl border border-[#E4E1D9] dark:border-[#26324A] bg-[#F6F4EF] dark:bg-[#101727] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E4E1D9] dark:border-[#26324A]">
        <h4 className="font-serif text-lg font-semibold text-[#18181B] dark:text-[#F1F5F9]">
          {type === "ssy" ? copy.calcTitleSsy : copy.calcTitlePpf}
        </h4>
        <span className="text-xs font-mono font-medium text-[#166534] dark:text-[#4ADE80] tabular-nums">
          {rate}% {language === "hi" ? "वार्षिक" : "p.a."}
        </span>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <label
            htmlFor={`calc-slider-${type}`}
            className="text-sm font-medium text-[#18181B] dark:text-[#E2E8F0]"
          >
            {copy.calcAnnualLabel}
          </label>
          <span className="font-mono text-base font-semibold text-[#102A54] dark:text-[#93C5FD] tabular-nums">
            {INR_FORMATTER.format(yearlyDeposit)}
          </span>
        </div>
        <input
          id={`calc-slider-${type}`}
          type="range"
          min={500}
          max={150000}
          step={500}
          value={yearlyDeposit}
          onChange={(e) => setYearlyDeposit(Number(e.target.value))}
          className="w-full accent-[#102A54] dark:accent-[#F59E0B] cursor-pointer h-2"
        />
        <div className="mt-1 flex justify-between text-[11px] font-mono text-[#52525B] dark:text-[#94A3B8] tabular-nums">
          <span>₹500</span>
          <span>₹75,000</span>
          <span>₹1,50,000</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E4E1D9] dark:border-[#26324A]">
        <div>
          <p className="text-xs text-[#52525B] dark:text-[#94A3B8]">{copy.calcInvested}</p>
          <p className="mt-1 text-lg font-mono font-semibold text-[#18181B] dark:text-[#F1F5F9] tabular-nums">
            {INR_FORMATTER.format(result.invested)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#52525B] dark:text-[#94A3B8]">{copy.calcInterest}</p>
          <p className="mt-1 text-lg font-mono font-semibold text-[#166534] dark:text-[#4ADE80] tabular-nums">
            {INR_FORMATTER.format(result.interest)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#52525B] dark:text-[#94A3B8]">{copy.calcMaturity}</p>
          <p className="mt-1 text-xl font-serif font-semibold text-[#102A54] dark:text-[#93C5FD] tabular-nums">
            {INR_FORMATTER.format(result.maturity)}
          </p>
        </div>
      </div>

      <p className="mt-3 text-[12px] text-[#52525B] dark:text-[#94A3B8] leading-relaxed">
        {copy.calcDisclaimer}
      </p>
    </div>
  );
}
