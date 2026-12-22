import { useRef, useState } from 'react';
import {
  HORIZONTAL_PROJECTS,
  VERTICAL_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap';
import { MarkerCircle, MarkerScribble, MarkerStarburst } from './GraffitiMarks';
import { KineticMarquee } from './KineticMarquee';
import { ProjectCard } from './ProjectCard';
import { SplitText } from './SplitText';

type FilterValue = 'todos' | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'comercial', label: 'Comerciais' },
  { value: 'institucional', label: 'Institucionais' },
  { value: 'agencia', label: 'Agências' },
];

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('todos');
  const horizontalRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const verticalRef = useRef<HTMLElement>(null);
  const hasFilteredRef = useRef(false);

  const visibleHorizontal =
    activeFilter === 'todos'
      ? HORIZONTAL_PROJECTS
      : HORIZONTAL_PROJECTS.filter((item) => item.category === activeFilter);

  // Animações de entrada do cabeçalho da galeria 16:9
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scribble = horizontalRef.current?.querySelector<SVGPathElement>(
          '.section-scribble .graffiti-draw-path'
        );
        if (scribble) {
          const len = scribble.getTotalLength();
          gsap.set(scribble, { strokeDasharray: len, strokeDashoffset: len });
        }

        gsap.from('.h-title-word', {
          yPercent: 115,
          opacity: 0,
          duration: 0.78,
          stagger: 0.06,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: horizontalRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.to('.section-scribble .graffiti-draw-path', {
          strokeDashoffset: 0,
          duration: 0.78,
          delay: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: horizontalRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.to('.section-starburst', {
          rotate: 180,
          ease: 'none',
          scrollTrigger: {
            trigger: horizontalRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });

        gsap.from('.section-meta-reveal', {
          y: 22,
          opacity: 0,
          duration: MOTION.durReveal,
          stagger: 0.08,
          ease: MOTION.easeSmooth,
          scrollTrigger: {
            trigger: horizontalRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: horizontalRef }
  );

  // Scroll Horizontal Filmstrip com GSAP + ScrollTrigger (desktop >= 769px)
  // Mobile usa swipe nativo com scroll-snap sem travar a tela.
  useGSAP(
    () => {
      const section = horizontalRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      const progressBar = progressBarRef.current;
      if (!section || !viewport || !track || !progressBar) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
        const getScrollAmount = () => {
          const distance = track.scrollWidth - viewport.clientWidth;
          return distance > 0 ? -distance : 0;
        };

        // Se o filtro atual já couber inteiro na tela, não precisa fixar (pin)
        if (getScrollAmount() === 0) {
          gsap.set(track, { x: 0 });
          gsap.set(progressBar, { scaleX: 1 });
          ScrollTrigger.refresh();
          return;
        }

        gsap.set(progressBar, { scaleX: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.abs(getScrollAmount())}`,
            pin: true,
            scrub: 1, // Fluido e suave com inércia de câmera deslizando
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(track, {
          x: getScrollAmount,
          ease: 'none',
        }).to(
          progressBar,
          {
            scaleX: 1,
            ease: 'none',
          },
          0
        );
      });

      // Re-entrada suave ao alternar filtro de categoria
      if (hasFilteredRef.current) {
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            '.filmstrip-card-slot',
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.07,
              ease: 'power3.out',
              overwrite: true,
            }
          );
        });
      } else {
        hasFilteredRef.current = true;
      }

      // Garante que as seções abaixo (Marquee, 9:16, Sobre, CTA) recalculam posições após o pin
      ScrollTrigger.refresh();

      return () => mm.revert();
    },
    { scope: horizontalRef, dependencies: [activeFilter], revertOnUpdate: true }
  );

  // Verticais 9:16: círculo rabiscado desenhando em "9:16" + parallax oposto entre colunas
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const circle = verticalRef.current?.querySelector<SVGPathElement>(
          '.circled-badge-svg .graffiti-draw-path'
        );
        if (circle) {
          const len = circle.getTotalLength();
          gsap.set(circle, { strokeDasharray: len, strokeDashoffset: len });
        }

        gsap.from('.v-title-word', {
          yPercent: 115,
          opacity: 0,
          duration: 0.78,
          stagger: 0.06,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: verticalRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.to('.circled-badge-svg .graffiti-draw-path', {
          strokeDashoffset: 0,
          duration: 0.85,
          delay: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: verticalRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.section-meta-reveal', {
          y: 22,
          opacity: 0,
          duration: MOTION.durReveal,
          stagger: 0.08,
          ease: MOTION.easeSmooth,
          scrollTrigger: {
            trigger: verticalRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.fromTo(
          '.project-card',
          {
            clipPath: 'inset(14% 0% 0% 0% round 10px)',
            y: 52,
            opacity: 0,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 10px)',
            y: 0,
            opacity: 1,
            duration: 0.88,
            stagger: 0.11,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: '.projects-grid--vertical',
              start: 'top 82%',
              once: true,
            },
          }
        );
      });

      mm.add('(min-width: 1025px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.vertical-slot:nth-child(even)',
          { y: 42 },
          {
            y: -42,
            ease: 'none',
            scrollTrigger: {
              trigger: '.projects-grid--vertical',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );

        gsap.fromTo(
          '.vertical-slot:nth-child(odd)',
          { y: -22 },
          {
            y: 22,
            ease: 'none',
            scrollTrigger: {
              trigger: '.projects-grid--vertical',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: verticalRef }
  );

  const countFormatted = String(visibleHorizontal.length).padStart(2, '0');

  return (
    <>
      {/* 2. Projetos — Horizontais 16:9 com Scroll Horizontal Filmstrip (Bloco #222222) */}
      <section
        ref={horizontalRef}
        className="section section--primary projects-filmstrip"
        id="projetos"
        aria-labelledby="horizontais-title"
      >
        <div className="container">
          <div className="section-header filmstrip-header">
            <div className="section-heading">
              <div className="section-eyebrow-row section-meta-reveal">
                <p className="section-eyebrow">Formato 16:9</p>
                <MarkerStarburst className="section-starburst" />
              </div>
              <h2 className="section-title section-title--upper" id="horizontais-title">
                <SplitText
                  text="COMERCIAIS & INSTITUCIONAIS"
                  mode="words"
                  itemClassName="h-title-word"
                />
              </h2>
              <MarkerScribble className="section-scribble" />
            </div>

            <div className="filmstrip-controls section-meta-reveal">
              <div className="filter-bar" role="group" aria-label="Filtrar projetos horizontais">
                {FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.value;
                  return (
                    <button
                      key={filter.value}
                      className={`filter-btn${isActive ? ' is-active' : ''}`}
                      type="button"
                      data-cursor="hover"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(filter.value)}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>

              <div className="gallery-progress-wrap" aria-hidden="true">
                <span className="gallery-progress-hint">Role para deslizar ({countFormatted})</span>
                <div className="gallery-progress-track">
                  <div ref={progressBarRef} className="gallery-progress-bar" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={viewportRef} className="projects-filmstrip-viewport">
          <div ref={trackRef} className="projects-filmstrip-track">
            {visibleHorizontal.map((project) => (
              <div key={project.id} className="filmstrip-card-slot">
                <ProjectCard project={project} onSelect={onOpenProject} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faixa cinética editorial × grafite travada ao scroll */}
      <KineticMarquee />

      {/* 3. Projetos — Verticais 9:16 (Bloco #141414) */}
      <section
        ref={verticalRef}
        className="section section--deep section--urban-grid"
        id="verticais"
        aria-labelledby="verticais-title"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-heading">
              <div className="section-eyebrow-row section-meta-reveal">
                <span className="circled-word-wrap">
                  <span className="section-eyebrow">Formato 9:16</span>
                  <MarkerCircle className="circled-badge-svg" />
                </span>
              </div>
              <h2 className="section-title section-title--upper" id="verticais-title">
                <SplitText text="VERTICAIS & SOCIAL" mode="words" itemClassName="v-title-word" />
              </h2>
              <p className="section-subtitle section-meta-reveal">
                Cortes nativos para Reels, TikTok e anúncios com gancho imediato nos 3 primeiros
                segundos.
              </p>
            </div>
          </div>

          <div className="projects-grid projects-grid--vertical">
            {VERTICAL_PROJECTS.map((project) => (
              <div key={project.id} className="vertical-slot">
                <ProjectCard project={project} onSelect={onOpenProject} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
