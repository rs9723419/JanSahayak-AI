import type { SchemeId } from "../data/schemes";

interface MarkProps {
  className?: string;
}

/**
 * Geometric 24-spoke Ashoka Chakra emblem inspired by India's civic crest.
 * Crisp monochrome Ashoka Navy for respectful institutional presentation.
 */
export function AshokaChakraMark({ className = "w-8 h-8" }: MarkProps) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="4.2" />
      <circle cx="50" cy="50" r="38.5" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
      <circle cx="50" cy="50" r="8.5" fill="currentColor" />
      {spokes.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 50 + Math.cos(rad) * 9;
        const y1 = 50 + Math.sin(rad) * 9;
        const x2 = 50 + Math.cos(rad) * 43;
        const y2 = 50 + Math.sin(rad) * 43;
        const midRad = ((angle + 7.5) * Math.PI) / 180;
        const bx = 50 + Math.cos(midRad) * 42.5;
        const by = 50 + Math.sin(midRad) * 42.5;
        return (
          <g key={angle}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <circle cx={bx} cy={by} r="1.4" fill="currentColor" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Dignified civic seal badge combining Ashoka Chakra and laurel arcs for the masthead.
 */
export function NationalCivicSeal({ className = "w-14 h-14" }: MarkProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="56" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.45" />
      <circle cx="60" cy="60" r="49" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.6" />
      <path d="M22 60 A38 38 0 0 1 60 22" className="stroke-[#E06D14] dark:stroke-[#F59E0B]" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M60 98 A38 38 0 0 1 22 60" className="stroke-[#138808] dark:stroke-[#22C55E]" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M98 60 A38 38 0 0 1 60 98" className="stroke-[#138808] dark:stroke-[#22C55E]" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M60 22 A38 38 0 0 1 98 60" className="stroke-[#E06D14] dark:stroke-[#F59E0B]" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="60" cy="60" r="30" className="fill-[#FAF9F6] dark:fill-[#141C2E] stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.1" opacity="0.9" />
      <g transform="translate(36, 36)">
        <AshokaChakraMark className="w-12 h-12 text-[#102A54] dark:text-[#93C5FD]" />
      </g>
    </svg>
  );
}

/**
 * Clean ministry-inspired geometric insignia for each of the 6 schemes.
 */
export function SchemeEmblem({
  schemeId,
  className = "w-9 h-9",
}: {
  schemeId: SchemeId;
  className?: string;
}) {
  switch (schemeId) {
    case "pm-kisan":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#EDF5F0" />
          <path d="M12 31 C16 25, 32 25, 36 31" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="18" r="5" fill="#E06D14" opacity="0.9" />
          <path d="M24 37 V19" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 27 C19 26, 17 22, 17 19 C21 20, 23 23, 24 27 Z" fill="#166534" />
          <path d="M24 27 C29 26, 31 22, 31 19 C27 20, 25 23, 24 27 Z" fill="#166534" />
          <path d="M15 35 H33" stroke="#166534" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "pm-jay":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#EEF2F8" />
          <path
            d="M24 9 L36 14 V24 C36 31.5 30.8 36.8 24 39.5 C17.2 36.8 12 31.5 12 24 V14 L24 9 Z"
            stroke="#102A54"
            strokeWidth="2.1"
            fill="#FFFFFF"
          />
          <rect x="22" y="17.5" width="4" height="12" rx="1" fill="#102A54" />
          <rect x="18" y="21.5" width="12" height="4" rx="1" fill="#102A54" />
          <circle cx="24" cy="13.5" r="1.4" fill="#E06D14" />
        </svg>
      );
    case "ujjwala":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#FDF3EA" />
          <path
            d="M24 10 C24 10 33 19.5 33 26.5 C33 32 29 36 24 36 C19 36 15 32 15 26.5 C15 19.5 24 10 24 10 Z"
            fill="#E06D14"
          />
          <path
            d="M24 20 C24 20 29 25 29 28.5 C29 31.5 26.8 33.8 24 33.8 C21.2 33.8 19 31.5 19 28.5 C19 25 24 20 24 20 Z"
            fill="#1D4ED8"
          />
          <path d="M16 38 H32" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "ppf":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#EEF1F6" />
          <path d="M11 19 L24 11 L37 19 H11 Z" fill="#102A54" />
          <rect x="14" y="21" width="3.5" height="12" fill="#102A54" opacity="0.85" />
          <rect x="22.25" y="21" width="3.5" height="12" fill="#102A54" opacity="0.85" />
          <rect x="30.5" y="21" width="3.5" height="12" fill="#102A54" opacity="0.85" />
          <rect x="11" y="34" width="26" height="3" rx="1" fill="#102A54" />
          <circle cx="24" cy="15.8" r="1.5" fill="#E06D14" />
        </svg>
      );
    case "ssy":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#FBF1EE" />
          <path d="M24 13 C27 18 27 25 24 31 C21 25 21 18 24 13 Z" fill="#9A3412" />
          <path d="M24 31 C19 29 14.5 25 14 19 C19 20 22.5 24 24 31 Z" fill="#C25E00" />
          <path d="M24 31 C29 29 33.5 25 34 19 C29 20 25.5 24 24 31 Z" fill="#C25E00" />
          <path d="M15 35 C19 32.5 29 32.5 33 35" stroke="#166534" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="24" cy="36" r="1.5" fill="#166534" />
        </svg>
      );
    case "apy":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#EDF1F5" />
          <path d="M13 31 A11 11 0 0 1 35 31" stroke="#102A54" strokeWidth="2.2" fill="#FFFFFF" />
          <circle cx="24" cy="24" r="5" fill="#E06D14" />
          <path d="M10 31 H38" stroke="#102A54" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 36 H32" stroke="#138808" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 12 V15" stroke="#102A54" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Monochrome civic portal marks displayed in the official reference directory strip.
 */
export function PortalDirectoryMarks() {
  const portals = [
    {
      name: "India.gov.in",
      sub: "National Portal",
      url: "https://www.india.gov.in",
      mark: <AshokaChakraMark className="w-6 h-6 text-[#102A54] dark:text-[#93C5FD]" />,
    },
    {
      name: "myScheme",
      sub: "Scheme Discovery",
      url: "https://www.myscheme.gov.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="24" height="24" rx="6" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.8" />
          <path d="M8 15 L12 19 L20 10" className="stroke-[#166534] dark:stroke-[#4ADE80]" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      name: "PM-KISAN",
      sub: "Agriculture",
      url: "https://pmkisan.gov.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="11" className="stroke-[#166534] dark:stroke-[#4ADE80]" strokeWidth="1.8" />
          <path d="M14 21 V9 M14 15 C10 14 9 11 9 10 C12 10 13.5 12 14 15 Z M14 15 C18 14 19 11 19 10 C16 10 14.5 12 14 15 Z" className="stroke-[#166534] dark:stroke-[#4ADE80]" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      name: "NHA · PM-JAY",
      sub: "Health Cover",
      url: "https://beneficiary.nha.gov.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M14 4 L23 8 V14.5 C23 19.8 19.2 23.2 14 25 C8.8 23.2 5 19.8 5 14.5 V8 L14 4 Z" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.8" />
          <path d="M14 10 V18 M10 14 H18" className="stroke-[#E06D14] dark:stroke-[#F59E0B]" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "India Post",
      sub: "PPF & SSY",
      url: "https://www.indiapost.gov.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <rect x="4" y="8" width="20" height="14" rx="2" className="stroke-[#9A3412] dark:stroke-[#FB923C]" strokeWidth="1.8" />
          <path d="M5 10 L14 16 L23 10" className="stroke-[#9A3412] dark:stroke-[#FB923C]" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      name: "PFRDA · APY",
      sub: "Pension Trust",
      url: "https://www.npscra.nsdl.co.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M6 19 A8 8 0 0 1 22 19" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.8" />
          <circle cx="14" cy="14" r="3" className="fill-[#E06D14] dark:fill-[#F59E0B]" />
          <path d="M4 19 H24 M8 23 H20" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-4 border-y border-[#E4E1D9] dark:border-[#26324A] py-5">
      {portals.map((p) => (
        <a
          key={p.name}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 text-left transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A54] dark:focus-visible:ring-[#F59E0B] rounded-md px-1 py-1"
        >
          <span className="shrink-0">{p.mark}</span>
          <span className="min-w-0">
            <span className="block text-[13px] font-semibold text-[#18181B] dark:text-[#F1F5F9] group-hover:text-[#102A54] dark:group-hover:text-[#F59E0B] truncate">
              {p.name}
            </span>
            <span className="block text-[11px] text-[#52525B] dark:text-[#94A3B8] truncate">
              {p.sub}
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
