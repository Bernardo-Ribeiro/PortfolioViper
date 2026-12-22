import { useRef } from 'react';
import { SITE_CONFIG, SOFTWARE_STACK } from '../data/projects';
import { gsap, MOTION, useGSAP } from '../lib/gsap';
import { MarkerCircle } from './GraffitiMarks';
import { SplitText } from './SplitText';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const circle = sectionRef.current?.querySelector<SVGPathElement>(
          '.about-circle-svg .graffiti-draw-path'
        );
        if (circle) {
          const len = circle.getTotalLength();
          gsap.set(circle, { strokeDasharray: len, strokeDashoffset: len });
        }

        gsap.fromTo(
          '.about-photo-frame',
          {
            clipPath: 'inset(16% 0% 0% 0% round 10px)',
            opacity: 0,
            y: 36,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 10px)',
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.about-photo-media',
          { yPercent: -7, scale: 1.1 },
          {
            yPercent: 7,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-photo-frame',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );

        gsap.from('.about-title-word', {
          yPercent: 115,
          opacity: 0,
          duration: 0.78,
          stagger: 0.055,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.to('.about-circle-svg .graffiti-draw-path', {
          strokeDashoffset: 0,
          duration: 0.85,
          delay: 0.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('.about-reveal', {
          y: 26,
          opacity: 0,
          duration: MOTION.durReveal,
          stagger: 0.1,
          ease: MOTION.easeSmooth,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.from('.software-chip', {
          y: 22,
          scale: 0.95,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.software-list',
            start: 'top 86%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="section section--primary" id="sobre" aria-labelledby="sobre-title">
      <div className="container">
        <div className="about-grid">
          <div className="about-photo-wrap">
            <span className="about-tape-tag" aria-hidden="true">
              VCR3ATOR
            </span>
            <div className="about-photo-frame">
              {SITE_CONFIG.aboutPhotoUrl ? (
                <img
                  className="about-photo-media"
                  src={SITE_CONFIG.aboutPhotoUrl}
                  alt="Foto pessoal do editor de vídeo"
                  width={600}
                  height={750}
                  loading="lazy"
                />
              ) : (
                <div className="about-photo-placeholder about-photo-media">
                  <span>Espaço reservado para sua foto pessoal (4:5)</span>
                </div>
              )}
            </div>
          </div>

          <div className="about-content">
            <div>
              <p className="section-eyebrow about-reveal">Sobre</p>
              <h2 className="section-title section-title--upper" id="sobre-title">
                <SplitText
                  text="EDIÇÃO SEM ENROLAÇÃO, FEITA PARA DAR"
                  mode="words"
                  itemClassName="about-title-word"
                />{' '}
                <span className="circled-word-wrap circled-word-wrap--lg">
                  <SplitText text="RESULTADO." mode="words" itemClassName="about-title-word" />
                  <MarkerCircle className="about-circle-svg" />
                </span>
              </h2>
            </div>

            <p className="about-text about-reveal">
              Sou editor de vídeo focado em transformar material bruto em peças com ritmo, clareza e
              identidade. Trabalho direto com marcas, empresas, agências e produtoras — cuidando do
              corte, cor, sound design e motion para que cada entrega segure atenção de verdade.
            </p>

            <div className="about-reveal">
              <h3 className="software-group-title">Softwares no fluxo</h3>
              <ul className="software-list">
                {SOFTWARE_STACK.map((item) => (
                  <li key={item.code} className="software-chip">
                    <span className="software-code" aria-hidden="true">
                      {item.code}
                    </span>
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
