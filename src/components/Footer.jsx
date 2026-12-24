import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import LumoraLogo from './LumoraLogo.jsx';
import DevfolioButton from './DevfolioButton.jsx';
import { CONTACTS, EVENT } from '../data/eventData.js';

export default function Footer() {
  return (
    <footer className="relative bg-[#01020E]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 border-t border-[#E8D9F2]/10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="w-[150px]">
              <LumoraLogo variant="chrome" edition="2.0" animated={false} />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C5C3D0]/78">
              {EVENT.format} hosted by {EVENT.organizer}, {EVENT.venue}.
            </p>
            <div className="mt-5">
              <DevfolioButton size="sm" />
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B1979A]">
              Contacts
            </p>
            <ul className="mt-4 space-y-3">
              {CONTACTS.map((c) => (
                <li key={c.role} className="text-sm">
                  <p className="text-[#E8D9F2] font-medium">{c.name}</p>
                  <p className="text-xs text-[#C5C3D0]/65">
                    {c.role} · {c.phone}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B1979A]">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${EVENT.email}`}
                  className="inline-flex items-center gap-1 text-[#C5C3D0] hover:text-[#D6AD62] transition-colors"
                >
                  {EVENT.email}
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={EVENT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#C5C3D0] hover:text-[#D6AD62] transition-colors"
                >
                  Instagram
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={EVENT.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#C5C3D0] hover:text-[#D6AD62] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#E8D9F2]/10 pt-6 text-xs text-[#C5C3D0]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {EVENT.year} {EVENT.name} {EVENT.edition} · {EVENT.organizer}
          </p>
          <p>{EVENT.motto}</p>
        </div>
      </div>
    </footer>
  );
}
