'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GLOBAL_STATS = [
  { value: '1.9B', label: 'Daily Servings', sub: 'Globally Every Day' },
  { value: '200+', label: 'Countries', sub: 'Worldwide Presence' },
  { value: '500+', label: 'Brands', sub: 'In Our Portfolio' },
  { value: '70%', label: 'Brand Recognition', sub: 'Global Awareness' },
];

const REGIONS = [
  { name: 'North America', color: '#ff4444', percentage: 30 },
  { name: 'Europe', color: '#ff6644', percentage: 25 },
  { name: 'Asia Pacific', color: '#ff8844', percentage: 25 },
  { name: 'Africa', color: '#ffaa44', percentage: 10 },
  { name: 'Latin America', color: '#ffcc44', percentage: 10 },
];

export function GlobalCulture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  return (
    <section
      id="global"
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
              Section 03
            </motion.p>
            <motion.h2
              className="kinetic-text text-4xl md:text-6xl lg:text-7xl font-black"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-gradient-red">GLOBAL</span>{' '}
              <span className="text-gradient-chrome">CULTURE</span>
            </motion.h2>
            <motion.p
              className="text-white/40 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              From Atlanta to Tokyo. One taste, billions of moments.
            </motion.p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {GLOBAL_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-panel-frosted p-6 text-center space-y-2"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.4 }}
              >
                <motion.p
                  className="kinetic-text text-3xl md:text-4xl text-gradient-red"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-white/60 text-xs tracking-[0.15em] uppercase font-[family-name:var(--font-cinema)]">
                  {stat.label}
                </p>
                <p className="text-white/20 text-[10px]">{stat.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Market distribution */}
          <motion.div
            className="glass-panel-frosted p-8 space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-white/60 text-sm tracking-[0.2em] uppercase font-[family-name:var(--font-cinema)] text-center">
              Market Distribution
            </h3>
            
            <div className="space-y-4">
              {REGIONS.map((region, i) => (
                <div key={region.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">{region.name}</span>
                    <span className="text-white/40">{region.percentage}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: region.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${region.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.5,
                        delay: 0.8 + i * 0.2,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Holographic panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Innovation', desc: 'AI-powered flavor development' },
              { label: 'Sustainability', desc: '100% recycled packaging by 2030' },
              { label: 'Community', desc: 'Supporting 250k+ local businesses' },
            ].map((panel, i) => (
              <motion.div
                key={panel.label}
                className="glass-panel p-6 space-y-2 text-center group cursor-none"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.15 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="w-10 h-10 mx-auto rounded-full bg-coke-red/10 flex items-center justify-center mb-3 group-hover:bg-coke-red/20 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-coke-red animate-pulse" />
                </div>
                <h4 className="text-white/70 text-sm tracking-[0.15em] uppercase font-[family-name:var(--font-cinema)]">
                  {panel.label}
                </h4>
                <p className="text-white/30 text-xs">{panel.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="section-overlay" />
    </section>
  );
}
