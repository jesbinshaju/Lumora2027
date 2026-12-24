import React from 'react';
import Reveal from '../components/Reveal.jsx';
import { TRACKS } from '../data/eventData.js';

export default function Tracks() {
  return (
    <section id="tracks" className="relative bg-[#01020E]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24 border-t border-[#E8D9F2]/10">
        <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6AD62]">
              Tracks
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#E8D9F2]">
              Four lanes to build in.
            </h2>
          </div>
          <p className="text-xs text-[#C5C3D0]/65">
            Final prompts drop at kickoff.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {TRACKS.map((track, idx) => (
            <Reveal key={track.id} delay={idx * 0.05}>
              <div className="group h-full border border-[#E8D9F2]/12 bg-[#090827]/45 p-6 sm:p-7 transition-colors duration-300 hover:border-[#D6AD62]/45 hover:bg-[#13133B]/45">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
                  <span className="font-mono text-[#D6AD62]">{track.id}</span>
                  <span className="text-[#B1979A]">{track.tag}</span>
                </div>

                <h3 className="mt-4 text-lg sm:text-xl font-medium text-[#E8D9F2]">
                  {track.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#C5C3D0]/78">
                  {track.summary}
                </p>

                <p className="mt-5 border-t border-[#E8D9F2]/10 pt-3.5 text-xs text-[#C7A9F1]/80">
                  {track.deliverables.join(' · ')}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
