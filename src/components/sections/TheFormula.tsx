'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const INGREDIENTS = [
  { name: 'Carbonated Water', glow: '#88ccff', icon: '💧' },
  { name: 'Sugar', glow: '#ffffff', icon: '✦' },
  { name: 'Caffeine', glow: '#ff6644', icon: '⚡' },
  { name: 'Phosphoric Acid', glow: '#ff44ff', icon: '◆' },
  { name: 'Caramel Color', glow: '#ff8800', icon: '●' },
  { name: 'Natural Flavors', glow: '#44ff88', icon: '✦' },
];

export function TheFormula() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  return (
    <section
      id="formula"
      ref={containerRef}
      className="section-container min-h-[150vh]"
    >
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full px-6 py-20"
      >
        <div className="max-w-6xl mx-auto w-full space-y-16">
          {/* Section header */}
          <div className="text-center space-y-4">
            <motion.p
              className="text-coke-red text-sm tracking-[0.3em] uppercase font-[family-name:var(--font-cinema)]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Section 01
            </motion.p>
            <motion.h2
              className="kinetic-text text-4xl md:text-6xl lg:text-7xl font-black text-gradient-red"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              THE FORMULA
            </motion.h2>
            <motion.p
              className="text-white/40 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Seven secret ingredients. One iconic taste. The recipe that changed the world.
            </motion.p>
          </div>

          {/* Molecule grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {INGREDIENTS.map((ingredient, i) => (
              <motion.div
                key={ingredient.name}
                className="glass-panel-frosted p-6 md:p-8 flex flex-col items-center gap-4 group cursor-none"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.4 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
              >
                {/* Particle icon */}
                <motion.div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                  style={{
                    background: `radial-gradient(circle, ${ingredient.glow}33, transparent)`,
                    boxShadow: `0 0 30px ${ingredient.glow}22`,
                  }}
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                >
                  <span>{ingredient.icon}</span>
                </motion.div>

                <h3 className="text-white/80 text-sm md:text-base tracking-[0.15em] uppercase font-[family-name:var(--font-cinema)]">
                  {ingredient.name}
                </h3>

                {/* Animated molecule lines */}
                <div className="flex gap-1">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <motion.div
                      key={j}
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: ingredient.glow }}
                      animate={{
                        opacity: [0.3, 1, 0.3],
                        scale: [1, 1.5, 1],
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

          {/* Carbonation visual */}
          <motion.div
            className="text-center space-y-4 pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-coke-red/40"
                  animate={{
                    y: [-10, 0, -10],
                    opacity: [0, 0.6, 0],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1.5 + i * 0.2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>
            <p className="text-white/20 text-xs tracking-[0.2em] uppercase">
              Carbonation — 2.5 volumes of CO₂
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="section-overlay" />
    </section>
  );
}
