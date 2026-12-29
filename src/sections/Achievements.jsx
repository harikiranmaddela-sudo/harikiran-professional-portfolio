import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, TrendingUp, PlayCircle, Layers } from 'lucide-react';
import { achievements } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

const iconMap = {
  award: Award,
  trending: TrendingUp,
  play: PlayCircle,
  layers: Layers,
};

function AnimatedCounter({ value, prefix = '', suffix = '', formatComma = false }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;
    if (shouldReduceMotion) {
      setCount(value);
      return undefined;
    }

    let rafId;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, shouldReduceMotion]);

  const formatted = formatComma ? count.toLocaleString('en-IN') : String(count);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="section-spacing relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet-600/12 via-blue-600/10 to-cyan-500/12 blur-[120px]"
      />

      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="Key Achievements"
          title="Verified Milestones &"
          highlight="Growth Highlights."
          description="Focused, factual outcomes achieved through consistent content creation, trend awareness and multi-platform execution."
          align="center"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, idx) => {
            const Icon = iconMap[item.icon] || Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card-hover group relative overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                {/* Hover ambient glow */}
                <div
                  aria-hidden="true"
                  style={{ background: item.glow }}
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} p-[1px]`}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#0B0D18]">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </div>

                <div className="mt-6 font-display text-3xl font-bold tracking-tight text-white xl:text-[2.1rem]">
                  {item.type === 'counter' ? (
                    <AnimatedCounter
                      value={item.value}
                      prefix={item.prefix}
                      suffix={item.suffix}
                      formatComma={item.formatComma}
                    />
                  ) : (
                    <span className="text-gradient">{item.displayValue}</span>
                  )}
                </div>

                <h3 className="mt-2 font-heading text-sm font-semibold text-slate-100 sm:text-[0.95rem]">
                  {item.label}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>

                <div
                  aria-hidden="true"
                  className={`mt-6 h-[2px] w-12 rounded-full bg-gradient-to-r ${item.accent} transition-all duration-300 group-hover:w-full`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
