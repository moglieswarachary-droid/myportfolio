import React from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { FadeIn } from '../common/FadeIn';
import { SectionThreadDivider } from '../common/ThreadSpine';
import { Award, CheckCircle2, Languages, Sparkles, ExternalLink, Trophy } from 'lucide-react';
import { cinematicSound } from '../../utils/cinematicSound';

export const Certifications: React.FC = () => {
  const allItems = PORTFOLIO_DATA.certifications;
  const { languages, strengths } = PORTFOLIO_DATA.profileDetails;

  const awards = allItems.filter((c) => c.title.toLowerCase().includes('prize'));
  const certifications = allItems.filter((c) => !c.title.toLowerCase().includes('prize'));

  return (
    <section
      id="certifications"
      className="section-visibility-auto relative bg-[#FAFAFA] text-[#0A0A0A] pt-20 sm:pt-28 pb-24 px-5 sm:px-8 md:px-10 border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Page 06 Thread Divider */}
        <SectionThreadDivider pageNumber="06" label="CREDENTIALS & WINS" variant="light" />

        {/* Section Header */}
        <div className="mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <FadeIn delay={0.1}>
              <h2 className="font-kanit font-black uppercase tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl text-black select-none">
                AWARDS &amp; CERTIFICATIONS
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-xs sm:text-sm text-zinc-600 max-w-2xl font-normal">
                Competition wins, verified internships, and technical credentials across software engineering and AI/ML.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Awards & Hackathon Wins Spotlight */}
        {awards.length > 0 && (
          <div className="mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
              <Trophy className="w-3.5 h-3.5 text-black" />
              <span>COMPETITION AWARDS</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {awards.map((award, idx) => (
                <FadeIn key={idx} delay={0.06 * idx} className="h-full">
                  <div
                    onMouseEnter={() => cinematicSound.playMechanicalClick()}
                    className="h-full p-6 rounded-3xl bg-black text-white border border-black shadow-lg flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-3">
                        <span className="font-bold text-white">WIN // {String(idx + 1).padStart(2, '0')}</span>
                        <Trophy className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-kanit font-bold text-lg text-white mb-2">
                        {award.title}
                      </h3>
                      <p className="text-xs font-mono text-zinc-400">
                        {award.issuer}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        )}

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {certifications.map((cert, idx) => (
            <FadeIn key={idx} delay={0.06 * idx} className="h-full">
              <div
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="h-full p-6 rounded-3xl bg-white border border-black/10 hover:border-black transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-3">
                    <span className="text-black font-bold font-telemetry">
                      CERT // {String(idx + 1).padStart(2, '0')}
                    </span>
                    <Award className="w-4 h-4 text-zinc-400 group-hover:text-black transition-colors" />
                  </div>

                  <h3 className="font-kanit font-bold text-lg text-black mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-medium text-zinc-600 font-mono">
                    Issuer: {cert.issuer}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-black flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    VERIFIED RECORD
                  </span>
                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black hover:underline flex items-center gap-1"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-zinc-400">ARCHIVED</span>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Languages & Strengths */}
        <FadeIn delay={0.15} className="pt-10 border-t border-black/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-black/10">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-black font-bold mb-4">
                <Languages className="w-4 h-4" />
                <span>Spoken Languages</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {languages.map((lang, lIdx) => (
                  <span
                    key={lIdx}
                    className="px-4 py-2 rounded-xl bg-zinc-100 border border-black/10 text-xs font-mono font-medium text-black"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-black/10">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-black font-bold mb-4">
                <Sparkles className="w-4 h-4" />
                <span>Core Strengths</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {strengths.map((str, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-4 py-2 rounded-xl bg-zinc-100 border border-black/10 text-xs font-mono font-medium text-black"
                  >
                    {str}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
