'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

export const useAudio = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = ctx;
    }
  }, []);

  const playAmbient = useCallback(() => {
    initAudio();
    const ctx = audioContextRef.current!;
    
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // Create ambient drone sound
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(55, ctx.currentTime); // Low rumble
    osc.frequency.linearRampToValueAtTime(65, ctx.currentTime + 4);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, ctx.currentTime);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 2);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    
    oscillatorRef.current = osc;
    gainRef.current = gain;
    
    setIsPlaying(true);
    setIsLoaded(true);
  }, [initAudio]);

  const stopAudio = useCallback(() => {
    if (oscillatorRef.current) {
      const ctx = audioContextRef.current;
      if (ctx && gainRef.current) {
        gainRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
        setTimeout(() => {
          oscillatorRef.current?.stop();
          oscillatorRef.current = null;
        }, 1000);
      }
    }
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      stopAudio();
    } else {
      playAmbient();
    }
  }, [isPlaying, playAmbient, stopAudio]);

  useEffect(() => {
    return () => {
      stopAudio();
      audioContextRef.current?.close();
    };
  }, [stopAudio]);

  return { isPlaying, isLoaded, toggle, playAmbient, stopAudio };
};
