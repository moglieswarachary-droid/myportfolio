import React, { useState, useMemo } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { FadeIn } from '../common/FadeIn';
import { SectionThreadDivider } from '../common/ThreadSpine';
import { Code2, Cpu, Smartphone, Database, ShieldCheck, Terminal, Search, X } from 'lucide-react';
import { cinematicSound } from '../../utils/cinematicSound';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = PORTFOLIO_DATA.skills;

  const categoryIcons: Record<string, React.ReactNode> = {
    Languages: <Code2 className="w-4 h-4 text-black" />,
    Programming: <Code2 className="w-4 h-4 text-black" />,
    'AI / Machine Learning': <Cpu className="w-4 h-4 text-black" />,
    'Frontend / Mobile': <Smartphone className="w-4 h-4 text-black" />,
    'Backend / Data': <Database className="w-4 h-4 text-black" />,
    'Security / Architecture': <ShieldCheck className="w-4 h-4 text-black" />,
    'Tools / Deployment': <Terminal className="w-4 h-4 text-black" />,
  };

  const filteredCategories = useMemo(() => {
    return categories
      .filter((c) => activeCategory === 'ALL' || c.title === activeCategory)
      .map((c) => {
        if (!searchQuery.trim()) return c;
        const filteredSkills = c.skills.filter((s) =>
          s.toLowerCase().includes(searchQuery.trim().toLowerCase())
        );
        return {
          ...c,
          skills: filteredSkills,
        };
      })
      .filter((c) => c.skills.length > 0);
  }, [categories, activeCategory, searchQuery]);

  const totalMatches = useMemo(() => {
    return filteredCategories.reduce((acc, curr) => acc + curr.skills.length, 0);
  }, [filteredCategories]);

  return (
    <section
      id="skills"
      className="section-visibility-auto relative bg-[#FAFAFA] text-[#0A0A0A] pt-20 sm:pt-28 pb-24 px-5 sm:px-8 md:px-10 border-b border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Page 04 Thread Divider */}
        <SectionThreadDivider pageNumber="04" label="TECH MATRIX" variant="light" />

        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <FadeIn delay={0.1}>
              <h2 className="font-kanit font-black uppercase tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl text-black select-none">
                TECHNICAL SKILLS
              </h2>
            </FadeIn>

            {/* Instant Search Bar */}
            <FadeIn delay={0.2} className="w-full lg:w-80">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Instant skill filter..."
                  className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-black/15 text-xs font-mono text-black placeholder:text-zinc-400 focus:outline-none focus:border-black transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-black"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 max-w-2xl font-normal">
              Tools, frameworks, and architectural primitives used to build production systems.
            </p>
          </FadeIn>
        </div>

        {/* Filter Pills */}
        <FadeIn delay={0.25} className="mb-10">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                cinematicSound.playMechanicalClick();
                setActiveCategory('ALL');
              }}
              onMouseEnter={() => cinematicSound.playMechanicalClick()}
              className={`px-4 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-200 ${
                activeCategory === 'ALL'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-white border border-black/15 text-zinc-600 hover:text-black hover:border-black'
              }`}
            >
              ALL DOMAINS
            </button>
            {categories.map((cat) => (
              <button
                key={cat.title}
                type="button"
                onClick={() => {
                  cinematicSound.playMechanicalClick();
                  setActiveCategory(cat.title);
                }}
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === cat.title
                    ? 'bg-black text-white shadow-sm'
                    : 'bg-white border border-black/15 text-zinc-600 hover:text-black hover:border-black'
                }`}
              >
                {cat.title}
              </button>
            ))}

            {searchQuery.trim() && (
              <span className="ml-auto text-xs font-mono text-zinc-500">
                {totalMatches} matching skill{totalMatches === 1 ? '' : 's'}
              </span>
            )}
          </div>
        </FadeIn>

        {/* Skills Grid */}
        {filteredCategories.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-white border border-black/10">
            <p className="text-sm font-mono text-zinc-500">
              No skills matched &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((cat, idx) => (
              <FadeIn key={cat.title} delay={0.05 * idx} className="h-full">
                <div
                  onMouseEnter={() => cinematicSound.playMechanicalClick()}
                  className="h-full p-6 sm:p-7 rounded-3xl bg-white border border-black/10 hover:border-black shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-zinc-100 border border-black/10 flex items-center justify-center group-hover:bg-black [&>svg]:group-hover:text-white transition-colors">
                          {categoryIcons[cat.title] || <Code2 className="w-4 h-4 text-black" />}
                        </div>
                        <h3 className="font-kanit font-black text-lg text-black tracking-tight">
                          {cat.title}
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {cat.skills.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg bg-zinc-100 border border-black/10 text-xs font-mono text-zinc-800 hover:bg-black hover:text-white hover:border-black transition-colors cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
