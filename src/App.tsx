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
import { ThreadRail } from './components/common/ThreadRail';
import { SectionDivider } from './components/common/SectionDivider';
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
    <div className="min-h-screen bg-[#07080B] text-[#D7E2EA] font-kanit selection:bg-amber-400 selection:text-black overflow-x-clip relative">
      {/* Precision Glowing Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Continuous Vertical Engineering Thread Rail */}
      <ThreadRail />

      {/* Cybernetic Precision Tech Cursor (Desktop/Mouse Only) */}
      <TechCursor />

      {/* Premium Cinematic Amber Neural & Anamorphic Atmosphere */}
      <AmberNeuralGrid grainLevel={1} />

      {/* 1. Hero Section (Dominant Senior Software Engineer Architecture) */}
      <Hero
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <SectionDivider partNumber="02" label="ENGINEERING DISCIPLINES" accent="amber" />

      {/* 2. Engineering Disciplines & Services */}
      <Services />

      <SectionDivider partNumber="03" label="FEATURED CASE STUDIES" accent="cyan" />

      {/* 3. Featured Projects (Thread-Connected Case Studies) */}
      <Projects />

      <SectionDivider partNumber="04" label="TECHNICAL MATRIX" accent="amber" />

      {/* 4. Skills (Core Tech Matrix & Telemetry) */}
      <Skills />

      <SectionDivider partNumber="05" label="CAREER & EDUCATION" accent="emerald" />

      {/* 5. Experience & Education Timeline */}
      <Timeline />

      <SectionDivider partNumber="06" label="AWARDS & CREDENTIALS" accent="amber" />

      {/* 6. Certifications & Profile Credentials */}
      <Certifications />

      <SectionDivider partNumber="07" label="CONNECT & COLLABORATE" accent="cyan" />

      {/* 7. Footer with Connect CTA */}
      <Footer onOpenResume={() => setResumeOpen(true)} />

      {/* Command Palette (Ctrl/Cmd + K) */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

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

      {/* Floating Quick Action Dock */}
      <FloatingQuickDock
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />
    </div>
  );
};

export default App;
