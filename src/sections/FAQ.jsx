import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { FAQS } from '../data/eventData.js';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative bg-[#01020E]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24 border-t border-[#E8D9F2]/10">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6AD62]">
              FAQ
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#E8D9F2]">
              Common questions.
            </h2>
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-[#E8D9F2]/12 border-t border-b border-[#E8D9F2]/12">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-4.5 text-left transition-colors"
                  >
                    <span
                      className={`text-sm sm:text-base font-medium transition-colors ${
                        isOpen ? 'text-[#E8D9F2]' : 'text-[#C5C3D0]/85 hover:text-[#E8D9F2]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0 text-[#D6AD62]"
                    >
                      <Plus size={17} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-[#C5C3D0]/76">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
