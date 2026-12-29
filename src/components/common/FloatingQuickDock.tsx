import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { Terminal, ArrowUp, FileDown, Mail, Search } from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { MagneticButton } from './MagneticButton';
import { cinematicSound } from '../../utils/cinematicSound';

interface FloatingQuickDockProps {
  onOpenTerminal?: () => void;
  onOpenResume?: () => void;
  onOpenPalette?: () => void;
}

export const FloatingQuickDock: React.FC<FloatingQuickDockProps> = ({
  onOpenTerminal,
  onOpenResume,
  onOpenPalette,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    cinematicSound.playMechanicalClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-4 sm:right-6 z-40 flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.85)]"
        >
          {/* Quick Command Palette Trigger */}
          {onOpenPalette && (
            <MagneticButton strength={0.25}>
              <button
                type="button"
                onClick={onOpenPalette}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161616] hover:bg-white text-xs font-mono text-zinc-200 hover:text-black transition-all border border-white/15 cursor-pointer"
                title="Command Palette (Ctrl+K)"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[11px]">⌘K</span>
              </button>
            </MagneticButton>
          )}

          {/* Quick Resume Link */}
          <MagneticButton strength={0.25}>
            <button
              type="button"
              onClick={onOpenResume}
              onMouseEnter={() => cinematicSound.playMechanicalClick()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161616] hover:bg-white text-xs font-mono text-zinc-200 hover:text-black transition-all border border-white/15 cursor-pointer"
              title="View & Download Resume"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">RESUME</span>
            </button>
          </MagneticButton>

          {/* Quick LinkedIn Link */}
          <MagneticButton strength={0.3}>
            <a
              href={PORTFOLIO_DATA.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => cinematicSound.playMechanicalClick()}
              className="p-2 block rounded-full bg-[#161616] hover:bg-white text-zinc-300 hover:text-black transition-colors border border-white/15"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
          </MagneticButton>

          {/* Quick Email Link */}
          <MagneticButton strength={0.3}>
            <a
              href={`mailto:${PORTFOLIO_DATA.identity.email}`}
              onMouseEnter={() => cinematicSound.playMechanicalClick()}
              className="p-2 block rounded-full bg-[#161616] hover:bg-white text-zinc-300 hover:text-black transition-colors border border-white/15"
              title={`Email: ${PORTFOLIO_DATA.identity.email}`}
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </MagneticButton>

          {/* Quick Terminal Trigger */}
          {onOpenTerminal && (
            <MagneticButton strength={0.3}>
              <button
                type="button"
                onClick={() => {
                  cinematicSound.playDronePulse();
                  onOpenTerminal();
                }}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="p-2 block rounded-full bg-[#161616] hover:bg-white text-zinc-300 hover:text-black transition-colors border border-white/15"
                title="Open CLI Terminal"
              >
                <Terminal className="w-3.5 h-3.5" />
              </button>
            </MagneticButton>
          )}

          {/* Back to top */}
          <MagneticButton strength={0.3}>
            <button
              type="button"
              onClick={scrollToTop}
              onMouseEnter={() => cinematicSound.playMechanicalClick()}
              className="p-2 block rounded-full bg-white text-black hover:bg-zinc-200 transition-colors shadow-sm"
              title="Scroll to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </MagneticButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
