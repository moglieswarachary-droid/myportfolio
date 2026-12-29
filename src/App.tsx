import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Timeline } from './components/sections/Timeline';
import { Certifications } from './components/sections/Certifications';
import { Footer } from './components/sections/Footer';
import { FloatingQuickDock } from './components/common/FloatingQuickDock';
import { AmberNeuralGrid } from './components/common/AmberNeuralGrid';
import { ScrollProgressBar } from './components/common/ScrollProgressBar';
import { TechCursor } from './components/common/TechCursor';
import { ThreadSpine } from './components/common/ThreadSpine';
import { CommandPalette } from './components/common/CommandPalette';

// Lazy-loaded on demand to ensure instant initial viewport rendering across all devices
const Terminal = lazy(() =>
  import('./components/sections/Terminal').then((m) => ({ default: m.Terminal }))
);
const ResumeModal = lazy(() =>
  import('./components/common/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

export const App: React.FC = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    document.title = 'M. MOGLIESWAR ACHARI | Software Developer | AI/ML & Full-Stack';
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-kanit selection:bg-white selection:text-black overflow-x-clip relative">
      {/* Precision Monochrome Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Continuous Vertical Architectural Thread */}
      <ThreadSpine />

      {/* Monochrome Precision Tech Cursor (Desktop/Mouse Only) */}
      <TechCursor />

      {/* Monochrome Architectural Grid Backdrop */}
      <AmberNeuralGrid grainLevel={1} />

      {/* PAGE 01: Hero Section (Deep Black) */}
      <Hero
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {/* PAGE 02: Engineering Disciplines & Services (Crisp White) */}
      <Services />

      {/* PAGE 03: Featured Projects (Deep Black) */}
      <Projects />

      {/* PAGE 04: Technical Skills Matrix (Crisp White) */}
      <Skills />

      {/* PAGE 05: Experience & Education Thread (Deep Black) */}
      <Timeline />

      {/* PAGE 06: Awards & Certifications (Crisp White) */}
      <Certifications />

      {/* PAGE 07: Footer & Connect CTA (Deep Black) */}
      <Footer onOpenResume={() => setResumeOpen(true)} />

      {/* Interactive CLI Terminal Modal (Lazy loaded when opened) */}
      {terminalOpen && (
        <Suspense fallback={null}>
          <Terminal
            isModal={true}
            isOpen={terminalOpen}
            onClose={() => setTerminalOpen(false)}
          />
        </Suspense>
      )}

      {/* Interactive Official Resume Modal (Lazy loaded when opened) */}
      {resumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={resumeOpen}
            onClose={() => setResumeOpen(false)}
          />
        </Suspense>
      )}

      {/* Global Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Floating Quick Action Dock */}
      <FloatingQuickDock
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />
    </div>
  );
};

export default App;
