import { useRef } from 'react';
import {
  ARC_GALLERY_WORKS,
  HORIZONTAL_PROJECTS,
  VERTICAL_PROJECTS,
  type ProjectItem,
} from '../data/projects';
import { gsap, MOTION, useGSAP } from '../lib/gsap';
import { ArcGallery } from './ArcGallery';
import { MarkerCircle, MarkerScribble, MarkerStarburst } from './GraffitiMarks';
import { KineticMarquee } from './KineticMarquee';
import { ProjectCard } from './ProjectCard';
import { ReadingMorphCard } from './ReadingMorphCard';
import { SplitText } from './SplitText';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const morphSectionRef = useRef<HTMLElement>(null);
  const verticalRef = useRef<HTMLElement>(null);

  const featuredMorphProjects = HORIZONTAL_PROJECTS.slice(0, 3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scribble = morphSectionRef.current?.querySelector<SVGPathElement>(
          '.section-scribble .graffiti-draw-path'
        );
        if (scribble) {
          const len = scribble.getTotalLength();
          gsap.set(scribble, { strokeDasharray: len, strokeDashoffset: len });
        }

        gsap.from('.morph-title-word', {
          yPercent: 115,
          opacity: 0,
          duration: 0.78,
          stagger: 0.055,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: morphSectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        gsap.to('.section-scribble .graffiti-draw-path', {
          strokeDashoffset: 0,
          duration: 0.78,
          delay: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: morphSectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: morphSectionRef }
  );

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

  return (
    <>
      <div id="projetos" className="section--deep">
        <ArcGallery
          items={ARC_GALLERY_WORKS}
          onSelectItem={(idx) => {
            const entry = ARC_GALLERY_WORKS[idx];
            if (entry) onOpenProject(entry.project);
          }}
          curve={1.08}
          split={1.05}
          parallax={1}
          accent="#f5d37a"
          ink="rgba(245, 245, 245, 0.68)"
        >
          <div className="arc-heading-block">
            <p className="section-eyebrow">Arquivo 16:9</p>
            <h2 className="arc-heading-title">
              TRABALHOS.{' '}
              <span className="serif-italic-accent">Arraste para girar.</span>
            </h2>
          </div>
        </ArcGallery>
      </div>

      <section
        ref={morphSectionRef}
        className="section section--primary morph-dossier-section"
        aria-labelledby="dossies-title"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-heading">
              <div className="section-eyebrow-row">
                <p className="section-eyebrow">Bastidores</p>
                <MarkerStarburst className="section-starburst" />
              </div>
              <h2 className="section-title section-title--upper" id="dossies-title">
                <SplitText
                  text="POR DENTRO"
                  mode="words"
                  itemClassName="morph-title-word"
                />{' '}
                <span className="serif-italic-accent">do corte.</span>
              </h2>
              <MarkerScribble className="section-scribble" />
            </div>
          </div>

          <div className="morph-cards-grid">
            {featuredMorphProjects.map((project) => (
              <ReadingMorphCard
                key={project.id}
                title={project.title}
                author={project.serifSubtitle ?? project.client}
                synopsis={project.synopsis ?? project.scopeDetail}
                stats={
                  project.morphStats ?? [
                    { value: project.resultBadge, label: 'Alcance' },
                    { value: '4K', label: 'Master' },
                    { value: project.software[0] ?? 'Premiere', label: 'Ilha' },
                  ]
                }
                scenes={
                  project.scenes ?? [
                    {
                      src: project.thumbnailUrl ?? './assets/media/showreel.webp',
                      alt: project.title,
                    },
                  ]
                }
                actionLabel="Assistir corte"
                onAction={() => onOpenProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <KineticMarquee />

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
                  <span className="section-eyebrow">9:16</span>
                  <MarkerCircle className="circled-badge-svg" />
                </span>
              </div>
              <h2 className="section-title section-title--upper" id="verticais-title">
                <SplitText text="REELS & CAMPANHAS" mode="words" itemClassName="v-title-word" />
              </h2>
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
