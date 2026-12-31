import type { SchemeId } from "../data/schemes";

interface MarkProps {
  className?: string;
}

/**
 * Geometric 24-spoke Ashoka Chakra emblem inspired by India's civic crest.
 */
export function AshokaChakraMark({ className = "w-8 h-8" }: MarkProps) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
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
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx={bx} cy={by} r="1.4" fill="currentColor" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Dignified civic seal badge combining Ashoka Chakra and tricolor arcs.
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
 * Clean ministry-inspired geometric insignia for all 18 government schemes.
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
    case "pmfby":
    case "kcc":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#EDF5F0" />
          <path d="M12 31 C16 25, 32 25, 36 31" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="18" r="5" fill={schemeId === "pmfby" ? "#102A54" : "#E06D14"} opacity="0.9" />
          <path d="M24 37 V19" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 27 C19 26, 17 22, 17 19 C21 20, 23 23, 24 27 Z" fill="#166534" />
          <path d="M24 27 C29 26, 31 22, 31 19 C27 20, 25 23, 24 27 Z" fill="#166534" />
          <path d="M15 35 H33" stroke="#166534" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "pm-jay":
    case "pmjjby":
    case "pmsby":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill={schemeId === "pmsby" ? "#EDF5F0" : "#EEF2F8"} />
          <path
            d="M24 9 L36 14 V24 C36 31.5 30.8 36.8 24 39.5 C17.2 36.8 12 31.5 12 24 V14 L24 9 Z"
            stroke={schemeId === "pmsby" ? "#166534" : "#102A54"}
            strokeWidth="2.1"
            fill="#FFFFFF"
          />
          {schemeId === "pm-jay" ? (
            <>
              <rect x="22" y="17.5" width="4" height="12" rx="1" fill="#102A54" />
              <rect x="18" y="21.5" width="12" height="4" rx="1" fill="#102A54" />
            </>
          ) : (
            <path
              d="M17 24 L22 29 L31 19"
              stroke={schemeId === "pmsby" ? "#166534" : "#102A54"}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <circle cx="24" cy="13.5" r="1.4" fill="#E06D14" />
        </svg>
      );
    case "ujjwala":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#FDF3EA" />
          <path d="M24 10 C24 10 33 19.5 33 26.5 C33 32 29 36 24 36 C19 36 15 32 15 26.5 C15 19.5 24 10 24 10 Z" fill="#E06D14" />
          <path d="M24 20 C24 20 29 25 29 28.5 C29 31.5 26.8 33.8 24 33.8 C21.2 33.8 19 31.5 19 28.5 C19 25 24 20 24 20 Z" fill="#1D4ED8" />
          <path d="M16 38 H32" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "pm-surya-ghar":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#FEF6E7" />
          <circle cx="24" cy="17" r="6" fill="#E06D14" />
          <path d="M24 8 V9.5 M24 24.5 V26 M15 17 H16.5 M31.5 17 H33" stroke="#E06D14" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 33 L16 25 H32 L36 33 H12 Z" fill="#102A54" />
          <path d="M18 25 L16 33 M24 25 V33 M30 25 L32 33 M14 29 H34" stroke="#93C5FD" strokeWidth="1" />
          <path d="M16 37 H32" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "pmay":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#EEF2F8" />
          <path d="M11 24 L24 12 L37 24" stroke="#102A54" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 22 V36 H33 V22" stroke="#102A54" strokeWidth="2" fill="#FFFFFF" />
          <rect x="21" y="27" width="6" height="9" rx="1" fill="#E06D14" />
          <path d="M12 37 H36" stroke="#166534" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "pm-vishwakarma":
    case "pm-svanidhi":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#FDF3EA" />
          <circle cx="24" cy="24" r="12" stroke="#9A3412" strokeWidth="2" fill="#FFFFFF" />
          <path d="M18 29 L29 18 M20 18 H29 V27" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="28" r="2.2" fill="#E06D14" />
        </svg>
      );
    case "pm-mudra":
    case "stand-up-india":
    case "pmjdy":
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
    case "pmmvy":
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
    case "nsp":
    case "pm-vidyalaxmi":
    case "skill-india":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#EEF2F8" />
          <path d="M9 20 L24 13 L39 20 L24 27 L9 20 Z" fill="#102A54" />
          <path d="M15 23 V31 C15 31 19 35 24 35 C29 35 33 31 33 31 V23" stroke="#102A54" strokeWidth="2" strokeLinecap="round" />
          <path d="M36 22 V32" stroke="#E06D14" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="36" cy="33.5" r="2" fill="#E06D14" />
        </svg>
      );
    case "pm-internship":
    case "nats":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill={schemeId === "nats" ? "#EDF5F0" : "#EEF2F8"} />
          <rect x="11" y="18" width="26" height="17" rx="3" stroke={schemeId === "nats" ? "#166534" : "#102A54"} strokeWidth="2.2" fill="#FFFFFF" />
          <path d="M19 18 V15 A2 2 0 0 1 21 13 H27 A2 2 0 0 1 29 15 V18" stroke={schemeId === "nats" ? "#166534" : "#102A54"} strokeWidth="2" strokeLinecap="round" />
          <path d="M11 25 H37" stroke="#E06D14" strokeWidth="2" />
          <circle cx="24" cy="25" r="2.2" fill={schemeId === "nats" ? "#166534" : "#102A54"} />
        </svg>
      );
    case "apy":
    case "e-shram":
    default:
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
 * Monochrome civic portal marks displayed in the hero directory strip.
 */
export function PortalDirectoryMarks() {
  const portals = [
    {
      name: "UMANG",
      sub: "1,500+ Services",
      url: "https://web.umang.gov.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="22" height="22" rx="6" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.8" />
          <path d="M9 10 V16 A5 5 0 0 0 19 16 V10" className="stroke-[#E06D14] dark:stroke-[#F59E0B]" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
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
      name: "DigiLocker",
      sub: "Cloud Documents",
      url: "https://www.digilocker.gov.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M7 18 A4 4 0 0 1 8 10 A6 6 0 0 1 20 11 A3.5 3.5 0 0 1 20 18 H7 Z" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="14" cy="14.5" r="2" className="fill-[#166534] dark:fill-[#4ADE80]" />
        </svg>
      ),
    },
    {
      name: "India.gov.in",
      sub: "National Portal",
      url: "https://www.india.gov.in",
      mark: <AshokaChakraMark className="w-6 h-6 text-[#102A54] dark:text-[#93C5FD]" />,
    },
    {
      name: "JanSamarth",
      sub: "Govt Loans",
      url: "https://www.jansamarth.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M5 12 L14 6 L23 12 H5 Z" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M7 14 V20 M14 14 V20 M21 14 V20 M4 22 H24" className="stroke-[#E06D14] dark:stroke-[#F59E0B]" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "NCS · Jobs",
      sub: "Career Service",
      url: "https://www.ncs.gov.in",
      mark: (
        <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
          <rect x="4" y="9" width="20" height="14" rx="2.5" className="stroke-[#102A54] dark:stroke-[#93C5FD]" strokeWidth="1.8" />
          <path d="M10 9 V7 A2 2 0 0 1 12 5 H16 A2 2 0 0 1 18 7 V9 M4 14 H24" className="stroke-[#166534] dark:stroke-[#4ADE80]" strokeWidth="1.8" strokeLinecap="round" />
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
