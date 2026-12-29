import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface ThreadNode {
  id: string;
  num: string;
  label: string;
}

const THREAD_NODES: ThreadNode[] = [
  { id: 'hero', num: '01', label: 'OVERVIEW' },
  { id: 'services', num: '02', label: 'DISCIPLINES' },
  { id: 'projects', num: '03', label: 'PROJECTS' },
  { id: 'skills', num: '04', label: 'SKILLS' },
  { id: 'experience', num: '05', label: 'EXPERIENCE' },
  { id: 'education', num: '06', label: 'EDUCATION' },
  { id: 'certifications', num: '07', label: 'CREDENTIALS' },
];

export const ThreadRail: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hero');
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = 'hero';

      for (const node of THREAD_NODES) {
        const el = document.getElementById(node.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPos >= top) {
            current = node.id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="Section Thread Navigation"
      className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-start pointer-events-auto select-none"
    >
      <div className="relative flex flex-col gap-5 py-2">
        {/* Background Thread Line */}
        <div className="absolute left-[7px] top-3 bottom-3 w-[1.5px] bg-white/[0.08] rounded-full" />

        {/* Live Glowing Scroll Thread */}
        <motion.div
          style={{ scaleY, transformOrigin: 'top' }}
          className="absolute left-[7px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-amber-400 via-orange-400 to-cyan-400 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.55)]"
        />

        {THREAD_NODES.map((node) => {
          const isActive = activeId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => scrollToSection(node.id)}
              className="group relative flex items-center gap-2.5 text-left focus:outline-none"
              title={`Jump to ${node.label}`}
            >
              {/* Thread Node Dot */}
              <span
                className={`relative z-10 w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'bg-amber-400/20 border border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.65)] scale-110'
                    : 'bg-[#0C0E14] border border-white/20 group-hover:border-amber-400/70'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    isActive ? 'bg-amber-400' : 'bg-white/30 group-hover:bg-amber-300'
                  }`}
                />
              </span>

              {/* Node Label (visible on active or hover) */}
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 translate-x-0 bg-[#141720]/95 border border-amber-500/35 text-amber-300 shadow-md'
                    : 'opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 bg-[#12141B]/90 border border-white/10 text-[#9CA3AF]'
                }`}
              >
                {node.num} {node.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
