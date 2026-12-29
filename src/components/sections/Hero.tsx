import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import {
  Menu,
  X,
  ArrowDown,
  FileDown,
  Terminal,
  Mail,
  Check,
  Copy,
  Search,
} from 'lucide-react';
import { HolographicPortrait } from '../common/HolographicPortrait';
import { MagneticButton } from '../common/MagneticButton';
import { cinematicSound } from '../../utils/cinematicSound';

interface HeroProps {
  onOpenTerminal?: () => void;
  onOpenResume?: () => void;
  onOpenPalette?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenTerminal,
  onOpenResume,
  onOpenPalette,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    cinematicSound.playMechanicalClick();
    navigator.clipboard?.writeText(PORTFOLIO_DATA.identity.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const navLinks = [
    { label: 'Disciplines', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Credentials', href: '#certifications' },
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#050505] text-white px-6 md:px-10 lg:px-16 pt-20 md:pt-24 pb-8 border-b border-white/10">
      {/* Fixed Monochrome Header / Navigation (Never overlaps hero content) */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#050505]/90 backdrop-blur-xl border-b border-white/15 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.8)]'
            : 'bg-[#050505]/70 backdrop-blur-md border-b border-white/[0.06] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Brand Identity */}
          <a
            href="#"
            className="flex items-center gap-2.5 group no-underline text-white"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/25 group-hover:border-white transition-all flex items-center justify-center bg-black">
              <img
                src="/logo.jpg"
                alt="MOGLIACH Logo"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
              />
            </div>
            <span className="font-kanit font-black tracking-tight text-sm sm:text-base text-white">
              MOGLIESWAR
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="text-xs uppercase font-mono tracking-wider text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Quick Header Actions */}
          <div className="hidden md:flex items-center gap-2">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-[11px] font-mono text-zinc-300 hover:text-black hover:bg-white transition-all cursor-pointer"
                title="Command Palette (Ctrl+K)"
              >
                <Search className="w-3 h-3" />
                <span>⌘K</span>
              </button>
            )}

            {onOpenTerminal && (
              <MagneticButton strength={0.2}>
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-xs font-mono text-zinc-300 hover:text-black hover:bg-white transition-all"
                  title="Launch CLI Terminal"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>CLI</span>
                </button>
              </MagneticButton>
            )}

            <MagneticButton strength={0.25}>
              <a
                href={PORTFOLIO_DATA.identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 block rounded-full bg-white/[0.05] border border-white/15 text-zinc-300 hover:text-black hover:bg-white transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.25}>
              <a
                href={PORTFOLIO_DATA.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 block rounded-full bg-white/[0.05] border border-white/15 text-zinc-300 hover:text-black hover:bg-white transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.2}>
              <button
                type="button"
                onClick={onOpenResume}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition-all cursor-pointer"
                title="View & Download Official Resume"
              >
                <FileDown className="w-3.5 h-3.5 text-black" />
                <span>Resume</span>
              </button>
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/[0.06] border border-white/15 text-white"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden px-6 pt-3 pb-4 border-t border-white/10 bg-[#050505] flex flex-col gap-2"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white py-1.5"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <a
                  href={PORTFOLIO_DATA.identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.identity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume?.();
                  }}
                  className="flex items-center gap-1.5 text-xs text-white ml-auto font-semibold"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main Hero Body: 2-Column Monochrome Architectural Layout */}
      <div className="my-auto py-8 sm:py-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
        {/* Left Column: Dominant Monochrome Typography (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
        >
          {/* Page 01 Thread Marker & Status */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-black text-[11px] font-mono font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
              <span>PAGE 01 // AVAILABLE FOR 2027 ROLES</span>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/20 text-xs font-mono text-zinc-200 hover:bg-white hover:text-black transition-all cursor-pointer"
              title="Click to copy email"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.identity.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Dominant Headline */}
          <div className="space-y-2 relative">
            <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight text-white font-kanit leading-[0.96]">
              Hi, I&apos;m{' '}
              <span className="gold-chrome-gradient">
                MOGLIESWAR
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg font-medium text-zinc-300 tracking-tight font-space">
              CSE (AI &amp; ML) <span className="text-zinc-600 mx-1">&bull;</span> Software Developer <span className="text-zinc-600 mx-1">&bull;</span> AI/ML &amp; Full-Stack Builder
            </p>
          </div>

          {/* Crisp Summary */}
          <p className="text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed max-w-2xl font-normal">
            Computer Science and Engineering (AI &amp; ML) undergraduate building scalable full-stack platforms, mobile applications, and practical machine learning systems.
          </p>

          {/* Core Tech Stack Badges */}
          <div className="flex flex-wrap gap-2 pt-1">
            {PORTFOLIO_DATA.identity.heroBadges.slice(0, 8).map((badge) => (
              <span
                key={badge}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/15 text-xs font-mono text-zinc-300 hover:bg-white hover:text-black hover:border-white transition-all cursor-default select-none"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-3">
            <MagneticButton strength={0.22}>
              <a
                href="#projects"
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                onClick={() => cinematicSound.playDronePulse()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-xs sm:text-sm tracking-wide text-black bg-white hover:bg-zinc-200 transition-all"
              >
                <span>Explore Featured Work</span>
                <ArrowDown className="w-4 h-4 text-black" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <button
                type="button"
                onClick={onOpenResume}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 bg-transparent hover:bg-white hover:text-black text-white text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer"
                title="View & Download Official Resume"
              >
                <FileDown className="w-4 h-4" />
                <span>Resume PDF</span>
              </button>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <a
                href={`mailto:${PORTFOLIO_DATA.identity.email}`}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white hover:text-black text-zinc-200 text-xs sm:text-sm font-semibold tracking-wide transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </a>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Monochrome Portrait (5 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0"
        >
          <HolographicPortrait
            src="/moglieswar-neural.jpg"
            alt="Moglieswar — Software Developer & AI/ML Engineer"
          />
        </motion.div>
      </div>

      {/* Bottom Summary Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="w-full max-w-7xl mx-auto pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400 relative z-10"
      >
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span>{PORTFOLIO_DATA.identity.bottomBarText}</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-500">
          <span className="text-zinc-300">{PORTFOLIO_DATA.projects.length} Flagship Projects</span>
          <span>&bull;</span>
          <span>FastAPI &bull; NestJS &bull; React &bull; Flutter &bull; AI/ML</span>
        </div>
      </motion.div>
    </section>
  );
};
