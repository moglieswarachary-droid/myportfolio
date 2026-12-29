import React, { useState } from 'react';
import { PORTFOLIO_DATA, type Project } from '../../data/portfolioData';
import { FadeIn } from '../common/FadeIn';
import { LiveProjectButton } from '../common/LiveProjectButton';
import { ProjectDetailModal } from '../common/ProjectDetailModal';
import { SpotlightCard } from '../common/SpotlightCard';
import { SystemArchitectureFlow } from '../common/SystemArchitectureFlow';
import { DeviceFramePreview } from '../common/DeviceFramePreview';
import { GithubIcon } from '../common/Icons';
import {
  ArrowUpRight,
  Smartphone,
  Flame,
  Server,
  Globe,
} from 'lucide-react';
import { cinematicSound } from '../../utils/cinematicSound';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'AI / ML' | 'FULL-STACK' | 'MOBILE'>('ALL');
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

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'ALL') return true;
    const cat = project.category.toUpperCase();
    const stackStr = project.stack.join(' ').toUpperCase();
    if (activeFilter === 'AI / ML') {
      return cat.includes('AI') || cat.includes('ML') || cat.includes('NLP') || stackStr.includes('SCIKIT-LEARN');
    }
    if (activeFilter === 'FULL-STACK') {
      return cat.includes('FULL-STACK') || cat.includes('WEB') || cat.includes('PLATFORM') || stackStr.includes('REACT');
    }
    if (activeFilter === 'MOBILE') {
      return cat.includes('MOBILE') || stackStr.includes('FLUTTER') || stackStr.includes('DART');
    }
    return true;
  });

  return (
    <section
      id="projects"
      className="relative bg-[#0B0D13]/90 text-[#D7E2EA] pt-20 sm:pt-28 pb-24 px-4 sm:px-6 md:px-10"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#F59E0B]/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-10 sm:mb-14">
        <FadeIn delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#181818] border border-[#27272A] text-xs font-mono uppercase tracking-widest text-[#FB923C] mb-3">
            <Flame className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
        </FadeIn>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <FadeIn delay={0.2}>
            <h2 className="font-kanit font-black uppercase tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl text-white select-none">
              FEATURED PROJECTS
            </h2>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-xs sm:text-sm text-[#8B949E] max-w-md">
              Full-stack, mobile, and AI/ML architectures developed with production-ready standards and authentic technical specs.
            </p>
          </FadeIn>
        </div>

        {/* Category Filter Tabs */}
        <FadeIn delay={0.35} className="mt-7">
          <div className="flex flex-wrap items-center gap-2">
            {(['ALL', 'AI / ML', 'FULL-STACK', 'MOBILE'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  cinematicSound.playMechanicalClick();
                  setActiveFilter(tab);
                }}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all ${
                  activeFilter === tab
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-[0_0_16px_rgba(245,158,11,0.35)]'
                    : 'bg-[#14161D] border border-white/[0.08] text-[#9CA3AF] hover:text-white hover:border-amber-500/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Thread-Connected Projects Timeline */}
      <div className="max-w-7xl mx-auto relative md:pl-10 space-y-10 pb-6">
        {/* Vertical Project Thread Line */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-3 top-6 bottom-6 w-[2px] bg-gradient-to-b from-amber-400/70 via-amber-500/30 to-cyan-400/50 rounded-full"
        />

        {filteredProjects.map((project) => {
          return (
            <div key={project.id} id={`project-${project.id}`} className="relative">
              {/* Thread Node & Horizontal Branch */}
              <div
                aria-hidden="true"
                className="hidden md:flex items-center absolute -left-10 top-9"
              >
                <span className="w-6 h-6 rounded-full bg-[#0B0D13] border-2 border-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.6)] flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                </span>
                <span className="w-4 h-[2px] bg-amber-500/45" />
              </div>

              <SpotlightCard
                spotlightColor="rgba(245, 158, 11, 0.12)"
                spotlightBorderColor="rgba(245, 158, 11, 0.55)"
                spotlightRadius={620}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="h-auto rounded-3xl border border-[#27272A] bg-[#0E1015]/95 p-5 sm:p-7 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-all duration-300 relative group/card"
              >
              {/* Viewfinder Reticle Corners */}
              <div className="hud-corner-tl opacity-30 group-hover/card:opacity-90 transition-opacity" />
              <div className="hud-corner-tr opacity-30 group-hover/card:opacity-90 transition-opacity" />
              <div className="hud-corner-bl opacity-30 group-hover/card:opacity-90 transition-opacity" />
              <div className="hud-corner-br opacity-30 group-hover/card:opacity-90 transition-opacity" />

              {/* Background Accent Grid */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#BBCCD7_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

              {/* Card Top Row: Number, Category, Project Name, Explore / GitHub */}
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#27272A] pb-5">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <span className="font-telemetry text-base sm:text-xl font-bold text-amber-400">
                    {project.number}
                  </span>
                  <span className="text-xs font-telemetry tracking-widest uppercase text-amber-300/80 px-2.5 py-0.5 rounded bg-[#181A22] border border-amber-500/20">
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
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#181818] border border-[#27272A] text-xs font-mono text-[#D7E2EA] hover:border-[#FB923C] hover:text-[#FB923C] transition-colors"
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
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-black text-xs font-semibold uppercase tracking-wider hover:from-amber-300 hover:to-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card Body: 40% Left + 60% Right */}
              <div className="relative z-10 my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
                {/* 40% Left: Two Stacked Visuals / Features */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                  {/* Visual 1: Summary & Purpose */}
                  <div className="p-5 rounded-2xl bg-[#141416] border border-[#27272A] flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#FB923C] mb-1">
                        OVERVIEW
                      </p>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-2 font-kanit">
                        {project.subtitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#BBCCD7] leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#27272A] flex items-center justify-between text-[11px] font-mono text-[#8B949E]">
                      <span>STATUS: REPOSITORY VERIFIED</span>
                      <span className="text-emerald-400 font-semibold">&bull; ACTIVE</span>
                    </div>
                  </div>

                  {/* Visual 2: Tech Badges & Capabilities */}
                  <div className="p-5 rounded-2xl bg-[#141416] border border-[#27272A]">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#8B949E] mb-3">
                      STACK SPECIFICATION
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.stack.slice(0, 8).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md bg-[#1D1D20] border border-[#333] text-[10px] sm:text-xs font-mono text-[#D7E2EA]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 8 && (
                        <span className="px-2 py-1 rounded-md bg-[#252528] text-[10px] font-mono text-[#8B949E]">
                          +{project.stack.length - 8} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 60% Right: Interactive System Architecture & Device Frame Previews (Phase 2 & Phase 3) */}
                <div className="lg:col-span-7 rounded-2xl bg-[#141416] border border-[#27272A] hover:border-[#FB923C]/50 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-300 group/arch shadow-lg">
                  {/* Top Switcher Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3 mb-4 text-xs font-mono">
                    <div className="flex items-center gap-1.5 p-1 bg-[#101218] rounded-xl border border-[#242734]">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          cinematicSound.playMechanicalClick();
                          setProjectModes((prev) => ({ ...prev, [project.id]: 'arch' }));
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all flex items-center gap-1.5 ${
                          (projectModes[project.id] || 'arch') === 'arch'
                            ? 'bg-amber-400 text-black shadow-sm'
                            : 'text-[#8B949E] hover:text-white hover:bg-[#1A1C28]'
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
                            ? 'bg-amber-400 text-black shadow-sm'
                            : 'text-[#8B949E] hover:text-white hover:bg-[#1A1C28]'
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

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#1A1C24] text-[#8B949E] border border-[#2A2E3C] hidden sm:inline">
                        {(projectModes[project.id] || 'arch') === 'arch'
                          ? 'PHASE 2 // DISTRIBUTED SIMULATOR'
                          : 'PHASE 3 // INTERACTIVE DEVICE FRAME'}
                      </span>
                    </div>
                  </div>

                  {/* Active Interactive Component */}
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

                  {/* Card Bottom Inspection Trigger */}
                  <div className="pt-3 mt-3 border-t border-[#27272A] flex items-center justify-between text-xs">
                    <span className="text-[#8B949E] font-mono text-[11px]">
                      // Deep dive into technical problems, solutions &amp; learnings
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        cinematicSound.playDronePulse();
                        setSelectedProject(project);
                      }}
                      className="text-[#FB923C] font-semibold hover:underline flex items-center gap-1 font-mono text-xs cursor-pointer"
                    >
                      <span>Deep Dive Specs</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Card Footer Tagline */}
              <div className="relative z-10 pt-3 border-t border-[#1C1C1F] flex items-center justify-between text-xs text-[#8B949E] font-mono">
                <span>// {project.tagline}</span>
                <span className="text-[#FB923C]">MOGLIESWAR PORTFOLIO</span>
              </div>
            </SpotlightCard>
            </div>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
