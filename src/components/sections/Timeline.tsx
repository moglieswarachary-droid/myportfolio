import React from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { FadeIn } from '../common/FadeIn';
import { SectionThreadDivider } from '../common/ThreadSpine';
import { Calendar, MapPin, Terminal, GraduationCap } from 'lucide-react';
import { cinematicSound } from '../../utils/cinematicSound';

export const Timeline: React.FC = () => {
  const experiences = PORTFOLIO_DATA.experience;
  const educations = PORTFOLIO_DATA.education;

  return (
    <section className="section-visibility-auto relative bg-[#050505] text-white pt-20 sm:pt-28 pb-24 px-5 sm:px-8 md:px-10 border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* ================= EXPERIENCE SECTION ================= */}
        <div id="experience">
          <SectionThreadDivider pageNumber="05" label="TRAJECTORY" variant="dark" />

          <div className="mb-8 sm:mb-10">
            <FadeIn delay={0.1}>
              <h2 className="font-kanit font-black uppercase tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl text-white select-none">
                EXPERIENCE
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mt-3 text-xs sm:text-sm text-zinc-400 max-w-2xl font-normal">
                Hands-on industry internships across machine learning pipelines, NLP evaluation, and rapid design engineering.
              </p>
            </FadeIn>
          </div>

          {/* Vertical Thread Timeline */}
          <div className="relative pl-6 sm:pl-8 border-l border-white/20 space-y-8">
            {experiences.map((exp, idx) => (
              <FadeIn key={idx} delay={0.12 * idx} className="relative w-full">
                {/* Thread Node */}
                <span
                  className="absolute -left-[29px] sm:-left-[37px] top-8 w-2.5 h-2.5 rounded-full bg-white border-2 border-black shadow-[0_0_0_4px_rgba(255,255,255,0.14)]"
                  aria-hidden="true"
                />

                <div
                  onMouseEnter={() => cinematicSound.playMechanicalClick()}
                  className="p-6 sm:p-8 md:p-10 rounded-3xl bg-[#0C0C0C] border border-white/15 hover:border-white/40 shadow-2xl relative overflow-hidden transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-white/10">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-2xl sm:text-3xl font-kanit font-black text-white">
                          {exp.role}
                        </h3>
                        <span className="text-sm sm:text-base font-bold text-zinc-300">
                          @ {exp.company}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-white" />
                          {exp.location}
                        </span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1.5 text-white">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.duration}
                        </span>
                      </div>
                    </div>

                    <span className="self-start px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-mono font-bold">
                      VERIFIED INTERNSHIP
                    </span>
                  </div>

                  <div className="pt-6 space-y-4">
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="p-5 rounded-2xl bg-[#121212] border border-white/10">
                      <div className="text-xs font-mono uppercase tracking-wider text-white mb-1.5 flex items-center gap-2">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Highlight: {exp.projectTitle}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {exp.projectDescription}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/10">
                        {exp.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/15 text-[11px] font-mono text-zinc-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* ================= EDUCATION SECTION ================= */}
        <div id="education" className="pt-6 border-t border-white/10">
          <div className="mb-8 sm:mb-10">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-mono uppercase tracking-widest text-zinc-300 mb-3">
                <GraduationCap className="w-3.5 h-3.5 text-white" />
                <span>Academic Foundation</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <h2 className="font-kanit font-black uppercase tracking-tight leading-none text-3xl sm:text-4xl md:text-5xl text-white select-none">
                EDUCATION
              </h2>
            </FadeIn>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-white/20 space-y-5">
            {educations.map((edu, idx) => (
              <FadeIn key={idx} delay={0.1 * idx} className="relative">
                <span
                  className={`absolute -left-[29px] sm:-left-[37px] top-7 w-2.5 h-2.5 rounded-full border-2 border-black ${
                    edu.isDominant
                      ? 'bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.2)]'
                      : 'bg-zinc-500'
                  }`}
                  aria-hidden="true"
                />

                <div
                  onMouseEnter={() => cinematicSound.playMechanicalClick()}
                  className={`p-6 rounded-2xl border transition-colors ${
                    edu.isDominant
                      ? 'bg-[#0F0F0F] border-white/30'
                      : 'bg-[#0A0A0A] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-kanit font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400">
                        {edu.field}
                      </p>
                      <p className="text-xs font-mono text-zinc-500 mt-1">
                        {edu.institution}
                        {edu.affiliation ? ` (${edu.affiliation})` : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-mono text-zinc-300">
                        {edu.period}
                      </span>
                      {edu.score && (
                        <span className="px-3 py-1 rounded-full bg-white text-black text-xs font-mono font-bold">
                          {edu.score}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
