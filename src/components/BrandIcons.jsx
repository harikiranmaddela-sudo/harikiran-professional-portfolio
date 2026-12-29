import React from 'react';
import {
  Scissors,
  Clapperboard,
  Sparkles,
  MessageSquare,
  PenTool,
  FileText,
  Languages,
  Compass,
  BadgeCheck,
  Calendar,
  Flame,
  Users,
  HeartHandshake,
  LineChart,
  Cpu,
  BarChart3,
} from 'lucide-react';

/**
 * Clean, lightweight vector marks for tools & social platforms
 * paired with Lucide icons for discipline skills.
 */
export function ToolIcon({ name, color = '#A855F7', className = 'h-5 w-5' }) {
  switch (name) {
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.6" />
          <path
            d="M15.4 9.2c-.7-1-1.9-1.5-3.2-1.5-2.7 0-4.7 2-4.7 4.7 0 2.5 1.9 4.3 4.4 4.3 1.5 0 2.7-.6 3.5-1.7"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'capcut':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 7.5 19.5 16M4 16.5 19.5 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="3" y="6" width="13" height="12" rx="2.5" stroke={color} strokeWidth="1.5" strokeOpacity="0.65" />
        </svg>
      );
    case 'inshot':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.6" />
          <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.8" />
          <circle cx="17" cy="7" r="1.2" fill={color} />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke={color} strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="1.2" fill={color} />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.7" />
          <path d="M10.2 9.4 15.2 12l-5 2.6V9.4Z" fill={color} />
        </svg>
      );
    case 'youtubeShorts':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M15.8 3.6c1.5-.8 3.3.3 3.3 2v.2c0 1-.6 2-1.5 2.5l-1.3.7 1.3.8c1.9 1.1 2 3.8.2 5l-8.4 5.2c-1.5.9-3.5-.1-3.6-1.9l-.1-1c0-.9.5-1.8 1.3-2.2l1.2-.7-1.1-.6c-1.9-1.1-2-3.9-.2-5.1l8.9-4.9Z"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="1.6"
          />
          <path d="M10.5 9.8 14.8 12l-4.3 2.3V9.8Z" fill={color} />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.7" />
          <path
            d="M13.2 21v-7.6h2.4l.4-2.8h-2.8V8.8c0-.8.3-1.4 1.4-1.4H16V5c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2.2H8.2v2.8h2.4V21"
            fill={color}
          />
        </svg>
      );
    case 'meta':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4.2 14.5c0-3.4 1.8-6.5 4.2-6.5 1.8 0 2.9 1.4 3.6 2.9.7-1.5 1.8-2.9 3.6-2.9 2.4 0 4.2 3.1 4.2 6.5 0 2-1.1 3.3-2.5 3.3-1.7 0-2.8-1.5-3.9-3.6l-1.4-2.6-1.4 2.6c-1.1 2.1-2.2 3.6-3.9 3.6-1.4 0-2.5-1.3-2.5-3.3Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'youtubeStudio':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="1.6"
          />
          <path
            d="M12 6.8 16.5 9.4v5.2L12 17.2l-4.5-2.6V9.4L12 6.8Z"
            stroke={color}
            strokeWidth="1.4"
          />
          <path d="M10.7 10.2 14 12l-3.3 1.8v-3.6Z" fill={color} />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.5" />
          <path
            d="M12 6.2c1.6 0 3 .9 3.6 2.3 1.5.2 2.8 1.4 3 3 .2 1.6-.6 3.1-2 3.8.2 1.5-.6 3-2 3.7-1.4.7-3.1.5-4.2-.5-1.4.6-3 .3-4-.8-1-1.1-1.2-2.7-.6-4-1.1-1-1.4-2.6-.8-3.9.6-1.3 2-2.1 3.4-2 .7-1 1.9-1.6 3.6-1.6Z"
            stroke={color}
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M10 10.5h4v3h-4z" stroke={color} strokeWidth="1.2" transform="rotate(30 12 12)" />
        </svg>
      );
    case 'insights':
      return <BarChart3 className={className} style={{ color }} />;
    case 'scissors':
      return <Scissors className={className} style={{ color }} />;
    case 'clapperboard':
      return <Clapperboard className={className} style={{ color }} />;
    case 'sparkles':
      return <Sparkles className={className} style={{ color }} />;
    case 'messageSquare':
      return <MessageSquare className={className} style={{ color }} />;
    case 'penTool':
      return <PenTool className={className} style={{ color }} />;
    case 'fileText':
      return <FileText className={className} style={{ color }} />;
    case 'languages':
      return <Languages className={className} style={{ color }} />;
    case 'compass':
      return <Compass className={className} style={{ color }} />;
    case 'badgeCheck':
      return <BadgeCheck className={className} style={{ color }} />;
    case 'calendar':
      return <Calendar className={className} style={{ color }} />;
    case 'flame':
      return <Flame className={className} style={{ color }} />;
    case 'users':
      return <Users className={className} style={{ color }} />;
    case 'heartHandshake':
      return <HeartHandshake className={className} style={{ color }} />;
    case 'lineChart':
      return <LineChart className={className} style={{ color }} />;
    case 'cpu':
      return <Cpu className={className} style={{ color }} />;
    default:
      return <Sparkles className={className} style={{ color }} />;
  }
}

export function BrandMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="brand-mark-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="#0B0D18" />
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        stroke="url(#brand-mark-grad)"
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      <path
        d="M11 12v16M11 20h8M19 12v16M24 12v16M30.5 12 24 20l6.8 8"
        stroke="url(#brand-mark-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
