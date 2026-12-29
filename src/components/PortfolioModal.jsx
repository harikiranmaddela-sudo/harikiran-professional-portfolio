import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ImagePlus, PlayCircle, Info } from 'lucide-react';

export function PortfolioModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  const hasYouTube = Boolean(item?.youtubeId);
  const hasInstagramEmbed = Boolean(item?.instagramEmbedUrl);
  const hasVideo = Boolean(item?.videoUrl);
  const hasImage = Boolean(item?.thumbnail);
  const hasExternalUrl = Boolean(item?.externalUrl);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0C0E18] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0C0E18]/90 px-6 py-5 backdrop-blur-xl sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${item.tagColor}`}
                  >
                    {item.category}
                  </span>
                  {item.handle && (
                    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-slate-200">
                      {item.handle}
                    </span>
                  )}
                  {item.isPlaceholder && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                      <Info className="h-3 w-3" />
                      Placeholder Slot
                    </span>
                  )}
                </div>
                <h3
                  id="portfolio-modal-title"
                  className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl"
                >
                  {item.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-violet-400/40 hover:bg-white/[0.1] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Media Preview Area */}
            <div className="p-6 sm:p-8">
              <div
                className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.accent}`}
              >
                {hasYouTube ? (
                  <div className="aspect-video w-full">
                    <iframe
                      title={item.title}
                      src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : hasInstagramEmbed ? (
                  <div className="flex flex-col items-center justify-center bg-[#06070D] p-3 sm:p-4">
                    <iframe
                      title={item.title}
                      src={item.instagramEmbedUrl}
                      className="h-[540px] w-full max-w-[420px] rounded-xl border border-white/10 bg-white"
                      allowTransparency
                      allow="encrypted-media"
                      loading="lazy"
                    />
                    <p className="mt-2.5 text-center text-[11px] text-slate-400">
                      If the embedded preview is blocked by your browser, use &ldquo;Open on Instagram&rdquo; below.
                    </p>
                  </div>
                ) : hasVideo ? (
                  <video
                    controls
                    preload="metadata"
                    poster={item.thumbnail || undefined}
                    className="max-h-[420px] w-full bg-black object-contain"
                  >
                    <source src={item.videoUrl} />
                    Your browser does not support video playback.
                  </video>
                ) : hasImage ? (
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="max-h-[420px] w-full object-contain"
                  />
                ) : (
                  <div className="flex min-h-[260px] flex-col items-center justify-center px-6 py-12 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-violet-200">
                      {item.category === 'Instagram Reels' || item.category === 'YouTube Shorts' ? (
                        <PlayCircle className="h-8 w-8" strokeWidth={1.6} />
                      ) : (
                        <ImagePlus className="h-8 w-8" strokeWidth={1.6} />
                      )}
                    </div>
                    <p className="font-heading text-base font-semibold text-white">
                      No Media Uploaded Yet
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                      {item.slotHint}
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2 text-[11px] font-medium text-slate-300">
                      <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1">
                        Aspect: {item.aspect}
                      </span>
                      <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1">
                        Supports: Image · Video · YouTube Embed · External Link
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="mt-6 text-sm leading-relaxed text-slate-300 sm:text-base">
                {item.fullDescription}
              </p>

              {/* Deliverables */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Ready To Showcase
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.deliverables.map((label) => (
                    <span
                      key={label}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Update hint when placeholder */}
              {item.isPlaceholder && (
                <div className="mt-6 rounded-2xl border border-dashed border-violet-400/35 bg-violet-500/[0.07] p-4 text-xs leading-relaxed text-slate-300">
                  <strong className="text-violet-200">How to populate this slot:</strong> Open{' '}
                  <code className="rounded bg-black/40 px-1.5 py-0.5 text-cyan-200">
                    src/data/portfolioData.js
                  </code>
                  , find <code className="rounded bg-black/40 px-1.5 py-0.5 text-cyan-200">{item.id}</code>,
                  add your real <code className="rounded bg-black/40 px-1.5 py-0.5">thumbnail</code>,{' '}
                  <code className="rounded bg-black/40 px-1.5 py-0.5">videoUrl</code>,{' '}
                  <code className="rounded bg-black/40 px-1.5 py-0.5">youtubeId</code> or{' '}
                  <code className="rounded bg-black/40 px-1.5 py-0.5">externalUrl</code>, and set{' '}
                  <code className="rounded bg-black/40 px-1.5 py-0.5">isPlaceholder: false</code>.
                </div>
              )}

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                {hasExternalUrl ? (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !px-6 !py-2.5"
                  >
                    {hasInstagramEmbed ? 'Open on Instagram' : 'Open Live Post'}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-slate-400">
                    <ExternalLink className="h-3.5 w-3.5" />
                    External link pending upload
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary !px-6 !py-2.5"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
