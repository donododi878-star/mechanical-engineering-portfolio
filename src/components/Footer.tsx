import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-obsidian-950 border-t border-white/10 text-slate-400 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            {portfolioData.profile.fullName}{' '}
            <span className="font-mono text-xs text-cyan-400/80 font-normal">
              © {currentYear}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {t(portfolioData.ui.footerNote)}
          </p>
        </div>

        <a
          href="#hero"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-cyan-400/15 border border-white/15 hover:border-cyan-400/40 text-xs font-mono text-slate-200 hover:text-cyan-200 transition-all"
        >
          <span>{t(portfolioData.ui.backToTop)}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
};
