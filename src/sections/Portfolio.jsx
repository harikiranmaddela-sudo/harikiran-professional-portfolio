import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  Play,
  LayoutGrid,
  Image as ImageIcon,
  Megaphone,
  Lightbulb,
  Info,
} from 'lucide-react';
import { portfolioCategories, portfolioItems } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { PortfolioModal } from '../components/PortfolioModal';

const categoryIcon = (category) => {
  switch (category) {
    case 'Instagram Reels':
    case 'YouTube Shorts':
      return Play;
    case 'Instagram Posts':
      return ImageIcon;
    case 'Carousel Designs':
      return LayoutGrid;
    case 'Social Media Campaigns':
      return Megaphone;
    default:
      return Lightbulb;
  }
};

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeItem, setActiveItem] = useState(null);

  const filteredItems =
    selectedCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="section-spacing relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-10 h-96 w-96 rounded-full bg-purple-600/12 blur-[120px]"
      />

      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="Creative Portfolio"
          title="My Work &"
          highlight="Showcase Gallery."
          description="Real published Instagram Reels alongside clearly labelled upload slots for upcoming Posts, Carousels, YouTube Shorts, Campaigns and Creative Concepts."
          align="center"
        />

        {/* Transparency Notice */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-violet-400/25 bg-violet-500/[0.07] px-4 py-3.5 text-xs leading-relaxed text-slate-200 sm:items-center sm:text-sm"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300 sm:mt-0" />
          <p>
            <strong>11 Live Instagram Reels Added:</strong> Click any reel card to watch the
            embedded preview or open it directly on Instagram. Remaining categories stay clearly
            marked as placeholder slots ready for future uploads.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-9 flex flex-wrap justify-center gap-2"
        >
          {portfolioCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? 'border-violet-400/40 text-white'
                    : 'border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/25 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600/45 via-indigo-600/35 to-cyan-500/30"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const Icon = categoryIcon(item.category);
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
                >
                  {/* Thumbnail / Placeholder Artwork */}
                  <div
                    className={`relative aspect-[4/5] w-full overflow-hidden border-b border-white/[0.07] bg-gradient-to-br ${item.accent}`}
                  >
                    {item.thumbnail ? (
                      <>
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30"
                        />
                        {item.instagramEmbedUrl && (
                          <button
                            type="button"
                            onClick={() => setActiveItem(item)}
                            aria-label={`Preview ${item.title}`}
                            className="absolute inset-0 flex items-center justify-center focus-visible:outline-none"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-violet-300/70 group-hover:bg-violet-600/60">
                              <Play className="ml-0.5 h-6 w-6 fill-current" />
                            </span>
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center">
                        {/* Subtle decorative frame mimicking target format */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-white/15 transition-colors duration-300 group-hover:border-violet-300/35`}
                        />
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-black/35 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-6 w-6 text-violet-200" strokeWidth={1.7} />
                        </div>
                        <p className="relative mt-3 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
                          {item.aspect} Upload Slot
                        </p>
                        <p className="relative mt-1 max-w-[210px] text-[11px] text-slate-300/85">
                          Ready for actual media &amp; links
                        </p>
                      </div>
                    )}

                    {/* Top badges */}
                    <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                      {item.isPlaceholder ? (
                        <span className="rounded-full border border-amber-300/35 bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-md">
                          Placeholder
                        </span>
                      ) : (
                        <span className="rounded-full border border-emerald-400/35 bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-200 backdrop-blur-md">
                          {item.handle || 'Live Reel'}
                        </span>
                      )}
                      <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-md">
                        {item.aspect}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <span
                      className={`inline-flex self-start rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${item.tagColor}`}
                    >
                      {item.category}
                    </span>

                    <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                      {item.shortDescription}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:border-violet-400/50 hover:bg-gradient-to-r hover:from-violet-600/35 hover:to-cyan-500/25"
                    >
                      {item.instagramEmbedUrl ? (
                        <>
                          <Play className="h-4 w-4 text-cyan-300" />
                          Watch Reel
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4 text-cyan-300" />
                          View Project
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Preview Modal */}
      <PortfolioModal item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
}
