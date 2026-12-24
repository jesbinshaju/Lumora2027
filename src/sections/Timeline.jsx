import React from 'react';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal.jsx';
import { TIMELINE } from '../data/eventData.js';

export default function Timeline() {
  return (
    <section id="timeline" className="relative bg-[#01020E]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24 border-t border-[#E8D9F2]/10">
        <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6AD62]">
              Timeline
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#E8D9F2]">
              How the weekend runs.
            </h2>
          </div>
          <p className="text-xs text-[#C5C3D0]/65">
            Exact 2027 schedule announced soon.
          </p>
        </Reveal>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden lg:block relative mb-6 h-px w-full bg-[#E8D9F2]/14"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#C7A9F1] to-[#D6AD62]"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {TIMELINE.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="relative border-t border-[#E8D9F2]/12 pt-4 lg:border-t-0 lg:pt-0">
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute -top-[28px] left-0 h-2 w-2 rotate-45 border border-[#D6AD62] bg-[#01020E]"
                  />
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs text-[#C7A9F1]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D6AD62]/85">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-medium text-[#E8D9F2]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C5C3D0]/75">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
