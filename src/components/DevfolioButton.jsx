import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EVENT } from '../data/eventData.js';

/**
 * Clean Devfolio registration button styled to harmonize with Lumora's
 * gold & deep-indigo palette (no clashing neon widget look).
 */
export default function DevfolioButton({ size = 'md', className = '' }) {
  const isSmall = size === 'sm';

  return (
    <a
      href={EVENT.devfolioUrl}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-2.5 border transition-all duration-300 ${
        isSmall
          ? 'border-[#D6AD62]/70 px-4 py-1.5 text-[10px] tracking-[0.2em]'
          : 'border-[#D6AD62] bg-[#01020E]/65 backdrop-blur-sm px-5 py-2.5 text-[11px] tracking-[0.2em]'
      } font-semibold uppercase text-[#D6AD62] hover:bg-[#D6AD62] hover:text-[#01020E] ${className}`}
    >
      {/* Minimal Devfolio D glyph */}
      <svg
        viewBox="0 0 24 24"
        className={isSmall ? 'h-3.5 w-3.5' : 'h-4 w-4'}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.2 2.5H6.3a1 1 0 0 0-1 1v17a1 1 0 0 0 1 1h5.9c5.2 0 8.5-3.4 8.5-9.5S17.4 2.5 12.2 2.5Zm-.1 15.1H9.1V6.4h3c3.1 0 4.9 2 4.9 5.6s-1.8 5.6-4.9 5.6Z" />
      </svg>
      <span>
        {EVENT.registrationsOpen ? 'Apply with Devfolio' : 'Devfolio · Soon'}
      </span>
      {!isSmall && (
        <ArrowUpRight
          size={14}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </a>
  );
}
