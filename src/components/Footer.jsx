import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight, ArrowUp } from 'lucide-react';
import { navLinks, profile, socials } from '../data/portfolioData';
import { BrandMark, ToolIcon } from './BrandIcons';

export function Footer() {
  const activeSocials = [
    socials.linkedin && { label: 'LinkedIn', href: socials.linkedin },
    socials.instagram && { label: 'Instagram', href: socials.instagram, icon: 'instagram' },
    socials.youtube && { label: 'YouTube', href: socials.youtube, icon: 'youtube' },
  ].filter(Boolean);

  return (
    <footer className="relative border-t border-white/10 bg-[#040407]">
      <div className="section-container py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <span className="font-heading text-xl font-bold tracking-[0.22em] text-white">
                {profile.brandName}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {profile.heroDescription}
            </p>
            <p className="mt-3 text-xs text-slate-500">
              {profile.designation}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-slate-400 transition-colors hover:text-violet-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={profile.emailHref}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-violet-400" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                  {profile.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
                {profile.location}
              </li>
            </ul>

            {activeSocials.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {activeSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/40 hover:text-white"
                  >
                    {s.icon && <ToolIcon name={s.icon} className="h-3.5 w-3.5" />}
                    {s.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-xs text-slate-500">
                Social profile links will appear here once URLs are added in{' '}
                <code className="text-slate-400">portfolioData.js</code>.
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
