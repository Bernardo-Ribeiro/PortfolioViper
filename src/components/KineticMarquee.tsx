import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

export function KineticMarquee() {
  const bandRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.marquee-track--left',
          { xPercent: 4 },
          {
            xPercent: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: bandRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );

        gsap.fromTo(
          '.marquee-track--graffiti',
          { xPercent: -22 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: bandRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );

        gsap.fromTo(
          '.marquee-track--right',
          { xPercent: -16 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: bandRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: bandRef }
  );

  return (
    <div ref={bandRef} className="kinetic-marquee" aria-hidden="true">
      <div className="marquee-row">
        <div className="marquee-track marquee-track--left">
          <span>MONTAGEM</span>
          <span className="marquee-dot" />
          <span>COLOR GRADING</span>
          <span className="marquee-dot" />
          <span>SOM</span>
          <span className="marquee-dot" />
          <span>MOTION</span>
          <span className="marquee-dot" />
          <span>MONTAGEM</span>
          <span className="marquee-dot" />
          <span>COLOR GRADING</span>
        </div>
      </div>

      <div className="marquee-graffiti-overlay">
        <div className="marquee-track marquee-track--graffiti">
          <span>HIP-HOP</span>
          <span className="marquee-slash">·</span>
          <span>CINEMA</span>
          <span className="marquee-slash">·</span>
          <span>VCR3ATOR</span>
          <span className="marquee-slash">·</span>
          <span>CORTE SECO</span>
          <span className="marquee-slash">·</span>
          <span>HIP-HOP</span>
        </div>
      </div>

      <div className="marquee-row">
        <div className="marquee-track marquee-track--right marquee-track--outline">
          <span>COMERCIAIS</span>
          <span className="marquee-dot" />
          <span>CLIPES</span>
          <span className="marquee-dot" />
          <span>MODA</span>
          <span className="marquee-dot" />
          <span>CAMPANHAS</span>
          <span className="marquee-dot" />
          <span>COMERCIAIS</span>
          <span className="marquee-dot" />
          <span>CLIPES</span>
        </div>
      </div>
    </div>
  );
}
