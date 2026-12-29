import React, { useMemo, useState } from 'react';
import { PORTFOLIO_DATA, type Project } from '../../data/portfolioData';
import { FadeIn } from '../common/FadeIn';
import { LiveProjectButton } from '../common/LiveProjectButton';
import { ProjectDetailModal } from '../common/ProjectDetailModal';
import { SpotlightCard } from '../common/SpotlightCard';
import { SystemArchitectureFlow } from '../common/SystemArchitectureFlow';
import { DeviceFramePreview } from '../common/DeviceFramePreview';
import { SectionThreadDivider } from '../common/ThreadSpine';
import { GithubIcon } from '../common/Icons';
import {
  ArrowUpRight,
  Smartphone,
  Server,
  Globe,
} from 'lucide-react';
import { cinematicSound } from '../../utils/cinematicSound';

type FilterType = 'ALL' | 'AI / ML' | 'FULL-STACK' | 'MOBILE';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');
  const [projectModes, setProjectModes] = useState<Record<string, 'arch' | 'device'>>({
    campusnet: 'arch',
    ridetotrack: 'device',
    paytrack: 'device',
    civicone: 'arch',
    mediguru: 'arch',
    aicareerhub: 'device',
    'spam-email-detection': 'arch',
  });

  const projects = PORTFOLIO_DATA.projects;

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL') return projects;
    return projects.filter((p) => {
      const cat = `${p.category} ${p.stack.join(' ')}`.toUpperCase();
      if (activeFilter === 'AI / ML') return cat.includes('AI') || cat.includes('ML') || cat.includes('NLP');
      if (activeFilter === 'MOBILE') return cat.includes('MOBILE') || cat.includes('FLUTTER');
      if (activeFilter === 'FULL-STACK') return cat.includes('FULL-STACK') || cat.includes('WEB') || cat.includes('PLATFORM');
      return true;
    });
  }, [projects, activeFilter]);

  const filters: FilterType[] = ['ALL', 'AI / ML', 'FULL-STACK', 'MOBILE'];

  return (
    <section
      id="projects"
      className="section-visibility-auto relative bg-[#050505] text-white pt-20 sm:pt-28 pb-24 px-4 sm:px-6 md:px-10 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Page 03 Thread Divider */}
        <SectionThreadDivider pageNumber="03" label="CASE STUDIES" variant="dark" />

        {/* Section Header + Filter Pills */}
        <div className="mb-10 sm:mb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <FadeIn delay={0.1}>
              <h2 className="font-kanit font-black uppercase tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl text-white select-none">
                FEATURED PROJECTS
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
                Full-stack, mobile, and AI/ML architectures developed with production-ready standards and interactive system previews.
              </p>
            </FadeIn>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  cinematicSound.playMechanicalClick();
                  setActiveFilter(filter);
                }}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-white text-black'
                    : 'bg-white/[0.04] border border-white/15 text-zinc-400 hover:text-white hover:border-white/40'
                }`}
              >
                {filter}
              </button>
            ))}
            <span className="ml-auto text-xs font-mono text-zinc-500">
              Showing {filteredProjects.length} of {projects.length}
            </span>
          </div>
        </div>

        {/* Thread-Connected Projects Stream */}
        <div className="relative md:pl-8 md:border-l md:border-white/15 space-y-8 sm:space-y-10">
          {filteredProjects.map((project) => (
            <div key={project.id} className="relative">
              {/* Thread Node Connector (Desktop) */}
              <div
                className="hidden md:flex items-center justify-center absolute -left-[37px] top-10 w-2.5 h-2.5 rounded-full bg-white border-2 border-black shadow-[0_0_0_4px_rgba(255,255,255,0.12)]"
                aria-hidden="true"
              />

              <SpotlightCard
                spotlightColor="rgba(255, 255, 255, 0.08)"
                spotlightBorderColor="rgba(255, 255, 255, 0.55)"
                spotlightRadius={620}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="rounded-3xl border border-white/15 bg-[#0C0C0C] p-5 sm:p-7 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-all duration-300 relative group/card"
              >
                {/* Card Top Row */}
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <span className="font-telemetry text-base sm:text-xl font-bold text-white">
                      {project.number}
                    </span>
                    <span className="text-xs font-telemetry tracking-widest uppercase text-zinc-300 px-2.5 py-0.5 rounded bg-white/[0.06] border border-white/15">
                      {project.category}
                    </span>
                    <h3 className="font-kanit font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
                      {project.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    {project.liveUrl && (
                      <LiveProjectButton
                        url={project.liveUrl}
                        label="Live Project"
                      />
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => cinematicSound.playMechanicalClick()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/15 text-xs font-mono text-zinc-200 hover:bg-white hover:text-black transition-colors"
                        title="View GitHub Repository"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">GitHub</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        cinematicSound.playDronePulse();
                        setSelectedProject(project);
                      }}
                      onMouseEnter={() => cinematicSound.playMechanicalClick()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-all cursor-pointer"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="relative z-10 my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
                  {/* Left: Overview & Stack */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <div className="p-5 rounded-2xl bg-[#121212] border border-white/10 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
                          OVERVIEW
                        </p>
                        <h4 className="text-base sm:text-lg font-bold text-white mb-2 font-kanit">
                          {project.subtitle}
                        </h4>
                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                        <span>STATUS: REPOSITORY VERIFIED</span>
                        <span className="text-white font-semibold">&bull; ACTIVE</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#121212] border border-white/10">
                      <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                        STACK SPECIFICATION
                      </p>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {project.stack.slice(0, 8).map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/15 text-[10px] sm:text-xs font-mono text-zinc-200"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 8 && (
                          <span className="px-2 py-1 rounded-md bg-white/[0.03] text-[10px] font-mono text-zinc-500">
                            +{project.stack.length - 8} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Architecture & Device Frame Previews */}
                  <div className="lg:col-span-7 rounded-2xl bg-[#121212] border border-white/10 hover:border-white/30 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-300 shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4 text-xs font-mono">
                      <div className="flex items-center gap-1.5 p-1 bg-[#080808] rounded-xl border border-white/10">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            cinematicSound.playMechanicalClick();
                            setProjectModes((prev) => ({ ...prev, [project.id]: 'arch' }));
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all flex items-center gap-1.5 ${
                            (projectModes[project.id] || 'arch') === 'arch'
                              ? 'bg-white text-black shadow-sm'
                              : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                          }`}
                        >
                          <Server className="w-3 h-3" />
                          <span>ARCHITECTURE FLOW</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            cinematicSound.playMechanicalClick();
                            setProjectModes((prev) => ({ ...prev, [project.id]: 'device' }));
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all flex items-center gap-1.5 ${
                            projectModes[project.id] === 'device'
                              ? 'bg-white text-black shadow-sm'
                              : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                          }`}
                        >
                          {project.id === 'ridetotrack' ? (
                            <Smartphone className="w-3 h-3" />
                          ) : (
                            <Globe className="w-3 h-3" />
                          )}
                          <span>LIVE UI PREVIEW</span>
                        </button>
                      </div>

                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-zinc-400 border border-white/10 hidden sm:inline">
                        {(projectModes[project.id] || 'arch') === 'arch'
                          ? 'THREAD // SYSTEM FLOW'
                          : 'THREAD // DEVICE FRAME'}
                      </span>
                    </div>

                    <div className="my-auto py-2">
                      {(projectModes[project.id] || 'arch') === 'arch' ? (
                        <SystemArchitectureFlow
                          projectId={project.id}
                          projectName={project.name}
                        />
                      ) : (
                        <DeviceFramePreview
                          projectId={project.id}
                          projectName={project.name}
                        />
                      )}
                    </div>

                    <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="text-zinc-500 font-mono text-[11px]">
                        // Deep dive into technical problems, solutions &amp; learnings
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          cinematicSound.playDronePulse();
                          setSelectedProject(project);
                        }}
                        className="text-white font-semibold hover:underline flex items-center gap-1 font-mono text-xs cursor-pointer"
                      >
                        <span>Deep Dive Specs</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Footer Tagline */}
                <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 font-mono">
                  <span>// {project.tagline}</span>
                  <span className="text-white">MOGLIESWAR PORTFOLIO</span>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
