import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  CalendarCheck,
  Globe,
  Users,
  ShieldCheck,
  Languages,
} from 'lucide-react';
import { strengths, languages } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

const iconMap = {
  sparkles: Sparkles,
  calendarCheck: CalendarCheck,
  globe: Globe,
  users: Users,
  shieldCheck: ShieldCheck,
};

export function StrengthsLanguages() {
  return (
    <section id="strengths" className="section-spacing relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="section-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Core Strengths */}
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Core Strengths"
              title="What I Bring to"
              highlight="Every Team."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {strengths.map((item, idx) => {
                const Icon = iconMap[item.icon] || Sparkles;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`glass-card-hover rounded-2xl p-5 ${
                      idx === strengths.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-sm font-semibold text-white sm:text-base">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Languages */}
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Languages"
              title="Multilingual"
              highlight="Reach."
            />

            <div className="mt-8 space-y-4">
              {languages.map((lang, idx) => (
                <motion.div
                  key={lang.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card-hover flex items-center justify-between gap-4 rounded-2xl p-5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                      <Languages className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{lang.name}</h3>
                      <p className="text-xs text-slate-400">{lang.note}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-violet-200">
                    {lang.native}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
