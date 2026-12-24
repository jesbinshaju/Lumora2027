import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LumoraLogo from '../components/LumoraLogo.jsx';
import DevfolioButton from '../components/DevfolioButton.jsx';
import { EVENT } from '../data/eventData.js';

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const galaxyY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const lockupY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const lockupOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#01020E]"
    >
      {/* Static crescent moon & curved rocky planet horizon */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/assets/hero-horizon.jpg"
          alt=""
          className="h-full w-full object-cover object-[50%_68%]"
        />
      </motion.div>

      {/* Isolated rotating spiral galaxy framed strictly in upper-right sky so text stays crystal clear */}
      <motion.div
        style={{ y: galaxyY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[-6%] sm:right-[-4%] sm:top-[-8%] w-[64vw] max-w-[540px] aspect-square mix-blend-screen opacity-80"
      >
        <div
          className="h-full w-full"
          style={{
            transform: 'perspective(900px) rotateX(46deg) rotateZ(-22deg)',
            maskImage:
              'radial-gradient(circle at 50% 50%, black 22%, rgba(0,0,0,0.75) 45%, transparent 70%)',
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, black 22%, rgba(0,0,0,0.75) 45%, transparent 70%)',
          }}
        >
          <img
            src="/assets/galaxy-spiral.jpg"
            alt=""
            className="h-full w-full object-contain animate-galaxy-spin"
          />
        </div>
      </motion.div>

      {/* Subtle top/bottom gradient protection for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#01020E]/45 via-transparent to-[#01020E]"
      />

      {/* Centered, cleanly spaced hero content */}
      <motion.div
        style={{ y: lockupY, opacity: lockupOpacity }}
        className="relative z-10 flex w-full max-w-[780px] flex-col items-center px-6 text-center"
      >
        <h1 className="sr-only">
          {EVENT.name} {EVENT.edition} — {EVENT.year} Design Hackathon by {EVENT.organizer}
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.88 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex w-full max-w-[400px] items-center gap-4"
        >
          <span className="taper-line-left flex-1" />
          <span className="shrink-0 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.34em] text-[#E8D9F2]/85">
            {EVENT.eyebrow}
          </span>
          <span className="taper-line-right flex-1" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-[min(86vw,640px)] drop-shadow-[0_12px_40px_rgba(1,2,14,0.85)]"
        >
          <LumoraLogo variant="gold" edition="2.0" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-[var(--font-script)] text-[clamp(1.65rem,3.4vw,2.4rem)] leading-tight text-[#D6AD62]"
        >
          {EVENT.motto}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-xs sm:text-sm tracking-wide text-[#C5C3D0]/85"
        >
          {EVENT.format} · {EVENT.organizer}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <DevfolioButton />
          <a
            href="#about"
            className="border border-[#E8D9F2]/25 bg-[#01020E]/50 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8D9F2] transition-colors hover:border-[#C7A9F1]/70 hover:text-[#C7A9F1]"
          >
            Explore
          </a>
        </motion.div>
      </motion.div>

      {/* Quiet metadata footer inside hero */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-[1200px] items-center justify-between px-6 text-[11px] uppercase tracking-[0.22em] text-[#C5C3D0]/65">
        <span>{EVENT.dateLabel}</span>
        <span className="hidden sm:inline">{EVENT.teamSize} · {EVENT.fee}</span>
      </div>
    </section>
  );
}
