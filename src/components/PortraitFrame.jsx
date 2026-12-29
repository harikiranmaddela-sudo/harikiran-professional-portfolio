import React, { useState } from 'react';
import { Camera, User } from 'lucide-react';
import { profile } from '../data/portfolioData';

/**
 * Swap-ready portrait placeholder component.
 * Displays `profile.photo` when configured and valid; otherwise displays
 * a refined dark editorial placeholder frame clearly ready for replacement.
 */
export function PortraitFrame({ variant = 'hero', className = '' }) {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(profile.photo) && !imgError;

  const isHero = variant === 'hero';

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-white/12 shadow-glass ${
        showPhoto
          ? 'bg-black ring-1 ring-amber-400/20'
          : 'bg-gradient-to-b from-[#131628] via-[#0C0E19] to-[#080912]'
      } ${className}`}
    >
      {/* Subtle interior glow */}
      {!showPhoto && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-violet-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 right-0 h-52 w-52 rounded-full bg-cyan-500/20 blur-3xl"
          />
        </>
      )}

      {showPhoto ? (
        <div className="flex h-full w-full items-center justify-center bg-black p-2 sm:p-3">
          <img
            src={profile.photo}
            alt={`${profile.fullName} — ${profile.shortRole}`}
            onError={() => setImgError(true)}
            className="h-full w-full rounded-full object-contain"
            loading={isHero ? 'eager' : 'lazy'}
          />
        </div>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-6 py-12 text-center">
          {/* Fine framing rings */}
          <div className="relative flex items-center justify-center">
            <div className="absolute h-44 w-44 rounded-full border border-white/[0.06] sm:h-52 sm:w-52" />
            <div className="absolute h-36 w-36 rounded-full border border-violet-400/20 sm:h-40 sm:w-40" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-violet-600/25 via-indigo-600/20 to-cyan-500/20 shadow-glow sm:h-32 sm:w-32">
              {isHero ? (
                <span className="font-display text-4xl font-bold tracking-tight text-gradient-warm sm:text-5xl">
                  HK
                </span>
              ) : (
                <User className="h-12 w-12 text-violet-200/80" strokeWidth={1.5} />
              )}
            </div>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-dashed border-violet-400/40 bg-violet-500/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-violet-200">
            <Camera className="h-3.5 w-3.5 text-cyan-300" />
            Portrait Placeholder
          </div>

          <p className="mt-3 max-w-[240px] text-xs leading-relaxed text-slate-400">
            Replace with your professional photo in{' '}
            <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[11px] text-slate-200">
              public/images/
            </code>{' '}
            and update{' '}
            <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[11px] text-slate-200">
              profile.photo
            </code>
          </p>
        </div>
      )}

      {/* Corner registration accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 h-5 w-5 rounded-tl-lg border-l border-t border-violet-400/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-5 w-5 rounded-tr-lg border-r border-t border-cyan-400/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 rounded-bl-lg border-b border-l border-cyan-400/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 rounded-br-lg border-b border-r border-violet-400/35"
      />
    </div>
  );
}
