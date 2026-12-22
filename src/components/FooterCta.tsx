import { useRef } from 'react';
import { SITE_CONFIG } from '../data/projects';
import { gsap, MOTION, useGSAP } from '../lib/gsap';
import { CurvedLoopArrow, MarkerScribble } from './GraffitiMarks';
import { InstagramIcon } from './Icons';
import { Magnetic } from './Magnetic';
import { RollText } from './RollText';
import { SplitText } from './SplitText';

export function FooterCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const paths = sectionRef.current?.querySelectorAll<SVGPathElement>('.graffiti-draw-path');
        paths?.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        gsap.fromTo(
          '.cta-block',
          {
            clipPath: 'inset(10% 0% 0% 0% round 14px)',
            y: 42,
            opacity: 0,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 14px)',
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        gsap.from('.cta-title-word', {
          yPercent: 115,
          opacity: 0,
          duration: 0.78,
          stagger: 0.055,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.cta-block',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.cta-graffiti-word', {
          scale: 1.2,
          rotate: -8,
          opacity: 0,
          duration: 0.65,
          delay: 0.18,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.cta-block',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.to('.cta-scribble .graffiti-draw-path', {
          strokeDashoffset: 0,
          duration: 0.75,
          delay: 0.22,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-block',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.to('.cta-arrow-mark .graffiti-draw-path', {
          strokeDashoffset: 0,
          duration: 0.65,
          stagger: 0.14,
          delay: 0.34,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-block',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.cta-ig-lockup', {
          y: 22,
          opacity: 0,
          duration: MOTION.durReveal,
          delay: 0.16,
          ease: MOTION.easeSmooth,
          scrollTrigger: {
            trigger: '.cta-block',
            start: 'top 82%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <>
      <section
        ref={sectionRef}
        className="section section--deep section--urban-grid"
        id="contato"
        aria-labelledby="cta-title"
      >
        <div className="container">
          <div className="cta-block">
            <div className="cta-copy">
              <p className="section-eyebrow">Vamos fechar</p>
              <h2 className="cta-title section-title--upper" id="cta-title">
                <SplitText
                  text="TEM UM PROJETO PRECISANDO DE"
                  mode="words"
                  itemClassName="cta-title-word"
                />{' '}
                <span className="cta-graffiti-word">CORTE?</span>
              </h2>
              <MarkerScribble className="cta-scribble" />
              <p className="cta-subtitle">
                Manda a ideia, o prazo e a referência direto na DM do Instagram. Respondo rápido pra
                alinharmos escopo e entrega.
              </p>
            </div>

            <div className="cta-action-col">
              <CurvedLoopArrow className="cta-arrow-mark" />

              <a
                className="cta-ig-lockup"
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="DM NO IG"
                aria-label={`Abrir Instagram ${SITE_CONFIG.instagramHandle}`}
              >
                <img
                  src={SITE_CONFIG.instagramLockupUrl}
                  alt={`Instagram ${SITE_CONFIG.brand}`}
                  width={184}
                  height={48}
                  loading="lazy"
                />
              </a>

              <Magnetic strength={0.22}>
                <a
                  className="btn btn-primary btn-lg"
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="DM NO IG"
                >
                  <InstagramIcon />
                  <RollText>Mandar DM no Instagram</RollText>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom">
            <a
              className="brand-logo"
              href="#topo"
              data-cursor="hover"
              aria-label={`${SITE_CONFIG.brand} — Voltar ao topo`}
            >
              <img
                className="brand-logo-img brand-logo-img--footer"
                src={SITE_CONFIG.logoUrl}
                alt={SITE_CONFIG.brand}
                width={49}
                height={40}
                loading="lazy"
              />
            </a>

            <ul className="footer-links">
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                >
                  Instagram ({SITE_CONFIG.instagramHandle})
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.vimeoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                >
                  Vimeo
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} data-cursor="hover">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
