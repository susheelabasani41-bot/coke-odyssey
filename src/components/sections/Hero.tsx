'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="section-container min-h-[200vh]"
    >
      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full px-6"
      >
        {/* Hero content */}
        <div className="text-center space-y-8 max-w-5xl">
          {/* Tagline */}
          <motion.p
            className="text-coke-red text-sm md:text-base tracking-[0.3em] uppercase font-[family-name:var(--font-cinema)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Coca-Cola Presents
          </motion.p>

          {/* Main heading */}
          <motion.h1
            className="kinetic-text text-5xl md:text-7xl lg:text-9xl font-black leading-none"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gradient-red glow-text block">OPEN</span>
            <span className="text-gradient-chrome block">HAPPINESS</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-white/40 text-lg md:text-xl tracking-[0.2em] uppercase font-[family-name:var(--font-cinema)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Taste the Future — Real Magic in Motion
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <button className="magnetic-btn primary liquid-btn group">
              <span className="relative z-10">Explore the Experience</span>
            </button>
            <button className="magnetic-btn outline group">
              <span className="relative z-10">Discover More</span>
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <span className="text-white/30 text-xs tracking-[0.2em] uppercase">Scroll to Explore</span>
          <svg className="w-4 h-4 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Background overlay */}
      <div className="section-overlay" />
    </section>
  );
}
