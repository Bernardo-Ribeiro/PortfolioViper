import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

/**
 * Colisão editorial × grafite travada ao scroll (scrub):
 * linha moderna em caixa alta desliza para a esquerda enquanto
 * a tag street amarela cruza sobreposta deslizando para a direita.
 */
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
          <span>CORTE</span>
          <span className="marquee-dot" />
          <span>COLOR GRADING</span>
          <span className="marquee-dot" />
          <span>SOUND DESIGN</span>
          <span className="marquee-dot" />
          <span>MOTION</span>
          <span className="marquee-dot" />
          <span>CORTE</span>
          <span className="marquee-dot" />
          <span>COLOR GRADING</span>
        </div>
      </div>

      {/* Camada de grafite cruzando no meio das duas linhas modernas */}
      <div className="marquee-graffiti-overlay">
        <div className="marquee-track marquee-track--graffiti">
          <span>SEM ENROLAÇÃO</span>
          <span className="marquee-slash">//</span>
          <span>NO RITMO</span>
          <span className="marquee-slash">//</span>
          <span>VCR3ATOR</span>
          <span className="marquee-slash">//</span>
          <span>SEM FILTRO</span>
          <span className="marquee-slash">//</span>
          <span>NO RITMO</span>
        </div>
      </div>

      <div className="marquee-row">
        <div className="marquee-track marquee-track--right marquee-track--outline">
          <span>MARCAS</span>
          <span className="marquee-dot" />
          <span>AGÊNCIAS</span>
          <span className="marquee-dot" />
          <span>PRODUTORAS</span>
          <span className="marquee-dot" />
          <span>COMERCIAIS</span>
          <span className="marquee-dot" />
          <span>MARCAS</span>
          <span className="marquee-dot" />
          <span>AGÊNCIAS</span>
        </div>
      </div>
    </div>
  );
}
