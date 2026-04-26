'use client';

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, // Scroll animation duration
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function
      orientation: 'vertical', // Vertical scroll
      gestureOrientation: 'vertical', // Gesture direction
      smoothWheel: true, // Smooth mouse wheel
      wheelMultiplier: 1, // Wheel multiplier
      touchMultiplier: 2, // Touch multiplier
      infinite: false, // Infinite scroll
    });

    // Animation frame for smooth scroll
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup on unmount
    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}