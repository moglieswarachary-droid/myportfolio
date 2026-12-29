import React from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { FadeIn } from '../common/FadeIn';
import { SectionThreadDivider } from '../common/ThreadSpine';
import { Layers, Cpu, Server, Smartphone, Layout, ArrowUpRight } from 'lucide-react';
import { cinematicSound } from '../../utils/cinematicSound';

export const Services: React.FC = () => {
  const services = PORTFOLIO_DATA.engineeringServices;

  const serviceIcons = [
    <Layout className="w-5 h-5 text-black" key="0" />,
    <Cpu className="w-5 h-5 text-black" key="1" />,
    <Server className="w-5 h-5 text-black" key="2" />,
    <Smartphone className="w-5 h-5 text-black" key="3" />,
    <Layers className="w-5 h-5 text-black" key="4" />,
  ];

  return (
    <section
      id="services"
      className="section-visibility-auto relative bg-[#FAFAFA] text-[#0A0A0A] pt-20 sm:pt-28 pb-24 px-5 sm:px-8 md:px-12 border-b border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Page 02 Thread Divider */}
        <SectionThreadDivider pageNumber="02" label="DISCIPLINES" variant="light" />

        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <FadeIn delay={0.1}>
              <h2 className="font-kanit font-black uppercase tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl text-black select-none">
                ENGINEERING DISCIPLINES
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-xs sm:text-sm text-zinc-600 max-w-md font-normal">
                End-to-end technical execution across high-throughput server backends, modern frontend systems, and AI inference pipelines.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Clean Editorial Monochrome Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <FadeIn key={service.number} delay={0.06 * idx} className="h-full">
              <div
                onMouseEnter={() => cinematicSound.playMechanicalClick()}
                className="h-full p-6 sm:p-8 rounded-3xl bg-white border border-black/10 hover:border-black shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.09)] flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-zinc-100 border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors [&>svg]:group-hover:text-white">
                        {serviceIcons[idx % serviceIcons.length]}
                      </div>
                      <span className="font-telemetry font-bold text-xs text-zinc-500">
                        SPEC // {service.number}
                      </span>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="font-kanit font-black text-xl sm:text-2xl text-black tracking-tight mb-3">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="pt-4 border-t border-black/10">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-zinc-100 border border-black/10 text-[10px] sm:text-[11px] font-mono text-zinc-800 group-hover:bg-black group-hover:text-white group-hover:border-black transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
