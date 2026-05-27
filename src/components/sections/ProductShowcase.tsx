'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const PRODUCTS = [
  {
    name: 'Coca-Cola Original',
    tagline: 'The Original. The Icon.',
    color: '#cc0000',
    gradient: 'from-coke-red to-coke-cherry',
    description: 'The taste that started it all. Since 1886.',
  },
  {
    name: 'Coca-Cola Zero',
    tagline: 'Zero Sugar. Full Flavor.',
    color: '#000000',
    gradient: 'from-gray-900 to-black',
    description: 'All the taste, none of the sugar.',
  },
  {
    name: 'Diet Coke',
    tagline: 'Light. Crisp. Refreshing.',
    color: '#c0c0c0',
    gradient: 'from-gray-300 to-gray-500',
    description: 'A unique blend with a lighter taste.',
  },
  {
    name: 'Cherry Coke',
    tagline: 'Bold Cherry. Real Coke.',
    color: '#8b0000',
    gradient: 'from-red-900 to-red-950',
    description: 'The unmistakable taste of cherry meets Coca-Cola.',
  },
];

export function ProductShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section
      id="products"
      ref={containerRef}
      className="section-container min-h-[150vh]"
    >
      <motion.div
        style={{ opacity, y, scale }}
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
              Section 04
            </motion.p>
            <motion.h2
              className="kinetic-text text-4xl md:text-6xl lg:text-7xl font-black"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-gradient-chrome">CHOOSE YOUR</span>{' '}
              <span className="text-gradient-red">FLAVOR</span>
            </motion.h2>
            <motion.p
              className="text-white/40 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Every flavor tells a story. Which one is yours?
            </motion.p>
          </div>

          {/* Product cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {PRODUCTS.map((product, i) => (
              <motion.div
                key={product.name}
                className="glass-panel-frosted overflow-hidden group cursor-none"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.4 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              >
                {/* Color bar */}
                <div className={`h-2 bg-gradient-to-r ${product.gradient}`} />

                <div className="p-6 md:p-8 space-y-4">
                  {/* Product header */}
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className={`text-lg md:text-xl tracking-[0.1em] uppercase font-[family-name:var(--font-cinema)]`}
                          style={{ color: product.color }}>
                        {product.name}
                      </h3>
                      <p className="text-white/30 text-xs tracking-[0.15em] uppercase">
                        {product.tagline}
                      </p>
                    </div>

                    {/* Flavor indicator */}
                    <motion.div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: product.color + '22' }}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: product.color }}
                      />
                    </motion.div>
                  </div>

                  {/* Description */}
                  <p className="text-white/40 text-sm leading-relaxed">
                    {product.description}
                  </p>

                  {/* Flavor particles */}
                  <div className="flex gap-2 pt-2">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <motion.div
                        key={j}
                        className="w-1.5 h-1.5 rounded-full opacity-40"
                        style={{ backgroundColor: product.color }}
                        animate={{
                          y: [0, -8, 0],
                          opacity: [0.2, 0.6, 0.2],
                        }}
                        transition={{
                          duration: 1.5 + Math.random(),
                          repeat: Infinity,
                          delay: j * 0.2 + i * 0.3,
                        }}
                      />
                    ))}
                  </div>

                  {/* Explore button */}
                  <button className="text-xs tracking-[0.2em] uppercase font-[family-name:var(--font-cinema)] transition-all duration-300 flex items-center gap-2 group/btn"
                    style={{ color: product.color }}
                  >
                    <span>Explore Flavor</span>
                    <motion.svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </motion.svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Note about 3D carousel */}
          <motion.p
            className="text-center text-white/20 text-xs tracking-[0.2em] uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            Rotate the 3D carousel above to see each product in detail
          </motion.p>
        </div>
      </motion.div>

      <div className="section-overlay" />
    </section>
  );
}
