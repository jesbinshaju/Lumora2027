import React from 'react';
import Reveal from '../components/Reveal.jsx';
import { ABOUT, EVENT, HIGHLIGHTS } from '../data/eventData.js';

export default function About() {
  return (
    <section id="about" className="relative bg-[#01020E]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left bespoke eclipse panel */}
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden border border-[#E8D9F2]/12 bg-[#090827]">
              <img
                src="/assets/eclipse-panel.jpg"
                alt="Curved planet rim lit by warm gold and pearl-lavender starlight"
                className="aspect-[4/4.4] w-full object-cover"
              />
            </div>
          </Reveal>

          {/* Right crisp overview + 4 clean format points */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6AD62]">
                About the Event
              </p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-medium leading-[1.15] tracking-[-0.02em] text-[#E8D9F2]">
                Two days built for{' '}
                <span className="font-[var(--font-script)] font-normal text-[1.22em] text-[#D6AD62]">
                  design craft
                </span>
                , not boilerplate code.
              </h2>
            </Reveal>

            <div className="mt-5 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#C5C3D0]/82">
              {ABOUT.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.06 + i * 0.06}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            {/* Clean inline format highlights (merged here so there's zero section bloat) */}
            <Reveal delay={0.18}>
              <div className="mt-8 grid gap-x-8 gap-y-5 border-t border-[#E8D9F2]/12 pt-7 sm:grid-cols-2">
                {HIGHLIGHTS.map((item) => (
                  <div key={item.index}>
                    <h3 className="text-sm font-medium text-[#E8D9F2]">
                      <span className="mr-2 font-mono text-xs text-[#D6AD62]">
                        {item.index}
                      </span>
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#C5C3D0]/72">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-[#B1979A]">
                {EVENT.venue} · {EVENT.teamSize} · {EVENT.fee}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
