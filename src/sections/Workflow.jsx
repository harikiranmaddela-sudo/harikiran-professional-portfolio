import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Compass,
  Video,
  CalendarClock,
  MessagesSquare,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import { workflowSteps } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

const iconMap = {
  search: Search,
  compass: Compass,
  video: Video,
  calendar: CalendarClock,
  messages: MessagesSquare,
  analytics: BarChart3,
};

export function Workflow() {
  return (
    <section id="workflow" className="section-spacing relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-blue-600/12 blur-[120px]"
      />

      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="My Workflow"
          title="From Trend Discovery to"
          highlight="Weekly Insights."
          description="A repeatable six-step process that keeps content timely, consistent and aligned with audience response."
          align="center"
        />

        <div className="relative mt-14">
          {/* Desktop horizontal connector accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-14 hidden h-px bg-gradient-to-r from-violet-500/0 via-violet-500/35 to-cyan-400/0 xl:block"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {workflowSteps.map((item, idx) => {
              const Icon = iconMap[item.icon] || Search;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card-hover group relative flex flex-col rounded-3xl p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold tracking-[0.2em] text-cyan-300">
                      {item.step}
                    </span>
                    {idx < workflowSteps.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden h-3.5 w-3.5 text-slate-600 transition-colors group-hover:text-violet-300 xl:block"
                      />
                    )}
                  </div>

                  <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 via-indigo-500/15 to-cyan-500/15 text-violet-200 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-4 font-heading text-sm font-semibold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
