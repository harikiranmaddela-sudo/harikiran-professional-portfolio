import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Building2, Calendar, MapPin, Sparkles, Check } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="section-spacing relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-indigo-600/12 blur-[120px]"
      />

      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Career Timeline at"
          highlight="Trigovex Technologies."
          description="Progressive experience leading social media strategy, short-form content creation, bilingual copywriting and online community engagement."
        />

        <div ref={timelineRef} className="relative mt-14 pl-7 sm:pl-12">
          {/* Static track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-white/10 sm:left-[15px]"
          />
          {/* Scroll-animated gradient line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-purple-400 via-blue-400 to-cyan-400 sm:left-[15px]"
          />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-violet-400 bg-[#050509] shadow-[0_0_16px_rgba(168,85,247,0.75)] sm:-left-[41px]"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-300" />
                </span>

                <div className="glass-card-hover rounded-3xl p-6 sm:p-8">
                  {/* Top Header */}
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-200">
                        <Building2 className="h-3.5 w-3.5 text-cyan-300" />
                        {exp.company}
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-[1.7rem]">
                        {exp.role}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 sm:text-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-blue-400" />
                          {exp.location}
                        </span>
                        {exp.employmentType && (
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                            {exp.employmentType}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-200">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.duration}
                    </div>
                  </div>

                  {/* Highlight Badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200"
                      >
                        <Sparkles className="h-3 w-3 text-violet-300" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Responsibilities */}
                  <ul className="mt-6 grid gap-3 sm:gap-3.5">
                    {exp.responsibilities.map((item, idx) => {
                      const isFeatured = exp.featuredIndices?.includes(idx);
                      return (
                        <li
                          key={idx}
                          className={`flex items-start gap-3 rounded-xl px-3 py-2 text-sm leading-relaxed transition-colors sm:text-[0.95rem] ${
                            isFeatured
                              ? 'border border-violet-400/20 bg-violet-500/[0.07] text-slate-100'
                              : 'text-slate-300 hover:bg-white/[0.025]'
                          }`}
                        >
                          <span
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isFeatured
                                ? 'bg-gradient-to-br from-violet-500 to-cyan-500 text-white'
                                : 'border border-white/15 bg-white/[0.04] text-cyan-300'
                            }`}
                          >
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          </span>
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
