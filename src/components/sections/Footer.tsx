import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { ArrowUp, FileDown, ExternalLink, Mail, Phone, MapPin, Check, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { SpotlightCard } from '../common/SpotlightCard';
import { MagneticButton } from '../common/MagneticButton';
import { SectionThreadDivider } from '../common/ThreadSpine';
import { cinematicSound } from '../../utils/cinematicSound';

interface FooterProps {
  onOpenResume?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    cinematicSound.playMechanicalClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    cinematicSound.playMechanicalClick();
    navigator.clipboard?.writeText(PORTFOLIO_DATA.identity.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="section-visibility-auto relative bg-[#050505] text-white pt-20 pb-14 px-6 md:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Page 07 Thread Divider */}
        <SectionThreadDivider pageNumber="07" label="CONNECT" variant="dark" />

        {/* Monochrome Connect CTA Banner */}
        <SpotlightCard
          spotlightColor="rgba(255, 255, 255, 0.1)"
          spotlightBorderColor="rgba(255, 255, 255, 0.65)"
          spotlightRadius={650}
          onMouseEnter={() => cinematicSound.playMechanicalClick()}
          className="rounded-3xl bg-[#0C0C0C] border border-white/15 p-8 sm:p-12 mb-14 shadow-2xl relative overflow-hidden group"
        >
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-black text-[11px] font-mono font-bold uppercase tracking-widest">
                <span>GET IN TOUCH</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-kanit font-black text-white tracking-tight">
                Let&apos;s Build Something <span className="gold-chrome-gradient">Exceptional.</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-400">
                Open for software engineering roles, AI/ML initiatives, and high-performance product development.
              </p>

              {/* Direct Contact Endpoints */}
              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-white hover:text-zinc-300 font-semibold cursor-pointer"
                  title="Copy Email Address"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Email Copied!' : PORTFOLIO_DATA.identity.email}</span>
                </button>
                <span className="text-zinc-600 hidden sm:inline">&bull;</span>
                <a
                  href={`tel:${PORTFOLIO_DATA.identity.phone}`}
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white hover:underline"
                  title="Call Phone"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.identity.phone}</span>
                </a>
                <span className="text-zinc-600 hidden sm:inline">&bull;</span>
                <span className="inline-flex items-center gap-1.5 text-zinc-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.identity.location}</span>
                </span>
              </div>
            </div>

            {/* Direct Professional Actions */}
            <div className="flex flex-wrap items-center gap-3.5">
              <MagneticButton strength={0.25}>
                <a
                  href={`mailto:${PORTFOLIO_DATA.identity.email}`}
                  onMouseEnter={() => cinematicSound.playMechanicalClick()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all"
                  title={`Email ${PORTFOLIO_DATA.identity.email}`}
                >
                  <Mail className="w-4 h-4 text-black" />
                  <span>Email Me</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <a
                  href={PORTFOLIO_DATA.identity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/[0.06] border border-white/20 hover:bg-white hover:text-black transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <a
                  href={PORTFOLIO_DATA.identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/[0.06] border border-white/20 hover:bg-white hover:text-black transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  onMouseEnter={() => cinematicSound.playMechanicalClick()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-transparent border border-white/25 hover:bg-white hover:text-black transition-all cursor-pointer"
                  title="View & Download Official Resume"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Resume</span>
                </button>
              </MagneticButton>
            </div>
          </div>
        </SpotlightCard>

        {/* Lower Row: Identity & Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/25 flex items-center justify-center bg-black">
              <img
                src="/logo.jpg"
                alt="MOGLIACH Logo"
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <span className="font-kanit font-black text-white tracking-tight text-base">
              MOGLIESWAR
            </span>
            <span className="text-xs text-zinc-500 font-mono hidden sm:inline">&bull; 2027</span>
            <span className="text-xs text-zinc-600 font-mono hidden sm:inline">&bull;</span>
            <a
              href={`mailto:${PORTFOLIO_DATA.identity.email}`}
              className="text-xs text-zinc-300 font-mono hover:text-white hover:underline"
            >
              {PORTFOLIO_DATA.identity.email}
            </a>
          </div>

          <MagneticButton strength={0.3}>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/15 text-xs font-mono text-zinc-300 hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </MagneticButton>
        </div>

        {/* Copyright */}
        <div className="pt-8 text-center text-xs font-mono text-zinc-600">
          &copy; {new Date().getFullYear()} M Moglieswar. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
