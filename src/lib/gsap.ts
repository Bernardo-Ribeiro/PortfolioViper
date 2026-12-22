import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Ritmo fluido e suave alinhado ao DESIGN.md (sensação de câmera deslizando)
export const MOTION = {
  easeSmooth: 'power3.out',
  easeFast: 'power2.out',
  durReveal: 0.72,
  durFast: 0.28,
  stagger: 0.09,
} as const;

export { gsap, ScrollTrigger, useGSAP };
