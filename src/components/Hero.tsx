import { useRef } from 'react';
import { SHOWREEL, SITE_CONFIG, type ProjectItem } from '../data/projects';
import { gsap, MOTION, useGSAP } from '../lib/gsap';
import { CurvedLoopArrow, SprayBrandV } from './GraffitiMarks';
import { ArrowUpRightIcon, PlayIcon } from './Icons';
import { Magnetic } from './Magnetic';
import { RollText } from './RollText';
import { SplitText } from './SplitText';

interface HeroProps {
  introDone: boolean;
  onOpenProject: (project: ProjectItem) => void;
}

export function Hero({ introDone, onOpenProject }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!introDone) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Preparar todos os traços SVG de grafite da Hero para desenho ao vivo
        const drawPaths = heroRef.current?.querySelectorAll<SVGPathElement>(
          '.graffiti-draw-path, .graffiti-drip-path'
        );
        drawPaths?.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        const tl = gsap.timeline({
          defaults: { ease: 'power4.out' },
        });

        // 1. Cascata tipográfica moderna + colisão da tag street "REAL!"
        tl.fromTo(
          '.hero-char',
          { yPercent: 120, rotate: 3, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, duration: 0.78, stagger: 0.02 }
        )
          .fromTo(
            '.hero-graffiti-tag',
            { scale: 1.24, rotate: -10, opacity: 0, y: 18 },
            { scale: 1, rotate: -4, opacity: 1, y: 0, duration: 0.65, ease: 'power4.out' },
            '-=0.45'
          )
          // 2. Loop de spray pintando por trás do título (estilo RERISE)
          .to(
            '.hero-spray-bg .graffiti-draw-path',
            { strokeDashoffset: 0, duration: 1.05, ease: 'power3.inOut' },
            '-=0.58'
          )
          .to(
            '.hero-spray-bg .graffiti-drip-path',
            { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' },
            '-=0.28'
          )
          .fromTo(
            '.hero-side',
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: MOTION.durReveal, ease: MOTION.easeSmooth },
            '-=0.78'
          )
          // 3. Seta rabiscada à mão desenhando em direção ao Showreel
          .to(
            '.hero-arrow-mark .graffiti-draw-path',
            { strokeDashoffset: 0, duration: 0.6, stagger: 0.14, ease: 'power3.out' },
            '-=0.48'
          )
          .fromTo(
            '.showreel-frame',
            {
              clipPath: 'inset(10% 5% 0% 5% round 14px)',
              scale: 0.94,
              opacity: 0,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 14px)',
              scale: 1,
              opacity: 1,
              duration: 0.95,
              ease: 'power4.out',
            },
            '-=0.65'
          );

        // Multi-layer ScrollTrigger scrub (texto, spray de fundo e Showreel em camadas distintas)
        gsap.to('.hero-spray-bg', {
          yPercent: 18,
          rotate: 4,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });

        gsap.to('.hero-top', {
          yPercent: -10,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '55% top',
            scrub: 0.6,
          },
        });

        gsap.fromTo(
          '.showreel-frame',
          { clipPath: 'inset(0% 3% 0% 3% round 14px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 14px)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.showreel-stage',
              start: 'top 75%',
              end: 'top 20%',
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          '.showreel-poster',
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: '.showreel-frame',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );

        gsap.to('.showreel-overlay', {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.showreel-frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [introDone] }
  );

  return (
    <section
      ref={heroRef}
      className="section section--deep section--urban-grid hero"
      aria-labelledby="hero-title"
    >
      {/* Camada de spray dourado metálico do "V" oficial atrás da tipografia */}
      <div className="hero-spray-bg" aria-hidden="true">
        <SprayBrandV />
      </div>
      <div className="hero-spray-watermark" aria-hidden="true">
        VCR3ATOR
      </div>

      <div className="container hero-container">
        <div className="hero-top">
          <div className="hero-headline-block">
            <h1 className="hero-title hero-title--editorial" id="hero-title">
              <span className="hero-line">
                <SplitText text="CORTES QUE" mode="chars" itemClassName="hero-char" />
              </span>
              <span className="hero-line">
                <SplitText text="SEGURAM." mode="chars" itemClassName="hero-char" />
              </span>
              <span className="hero-line hero-line--collision">
                <SplitText text="RITMO" mode="chars" itemClassName="hero-char" />{' '}
                <span className="hero-graffiti-wrap">
                  <span className="hero-graffiti-ghost" aria-hidden="true">
                    REAL
                  </span>
                  <span className="hero-graffiti-tag">REAL!</span>
                </span>
              </span>
            </h1>
          </div>

          <div className="hero-side">
            <p className="hero-kicker">EDIÇÃO DE VÍDEO // MARCAS &amp; AGÊNCIAS</p>
            <p className="hero-lead">
              Comerciais, institucionais e verticais com corte preciso, ritmo urbano e acabamento de
              ilha — sem cara engessada, feitos para segurar atenção do primeiro ao último frame.
            </p>

            <div className="hero-actions">
              <Magnetic strength={0.22}>
                <a
                  className="btn btn-primary"
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="DM NO IG"
                >
                  <RollText>Chamar no Instagram</RollText>
                  <ArrowUpRightIcon />
                </a>
              </Magnetic>
              <a className="btn btn-secondary" href="#projetos" data-cursor="hover">
                <RollText>Ver projetos</RollText>
              </a>
            </div>

            <div className="hero-arrow-cue" aria-hidden="true">
              <span className="hero-arrow-caption">dá o play</span>
              <CurvedLoopArrow className="hero-arrow-mark" />
            </div>
          </div>
        </div>

        <div className="showreel-stage">
          <div className="showreel-frame">
            <button
              className="showreel-trigger"
              type="button"
              onClick={() => onOpenProject(SHOWREEL)}
              data-cursor="PLAY REEL"
              aria-label="Assistir Showreel completo"
            >
              <div className="showreel-poster" aria-hidden="true" />

              <div className="showreel-overlay">
                <div className="showreel-top">
                  <span className="showreel-label">{SHOWREEL.resultBadge}</span>
                </div>

                <div className="showreel-bottom">
                  <div>
                    <p className="showreel-caption">Seleção de comerciais, campanhas e motion</p>
                    <p className="showreel-sub">{SHOWREEL.scope}</p>
                  </div>

                  <span className="play-pill">
                    <PlayIcon />
                    <RollText>Assistir Showreel</RollText>
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
