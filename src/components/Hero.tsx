import { useRef } from 'react';
import { SHOWREEL, SITE_CONFIG, type ProjectItem } from '../data/projects';
import { gsap, MOTION, useGSAP } from '../lib/gsap';
import { CurvedLoopArrow } from './GraffitiMarks';
import { ArrowUpRightIcon, PlayIcon } from './Icons';
import { Magnetic } from './Magnetic';
import { RollText } from './RollText';
import { ScaleUpFrame } from './ScaleUpFrame';
import { SplitText } from './SplitText';

interface HeroProps {
  introDone: boolean;
  onOpenProject: (project: ProjectItem) => void;
}

export function Hero({ introDone, onOpenProject }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!introDone) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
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

        tl.fromTo(
          '.hero-char',
          { yPercent: 120, rotate: 3, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, duration: 0.76, stagger: 0.018 }
        )
          .fromTo(
            '.hero-serif-phrase',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out' },
            '-=0.52'
          )
          .fromTo(
            '.hero-graffiti-tag',
            { scale: 1.24, rotate: -10, opacity: 0, y: 18 },
            { scale: 1, rotate: -4, opacity: 1, y: 0, duration: 0.65, ease: 'power4.out' },
            '-=0.5'
          )
          .fromTo(
            '.hero-side',
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: MOTION.durReveal, ease: MOTION.easeSmooth },
            '-=0.68'
          )
          .to(
            '.hero-arrow-mark .graffiti-draw-path',
            { strokeDashoffset: 0, duration: 0.6, stagger: 0.14, ease: 'power3.out' },
            '-=0.45'
          );
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [introDone] }
  );

  return (
    <div ref={heroRef} className="hero-journey-entry section--deep section--urban-grid">
      <section className="hero hero--compact" aria-labelledby="hero-title">
        <div className="hero-spray-watermark" aria-hidden="true">
          VIPER
        </div>

        <div className="container hero-container">
          <div className="hero-top">
            <div className="hero-headline-block">
              <p className="hero-editorial-eyebrow">
                <span className="serif-italic">Vcr3ator</span>
                <span className="eyebrow-divider">·</span>
                <span>EDIÇÃO DE VÍDEO</span>
              </p>

              <h1 className="hero-title hero-title--editorial" id="hero-title">
                <span className="hero-line">
                  <SplitText text="ESTÉTICA FINA," mode="chars" itemClassName="hero-char" />
                </span>
                <span className="hero-line hero-line--serif-mix">
                  <span className="hero-serif-phrase">escola de</span>{' '}
                  <SplitText text="RUA." mode="chars" itemClassName="hero-char" />
                </span>
                <span className="hero-line hero-line--collision">
                  <SplitText text="CORTE" mode="chars" itemClassName="hero-char" />{' '}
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
              <p className="hero-lead">
                Comerciais, clipes e filmes curtos para marcas e produtoras. Montagem guiada por
                música, imagem limpa e peso de rua.
              </p>

              <div className="hero-actions">
                <Magnetic strength={0.22}>
                  <a
                    className="btn btn-primary"
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <RollText>Chamar no Instagram</RollText>
                    <ArrowUpRightIcon />
                  </a>
                </Magnetic>
                <a className="btn btn-secondary" href="#viagem">
                  <RollText>Ver trabalhos</RollText>
                </a>
              </div>

              <div className="hero-arrow-cue" aria-hidden="true">
                <span className="hero-arrow-caption">dá o play</span>
                <CurvedLoopArrow className="hero-arrow-mark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScaleUpFrame
        id="showreel"
        posterSrc={SHOWREEL.thumbnailUrl}
        videoSrc={SHOWREEL.previewVideoUrl}
        alt={SHOWREEL.title}
        from={0.32}
        radius={14}
        length={1.35}
        intro={
          <div className="scale-up-header">
            <span className="scale-up-kicker">SHOWREEL 2026</span>
            <h2 className="scale-up-heading">
              Um minuto na <em className="serif-italic">ilha do Viper.</em>
            </h2>
          </div>
        }
        overlay={
          <button
            type="button"
            className="scale-up-hit-overlay"
            aria-label="Assistir Showreel 2026 com som"
            onClick={() => onOpenProject(SHOWREEL)}
          >
            <div className="showreel-overlay">
              <div className="showreel-top">
                <span className="showreel-label">{SHOWREEL.resultBadge}</span>
              </div>

              <div className="showreel-bottom">
                <div>
                  <p className="showreel-caption">
                    Moda, rua e <span className="serif-italic">narrativa</span>
                  </p>
                </div>

                <span className="play-pill">
                  <PlayIcon />
                  <RollText>Assistir com som</RollText>
                </span>
              </div>
            </div>
          </button>
        }
      />
    </div>
  );
}
