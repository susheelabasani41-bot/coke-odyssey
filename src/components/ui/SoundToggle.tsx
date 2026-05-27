'use client';
import { motion } from 'framer-motion';

interface SoundToggleProps {
  isPlaying?: boolean;
  onToggle?: () => void;
}

export function SoundToggle({ isPlaying = false, onToggle }: SoundToggleProps) {
  return (
    <motion.button
      onClick={onToggle}
      className="relative w-10 h-10 rounded-full glass-panel flex items-center justify-center group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isPlaying ? 'Mute sound' : 'Play sound'}
    >
      {/* Sound wave animation */}
      {isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center gap-[2px]">
          {[1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="w-[2px] bg-coke-red rounded-full"
              animate={{
                height: [4, 12, 6, 14, 4],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Icon */}
      <svg
        className={`w-4 h-4 relative z-10 transition-colors duration-300 ${
          isPlaying ? 'text-coke-red' : 'text-white/60'
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {isPlaying ? (
          <>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </>
        ) : (
          <>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </>
        )}
      </svg>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-coke-red/10" />
    </motion.button>
  );
}
