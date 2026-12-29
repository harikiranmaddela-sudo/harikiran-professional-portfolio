import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Building } from 'lucide-react';
import { education } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Education() {
  return (
    <section id="education" className="section-spacing relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Qualification."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card-hover relative mt-10 overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-violet-600/18 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-full bg-brand-gradient opacity-70"
          />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-500/20 via-indigo-500/20 to-cyan-500/20 text-violet-200 shadow-glow">
                <GraduationCap className="h-8 w-8" />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  {education.university}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                  {education.degree}
                </h3>
                <p className="mt-1 font-heading text-base font-medium text-violet-200 sm:text-lg">
                  {education.specialization}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Building className="h-4 w-4 text-violet-400" />
                    {education.college}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-cyan-400" />
                    {education.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-violet-400/35 bg-violet-500/12 px-5 py-2 text-sm font-semibold text-violet-100 md:self-center">
              <Calendar className="h-4 w-4 text-cyan-300" />
              Class of {education.graduationYear}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
