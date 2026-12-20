import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, MapPin, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import type { GalleryCategory, GalleryItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { GalleryLightbox } from './GalleryLightbox';

export const GalleryPlaceholderVisual: React.FC<{
  variant?: GalleryItem['visualVariant'];
}> = ({ variant = 'campus' }) => {
  if (variant === 'workshop') {
    return (
      <svg
        viewBox="0 0 400 260"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="arcGlow" cx="50%" cy="50%" r="45%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="260" fill="url(#arcGlow)" />
        <path
          d="M60 175H175L198 145H202L225 175H340"
          stroke="#22D3EE"
          strokeOpacity="0.85"
          strokeWidth="2"
        />
        <circle cx="200" cy="128" r="24" stroke="#60A5FA" strokeOpacity="0.6" strokeDasharray="4 4" />
        <circle cx="200" cy="128" r="8" fill="#22D3EE" fillOpacity="0.8" />
        <path
          d="M200 72L200 112M166 96L188 118M234 96L212 118"
          stroke="#67E8F9"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <text x="128" y="216" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
          WORKSHOP // UNS-API 2025
        </text>
      </svg>
    );
  }

  if (variant === 'spark') {
    return (
      <svg
        viewBox="0 0 400 260"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <circle cx="200" cy="125" r="72" stroke="#3B82F6" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="200" cy="125" r="48" stroke="#22D3EE" strokeOpacity="0.7" strokeDasharray="6 4" strokeWidth="1.5" />
        <polygon
          points="200,72 246,125 200,178 154,125"
          stroke="#67E8F9"
          strokeOpacity="0.85"
          strokeWidth="1.6"
          fill="#22D3EE"
          fillOpacity="0.08"
        />
        <circle cx="200" cy="125" r="5" fill="#22D3EE" />
        <text x="136" y="220" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
          PERSONAL // HIGHLIGHTS
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 260"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect x="70" y="64" width="260" height="122" rx="10" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="1.5" />
      <line x1="70" y1="100" x2="330" y2="100" stroke="#22D3EE" strokeOpacity="0.35" strokeDasharray="5 4" />
      <line x1="200" y1="64" x2="200" y2="186" stroke="#22D3EE" strokeOpacity="0.35" strokeDasharray="5 4" />
      <circle cx="135" cy="143" r="24" stroke="#22D3EE" strokeOpacity="0.8" strokeWidth="1.6" />
      <circle cx="135" cy="143" r="10" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.4" />
      <rect x="232" y="122" width="66" height="42" rx="4" stroke="#60A5FA" strokeOpacity="0.8" strokeWidth="1.6" />
      <text x="128" y="216" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        CAMPUS // PNL MECHANICAL
      </text>
    </svg>
  );
};

export const PersonalGallery: React.FC = () => {
  const { lang, t } = useLanguage();
  const { gallery, ui } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? gallery.items
      : gallery.items.filter((item) => item.category === activeCategory);

  const getCategoryLabel = (cat: GalleryItem['category']) => {
    const found = gallery.categories.find((c) => c.key === cat);
    return found ? t(found.label) : cat;
  };

  return (
    <section
      id="gallery"
      className="relative scroll-mt-16 md:scroll-mt-[74px] py-20 md:py-28 bg-obsidian-950 border-t border-white/5 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 w-[400px] h-[400px] rounded-full bg-blue-600/12 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={gallery.sectionNumber}
          label={t(gallery.sectionLabel)}
          title={t(gallery.title)}
          subtitle={t(gallery.subtitle)}
        />

        {/* Interactive Futuristic Filter Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'id' ? 'Kategori Galeri' : 'Gallery Categories'}
          className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md mb-10"
        >
          {gallery.categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setActiveIndex(null);
                }}
                className={`relative px-4 py-2 rounded-xl font-mono text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-cyan-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-neon-blue"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{t(cat.label)}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32 }}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group cursor-pointer rounded-2xl glass-card-interactive overflow-hidden flex flex-col hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {/* Visual Frame */}
                <div className="relative aspect-[16/10] bg-navy-950 border-b border-white/10 overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={t(item.title)}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-[50%_26%] group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-cyber-grid p-2 group-hover:scale-[1.03] transition-transform duration-500">
                      <GalleryPlaceholderVisual variant={item.visualVariant} />
                    </div>
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-obsidian-950/80 backdrop-blur-md border border-cyan-400/35 font-mono text-[11px] text-cyan-200">
                      {getCategoryLabel(item.category)}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-obsidian-950/80 backdrop-blur-md border border-white/15 font-mono text-[11px] text-slate-300">
                      {item.year}
                    </span>
                  </div>

                  {/* Subtle Hover Lightbox Cue */}
                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian-950/85 backdrop-blur-md border border-cyan-400/40 font-mono text-[11px] text-cyan-200 opacity-90 group-hover:opacity-100 group-hover:bg-cyan-500/20 transition-all">
                    <Expand className="w-3.5 h-3.5" />
                    <span>{t(ui.openLightbox)}</span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {item.isPlaceholder && (
                      <span className="inline-flex items-center gap-1.5 mb-2.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-dashed border-cyan-400/35 font-mono text-[10px] text-cyan-300/90">
                        <Sparkles className="w-3 h-3" />
                        {t(ui.editableBadge)}
                      </span>
                    )}

                    <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                      {t(item.title)}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
                      {t(item.caption)}
                    </p>
                  </div>

                  {item.location && (
                    <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center gap-1.5 text-xs font-mono text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{t(item.location)}</span>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Lightbox Modal */}
      <GalleryLightbox
        items={filteredItems}
        activeIndex={activeIndex}
        getCategoryLabel={getCategoryLabel}
        onSelectIndex={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </section>
  );
};
