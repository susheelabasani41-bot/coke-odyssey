'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SoundToggle } from './SoundToggle';

interface NavbarProps {
  onSoundToggle?: () => void;
  isSoundPlaying?: boolean;
}

const NAV_ITEMS = [
  { label: 'The Formula', href: '#formula' },
  { label: 'Ice Cold', href: '#ice-cold' },
  { label: 'Global', href: '#global' },
  { label: 'Products', href: '#products' },
];

export function Navbar({ onSoundToggle, isSoundPlaying }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      // Detect active section
      const sections = NAV_ITEMS.map(item => item.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled
          ? 'bg-coke-dark/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coke-red to-coke-cherry glow-red flex items-center justify-center">
            <span className="text-white text-sm font-bold">C</span>
          </div>
          <span className={`kinetic-text text-sm tracking-[0.2em] uppercase transition-all duration-500 ${
            isScrolled ? 'text-white' : 'text-white/90'
          }`}>
            Coca-Cola
          </span>
        </motion.div>

        {/* Nav items */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              className={`text-sm tracking-[0.15em] uppercase transition-all duration-300 ${
                activeSection === item.href.slice(1)
                  ? 'text-coke-red text-shadow-[0_0_20px_rgba(255,0,0,0.5)]'
                  : 'text-white/60 hover:text-white/90'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Sound toggle */}
        <SoundToggle isPlaying={isSoundPlaying} onToggle={onSoundToggle} />
      </div>
    </motion.nav>
  );
}
