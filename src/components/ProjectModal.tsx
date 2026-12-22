import { useEffect, useRef } from 'react';
import { SITE_CONFIG, type ProjectItem } from '../data/projects';
import { gsap, MOTION } from '../lib/gsap';
import { ArrowUpRightIcon, CloseIcon } from './Icons';
import { ViperVideoPlayer } from './ViperVideoPlayer';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      triggerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;

      if (!dialog.open) {
        dialog.showModal();
      }

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reducedMotion) {
        gsap.fromTo(
          dialog,
          { opacity: 0, scale: 0.96, y: 12 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: MOTION.durFast,
            ease: MOTION.easeSmooth,
            overwrite: true,
          }
        );
      }
    } else if (dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
      triggerRef.current = null;
    }
  }, [project]);

  const activeVideoSrc = project?.fullVideoUrl || project?.previewVideoUrl || '';

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {project && (
        <div className="dialog-inner">
          <div className="dialog-header">
            <div>
              <h2 className="dialog-title" id="dialog-title">
                {project.title}
              </h2>
              <p className="dialog-client">
                {project.serifSubtitle ? (
                  <span className="serif-italic">{project.serifSubtitle}</span>
                ) : (
                  project.client
                )}
              </p>
            </div>

            <button
              className="dialog-close"
              type="button"
              onClick={onClose}
              aria-label="Fechar janela"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="dialog-player-wrap">
            {activeVideoSrc ? (
              <ViperVideoPlayer
                src={activeVideoSrc}
                poster={project.thumbnailUrl}
                title={project.title}
                autoPlay
                aspect={project.format}
              />
            ) : (
              <div className={`dialog-player${project.format === 'vertical' ? ' is-vertical' : ''}`}>
                <div className="dialog-video-fallback">
                  <p>
                    Adicione <code>fullVideoUrl</code> para o projeto <code>{project.id}</code> em{' '}
                    <code>src/data/projects.ts</code>.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="dialog-details">
            <dl className="dialog-meta-grid">
              <div className="meta-item">
                <dt>Cliente / Canal</dt>
                <dd>{project.client}</dd>
              </div>
              <div className="meta-item meta-item--highlight">
                <dt>Resultados</dt>
                <dd>{project.results}</dd>
              </div>
              <div className="meta-item">
                <dt>O que foi feito</dt>
                <dd>{project.scopeDetail}</dd>
              </div>
              <div className="meta-item">
                <dt>Softwares usados</dt>
                <dd>{project.software.join(', ')}</dd>
              </div>
            </dl>

            <div className="dialog-actions">
              <a
                className="btn btn-secondary"
                href={project.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Ver publicação original</span>
                <ArrowUpRightIcon />
              </a>

              <a
                className="btn btn-primary"
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Quero algo nessa linha</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
