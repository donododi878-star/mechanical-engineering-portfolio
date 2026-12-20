import React from 'react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export const Education: React.FC = () => {
  const { t } = useLanguage();
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="relative scroll-mt-16 md:scroll-mt-[74px] py-20 md:py-28 bg-gradient-to-b from-obsidian-950 via-navy-900/75 to-obsidian-950 border-t border-white/5 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cyber-grid mask-radial-fade opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={education.sectionNumber}
          label={t(education.sectionLabel)}
          title={t(education.title)}
          subtitle={t(education.subtitle)}
        />

        {/* Glowing Interactive Education Timeline */}
        <div className="relative pl-7 sm:pl-12">
          {/* Glowing Vertical Beam */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500/70 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.6)]"
          />

          <div className="space-y-8">
            {education.items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08} className="relative">
                {/* Pulsing Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[43px] top-7 flex h-4 w-4 items-center justify-center"
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-50" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-cyan-400 ring-4 ring-navy-900 shadow-[0_0_14px_#22D3EE]" />
                </span>

                <article className="group relative rounded-2xl glass-card-interactive p-6 sm:p-8 overflow-hidden">
                  {/* Subtle Top Neon Accent Line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400/70 via-blue-500/60 to-transparent opacity-70 group-hover:opacity-100 transition-opacity"
                  />

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="hidden sm:flex w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/15 border border-cyan-400/35 text-cyan-300 items-center justify-center shrink-0">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                          {t(item.degree)}
                        </h3>
                        <p className="mt-1 text-base font-medium text-cyan-300">
                          {t(item.major)}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
                          <span className="font-semibold text-white">
                            {item.institution}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-slate-400">
                            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                            <span>{t(item.location)}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 font-mono text-xs font-semibold text-cyan-200 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-cyan-300" />
                      <span>{t(item.yearBadge)}</span>
                    </div>
                  </div>

                  <p className="mt-5 text-slate-300 leading-relaxed max-w-4xl">
                    {t(item.summary)}
                  </p>

                  {/* Academic Focus Areas */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.focusAreas.map((area, aIdx) => (
                      <span
                        key={aIdx}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 font-mono text-xs text-slate-200 transition-colors"
                      >
                        {t(area)}
                      </span>
                    ))}
                  </div>

                  {item.editableNote && (
                    <p className="mt-5 pt-4 border-t border-white/10 font-mono text-xs text-slate-400 italic">
                      {t(item.editableNote)}
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
