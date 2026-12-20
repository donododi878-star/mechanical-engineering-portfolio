import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Globe, Menu, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (isAtBottom && portfolioData.navigation.length > 0) {
        setActiveSection(
          portfolioData.navigation[portfolioData.navigation.length - 1].id
        );
        return;
      }

      const scrollPosition = window.scrollY + 140;
      let current = '';
      for (const item of portfolioData.navigation) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-obsidian-950/85 backdrop-blur-xl border-b border-cyan-400/15 shadow-lg shadow-black/40'
            : 'bg-obsidian-950/50 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <nav
          aria-label={lang === 'id' ? 'Navigasi Utama' : 'Primary Navigation'}
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[74px] flex items-center justify-between gap-4"
        >
          {/* Futuristic Monogram Brand */}
          <a
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          >
            <span className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-400/15 border border-cyan-400/40 flex items-center justify-center font-mono text-sm font-semibold text-cyan-200 shadow-neon-cyan/40 group-hover:border-cyan-300 group-hover:text-white transition-all">
              {portfolioData.profile.monogram}
            </span>
            <div className="hidden sm:flex flex-col">
              <span className="font-display text-sm font-bold text-white tracking-tight leading-none group-hover:text-cyan-200 transition-colors">
                {portfolioData.profile.fullName}
              </span>
              <span className="font-mono text-[11px] text-slate-400 mt-1">
                {t(portfolioData.profile.brandTagline)}
              </span>
            </div>
          </a>

          {/* Desktop Interactive Glass Pill Navigation */}
          <ul className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
            {portfolioData.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative block px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors ${
                      isActive ? 'text-cyan-200' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/25 to-cyan-400/20 border border-cyan-400/40 shadow-[0_0_16px_-4px_rgba(34,211,238,0.5)]"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{t(item.label)}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: ID / EN Switcher + Kenali Saya CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              role="group"
              aria-label={lang === 'id' ? 'Pilihan Bahasa' : 'Language Switcher'}
              className="inline-flex items-center p-0.5 rounded-full bg-white/[0.04] border border-white/15 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                className={`px-2.5 py-1 rounded-full font-mono text-xs font-semibold transition-all ${
                  lang === 'id'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 rounded-full font-mono text-xs font-semibold transition-all ${
                  lang === 'en'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#about"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-sm font-semibold shadow-neon-blue transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t(portfolioData.ui.navCta)}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={lang === 'id' ? 'Buka menu navigasi' : 'Open navigation menu'}
              className="lg:hidden p-2 rounded-lg text-slate-200 hover:text-cyan-200 bg-white/[0.04] hover:bg-white/10 border border-white/15 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>

        {/* Neon Reading Progress Beam */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 origin-left shadow-[0_0_10px_rgba(34,211,238,0.75)]"
        />
      </header>

      {/* Mobile Glass Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-obsidian-950/80 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-navy-900/95 backdrop-blur-2xl border-l border-cyan-400/20 p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/15 border border-cyan-400/40 flex items-center justify-center font-mono text-xs font-semibold text-cyan-200">
                      {portfolioData.profile.monogram}
                    </span>
                    <span className="font-mono text-xs text-slate-300 uppercase tracking-wider">
                      {lang === 'id' ? 'Navigasi' : 'Navigation'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label={lang === 'id' ? 'Tutup menu navigasi' : 'Close navigation menu'}
                    className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <ul className="mt-6 space-y-1.5">
                  {portfolioData.navigation.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                            isActive
                              ? 'bg-gradient-to-r from-blue-500/20 to-cyan-400/15 text-cyan-200 border border-cyan-400/35'
                              : 'text-slate-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span>{t(item.label)}</span>
                          <span className="font-mono text-xs text-cyan-400/80">
                            0{idx + 1}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{lang === 'id' ? 'Bahasa' : 'Language'}</span>
                  </span>
                  <div className="inline-flex items-center p-0.5 rounded-full bg-white/[0.04] border border-white/15">
                    <button
                      type="button"
                      onClick={() => setLang('id')}
                      className={`px-2.5 py-1 rounded-full font-mono text-xs font-semibold ${
                        lang === 'id'
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
                          : 'text-slate-300'
                      }`}
                    >
                      ID
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-2.5 py-1 rounded-full font-mono text-xs font-semibold ${
                        lang === 'en'
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
                          : 'text-slate-300'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>

                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-sm font-semibold shadow-neon-blue transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t(portfolioData.ui.navCta)}</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
