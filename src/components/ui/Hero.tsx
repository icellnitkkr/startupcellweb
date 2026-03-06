'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { HERO_CONTENT } from '@/constants';

export default function Hero() {
  const words = HERO_CONTENT.words;
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    el.style.setProperty('--word-count', `${words.length}`);
  }, [words]);

  return (
    <section className=" hero-text relative w-full min-h-[60vh] flex flex-col justify-center px-6 md:px-20 pt-10 pb-20 z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 flex flex-col md:flex-row md:items-center leading-tight flex-wrap">
          {/* Static text */}
          <span className="whitespace-normal">{HERO_CONTENT.prefix}</span>

          {/* Animated words */}
          <span
            ref={containerRef}
            className="relative overflow-hidden inline-block h-[1em] mt-2 md:mt-0 md:ml-3 text-3xl sm:text-4xl md:text-7xl max-w-full"
            style={{ '--word-count': words.length } as React.CSSProperties}
          >
            <span className="wrapper flex flex-col text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-600">
              {[...words, ...words].map((word, i) => (
                <span key={i} className="slide h-[1em] flex items-center whitespace-nowrap">
                  {word}
                </span>
              ))}
            </span>
          </span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
          The central hub for entrepreneurship and innovation at NIT Kurukshetra.
        </p>

        <div className="flex flex-wrap gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold uppercase text-sm md:text-base px-8 py-3 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.4)] transition"
          >
            Apply Now
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border-2 border-yellow-500 text-white hover:bg-yellow-500/10 font-bold uppercase text-sm md:text-base px-8 py-3 rounded-full transition"
          >
            Discover Programs
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
