import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronDown, MapPin, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export const LearningJourney: React.FC = () => {
  const { t } = useLanguage();
  const { journey, ui } = portfolioData;
  const [expandedId, setExpandedId] = useState<string>(journey.items[0]?.id ?? '');

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="journey"
      className="relative scroll-mt-16 md:scroll-mt-[74px] py-20 md:py-28 bg-gradient-to-b from-obsidian-950 via-navy-900/80 to-obsidian-950 border-t border-white/5 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cyber-grid mask-radial-fade opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 w-[420px] h-[420px] rounded-full bg-cyan-400/10 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={journey.sectionNumber}
          label={t(journey.sectionLabel)}
          title={t(journey.title)}
          subtitle={t(journey.subtitle)}
        />

        {/* Interactive Learning Journey Timeline */}
        <div className="relative pl-7 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500/70 to-white/10 shadow-[0_0_12px_rgba(59,130,246,0.5)]"
          />

          <div className="space-y-6">
            {journey.items.map((item, idx) => {
              const isExpanded = expandedId === item.id;
              return (
                <Reveal key={item.id} delay={idx * 0.08} className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] sm:-left-[43px] top-7 h-3.5 w-3.5 rounded-full ring-4 ring-navy-900 transition-all ${
                      item.isPlaceholder
                        ? 'bg-slate-600 border border-dashed border-slate-300'
                        : isExpanded
                        ? 'bg-cyan-400 shadow-[0_0_14px_#22D3EE]'
                        : 'bg-blue-500 shadow-[0_0_10px_#3B82F6]'
                    }`}
                  />

                  <article
                    className={`rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                      item.isPlaceholder
                        ? 'bg-white/[0.02] backdrop-blur-xl border border-dashed border-white/20 hover:border-cyan-400/35'
                        : isExpanded
                        ? 'glass-panel border-cyan-400/40 shadow-glass-hover'
                        : 'glass-card-interactive'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/30 font-mono text-[11px] font-medium text-blue-200">
                            <Sparkles className="w-3 h-3 text-cyan-300" />
                            {t(item.category)}
                          </span>
                          {item.isPlaceholder && (
                            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-dashed border-white/20 font-mono text-[10px] text-slate-400">
                              {t(ui.editableBadge)}
                            </span>
                          )}
                        </div>

                        <h3
                          className={`font-display text-xl sm:text-2xl font-bold leading-snug ${
                            item.isPlaceholder ? 'text-slate-300 italic' : 'text-white'
                          }`}
                        >
                          {t(item.title)}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
                          <span className="font-semibold text-cyan-300">
                            {t(item.organization)}
                          </span>
                          {item.location && (
                            <span className="inline-flex items-center gap-1.5 text-slate-400">
                              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                              <span>{t(item.location)}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/15 font-mono text-xs text-cyan-200 shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{t(item.year)}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-slate-300 leading-relaxed max-w-4xl">
                      {t(item.summary)}
                    </p>

                    {/* Expand / Collapse Interactive Button */}
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isExpanded}
                      className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-cyan-400/15 border border-white/15 hover:border-cyan-400/40 font-mono text-xs font-medium text-cyan-200 transition-all"
                    >
                      <span>
                        {isExpanded ? t(ui.collapseDetails) : t(ui.expandDetails)}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-5 pt-5 border-t border-white/10 space-y-2.5">
                            {item.details.map((detail, dIdx) => (
                              <li
                                key={dIdx}
                                className={`flex items-start gap-3 text-sm leading-relaxed ${
                                  detail.isPlaceholder
                                    ? 'text-slate-400 italic'
                                    : 'text-slate-200'
                                }`}
                              >
                                <span
                                  className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                                    detail.isPlaceholder
                                      ? 'bg-slate-500'
                                      : 'bg-cyan-400 shadow-[0_0_6px_#22D3EE]'
                                  }`}
                                />
                                <span>{t(detail.text)}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
