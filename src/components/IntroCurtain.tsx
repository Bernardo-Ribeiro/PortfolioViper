import { useRef } from 'react';
import { SITE_CONFIG } from '../data/projects';
import { gsap, useGSAP } from '../lib/gsap';

interface IntroCurtainProps {
  onComplete: () => void;
}

/**
 * Cortina dupla estilo landonorris.com:
 * camada escura (#141414) com logo V creator + traço SVG desenhado via stroke-dashoffset,
 * seguida por uma camada de contraste amarela (#f6b94e) varrendo para cima.
 */
export function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        onComplete();
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const stroke = rootRef.current?.querySelector<SVGPathElement>('.intro-stroke-path');
        const strokeLength = stroke ? stroke.getTotalLength() : 240;

        if (stroke) {
          gsap.set(stroke, {
            strokeDasharray: strokeLength,
            strokeDashoffset: strokeLength,
          });
        }

        const tl = gsap.timeline({
          onComplete,
        });

        tl.fromTo(
          '.intro-logo',
          { opacity: 0, y: 24, scale: 0.88 },
          { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out' }
        )
          .to(
            '.intro-stroke-path',
            { strokeDashoffset: 0, duration: 0.52, ease: 'power2.inOut' },
            '-=0.22'
          )
          .to(
            '.intro-stage',
            { opacity: 0, y: -22, scale: 0.96, duration: 0.28, ease: 'power2.in' },
            '+=0.05'
          )
          .to(
            '.intro-layer--dark',
            { yPercent: -100, duration: 0.72, ease: 'power4.inOut' },
            '-=0.1'
          )
          .to(
            '.intro-layer--accent',
            { yPercent: -100, duration: 0.72, ease: 'power4.inOut' },
            '-=0.60'
          );
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="intro-root" aria-hidden="true">
      <div className="intro-layer intro-layer--accent" />
      <div className="intro-layer intro-layer--dark">
        <div className="intro-stage">
          <img
            className="intro-logo"
            src={SITE_CONFIG.logoUrl}
            alt=""
            width={165}
            height={135}
          />
          <svg
            className="intro-stroke-svg"
            viewBox="0 0 220 18"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              className="intro-stroke-path"
              d="M4 13 C 58 3, 148 4, 216 11"
              stroke="url(#gold-metallic)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
