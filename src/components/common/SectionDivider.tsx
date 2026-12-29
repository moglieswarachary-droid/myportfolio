import React from 'react';

interface SectionDividerProps {
  partNumber: string;
  label: string;
  accent?: 'amber' | 'cyan' | 'emerald';
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  partNumber,
  label,
  accent = 'amber',
}) => {
  const accentStyles = {
    amber: {
      node: 'bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.7)]',
      pill: 'border-amber-500/30 text-amber-300 bg-amber-500/10',
      line: 'via-amber-500/35',
    },
    cyan: {
      node: 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]',
      pill: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10',
      line: 'via-cyan-500/35',
    },
    emerald: {
      node: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]',
      pill: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10',
      line: 'via-emerald-500/35',
    },
  }[accent];

  return (
    <div className="relative w-full py-1 select-none pointer-events-none">
      {/* Horizontal Separator Line */}
      <div
        className={`w-full h-px bg-gradient-to-r from-transparent ${accentStyles.line} to-transparent`}
      />

      {/* Center Thread Node Pill */}
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center -mt-3.5">
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.2em] shadow-lg ${accentStyles.pill}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${accentStyles.node}`} />
          <span>
            PART {partNumber} // {label}
          </span>
        </div>
      </div>
    </div>
  );
};
