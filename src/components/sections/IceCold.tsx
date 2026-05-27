'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function IceCold() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  return (
    <section
      id="ice-cold"
      ref={containerRef}
      className="section-container min-h-[150vh]"
    >
      {/* Frozen gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-blue-950/30 pointer-events-none" />

      <motion.div
        style={{ opacity, y }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full px-6 py-20"
      >
        <div className="max-w-6xl mx-auto w-full space-y-16">
          {/* Section header */}
          <div className="text-center space-y-4">
            <motion.p
              className="text-blue-300 text-sm tracking-[0.3em] uppercase font-[family-name:var(--font-cinema)]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Section 02
            </motion.p>
            <motion.h2
              className="kinetic-text text-4xl md:text-6xl lg:text-7xl font-black"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-gradient-chrome">ICE COLD</span>
              <br />
              <span className="text-gradient-red">EXPERIENCE</span>
            </motion.h2>
            <motion.p
              className="text-blue-200/40 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Served at 34°F. The perfect temperature for the perfect taste.
            </motion.p>
          </div>

          {/* Ice cold stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { value: '34°', label: 'Perfect Temperature', sub: 'Fahrenheit' },
              { value: '155', label: 'Calories', sub: 'Per 12oz Serving' },
              { value: '1886', label: 'Since', sub: 'Year of Creation' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-panel-frosted p-8 text-center space-y-2"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.4 }}
              >
                <motion.p
                  className="kinetic-text text-5xl md:text-6xl text-gradient-chrome"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-white/60 text-sm tracking-[0.15em] uppercase font-[family-name:var(--font-cinema)]">
                  {stat.label}
                </p>
                <p className="text-white/20 text-xs">{stat.sub}</p>

                {/* Ice shard decoration */}
                <div className="flex justify-center gap-2 pt-2">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <motion.div
                      key={j}
                      className="w-0.5 h-4 bg-blue-300/30 rounded-full"
                      animate={{
                        height: [4, 12, 4],
                        opacity: [0.2, 0.6, 0.2],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: j * 0.3 + i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Frost effect */}
          <motion.div
            className="relative h-32 overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100/5 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300/30 to-transparent" />
            
            {/* Animated frost particles */}
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white/20 rounded-full"
                style={{
                  left: `${(i / 15) * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0, 0.5, 0],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>

      <div className="section-overlay" />
    </section>
  );
}
