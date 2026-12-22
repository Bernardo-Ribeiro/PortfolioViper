import { useRef, useState } from 'react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [isFallbackPreview, setIsFallbackPreview] = useState(false);

  const startPreview = () => {
    const videoEl = videoRef.current;

    if (project.previewVideoUrl && videoEl) {
      if (!videoEl.src) {
        videoEl.src = project.previewVideoUrl;
      }
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
      setIsPreviewing(true);
      return;
    }

    setIsFallbackPreview(true);
  };

  const stopPreview = () => {
    setIsPreviewing(false);
    setIsFallbackPreview(false);

    const videoEl = videoRef.current;
    if (videoEl) {
      if (!videoEl.paused) {
        videoEl.pause();
      }
      if (videoEl.currentTime > 0) {
        videoEl.currentTime = 0;
      }
    }
  };

  const formatClass =
    project.format === 'vertical' ? 'project-card--vertical' : 'project-card--horizontal';

  return (
    <article
      className={[
        'project-card',
        formatClass,
        isPreviewing ? 'is-previewing' : '',
        isFallbackPreview ? 'is-preview-fallback' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          startPreview();
        }
      }}
      onPointerLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
    >
      <button
        className="project-card-trigger"
        type="button"
        data-cursor="VER PROJETO"
        onClick={() => onSelect(project)}
      >
        <div className="project-media">
          <div className="project-media-parallax">
            {project.thumbnailUrl ? (
              <img
                className="project-thumb"
                src={project.thumbnailUrl}
                alt={`${project.title} — ${project.client}`}
                loading="lazy"
              />
            ) : (
              <div className={`thumb-art ${project.thumbArtClass}`} aria-hidden="true" />
            )}
          </div>

          <video
            ref={videoRef}
            className="project-preview-video"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />

          <div className="preview-motion-layer" aria-hidden="true" />
          <div className="project-media-vignette" aria-hidden="true" />
          <span className="project-result-badge">{project.resultBadge}</span>
          <span className="project-accent-bar" aria-hidden="true" />
        </div>

        <div className="project-body">
          <span className="project-client">{project.client}</span>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-scope">{project.scope}</p>
        </div>
      </button>
    </article>
  );
}
