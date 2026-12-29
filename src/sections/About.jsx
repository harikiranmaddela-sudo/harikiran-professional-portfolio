import React from 'react';
import { motion } from 'framer-motion';
import { Quote, CheckCircle2, MapPin, Briefcase } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { PortraitFrame } from '../components/PortraitFrame';

export function About() {
  return (
    <section id="about" className="section-spacing relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-violet-600/10 blur-[110px]"
      />

      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="About Me"
          title="Strategy, Storytelling &"
          highlight="Community Building."
          description="Turning brand voices into consistent, trend-aware content that people genuinely watch, share and engage with."
        />

        <div className="mt-12 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Portrait & Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              <PortraitFrame variant="about" className="aspect-[4/4.6] w-full" />

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Briefcase className="h-3.5 w-3.5 text-violet-400" />
                    Experience
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-white">
                    {profile.experienceSummary}
                  </p>
                </div>
                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    Based In
                  </div>
                  <p className="mt-1.5 font-display text-sm font-semibold leading-snug text-white">
                    Bengaluru, Whitefield
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Expertise */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Highlight Quote */}
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-brand-gradient"
              />
              <Quote className="h-7 w-7 text-violet-400/70" />
              <p className="mt-3 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                &ldquo;{profile.aboutHighlight}&rdquo;
              </p>
            </div>

            {/* Bio Paragraphs */}
            <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-300">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Professional Expertise Grid */}
            <div className="mt-9">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Areas of Professional Expertise
              </h3>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {profile.expertise.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5 text-sm text-slate-200 transition-colors hover:border-violet-400/35 hover:bg-white/[0.05]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
