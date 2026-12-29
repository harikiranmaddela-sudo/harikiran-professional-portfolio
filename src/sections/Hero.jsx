import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Sparkles, TrendingUp, Play, MapPin } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { PortraitFrame } from '../components/PortraitFrame';
import { ToolIcon } from '../components/BrandIcons';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Ambient gradient orbs & subtle grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-purple-600/20 blur-[120px] animate-pulse-soft"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-[460px] w-[460px] rounded-full bg-blue-600/18 blur-[130px] animate-pulse-soft"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[300px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="section-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <span className="text-xs font-medium tracking-wide text-slate-200">
                {profile.greeting}
              </span>
              <span className="hidden text-slate-600 sm:inline">•</span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <MapPin className="h-3 w-3 text-cyan-400" />
                {profile.location}
              </span>
            </motion.div>

            <motion.p
              {...fadeUp(0.14)}
              className="mt-6 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-violet-300 sm:text-base"
            >
              {profile.designation}
            </motion.p>

            <motion.h1
              {...fadeUp(0.22)}
              className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem]"
            >
              Turning Creative Ideas Into{' '}
              <span className="text-gradient">Engaging Digital Experiences.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.32)}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {profile.heroDescription}
            </motion.p>

            <motion.div
              {...fadeUp(0.4)}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a href="#portfolio" className="btn-primary">
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail className="h-4 w-4 text-cyan-300" />
                Let&apos;s Connect
              </a>
            </motion.div>

            {/* Quick Verified Snapshot */}
            <motion.div
              {...fadeUp(0.48)}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/[0.08] pt-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold leading-none text-white">3+ Years</p>
                  <p className="mt-1 text-xs text-slate-400">Experience</p>
                </div>
              </div>

              <div className="h-8 w-px bg-white/10 hidden sm:block" aria-hidden="true" />

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 text-fuchsia-300">
                  <TrendingUp className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold leading-none text-white">0 → 2,500</p>
                  <p className="mt-1 text-xs text-slate-400">Instagram Followers</p>
                </div>
              </div>

              <div className="h-8 w-px bg-white/10 hidden sm:block" aria-hidden="true" />

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <Play className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold leading-none text-white">10K+</p>
                  <p className="mt-1 text-xs text-slate-400">Consistent Reel Views</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-[440px]"
          >
            {/* Outer gradient aura */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2.4rem] bg-brand-gradient opacity-20 blur-2xl"
            />

            <PortraitFrame variant="hero" className="relative aspect-square w-full" />

            {/* Floating social media-inspired cards (verified info only) */}
            <div className="glass-card absolute -left-3 top-8 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-glass animate-float-slow sm:flex lg:-left-7">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/25 to-purple-500/25">
                <ToolIcon name="instagram" color="#E4405F" className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-white">0 → 2,500</p>
                <p className="text-[10px] text-slate-400">IG Growth</p>
              </div>
            </div>

            <div className="glass-card absolute -right-2 bottom-20 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-glass animate-float-delayed sm:flex lg:-right-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/15">
                <Play className="h-4 w-4 text-cyan-300" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-white">10K+ Views</p>
                <p className="text-[10px] text-slate-400">Per Reel</p>
              </div>
            </div>

            <div className="glass-card absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full px-4 py-2 shadow-glass whitespace-nowrap">
              <ToolIcon name="instagram" color="#E4405F" className="h-4 w-4" />
              <ToolIcon name="youtube" color="#FF0000" className="h-4 w-4" />
              <ToolIcon name="facebook" color="#1877F2" className="h-4 w-4" />
              <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
              <span className="text-[11px] font-medium text-slate-200">Multi-Platform</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-16 hidden justify-center lg:flex"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-slate-500 transition-colors hover:text-slate-300"
          >
            <span>Scroll to explore</span>
            <span className="flex h-8 w-5 justify-center rounded-full border border-white/15 p-1">
              <span className="h-1.5 w-1 rounded-full bg-violet-400 transition-transform duration-500 group-hover:translate-y-2.5" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
