'use client';
import { useEffect, useRef, useCallback } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailsRef = useRef<HTMLDivElement[]>([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const createTrail = useCallback((x: number, y: number) => {
    const trail = document.createElement('div');
    trail.className = 'custom-cursor-trail';
    trail.style.left = `${x}px`;
    trail.style.top = `${y}px`;
    document.body.appendChild(trail);
    trailsRef.current.push(trail);

    setTimeout(() => {
      trail.style.opacity = '0';
      trail.style.transform = `translate(-50%, -50%) scale(0)`;
      setTimeout(() => {
        trail.remove();
        trailsRef.current = trailsRef.current.filter(t => t !== trail);
      }, 500);
    }, 100);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      // Create trail particles
      if (Math.random() > 0.5) {
        createTrail(e.clientX, e.clientY);
      }
    };

    const handleMouseEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    };

    const handleClick = () => {
      if (cursorRef.current) {
        cursorRef.current.classList.add('active');
        setTimeout(() => {
          cursorRef.current?.classList.remove('active');
        }, 200);

        // Ripple effect
        for (let i = 0; i < 5; i++) {
          setTimeout(() => {
            createTrail(
              mousePos.current.x + (Math.random() - 0.5) * 20,
              mousePos.current.y + (Math.random() - 0.5) * 20
            );
          }, i * 50);
        }
      }
    };

    const animate = () => {
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.15;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${cursorPos.current.x}px`;
        cursorRef.current.style.top = `${cursorPos.current.y}px`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('click', handleClick);
    document.body.style.cursor = 'none';
    
    animate();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('click', handleClick);
      document.body.style.cursor = 'auto';
      cancelAnimationFrame(rafRef.current);
      trailsRef.current.forEach(t => t.remove());
    };
  }, [createTrail]);

  return <div ref={cursorRef} className="custom-cursor" />;
}
