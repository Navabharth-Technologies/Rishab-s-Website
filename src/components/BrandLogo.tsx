import { motion } from "framer-motion";

interface BrandLogoProps {
  className?: string;
  showSubtext?: boolean;
  animated?: boolean;
}

export function BrandLogo({
  className = "",
  showSubtext = true,
  animated = true,
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Dynamic Human-in-Motion Mark matching the Rishab logo */}
      <motion.svg
        viewBox="0 0 120 120"
        className="h-11 w-11 shrink-0"
        initial={animated ? { scale: 0.9, opacity: 0 } : false}
        animate={animated ? { scale: 1, opacity: 1 } : false}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <defs>
          <linearGradient id="rishabRoyal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E20B8" />
            <stop offset="100%" stopColor="#0D0D8C" />
          </linearGradient>
          <linearGradient id="rishabSky" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0084FF" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        {/* Head */}
        <motion.circle
          cx="73"
          cy="24"
          r="11.5"
          fill="url(#rishabRoyal)"
          animate={animated ? { y: [0, -1.5, 0] } : undefined}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Upper torso / reaching arm */}
        <path
          d="M25 32 C44 26, 62 31, 71 45 C63 48, 56 54, 56 60 C55 46, 44 36, 25 32 Z"
          fill="url(#rishabRoyal)"
        />

        {/* Lower stride / leg */}
        <path
          d="M54 78 C68 65, 86 64, 88 79 C89 90, 77 104, 67 110 C74 96, 77 84, 71 79 C65 75, 58 78, 54 78 Z"
          fill="url(#rishabRoyal)"
        />

        {/* Signature Electric Sky Blue Swoosh */}
        <motion.path
          d="M20 112 C38 92, 54 68, 72 52 C85 40, 95 31, 102 22 C96 42, 82 57, 65 71 C49 84, 34 100, 20 112 Z"
          fill="url(#rishabSky)"
          initial={animated ? { pathLength: 0.2, opacity: 0.7 } : false}
          animate={animated ? { pathLength: 1, opacity: 1 } : false}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </motion.svg>

      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-extrabold tracking-tight text-[#0D0D8C] sm:text-2xl">
          RISHAB
        </span>
        {showSubtext && (
          <span className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-[#0084FF] uppercase sm:text-[11px]">
            Physiotherapy &amp; Rehabilitation
          </span>
        )}
      </div>
    </div>
  );
}
