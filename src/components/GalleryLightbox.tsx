import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import type { GalleryItem } from '../types/portfolio';
import { GalleryPlaceholderVisual } from './PersonalGallery';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  getCategoryLabel: (cat: GalleryItem['category']) => string;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  getCategoryLabel,
  onSelectIndex,
  onClose,
}) => {
  const { lang, t } = useLanguage();
  const currentItem = activeIndex !== null ? items[activeIndex] : null;

  const hasMultiple = items.length > 1;
  const goPrev = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };
  const goNext = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % items.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight' && items.length > 1) {
        onSelectIndex((activeIndex + 1) % items.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {currentItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian-950/90 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-navy-900/95 backdrop-blur-2xl border border-cyan-400/30 shadow-2xl"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/35 font-mono text-xs text-cyan-200">
                  {getCategoryLabel(currentItem.category)}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t(portfolioData.ui.close)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Large Media Viewer */}
            <div className="relative bg-obsidian-950 flex items-center justify-center">
              {currentItem.image ? (
                <img
                  src={currentItem.image}
                  alt={t(currentItem.title)}
                  className="max-h-[55vh] w-auto object-contain mx-auto"
                />
              ) : (
                <div className="w-full aspect-video bg-cyber-grid p-4">
                  <GalleryPlaceholderVisual variant={currentItem.visualVariant} />
                </div>
              )}

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={lang === 'id' ? 'Sebelumnya' : 'Previous'}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-obsidian-950/80 hover:bg-cyan-500/25 border border-white/20 hover:border-cyan-400/60 text-white transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={lang === 'id' ? 'Berikutnya' : 'Next'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-obsidian-950/80 hover:bg-cyan-500/25 border border-white/20 hover:border-cyan-400/60 text-white transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="p-6 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  id="gallery-lightbox-title"
                  className="font-display text-xl font-bold text-white"
                >
                  {t(currentItem.title)}
                </h3>
                <span className="font-mono text-xs text-cyan-300">
                  {currentItem.year}
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t(currentItem.caption)}
              </p>

              {currentItem.location && (
                <p className="pt-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{t(currentItem.location)}</span>
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
