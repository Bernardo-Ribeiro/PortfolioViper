import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Wrapper magnético suave com GSAP quickTo (ativo apenas em mouse/trackpad).
 */
export function Magnetic({ children, strength = 0.22, className = '' }: MagneticProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrapRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.42, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3.out' });

        const onPointerMove = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
          const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
          xTo(dx);
          yTo(dy);
        };

        const onPointerLeave = () => {
          xTo(0);
          yTo(0);
        };

        el.addEventListener('pointermove', onPointerMove);
        el.addEventListener('pointerleave', onPointerLeave);

        return () => {
          el.removeEventListener('pointermove', onPointerMove);
          el.removeEventListener('pointerleave', onPointerLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className={`magnetic-wrap${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}
