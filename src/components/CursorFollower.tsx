import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';

/**
 * Cursor dinâmico estilo landonorris.com (desktop com mouse fino).
 * Segue o ponteiro via gsap.quickTo e transforma-se em pill com rótulo
 * ao passar por elementos com data-cursor="...".
 */
export function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState<'idle' | 'pill' | 'active'>('idle');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.24, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.24, ease: 'power3.out' });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      xTo(event.clientX);
      yTo(event.clientY);
      setVisible(true);

      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor]') : null;
      if (target) {
        const cursorLabel = target.dataset.cursor ?? '';
        if (cursorLabel === 'hover') {
          setLabel('');
          setMode('active');
        } else {
          setLabel(cursorLabel);
          setMode('pill');
        }
      } else {
        setLabel('');
        setMode('idle');
      }
    };

    const onPointerLeave = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={[
        'kinetic-cursor',
        visible ? 'is-visible' : '',
        mode === 'pill' ? 'is-pill' : '',
        mode === 'active' ? 'is-active' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      {label && <span className="kinetic-cursor-label">{label}</span>}
    </div>
  );
}
