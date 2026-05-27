'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function FinalCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.6, 1]);

  return (
    <section
      id="final-cta"
      ref={containerRef}
      className="section-container min-h-[150vh]"
    >
      {/* Vortex overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-coke-red/5 to-coke-dark pointer-events-none" />

      <motion.div
        style={{ opacity, y, scale }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full px-6"
      >
        <div className="max-w-5xl mx-auto text-center space-y-12">
          {/* Build up text */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.p
              className="text-coke-red text-sm tracking-[0.3em] uppercase font-[family-name:var(--font-cinema)]"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Final Chapter
            </motion.p>

            <motion.p
              className="text-white/30 text-sm md:text-base tracking-[0.2em] uppercase"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Are You Ready for the Experience?
            </motion.p>
          </motion.div>

          {/* Main CTA heading */}
          <motion.h2
            className="kinetic-text text-5xl md:text-7xl lg:text-9xl font-black leading-none"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gradient-red glow-text block">DRINK THE</span>
            <span className="text-gradient-chrome block">FEELING</span>
          </motion.h2>

          {/* Pulse animation */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 rounded-full bg-coke-red/20"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <button className="magnetic-btn primary liquid-btn text-base md:text-lg px-12 md:px-16 py-6 relative">
                <span className="relative z-10 tracking-[0.2em]">ENTER THE EXPERIENCE</span>
              </button>
            </div>
          </motion.div>

          {/* Animated bubble particles */}
          <motion.div
            className="flex items-center justify-center gap-3 pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-coke-red/30"
                animate={{
                  y: [-10, 0, -10],
                  opacity: [0, 0.8, 0],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.5 + i * 0.15,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>

          {/* Final tagline */}
          <motion.p
            className="text-white/20 text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-cinema)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2 }}
          >
            Real Magic — Since 1886
          </motion.p>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-coke-dark to-transparent pointer-events-none" />
    </section>
  );
}
