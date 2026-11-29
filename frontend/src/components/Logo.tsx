import { cn } from "@/lib/utils";

// Official raster logo slot: drop the file in frontend/public and set its path here
// (e.g. "/logo-jjt78.png"). While empty, a faithful SVG badge is rendered instead.
export const LOGO_SRC = "";

export function LogoBadge({ className }: { className?: string }) {
  if (LOGO_SRC) {
    return <img src={LOGO_SRC} alt="Logo JJT78" className={cn("rounded-full object-contain", className)} data-testid="logo-image" />;
  }
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Logo JJT78" data-testid="logo-badge">
      <defs>
        <path id="logo-top" d="M 18 60 A 42 42 0 0 1 102 60" />
        <path id="logo-bottom" d="M 22 66 A 38 38 0 0 0 98 66" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#0B0B0C" />
      <circle cx="60" cy="60" r="55" fill="none" stroke="#9E1B24" strokeWidth="3" />
      <circle cx="60" cy="60" r="34" fill="#9E1B24" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#F8F9FA" strokeWidth="1.5" />
      <text fill="#F8F9FA" fontSize="9.5" fontWeight="800" letterSpacing="1.2" fontFamily="Outfit Variable, sans-serif">
        <textPath href="#logo-top" startOffset="50%" textAnchor="middle">JUDO JU-JITSU BRÉSILIEN</textPath>
      </text>
      <text fill="#F8F9FA" fontSize="9.5" fontWeight="800" letterSpacing="2" fontFamily="Outfit Variable, sans-serif">
        <textPath href="#logo-bottom" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">TRAPPES 78</textPath>
      </text>
      <text x="60" y="70" textAnchor="middle" fill="#F8F9FA" fontSize="28" fontWeight="900" fontStyle="italic" fontFamily="Outfit Variable, sans-serif">
        JJT
      </text>
    </svg>
  );
}

export function Wordmark({ className, sub = true }: { className?: string; sub?: boolean }) {
  return (
    <div className={cn("leading-none", className)}>
      <div className="display-title text-2xl text-white">
        JJT<span className="text-bordeaux-light">78</span>
      </div>
      {sub && <div className="mt-1 text-[10px] font-bold uppercase italic tracking-[0.2em] text-white/70">Judo · JJB · Trappes</div>}
    </div>
  );
}
