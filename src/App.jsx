import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Tracks from './sections/Tracks.jsx';
import Timeline from './sections/Timeline.jsx';
import Prizes from './sections/Prizes.jsx';
import FAQ from './sections/FAQ.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen bg-[#01020E] text-[#C5C3D0]">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Tracks />
          <Timeline />
          <Prizes />
          <FAQ />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
