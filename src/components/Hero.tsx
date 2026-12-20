import React from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Images, Mail, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const { profile, contact, ui } = portfolioData;

  const nameWords = profile.fullName.split(' ');

  // Subtle interactive 3D tilt on futuristic photo card (desktop hover only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const whatsappGreeting = encodeURIComponent(
    lang === 'id'
      ? 'Halo Teuku Muhammad Revi, senang berkenalan melalui website personal Anda.'
      : 'Hello Teuku Muhammad Revi, nice to connect with you via your personal website.'
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-obsidian-950 via-navy-900 to-obsidian-950 text-white pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Subtle Futuristic Cyber Grid (faded toward edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cyber-grid mask-radial-fade opacity-75"
      />

      {/* Ambient Neon Blue & Cyan Atmospheric Depth Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full bg-blue-600/15 blur-[110px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-24 w-[480px] h-[480px] rounded-full bg-cyan-400/12 blur-[120px] animate-pulse-slow"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Animated Name & Personal Intro */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] backdrop-blur-md border border-cyan-400/30 text-xs text-cyan-200 mb-6 shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="font-mono tracking-wide">{t(profile.heroBadge)}</span>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-cyan-300/85 mb-2.5"
            >
              {t(profile.heroGreeting)}
            </motion.p>

            {/* Staggered Animated Name with Subtle Futuristic Gradient */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08] flex flex-wrap gap-x-3.5 gap-y-1">
              {nameWords.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 22, filter: 'blur(6px)' }
                  }
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 1, y: 0, filter: 'blur(0px)' }
                  }
                  transition={{
                    duration: 0.55,
                    delay: 0.1 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-gradient-futuristic animate-shimmer inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-4 font-display text-lg sm:text-xl font-medium text-cyan-200/95 leading-snug"
            >
              {t(profile.heroRole)}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-5 text-base sm:text-lg text-slate-300/95 leading-relaxed max-w-2xl"
            >
              {t(profile.heroSummary)}
            </motion.p>

            {/* Personal CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#about"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm sm:text-base shadow-neon-blue transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t(ui.heroPrimaryCta)}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-slate-100 border border-white/15 hover:border-cyan-400/45 backdrop-blur-md font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5"
              >
                <Images className="w-4 h-4 text-cyan-300" />
                <span>{t(ui.heroSecondaryCta)}</span>
              </a>
            </motion.div>

            {/* Quick Personal Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.58 }}
              className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-5 text-sm text-slate-300"
            >
              <a
                href={`mailto:${contact.info.email}`}
                className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-xs">{contact.info.email}</span>
              </a>
              <a
                href={`https://wa.me/${contact.info.whatsappNumber}?text=${whatsappGreeting}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-xs">{contact.info.whatsappDisplay}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Futuristic Glass Portal Frame with Original Profile Photo */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
            style={{ perspective: 1000 }}
          >
            <motion.div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
              className="relative max-w-md mx-auto"
            >
              {/* Soft Neon Blue & Cyan Halo Behind Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-blue-500/25 blur-2xl opacity-75"
              />

              {/* Subtle HUD Corner Accents */}
              <div
                aria-hidden="true"
                className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t-2 border-l-2 border-cyan-400/80 rounded-tl-md"
              />
              <div
                aria-hidden="true"
                className="absolute -top-2.5 -right-2.5 w-6 h-6 border-t-2 border-r-2 border-blue-400/80 rounded-tr-md"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-2.5 -left-2.5 w-6 h-6 border-b-2 border-l-2 border-blue-400/80 rounded-bl-md"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-2 border-r-2 border-cyan-400/80 rounded-br-md"
              />

              <div className="relative rounded-2xl glass-panel p-4 sm:p-5 border-cyan-400/25">
                {/* Minimal Futuristic Metadata Strip */}
                <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-white/10 font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-2 text-cyan-300/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22D3EE]" />
                    PROFILE // 2024
                  </span>
                  <span className="text-slate-400">ACEH, ID</span>
                </div>

                {/* Untouched Original Profile Photo */}
                <div className="relative aspect-[4/4.4] rounded-xl overflow-hidden bg-obsidian-900 border border-white/15">
                  <img
                    src={profile.profileImage}
                    alt={profile.fullName}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_26%]"
                  />
                  {/* Subtle edge blend at very bottom only, face 100% untouched */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian-950/60 via-obsidian-950/15 to-transparent"
                  />
                </div>

                {/* Verified Personal Highlights */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {profile.heroHighlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/35 px-2.5 py-2.5 text-center transition-colors"
                    >
                      <p className="font-mono text-xs font-semibold text-cyan-300 truncate">
                        {t(item.value)}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-300 leading-snug">
                        {t(item.label)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
