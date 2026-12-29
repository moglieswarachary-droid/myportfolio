import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Continuous vertical architectural thread running along the left margin on desktop.
 * Illuminates progressively as the visitor scrolls through the portfolio pages.
 */
export const ThreadSpine: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="hidden lg:block fixed left-6 top-0 bottom-0 w-px z-30 pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle base thread */}
      <div className="absolute inset-0 bg-zinc-500/20" />

      {/* Active scroll-linked thread filament */}
      <motion.div
        style={{ scaleY }}
        className="w-full h-full origin-top bg-gradient-to-b from-white via-zinc-300 to-white shadow-[0_0_8px_rgba(255,255,255,0.45)]"
      />
    </div>
  );
};

interface SectionThreadDividerProps {
  pageNumber: string;
  label: string;
  variant: 'dark' | 'light';
}

/**
 * Editorial page-difference header that stitches each section into the main thread.
 */
export const SectionThreadDivider: React.FC<SectionThreadDividerProps> = ({
  pageNumber,
  label,
  variant,
}) => {
  const isLight = variant === 'light';

  return (
    <div className="max-w-7xl mx-auto mb-8 sm:mb-10 flex items-center gap-4">
      {/* Thread Stitch Node */}
      <div className="flex items-center gap-3 shrink-0">
        <span
          className={`w-2.5 h-2.5 rounded-full border-2 ${
            isLight
              ? 'bg-black border-black shadow-[0_0_0_4px_rgba(0,0,0,0.08)]'
              : 'bg-white border-white shadow-[0_0_0_4px_rgba(255,255,255,0.12)]'
          }`}
        />
        <span
          className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-[0.2em] border ${
            isLight
              ? 'bg-black text-white border-black'
              : 'bg-white text-black border-white'
          }`}
        >
          PAGE {pageNumber} // {label}
        </span>
      </div>

      {/* Horizontal Cross-Thread */}
      <div
        className={`h-px flex-1 ${
          isLight
            ? 'bg-gradient-to-r from-black/30 via-black/10 to-transparent'
            : 'bg-gradient-to-r from-white/30 via-white/10 to-transparent'
        }`}
      />
    </div>
  );
};
