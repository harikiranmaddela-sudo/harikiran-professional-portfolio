import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ToolIcon } from '../components/BrandIcons';

const accentStyles = {
  purple: {
    badge: 'border-violet-400/30 bg-violet-500/10 text-violet-200',
    glow: 'from-violet-500/20 to-transparent',
  },
  blue: {
    badge: 'border-blue-400/30 bg-blue-500/10 text-blue-200',
    glow: 'from-blue-500/20 to-transparent',
  },
  cyan: {
    badge: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200',
    glow: 'from-cyan-500/20 to-transparent',
  },
};

export function Skills() {
  return (
    <section id="skills" className="section-spacing relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="Skills & Expertise"
          title="Tools, Platforms &"
          highlight="Creative Capabilities."
          description="A balanced toolkit spanning short-form video creation, platform management, analytics, bilingual writing, strategy and AI-assisted workflows."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const style = accentStyles[category.accent] || accentStyles.purple;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card-hover relative flex flex-col overflow-hidden rounded-3xl p-6"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${style.glow} opacity-50`}
                />

                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-bold ${style.badge}`}
                    >
                      {category.code}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="relative mt-6 flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={`${category.id}-${skill.name}`}
                      className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-110">
                        <ToolIcon name={skill.icon} color={skill.color} className="h-[18px] w-[18px]" />
                      </span>
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
