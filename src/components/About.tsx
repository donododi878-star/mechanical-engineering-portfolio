import React from 'react';
import { Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export const About: React.FC = () => {
  const { lang, t } = useLanguage();
  const { about, profile } = portfolioData;

  return (
    <section
      id="about"
      className="relative scroll-mt-16 md:scroll-mt-[74px] py-20 md:py-28 bg-obsidian-950 overflow-hidden border-t border-white/5"
    >
      {/* Soft Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[380px] h-[380px] rounded-full bg-blue-600/10 blur-[110px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={about.sectionNumber}
          label={t(about.sectionLabel)}
          title={t(about.title)}
        />

        {/* Glassmorphism Bento Introduction Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Narrative Glass Card */}
          <Reveal className="lg:col-span-7">
            <div className="relative rounded-2xl glass-card p-6 sm:p-8 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent"
              />
              <div className="space-y-5 pl-2">
                {about.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base sm:text-[17px] text-slate-300 leading-relaxed"
                  >
                    {t(paragraph)}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Identity Card + Personal Facts */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl glass-panel p-5 sm:p-6">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-white/10">
                <div className="w-8 h-8 rounded-lg bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-200">
                  {lang === 'id' ? 'IDENTITAS PERSONAL' : 'PERSONAL IDENTITY'}
                </span>
              </div>

              {/* Mini Framed Portrait */}
              <div className="flex items-center gap-4 p-3.5 mb-5 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-lg overflow-hidden bg-obsidian-900 ring-2 ring-cyan-400/35 shrink-0">
                  <img
                    src={profile.profileImage}
                    alt={profile.fullName}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_24%]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                    {profile.fullName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-cyan-300 leading-snug">
                    {t(profile.heroBadge)}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                    Politeknik Negeri Lhokseumawe
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {about.facts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl p-3.5 bg-white/[0.03] border border-white/10 hover:border-cyan-400/35 hover:bg-white/[0.05] transition-all"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {t(fact.label)}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white leading-snug">
                      {t(fact.value)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
