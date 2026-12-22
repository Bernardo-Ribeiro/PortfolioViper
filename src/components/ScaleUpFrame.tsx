import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

function customBezierEase(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const a = 1.875;
  const u = -3.75;
  const o = 2.875;
  const f = 0.15;
  const h = 2.7;
  const g = -1.85;
  let d = t;
  for (let m = 0; m < 6; m++) {
    const p = ((o * d + u) * d + a) * d - t;
    const v = (3 * o * d + 2 * u) * d + a;
    if (Math.abs(v) < 1e-6) break;
    d -= p / v;
  }
  return ((g * d + h) * d + f) * d;
}

function spanEase(progress: number, start: number, end: number): number {
  return customBezierEase(Math.min(1, Math.max(0, (progress - start) / (end - start))));
}

export interface ScaleUpFrameProps {
  posterSrc?: string;
  videoSrc?: string;
  alt: string;
  intro: ReactNode;
  overlay?: ReactNode;
  /** Escala inicial do quadro compacto antes de crescer no scroll */
  from?: number;
  aspect?: number;
  inset?: string;
  radius?: number;
  /** Duração extra em alturas de tela (svh) para o efeito sticky */
  length?: number;
  className?: string;
  id?: string;
}

/**
 * Adaptação direta de `@reacthive/scale-up-frame` (`ScalePanel`):
 * Começa com o cabeçalho no topo e o vídeo em um quadro compacto abaixo;
 * conforme o usuário rola, o quadro cresce suavemente até preencher o palco (84svh)
 * mantendo o raio de borda compensado matematicamente sem distorcer cantos.
 */
export function ScaleUpFrame({
  posterSrc,
  videoSrc,
  alt,
  intro,
  overlay,
  from = 0.3,
  aspect = 16 / 9,
  inset = 'clamp(1.1rem, 2.8vw, 2.5rem)',
  radius = 12,
  length = 1.45,
  className = '',
  id,
}: ScaleUpFrameProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const fullBoxRef = useRef<HTMLDivElement>(null);
  const smallAnchorRef = useRef<HTMLDivElement>(null);
  const [deltaY, setDeltaY] = useState(0);
  const [effectiveFrom, setEffectiveFrom] = useState(from);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useLayoutEffect(() => {
    const measure = () => {
      const nextFrom = window.innerWidth < 640 ? Math.max(from, 0.56) : from;
      setEffectiveFrom(nextFrom);
      const fullRect = fullBoxRef.current?.getBoundingClientRect();
      const anchorRect = smallAnchorRef.current?.getBoundingClientRect();
      if (fullRect && anchorRect) {
        setDeltaY(anchorRect.top + anchorRect.height / 2 - (fullRect.top + fullRect.height / 2));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (sectionRef.current) ro.observe(sectionRef.current);
    return () => ro.disconnect();
  }, [from, effectiveFrom]);

  const expandProgress = useTransform(scrollYProgress, (p) =>
    reduceMotion ? 1 : spanEase(p, 0, 0.72)
  );
  const frameScale = useTransform(expandProgress, (w) => effectiveFrom + (1 - effectiveFrom) * w);
  const frameY = useTransform(expandProgress, (w) => (1 - w) * deltaY);
  const frameRadius = useTransform(frameScale, (s) => `${radius / Math.max(0.08, s)}px`);
  const mediaInnerScale = useTransform(expandProgress, (w) => 1.12 - 0.12 * w);
  const introY = useTransform(scrollYProgress, (p) =>
    reduceMotion ? '0svh' : `${-spanEase(p, 0, 0.5) * 18}svh`
  );
  const introOpacity = useTransform(scrollYProgress, (p) =>
    reduceMotion ? 1 : 1 - spanEase(p, 0.05, 0.42)
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      style={{ height: reduceMotion ? 'auto' : `${(length + 1) * 100}svh` }}
      className={`scale-up-section${className ? ` ${className}` : ''}`}
    >
      <div className="scale-up-sticky">
        <motion.div
          style={{ y: introY, opacity: introOpacity }}
          className="scale-up-intro-wrap"
        >
          {intro}
        </motion.div>

        <div
          ref={smallAnchorRef}
          aria-hidden="true"
          className="scale-up-small-anchor"
          style={{
            width: `calc((100vw - 2 * ${inset}) * ${effectiveFrom})`,
            aspectRatio: String(aspect),
          }}
        />

        <div className="scale-up-stage" style={{ paddingInline: inset }}>
          <div
            ref={fullBoxRef}
            className="scale-up-target-box"
            style={{
              aspectRatio: String(aspect),
              maxHeight: '82svh',
              maxWidth: `calc(82svh * ${aspect})`,
            }}
          >
            <motion.div
              style={
                reduceMotion
                  ? { borderRadius: `${radius}px` }
                  : { y: frameY, scale: frameScale, borderRadius: frameRadius }
              }
              className="scale-up-frame-shell"
            >
              {videoSrc ? (
                <motion.video
                  src={videoSrc}
                  poster={posterSrc}
                  aria-label={alt}
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{ scale: mediaInnerScale }}
                  className="scale-up-media"
                />
              ) : (
                posterSrc && (
                  <motion.img
                    src={posterSrc}
                    alt={alt}
                    draggable={false}
                    style={{ scale: mediaInnerScale }}
                    className="scale-up-media"
                  />
                )
              )}

              {overlay}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
