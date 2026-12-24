import React from 'react';
import Reveal from '../components/Reveal.jsx';
import { PRIZES } from '../data/eventData.js';

export default function Prizes() {
  return (
    <section id="prizes" className="relative bg-[#01020E]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24 border-t border-[#E8D9F2]/10">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6AD62]">
              Prizes & Awards
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#E8D9F2]">
              Prize Pool{' '}
              <span className="font-[var(--font-script)] font-normal text-[1.2em] text-[#D6AD62]">
                TBA
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C5C3D0]/78">
              {PRIZES.note}
            </p>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-[#E8D9F2]/12 border-t border-b border-[#E8D9F2]/12">
            {PRIZES.tiers.map((tier, idx) => (
              <Reveal key={tier.rank} delay={idx * 0.05}>
                <div className="flex items-center justify-between gap-4 py-5">
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-[#D6AD62]">
                      {tier.rank}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-medium text-[#E8D9F2]">
                        {tier.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#B1979A]">
                        {tier.detail}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm tracking-[0.18em] text-[#D6AD62]">
                    {tier.reward}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
