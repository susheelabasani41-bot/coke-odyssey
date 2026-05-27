'use client';
import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import dynamic from 'next/dynamic';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Navbar } from '@/components/ui/Navbar';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { Hero } from '@/components/sections/Hero';
import { TheFormula } from '@/components/sections/TheFormula';
import { IceCold } from '@/components/sections/IceCold';
import { GlobalCulture } from '@/components/sections/GlobalCulture';
import { ProductShowcase } from '@/components/sections/ProductShowcase';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { useAudio } from '@/hooks/useAudio';

// Dynamically import Three.js scene to avoid SSR issues
const Scene = dynamic(
  () => import('@/components/three/Scene').then((mod) => ({ default: mod.Scene })),
  { ssr: false }
);

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollValue, setScrollValue] = useState(0);
  const { isPlaying, toggle: toggleAudio } = useAudio();
  const mainRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: mainRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 50,
  });

  // Reactive scroll progress tracking for 3D scene
  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest: number) => {
      setScrollValue(latest);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // Progress indicator width
  const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const progressPercent = useTransform(smoothProgress, (v: number) => `${Math.round(v * 100)}%`);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <CustomCursor />
      <Navbar onSoundToggle={toggleAudio} isSoundPlaying={isPlaying} />

      {/* 3D Background Scene */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Scene scrollProgress={scrollValue} />
      </div>

      {/* Main content */}
      <main ref={mainRef} className="relative z-10">
        <Hero />
        <TheFormula />
        <IceCold />
        <GlobalCulture />
        <ProductShowcase />
        <FinalCTA />
      </main>

      {/* Scroll progress indicator */}
      <motion.div
        className="fixed bottom-8 left-8 z-50 flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <div className="w-20 h-[1px] bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-coke-red"
            style={{ width: progressWidth }}
          />
        </div>
        <motion.span className="text-white/20 text-[10px] tracking-[0.2em] uppercase font-mono">
          {progressPercent}
        </motion.span>
      </motion.div>

      {/* Bottom gradient */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-coke-dark/50 to-transparent pointer-events-none z-[5]" />
    </>
  );
}
