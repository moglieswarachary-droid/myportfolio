import React from 'react';

interface AmberNeuralGridProps {
  grainLevel?: number;
}

/**
 * Monochrome Architectural Thread & Dot Grid Backdrop
 * Pure black-and-white editorial grid without warm/colored glows.
 */
export const AmberNeuralGrid: React.FC<AmberNeuralGridProps> = ({ grainLevel = 1 }) => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Architectural Hairline Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Subtle Monochrome Radial Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 20%, rgba(255,255,255,0.03) 0%, transparent 55%)',
          opacity: grainLevel,
        }}
      />
    </div>
  );
};
