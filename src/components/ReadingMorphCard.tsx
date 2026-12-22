import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ProjectMorphStat, ProjectScene } from '../data/projects';

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothSeg(v: number, start: number, end: number): number {
  const m = clamp01((v - start) / (end - start));
  return m * m * (3 - 2 * m);
}

function springStep(
  pos: number,
  vel: number,
  target: number,
  omega: number,
  dt: number
): [number, number] {
  const d = pos - target;
  const c2 = vel + omega * d;
  const decay = Math.exp(-omega * dt);
  return [target + (d + c2 * dt) * decay, (c2 - omega * (d + c2 * dt)) * decay];
}

function ringOffset(index: number, current: number, count: number): number {
  return index + count * Math.round((current - index) / count) - current;
}

function leadCurve(t: number, power: number): number {
  return 1 - Math.pow(1 - clamp01(t), power);
}

function inkCut(y: number, h: number, cutY: number): [number, number] {
  const inside = Math.min(Math.max(cutY - y, 0), h);
  return [h - inside, inside];
}

interface BoxRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface MeasuredLayout {
  frame: [BoxRect, BoxRect];
  title: [BoxRect, BoxRect];
  author: [BoxRect, BoxRect];
  btn: [BoxRect, BoxRect];
  stats: [BoxRect, BoxRect][];
  dividers: BoxRect[];
  synopsis: BoxRect;
}

const CARD_RADIUS = 16;
const FRAME_INSET = 7;
const INNER_RADIUS = CARD_RADIUS - FRAME_INSET;
const MORPH_OMEGA = 6.2;

export interface ReadingMorphCardProps {
  title: string;
  author: string;
  synopsis: string;
  stats: ProjectMorphStat[];
  scenes: ProjectScene[];
  actionLabel?: string;
  onAction?: () => void;
  open?: boolean;
  width?: string;
  height?: string;
  className?: string;
}

/**
 * Adaptação direta de `@kedhareswer/reading-morph-card`:
 * Um único card com duas faces medidas por fantasmas invisíveis (`rmc-ghost-a` e `rmc-ghost-b`):
 * - Em repouso: pintura dark cinema full-bleed com título, pílula fosca e 4 métricas.
 * - No hover / foco / toque: o card vira um dossiê editorial claro (#f4f0e6), a arte recolhe
 *   para uma moldura com carrossel de frames, a tinta se inverte cirurgicamente na linha de corte
 *   (`inkCut`, sem crossfade nem pixels escalados) e o botão aciona o ViperVideoPlayer.
 */
export function ReadingMorphCard({
  title,
  author,
  synopsis,
  stats,
  scenes,
  actionLabel = 'Assistir Corte',
  onAction,
  open: controlledOpen,
  width = '100%',
  height = '510px',
  className = '',
}: ReadingMorphCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const ghostARef = useRef<HTMLDivElement>(null);
  const ghostBRef = useRef<HTMLDivElement>(null);

  const liveRefs = useRef<{
    frame: HTMLDivElement | null;
    scrim: HTMLDivElement | null;
    ctl: HTMLDivElement | null;
    title: HTMLDivElement | null;
    author: HTMLDivElement | null;
    btn: HTMLButtonElement | null;
    btnShadow: HTMLDivElement | null;
    glass: HTMLSpanElement | null;
    solid: HTMLSpanElement | null;
    labelL: HTMLSpanElement | null;
    labelD: HTMLSpanElement | null;
    syn: HTMLParagraphElement | null;
    slides: (HTMLImageElement | null)[];
    stats: (HTMLDivElement | null)[];
    dividers: (HTMLDivElement | null)[];
  }>({
    frame: null,
    scrim: null,
    ctl: null,
    title: null,
    author: null,
    btn: null,
    btnShadow: null,
    glass: null,
    solid: null,
    labelL: null,
    labelD: null,
    syn: null,
    slides: [],
    stats: [],
    dividers: [],
  });

  const measuredRef = useRef<MeasuredLayout | null>(null);
  const animRef = useRef({
    m: 0,
    mv: 0,
    s: 0,
    sv: 0,
    raf: 0,
    last: 0,
    reduced: false,
  });
  const targetRef = useRef({ m: 0, s: 0 });

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tappedOpen, setTappedOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const isOpen = controlledOpen ?? (hovered || focused || tappedOpen);
  const slideCount = Math.max(scenes.length, 1);
  const openStats = stats.filter((s) => !s.restOnly);

  const applyFrame = useCallback(() => {
    const layout = measuredRef.current;
    const live = liveRefs.current;
    const root = cardRef.current;
    if (!layout || !root) return;

    const { s: curSlide } = animRef.current;
    const L = smoothSeg(animRef.current.m, 0, 1);
    const frameT = leadCurve(L, 1.5);
    const textT = leadCurve(L, 2.4);
    const btnT = leadCurve(L, 3);

    const interpRect = (pair: [BoxRect, BoxRect], t: number): BoxRect => ({
      x: lerp(pair[0].x, pair[1].x, t),
      y: lerp(pair[0].y, pair[1].y, t),
      w: lerp(pair[0].w, pair[1].w, t),
      h: lerp(pair[0].h, pair[1].h, t),
    });

    const place = (el: HTMLElement, box: BoxRect) => {
      el.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
    };

    const applyInkCut = (el: HTMLElement, box: BoxRect, cutLine: number) => {
      const [clipBottomLight, clipTopDark] = inkCut(box.y, box.h, cutLine);
      const lightNode = el.children[0] as HTMLElement | undefined;
      const darkNode = el.children[1] as HTMLElement | undefined;
      if (lightNode) {
        lightNode.style.clipPath = `inset(0 -40px ${clipBottomLight}px -40px)`;
      }
      if (darkNode) {
        darkNode.style.clipPath = `inset(${clipTopDark}px -40px 0 -40px)`;
      }
    };

    const frameBox = interpRect(layout.frame, frameT);
    const cutLineY = frameBox.y + frameBox.h;

    if (live.frame) {
      place(live.frame, frameBox);
      live.frame.style.width = `${frameBox.w}px`;
      live.frame.style.height = `${frameBox.h}px`;
      live.frame.style.borderRadius = `${lerp(CARD_RADIUS + 1, INNER_RADIUS, frameT)}px`;
    }
    if (live.scrim) {
      live.scrim.style.opacity = String(1 - smoothSeg(L, 0, 0.5));
    }

    const ctlOpacity = smoothSeg(L, 0.9, 1);
    if (live.ctl) {
      live.ctl.style.opacity = String(ctlOpacity);
      live.ctl.style.pointerEvents = ctlOpacity > 0.6 ? 'auto' : 'none';
    }

    live.slides.forEach((img, idx) => {
      if (!img) return;
      const off = ringOffset(idx, curSlide, slideCount);
      const visible = Math.abs(off) < 0.999;
      img.style.transform = `translate3d(${visible ? off * frameBox.w : 2 * frameBox.w}px, 0, 0)`;
      img.style.visibility = visible ? 'visible' : 'hidden';
    });

    const titleBox = interpRect(layout.title, textT);
    if (live.title) {
      place(live.title, titleBox);
      live.title.style.width = `${titleBox.w + 2}px`;
      live.title.style.fontSize = `${lerp(22, 26, textT)}px`;
      applyInkCut(live.title, titleBox, cutLineY);
    }

    const authorBox = interpRect(layout.author, textT);
    if (live.author) {
      place(live.author, authorBox);
      if (authorBox.w > 0) {
        live.author.style.width = `${authorBox.w + 2}px`;
      }
      applyInkCut(live.author, authorBox, cutLineY);
    }

    const btnBox = interpRect(layout.btn, btnT);
    const [btnCutLight, btnCutDark] = inkCut(btnBox.y, btnBox.h, cutLineY);
    if (live.btn) {
      place(live.btn, btnBox);
      live.btn.style.width = `${btnBox.w}px`;
      live.btn.style.height = `${btnBox.h}px`;
    }
    if (live.btnShadow) {
      place(live.btnShadow, btnBox);
      live.btnShadow.style.width = `${btnBox.w}px`;
      live.btnShadow.style.height = `${btnBox.h}px`;
      live.btnShadow.style.opacity = String(btnCutDark / Math.max(btnBox.h, 1));
    }

    const glassClip = `inset(0 0 ${btnCutLight}px 0)`;
    const solidClip = `inset(${btnCutDark}px 0 0 0)`;
    if (live.glass) live.glass.style.clipPath = glassClip;
    if (live.labelL) live.labelL.style.clipPath = glassClip;
    if (live.solid) live.solid.style.clipPath = solidClip;
    if (live.labelD) live.labelD.style.clipPath = solidClip;

    layout.stats.forEach((pair, idx) => {
      const node = live.stats[idx];
      if (!node) return;
      const box = interpRect(pair, L);
      place(node, box);
      node.style.opacity = String(stats[idx]?.restOnly ? 1 - smoothSeg(L, 0, 0.25) : 1);
      applyInkCut(node, box, cutLineY);
    });

    layout.dividers.forEach((box, idx) => {
      const node = live.dividers[idx];
      if (!node) return;
      place(node, box);
      node.style.height = `${box.h}px`;
      node.style.opacity = String(1 - smoothSeg(L, 0, 0.2));
    });

    const synOpacity = smoothSeg(L, 0.82, 1);
    if (live.syn) {
      live.syn.style.transform = `translate3d(${layout.synopsis.x}px, ${
        layout.synopsis.y + (1 - synOpacity) * 8
      }px, 0)`;
      live.syn.style.width = `${layout.synopsis.w}px`;
      live.syn.style.opacity = String(synOpacity);
    }
  }, [slideCount, stats]);

  const measureGhosts = useCallback(() => {
    const root = cardRef.current;
    const gA = ghostARef.current;
    const gB = ghostBRef.current;
    if (!root || !gA || !gB) return;

    const rootRect = root.getBoundingClientRect();
    const relRect = (el: Element | null): BoxRect => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const r = el.getBoundingClientRect();
      return {
        x: r.left - rootRect.left,
        y: r.top - rootRect.top,
        w: r.width,
        h: r.height,
      };
    };

    const statsA = Array.from(gA.querySelectorAll('.rmc-gs')).map(relRect);
    const statsB = Array.from(gB.querySelectorAll('.rmc-gs')).map(relRect);
    let bIdx = 0;
    const statPairs: [BoxRect, BoxRect][] = statsA.map((boxA, idx) => {
      if (stats[idx]?.restOnly) {
        const prevB = statsB[Math.max(bIdx - 1, 0)] || boxA;
        const prevA = statsA[Math.max(idx - 1, 0)];
        return [
          boxA,
          { x: prevB.x + (boxA.x - prevA.x), y: prevB.y, w: boxA.w, h: boxA.h },
        ];
      }
      const boxB = statsB[bIdx++] || boxA;
      return [boxA, boxB];
    });

    const dividers = Array.from(gA.querySelectorAll('.rmc-gdiv')).map(relRect);

    measuredRef.current = {
      frame: [
        { x: -1, y: -1, w: rootRect.width + 2, h: rootRect.height + 2 },
        relRect(gB.querySelector('.rmc-gframe')),
      ],
      title: [relRect(gA.querySelector('.rmc-t')), relRect(gB.querySelector('.rmc-t'))],
      author: [relRect(gA.querySelector('.rmc-a')), relRect(gB.querySelector('.rmc-a'))],
      btn: [relRect(gA.querySelector('.rmc-gbtn')), relRect(gB.querySelector('.rmc-gbtn'))],
      stats: statPairs,
      dividers,
      synopsis: relRect(gB.querySelector('.rmc-syn')),
    };

    applyFrame();
  }, [applyFrame, stats]);

  const wakeSpring = useCallback(() => {
    const st = animRef.current;
    if (st.raf) return;
    st.last = 0;

    const tick = (now: number) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
      st.last = now;
      const tgt = targetRef.current;

      if (st.reduced) {
        st.m = tgt.m;
        st.mv = 0;
        st.s = tgt.s;
        st.sv = 0;
      } else {
        const [nm, nmv] = springStep(st.m, st.mv, tgt.m, MORPH_OMEGA, dt);
        st.m = nm;
        st.mv = nmv;
        const [ns, nsv] = springStep(st.s, st.sv, tgt.s, 7.5, dt);
        st.s = ns;
        st.sv = nsv;
      }

      const settled =
        Math.abs(st.m - tgt.m) < 0.0005 &&
        Math.abs(st.mv) < 0.005 &&
        Math.abs(st.s - tgt.s) < 0.0005 &&
        Math.abs(st.sv) < 0.005;

      if (settled) {
        st.m = tgt.m;
        st.mv = 0;
        st.s = tgt.s;
        st.sv = 0;
      }

      applyFrame();
      st.raf = settled ? 0 : requestAnimationFrame(tick);
    };

    st.raf = requestAnimationFrame(tick);
  }, [applyFrame]);

  useEffect(() => {
    targetRef.current.m = isOpen ? 1 : 0;
    wakeSpring();
  }, [isOpen, wakeSpring]);

  useEffect(() => {
    targetRef.current.s = slideIndex;
    wakeSpring();
  }, [slideIndex, wakeSpring]);

  useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      animRef.current.reduced = mq.matches;
    };
    onMq();
    mq.addEventListener('change', onMq);

    if (controlledOpen) {
      animRef.current.m = 1;
      targetRef.current.m = 1;
    }

    measureGhosts();
    const ro = new ResizeObserver(() => measureGhosts());
    if (cardRef.current) ro.observe(cardRef.current);

    let alive = true;
    const onFonts = () => {
      if (alive) measureGhosts();
    };
    document.fonts?.ready?.then(onFonts);

    const st = animRef.current;
    return () => {
      alive = false;
      ro.disconnect();
      mq.removeEventListener('change', onMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, [controlledOpen, measureGhosts]);

  useEffect(() => {
    if (!tappedOpen) return;
    const onDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setTappedOpen(false);
      }
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [tappedOpen]);

  const stepSlide = (delta: number) => setSlideIndex((prev) => prev + delta);
  const goToSlide = (targetIdx: number) =>
    setSlideIndex((prev) => {
      const cur = ((prev % slideCount) + slideCount) % slideCount;
      let diff = targetIdx - cur;
      if (diff > slideCount / 2) diff -= slideCount;
      if (diff < -slideCount / 2) diff += slideCount;
      return prev + diff;
    });

  const activeDot = ((slideIndex % slideCount) + slideCount) % slideCount;
  const live = liveRefs.current;

  const renderStat = (stat: ProjectMorphStat) => (
    <>
      <span className="rmc-sv">{stat.value}</span>
      <span className="rmc-sl">{stat.label}</span>
    </>
  );

  return (
    <div
      ref={cardRef}
      className={`rmc-card${className ? ` ${className}` : ''}`}
      style={{ width, height }}
      tabIndex={0}
      role="group"
      aria-roledescription="card de projeto"
      aria-label={`${title}, ${author}`}
      data-open={isOpen ? 'true' : 'false'}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHovered(false);
      }}
      onPointerUp={(e) => {
        if (e.pointerType !== 'mouse' && !(e.target as Element).closest('button')) {
          setTappedOpen((prev) => !prev);
        }
      }}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) setFocused(true);
      }}
      onBlur={(e) => {
        if (!cardRef.current?.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setFocused(false);
          setTappedOpen(false);
          return;
        }
        if (isOpen && e.key === 'ArrowRight') {
          e.preventDefault();
          stepSlide(1);
        } else if (isOpen && e.key === 'ArrowLeft') {
          e.preventDefault();
          stepSlide(-1);
        }
      }}
    >
      {/* Fantasma A: estado repouso (dark cinema full-bleed) */}
      <div ref={ghostARef} className="rmc-ghost rmc-ghost-a" aria-hidden="true">
        <div className="rmc-head">
          <div className="rmc-headtxt">
            <span className="rmc-t" style={{ fontSize: 22 }}>
              {title}
            </span>
            <span className="rmc-a">{author}</span>
          </div>
          <span className="rmc-gbtn">{actionLabel}</span>
        </div>
        <div className="rmc-gstats">
          {stats.map((st, idx) => (
            <div key={st.label} style={{ position: 'relative' }}>
              {idx > 0 && (
                <span
                  className="rmc-gdiv"
                  style={{ position: 'absolute', left: 0, top: 2, bottom: 2, width: 1 }}
                />
              )}
              <div className="rmc-gstat">
                <span className="rmc-gs">{renderStat(st)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fantasma B: estado expandido (editorial claro sofisticado) */}
      <div ref={ghostBRef} className="rmc-ghost rmc-ghost-b" aria-hidden="true">
        <div className="rmc-gframe" />
        <div className="rmc-body">
          <span className="rmc-t" style={{ fontSize: 26 }}>
            {title}
          </span>
          <span className="rmc-a">{author}</span>
          <p className="rmc-syn">{synopsis}</p>
          <div className="rmc-foot">
            <div className="rmc-gstats">
              {openStats.map((st) => (
                <div key={st.label} className="rmc-gstat">
                  <span className="rmc-gs">{renderStat(st)}</span>
                </div>
              ))}
            </div>
            <span className="rmc-gbtn">{actionLabel}</span>
          </div>
        </div>
      </div>

      {/* Palco real de cenas / frames */}
      <div
        className="rmc-frame"
        ref={(el) => {
          live.frame = el;
        }}
      >
        {scenes.map((scene, idx) => (
          <img
            key={`${scene.src}-${idx}`}
            ref={(el) => {
              live.slides[idx] = el;
            }}
            className="rmc-slide"
            src={scene.src}
            alt={idx === activeDot ? scene.alt : ''}
            aria-hidden={idx === activeDot ? undefined : true}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        ))}
        <div
          className="rmc-scrim"
          ref={(el) => {
            live.scrim = el;
          }}
        />
        <div
          className="rmc-ctl"
          ref={(el) => {
            live.ctl = el;
          }}
          style={{ opacity: 0 }}
        >
          <button
            type="button"
            className="rmc-arrow"
            style={{ left: 10 }}
            aria-label="Frame anterior"
            onClick={(e) => {
              e.stopPropagation();
              stepSlide(-1);
            }}
            onPointerUp={(e) => e.stopPropagation()}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M10 3.5 5.5 8l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="rmc-arrow"
            style={{ right: 10 }}
            aria-label="Próximo frame"
            onClick={(e) => {
              e.stopPropagation();
              stepSlide(1);
            }}
            onPointerUp={(e) => e.stopPropagation()}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M6 3.5 10.5 8 6 12.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="rmc-dots">
            {scenes.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className="rmc-dot"
                aria-label={`Ver frame ${idx + 1} de ${slideCount}`}
                aria-current={idx === activeDot ? 'true' : 'false'}
                onClick={(e) => {
                  e.stopPropagation();
                  goToSlide(idx);
                }}
                onPointerUp={(e) => e.stopPropagation()}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Camadas vivas com inversão cirúrgica de tinta (inkCut) */}
      <div
        className="rmc-live rmc-ink"
        ref={(el) => {
          live.title = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-t" style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-t" style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </span>
      </div>

      <div
        className="rmc-live rmc-ink"
        ref={(el) => {
          live.author = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-a" style={{ marginTop: 0 }}>
            {author}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-a" style={{ marginTop: 0 }}>
            {author}
          </span>
        </span>
      </div>

      <p
        className="rmc-live rmc-syn"
        ref={(el) => {
          live.syn = el;
        }}
        style={{ margin: 0, opacity: 0, zIndex: 1 }}
      >
        {synopsis}
      </p>

      {stats.map((st, idx) => (
        <div
          key={st.label}
          className="rmc-live rmc-ink"
          ref={(el) => {
            live.stats[idx] = el;
          }}
          style={{ zIndex: 2 }}
        >
          <span className="rmc-inkl">{renderStat(st)}</span>
          <span className="rmc-inkd" aria-hidden="true">
            {renderStat(st)}
          </span>
        </div>
      ))}

      {stats.slice(1).map((st, idx) => (
        <div
          key={`div-${st.label}`}
          className="rmc-live rmc-div"
          ref={(el) => {
            live.dividers[idx] = el;
          }}
          style={{ width: 1, zIndex: 2 }}
          aria-hidden="true"
        />
      ))}

      <div
        className="rmc-btnshadow"
        ref={(el) => {
          live.btnShadow = el;
        }}
        aria-hidden="true"
      />

      <button
        type="button"
        className="rmc-btn"
        ref={(el) => {
          live.btn = el;
        }}
        onClick={(e) => {
          e.stopPropagation();
          onAction?.();
        }}
        onPointerUp={(e) => e.stopPropagation()}
      >
        <span
          className="rmc-glass"
          ref={(el) => {
            live.glass = el;
          }}
        />
        <span
          className="rmc-solid"
          ref={(el) => {
            live.solid = el;
          }}
        />
        <span
          className="rmc-bl rmc-bl-l"
          ref={(el) => {
            live.labelL = el;
          }}
        >
          {actionLabel}
        </span>
        <span
          className="rmc-bl rmc-bl-d"
          ref={(el) => {
            live.labelD = el;
          }}
          aria-hidden="true"
        >
          {actionLabel}
        </span>
      </button>
    </div>
  );
}
