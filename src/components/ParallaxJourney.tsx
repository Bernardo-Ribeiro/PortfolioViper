import { useRef, type CSSProperties } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  HORIZONTAL_PROJECTS,
  JOURNEY_CHAPTERS,
  type JourneyChapter,
  type ProjectItem,
} from '../data/projects';
import { ArrowUpRightIcon } from './Icons';
import { RollText } from './RollText';
import { ViperVideoPlayer } from './ViperVideoPlayer';

interface ChapterRowProps {
  chapter: JourneyChapter;
  project: ProjectItem;
  onOpenProject: (project: ProjectItem) => void;
}

function ParallaxChapterRow({ chapter, project, onOpenProject }: ChapterRowProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const rowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'center start'],
  });

  const mediaOpacity = useTransform(scrollYProgress, [0, 0.55], [0, 1]);
  const mediaClip = useTransform(
    scrollYProgress,
    [0, 0.58],
    chapter.reverse
      ? ['inset(0 0% 0 100% round 14px)', 'inset(0 0% 0 0% round 14px)']
      : ['inset(0 100% 0 0% round 14px)', 'inset(0 0% 0 0% round 14px)']
  );
  const copyY = useTransform(scrollYProgress, [0, 1], [48, -32]);
  const descY = useTransform(scrollYProgress, [0, 1], [64, -18]);
  const romanY = useTransform(scrollYProgress, [0, 1], [90, -90]);

  const themeVars = {
    '--chapter-accent': chapter.accentColor,
    '--chapter-soft': chapter.accentSoft,
  } as CSSProperties;

  const videoSrc = project.fullVideoUrl || project.previewVideoUrl || '';

  return (
    <article
      ref={rowRef}
      style={themeVars}
      className={`parallax-chapter${chapter.reverse ? ' parallax-chapter--reverse' : ''}`}
    >
      <div className="parallax-chapter-aura" aria-hidden="true" />

      <motion.span
        aria-hidden="true"
        className="parallax-chapter-roman"
        style={reduceMotion ? undefined : { y: romanY }}
      >
        {chapter.roman}
      </motion.span>

      <div className="container parallax-chapter-grid">
        <motion.div
          className="parallax-chapter-copy"
          style={reduceMotion ? undefined : { y: copyY }}
        >
          <div className="parallax-chapter-kicker-row">
            <span className="parallax-chapter-dot" aria-hidden="true" />
            <span className="parallax-chapter-kicker">{chapter.themeLabel}</span>
          </div>

          <h3 className="parallax-chapter-title">
            <span className="parallax-title-sans">{chapter.titleSans}</span>
            <span className="parallax-title-serif-row">
              <em className="parallax-title-serif">{chapter.titleSerif}</em>
              <span className="parallax-title-tag" aria-hidden="true">
                {chapter.graffitiTag}
              </span>
            </span>
          </h3>

          <motion.p
            className="parallax-chapter-desc"
            style={reduceMotion ? undefined : { y: descY }}
          >
            {chapter.description}
          </motion.p>

          <ul className="parallax-chapter-badges" aria-label="Foco deste corte">
            {chapter.badges.map((badge) => (
              <li key={badge} className="parallax-badge">
                {badge}
              </li>
            ))}
          </ul>

          <div className="parallax-chapter-actions">
            <button
              type="button"
              className="btn btn-secondary parallax-open-btn"
              onClick={() => onOpenProject(project)}
            >
              <RollText>{`Abrir ${project.title}`}</RollText>
              <ArrowUpRightIcon />
            </button>
          </div>
        </motion.div>

        <motion.div
          className="parallax-chapter-stage"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: mediaOpacity,
                  clipPath: mediaClip,
                }
          }
        >
          <div className="parallax-stage-frame">
            <div className="parallax-stage-topbar">
              <span className="parallax-stage-client">{project.client}</span>
              <span className="parallax-stage-result">{project.resultBadge}</span>
            </div>

            {videoSrc && (
              <ViperVideoPlayer
                src={videoSrc}
                poster={project.thumbnailUrl}
                title={project.title}
                loop
              />
            )}
          </div>
        </motion.div>
      </div>
    </article>
  );
}

interface ParallaxJourneyProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function ParallaxJourney({ onOpenProject }: ParallaxJourneyProps) {
  return (
    <section
      id="viagem"
      className="section section--primary parallax-journey-section"
      aria-labelledby="journey-heading"
    >
      <div className="container parallax-journey-intro">
        <p className="section-eyebrow">Estilos de corte</p>
        <h2 id="journey-heading" className="section-title section-title--upper">
          TRÊS CLIMAS,{' '}
          <span className="serif-italic-accent">a mesma mão.</span>
        </h2>
      </div>

      <div className="parallax-chapters-stack">
        {JOURNEY_CHAPTERS.map((chapter) => {
          const project =
            HORIZONTAL_PROJECTS.find((item) => item.id === chapter.projectId) ??
            HORIZONTAL_PROJECTS[0];
          return (
            <ParallaxChapterRow
              key={chapter.id}
              chapter={chapter}
              project={project}
              onOpenProject={onOpenProject}
            />
          );
        })}
      </div>
    </section>
  );
}
