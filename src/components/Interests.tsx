import React from 'react';
import { Cpu, Flame, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import type { InterestCard } from '../types/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<InterestCard['icon'], React.ReactNode> = {
  flame: <Flame className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  cpu: <Cpu className="w-5 h-5" />,
};

export const Interests: React.FC = () => {
  const { t } = useLanguage();
  const { interests, ui } = portfolioData;

  return (
    <section
      id="interests"
      className="relative scroll-mt-16 md:scroll-mt-[74px] py-20 md:py-28 bg-obsidian-950 border-t border-white/5 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 w-[380px] h-[380px] rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={interests.sectionNumber}
          label={t(interests.sectionLabel)}
          title={t(interests.title)}
          subtitle={t(interests.subtitle)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {interests.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.07}>
              <article
                className={`group h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  item.isPlaceholder
                    ? 'bg-white/[0.02] backdrop-blur-xl border border-dashed border-white/20 hover:border-cyan-400/40'
                    : 'glass-card-interactive'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all ${
                        item.isPlaceholder
                          ? 'bg-white/[0.04] border-white/15 text-slate-400'
                          : 'bg-gradient-to-br from-blue-500/20 to-cyan-400/15 border-cyan-400/35 text-cyan-300 group-hover:shadow-neon-cyan'
                      }`}
                    >
                      {iconMap[item.icon]}
                    </div>

                    {item.isPlaceholder && (
                      <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-dashed border-white/20 font-mono text-[10px] text-slate-400">
                        {t(ui.editableBadge)}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-display text-xl font-bold leading-snug ${
                      item.isPlaceholder
                        ? 'text-slate-300 italic'
                        : 'text-white group-hover:text-cyan-200 transition-colors'
                    }`}
                  >
                    {t(item.title)}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                    {t(item.description)}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className={`px-3 py-1 rounded-full font-mono text-xs ${
                        tag.isPlaceholder
                          ? 'bg-white/[0.03] border border-dashed border-white/20 text-slate-400'
                          : 'bg-cyan-400/10 border border-cyan-400/25 text-cyan-200'
                      }`}
                    >
                      {t(tag.label)}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
