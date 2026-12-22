import { useEffect, useRef, type ReactNode } from 'react';

function clamp(v: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, v));
}

const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
uniform vec2 uView;
uniform vec2 uCenter;
uniform vec2 uSize;
uniform float uBend;
uniform float uDist;
uniform float uReveal;
out vec2 vUv;
out float vBack;
void main() {
  vec2 p = uCenter + aPos * uSize + vec2(0.0, (1.0 - uReveal) * uSize.y * 0.22);
  float nx = p.x / (uView.x * 0.5);
  float g = exp(-pow(nx / 0.5, 2.0));
  float z = uBend * uDist * (0.2 * g - 0.1);
  float s = uDist / (uDist - z);
  gl_Position = vec4(p.x * s / (uView.x * 0.5), -p.y * s / (uView.y * 0.5), 0.0, 1.0);
  vUv = aPos + 0.5;
  vBack = clamp(-z / (uDist * 0.2), 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D uText;
uniform sampler2D uPhoto;
uniform vec2 uSize;
uniform vec4 uImg;
uniform float uRadius;
uniform float uPhotoAspect;
uniform float uPar;
uniform float uSplit;
uniform float uReveal;
in vec2 vUv;
in float vBack;
out vec4 o;

vec2 photoUv(vec2 local) {
  float rect = uImg.z / uImg.w;
  vec2 fit = rect > uPhotoAspect ? vec2(1.0, uPhotoAspect / rect) : vec2(rect / uPhotoAspect, 1.0);
  fit /= 1.32;
  return (local - 0.5) * fit + 0.5 + vec2(uPar * (1.0 - fit.x) * 0.5, 0.0);
}

void main() {
  float edge = 1.0 - uReveal * 1.12;
  float shown = smoothstep(edge - 0.06, edge + 0.06, vUv.y);
  if (shown <= 0.0) discard;
  vec2 split = vec2(uSplit, 0.0);

  vec4 tc = texture(uText, vUv);
  vec4 text = vec4(texture(uText, vUv + split).r, tc.g, texture(uText, vUv - split).b, tc.a);
  text.a = max(text.a, max(text.r, text.b));

  vec2 px = vUv * uSize;
  vec2 hs = uImg.zw * 0.5;
  vec2 q = abs(px - (uImg.xy + hs)) - hs + uRadius;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float inside = 1.0 - smoothstep(-0.75, 0.75, d);
  vec2 local = (px - uImg.xy) / uImg.zw;
  vec2 puv = photoUv(local);
  vec3 photo = vec3(
    texture(uPhoto, puv + split * 1.4).r,
    texture(uPhoto, puv).g,
    texture(uPhoto, puv - split * 1.4).b
  );

  vec4 col = vec4(photo, 1.0) * inside + text * (1.0 - inside);
  col.rgb *= 1.0 - vBack * 0.32;
  o = col * shown;
}`;

export interface ArcGalleryItem {
  id: string;
  image: string;
  title: string;
  caption?: string;
}

export interface ArcGalleryProps {
  items: ArcGalleryItem[];
  onSelectItem?: (index: number) => void;
  curve?: number;
  split?: number;
  parallax?: number;
  ratio?: number;
  accent?: string;
  ink?: string;
  titleWeight?: number;
  captionWeight?: number;
  cursor?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/**
 * Adaptação direta de `@reacthive/arc-gallery`:
 * Carrossel infinito em WebGL2 que infla em 3D no centro conforme a velocidade (`uBend`)
 * e separa os canais RGB em aberração cromática (`uSplit`), voltando a ficar plano e nítido ao parar.
 * Suporta arraste/arremesso com inércia, swipe horizontal de trackpad, botões de impulso e clique para abrir vídeo.
 */
export function ArcGallery({
  items,
  onSelectItem,
  curve = 1.05,
  split = 1,
  parallax = 1,
  ratio = 1.52,
  accent = '#f5d37a',
  ink = 'rgba(245, 245, 245, 0.68)',
  titleWeight = 700,
  captionWeight = 400,
  cursor,
  children,
  className = '',
}: ArcGalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef({ curve, split, parallax });
  const selectCbRef = useRef(onSelectItem);
  const nudgeRef = useRef<((delta: number) => void) | null>(null);

  useEffect(() => {
    paramsRef.current = { curve, split, parallax };
    selectCbRef.current = onSelectItem;
  });

  useEffect(() => {
    const host = stageRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || items.length === 0) return;

    const cursorEl = host.querySelector<HTMLElement>('[data-arc-cursor]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: true });
    if (!gl) return;

    const count = items.length;
    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);

    const cols = 48;
    const rows = 6;
    const verts: number[] = [];
    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        verts.push(c / cols - 0.5, r / rows - 0.5);
      }
    }
    const indices: number[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * (cols + 1) + c;
        indices.push(idx, idx + 1, idx + cols + 1, idx + 1, idx + cols + 2, idx + cols + 1);
      }
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uniforms = {
      view: u('uView'),
      center: u('uCenter'),
      size: u('uSize'),
      bend: u('uBend'),
      dist: u('uDist'),
      split: u('uSplit'),
      reveal: u('uReveal'),
      text: u('uText'),
      photo: u('uPhoto'),
      img: u('uImg'),
      radius: u('uRadius'),
      aspect: u('uPhotoAspect'),
      par: u('uPar'),
    };

    const images = items.map((item) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.decoding = 'async';
      im.src = item.image;
      return im;
    });

    const textTextures = items.map(() => gl.createTexture());
    const photoTextures = items.map(() => gl.createTexture());
    let disposed = false;

    const uploadPhoto = (idx: number) => {
      const im = images[idx];
      if (disposed || !im.complete || !im.naturalWidth) return;
      gl.bindTexture(gl.TEXTURE_2D, photoTextures[idx]);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    const fontFamily = getComputedStyle(host).fontFamily || 'MADE TOMMY, sans-serif';
    let viewW = 0;
    let viewH = 0;
    let dpr = 1;
    let metrics = { w: 0, h: 0, img: 0, top: 0, name: 0, cap: 0, wrap: 0 };
    let gap = 20;

    const paintText = (idx: number) => {
      if (disposed) return;
      const item = items[idx];
      const cw = Math.round(metrics.w * dpr);
      const ch = Math.round(metrics.h * dpr);
      if (!cw || !ch) return;

      const offscreen = document.createElement('canvas');
      offscreen.width = cw;
      offscreen.height = ch;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      const titlePx = metrics.name * dpr;
      ctx.font = `${titleWeight} ${titlePx}px ${fontFamily}`;
      ctx.fillStyle = accent;
      ctx.textBaseline = 'top';
      ctx.fillText(item.title, 0, 0);

      if (item.caption) {
        const capPx = metrics.cap * dpr;
        ctx.font = `${captionWeight} ${capPx}px ${fontFamily}`;
        ctx.fillStyle = ink;
        let line = '';
        let y = (metrics.top + metrics.img) * dpr + capPx * 1.05;
        for (const word of item.caption.split(' ')) {
          const candidate = line ? `${line} ${word}` : word;
          if (ctx.measureText(candidate).width > metrics.wrap * dpr && line) {
            ctx.fillText(line, 0, y);
            line = word;
            y += capPx * 1.35;
          } else {
            line = candidate;
          }
        }
        if (line) ctx.fillText(line, 0, y);
      }

      gl.bindTexture(gl.TEXTURE_2D, textTextures[idx]);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offscreen);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    const paintAllText = () => items.forEach((_, idx) => paintText(idx));

    const layout = () => {
      viewW = host.clientWidth;
      viewH = host.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);

      const isMobile = viewW < 640;
      const isTablet = !isMobile && viewW < 1024;
      const cardW = isMobile
        ? Math.min(viewW * 0.8, 360)
        : isTablet
          ? Math.min(viewW * 0.56, 500)
          : Math.min(viewW * 0.36, 540, (viewH * 0.68) / (0.044 * 1.6 + 1 / ratio + 0.033 * 5.15));
      const namePx = Math.max(cardW * 0.044, 15);
      const capPx = Math.max(cardW * 0.032, 13);
      const wrapW = isMobile ? cardW * 0.94 : cardW * 0.82;
      const topH = namePx * 1.65;
      const imgH = cardW / ratio;
      metrics = {
        w: cardW,
        h: topH + imgH + capPx * (1.1 + 1.35 * 2.8),
        img: imgH,
        top: topH,
        name: namePx,
        cap: capPx,
        wrap: wrapW,
      };
      gap = isMobile ? 14 : isTablet ? 18 : 24;
      paintAllText();
    };

    let rafId = 0;
    let lastTime = performance.now();
    let initializedPos = false;
    const trackSpring = { x: 0, v: 0 };
    const bendSpring = { x: 0, v: 0 };
    const drag = { off: 0, vel: 0, down: false, x: 0, t: 0, v: 0, moved: 0, id: -1 };
    let revealStart = performance.now();
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, inside: false };
    let hoveredIndex = -1;
    const drawnPanels: { x: number; i: number }[] = [];

    let running = false;
    let intersecting = true;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { curve: curCurve, split: curSplit, parallax: curPar } = paramsRef.current;
      const stepW = metrics.w + gap;
      if (!drag.down) {
        drag.off += drag.vel * dt;
        drag.vel *= Math.exp(-dt * 2.2);
      }

      const targetOff = drag.off;
      if (!initializedPos) {
        trackSpring.x = targetOff;
        initializedPos = true;
      }

      const subSteps = Math.ceil(dt / 0.008);
      for (let s = 0; s < subSteps; s++) {
        const sdt = dt / subSteps;
        trackSpring.v += (34 * (targetOff - trackSpring.x) - 2 * Math.sqrt(34) * 0.95 * trackSpring.v) * sdt;
        trackSpring.x += trackSpring.v * sdt;
        const bendTarget = reducedMotion ? 0 : Math.min(1.4, Math.abs(trackSpring.v) * 0.55) * curCurve;
        bendSpring.v += (28 * (bendTarget - bendSpring.x) - 2 * Math.sqrt(28) * 0.8 * bendSpring.v) * sdt;
        bendSpring.x += bendSpring.v * sdt;
      }

      const rgbSplit = reducedMotion ? 0 : clamp(trackSpring.v * 0.0022, -0.008, 0.008) * curSplit;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);

      gl.uniform2f(uniforms.view, viewW, viewH);
      gl.uniform2f(uniforms.size, metrics.w, metrics.h);
      gl.uniform1f(uniforms.bend, bendSpring.x);
      gl.uniform1f(uniforms.dist, Math.max(900, viewW * 1.1));
      gl.uniform1f(uniforms.split, rgbSplit);
      gl.uniform1i(uniforms.text, 0);
      gl.uniform1i(uniforms.photo, 1);
      gl.uniform4f(uniforms.img, 0, metrics.top, metrics.w, metrics.img);
      gl.uniform1f(uniforms.radius, 11);

      const centerY = viewH * 0.09;
      hoveredIndex = -1;
      drawnPanels.length = 0;
      let cursorAnimating = false;
      const elapsed = reducedMotion ? 99 : (performance.now() - revealStart) / 1000;
      const baseSlot = Math.floor(trackSpring.x);
      const spanSlots = Math.ceil((viewW / 2 + metrics.w) / Math.max(1, stepW)) + 1;

      for (let slot = baseSlot - spanSlots; slot <= baseSlot + spanSlots; slot++) {
        const itemIdx = ((slot % count) + count) % count;
        const cx = (slot - trackSpring.x) * stepW;
        if (Math.abs(cx) > viewW / 2 + metrics.w) continue;

        const rev = 1 - Math.pow(1 - clamp((elapsed - 0.12 - ((cx + viewW / 2) / viewW) * 0.45) / 1.05), 3);
        if (rev <= 0) continue;

        gl.uniform1f(uniforms.reveal, rev);
        gl.uniform1f(uniforms.par, reducedMotion ? 0 : clamp(cx / (viewW * 0.5), -1.4, 1.4) * curPar);
        gl.uniform1f(
          uniforms.aspect,
          images[itemIdx].naturalWidth
            ? images[itemIdx].naturalWidth / images[itemIdx].naturalHeight
            : ratio
        );

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, photoTextures[itemIdx]);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textTextures[itemIdx]);
        gl.uniform2f(uniforms.center, cx, centerY);
        drawnPanels.push({ x: cx, i: itemIdx });
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

        const imgTop = centerY - metrics.h / 2 + metrics.top;
        if (
          ptr.inside &&
          !drag.down &&
          Math.abs(ptr.tx - cx) < metrics.w / 2 &&
          ptr.ty > imgTop &&
          ptr.ty < imgTop + metrics.img
        ) {
          hoveredIndex = itemIdx;
        }
      }

      if (cursorEl) {
        const follow = 1 - Math.exp(-dt * 11);
        ptr.x += (ptr.tx - ptr.x) * follow;
        ptr.y += (ptr.ty - ptr.y) * follow;
        const targetScale = hoveredIndex >= 0 && !reducedMotion ? 1 : 0;
        if (
          Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y) > 0.3 ||
          Math.abs(targetScale - ptr.on) > 0.001
        ) {
          cursorAnimating = true;
        }
        ptr.on += (targetScale - ptr.on) * (1 - Math.exp(-dt * 10));
        cursorEl.style.transform = `translate3d(${(viewW / 2 + ptr.x).toFixed(1)}px, ${(
          viewH / 2 + ptr.y
        ).toFixed(1)}px, 0) translate(-50%, -50%) scale(${ptr.on.toFixed(3)})`;
      }

      canvas.style.cursor = drag.down ? 'grabbing' : hoveredIndex >= 0 ? 'pointer' : 'grab';

      const keepAlive =
        (Number.isFinite(elapsed) && elapsed < 2) ||
        Math.abs(targetOff - trackSpring.x) > 1e-4 ||
        Math.abs(trackSpring.v) > 0.001 ||
        bendSpring.x > 0.001 ||
        Math.abs(bendSpring.v) > 0.001 ||
        drag.down ||
        Math.abs(drag.vel) > 0.001 ||
        cursorAnimating;

      if (intersecting && keepAlive) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (!running && intersecting) {
        running = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    nudgeRef.current = (delta: number) => {
      drag.vel = 0;
      drag.off += delta;
      wake();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting;
        wake();
      },
      { rootMargin: '120px' }
    );
    io.observe(host);

    layout();

    const loadHandlers = images.map((im, idx) => {
      const fn = () => {
        uploadPhoto(idx);
        wake();
      };
      im.addEventListener('load', fn);
      return fn;
    });

    Promise.all([document.fonts.ready, ...images.map((im) => im.decode().catch(() => {}))]).then(
      () => {
        if (disposed) return;
        paintAllText();
        items.forEach((_, idx) => uploadPhoto(idx));
        revealStart = performance.now();
        wake();
      }
    );

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        layout();
        wake();
      }, 80);
    });
    ro.observe(host);
    wake();

    const onPointerMoveHover = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = host.getBoundingClientRect();
      ptr.tx = e.clientX - rect.left - rect.width / 2;
      ptr.ty = e.clientY - rect.top - rect.height / 2;
      if (!ptr.inside) {
        ptr.x = ptr.tx;
        ptr.y = ptr.ty;
      }
      ptr.inside = true;
      wake();
    };

    const onPointerLeave = () => {
      ptr.inside = false;
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion || e.button !== 0) return;
      if ((e.target as Element)?.closest('button, a')) return;
      drag.down = true;
      drag.id = e.pointerId;
      drag.x = e.clientX;
      drag.t = performance.now();
      drag.v = 0;
      drag.vel = 0;
      drag.moved = 0;
      wake();
    };

    const onPointerDrag = (e: PointerEvent) => {
      if (!drag.down || e.pointerId !== drag.id) return;
      const now = performance.now();
      const dx = e.clientX - drag.x;
      drag.moved += Math.abs(dx);
      if (drag.moved > 6 && !host.hasPointerCapture(e.pointerId)) {
        host.setPointerCapture(e.pointerId);
      }
      const stepW = Math.max(1, metrics.w + gap);
      drag.off -= dx / stepW;
      const instVel = -dx / stepW / Math.max(0.008, (now - drag.t) / 1000);
      drag.v += (instVel - drag.v) * 0.35;
      drag.x = e.clientX;
      drag.t = now;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!drag.down || e.pointerId !== drag.id) return;
      drag.down = false;
      drag.vel = clamp(drag.v, -6, 6);
      wake();
    };

    const onClickCanvas = (e: MouseEvent) => {
      if (drag.moved > 6) return;
      let hit = hoveredIndex;
      if (hit < 0) {
        const rect = host.getBoundingClientRect();
        const lx = e.clientX - rect.left - rect.width / 2;
        const ly = e.clientY - rect.top - rect.height / 2;
        const imgTop = viewH * 0.09 - metrics.h / 2 + metrics.top;
        const found = drawnPanels.find(
          (p) => Math.abs(lx - p.x) < metrics.w / 2 && ly > imgTop && ly < imgTop + metrics.img
        );
        if (found) hit = found.i;
      }
      if (hit >= 0) {
        selectCbRef.current?.(hit);
      }
    };

    // Swipe horizontal de trackpad (deltaX) controla direto; scroll vertical (deltaY) dá leve deriva sem prender a página
    const onWheel = (e: WheelEvent) => {
      if (reducedMotion) return;
      const mult = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? viewH : 1;
      const stepW = Math.max(1, metrics.w + gap);
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * mult;
        drag.vel = 0;
        drag.off += (delta / stepW) * 0.9;
        wake();
      } else {
        drag.off += ((e.deltaY * mult) / stepW) * 0.22;
        wake();
      }
    };

    host.addEventListener('wheel', onWheel, { passive: false });
    host.addEventListener('pointermove', onPointerMoveHover);
    host.addEventListener('pointerleave', onPointerLeave);
    host.addEventListener('pointerdown', onPointerDown);
    host.addEventListener('pointermove', onPointerDrag);
    host.addEventListener('pointerup', onPointerUp);
    host.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('click', onClickCanvas);

    return () => {
      disposed = true;
      nudgeRef.current = null;
      images.forEach((im, idx) => im.removeEventListener('load', loadHandlers[idx]));
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      host.removeEventListener('wheel', onWheel);
      host.removeEventListener('pointermove', onPointerMoveHover);
      host.removeEventListener('pointerleave', onPointerLeave);
      host.removeEventListener('pointerdown', onPointerDown);
      host.removeEventListener('pointermove', onPointerDrag);
      host.removeEventListener('pointerup', onPointerUp);
      host.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('click', onClickCanvas);
      textTextures.forEach((t) => gl.deleteTexture(t));
      photoTextures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [items, accent, ink, titleWeight, captionWeight, ratio]);

  return (
    <section className={`arc-gallery-section${className ? ` ${className}` : ''}`}>
      <div ref={stageRef} className="arc-gallery-stage">
        <div className="arc-gallery-header-slot">
          {children}
          <div className="arc-gallery-nav-controls" aria-label="Controles do carrossel">
            <button
              type="button"
              className="arc-nav-btn"
              onClick={() => nudgeRef.current?.(-1)}
              aria-label="Girar carrossel para a esquerda"
            >
              ←
            </button>
            <button
              type="button"
              className="arc-nav-btn"
              onClick={() => nudgeRef.current?.(1)}
              aria-label="Girar carrossel para a direita"
            >
              →
            </button>
          </div>
        </div>

        <canvas ref={canvasRef} className="arc-gallery-canvas" aria-hidden="true" />

        {cursor && (
          <div
            data-arc-cursor="true"
            aria-hidden="true"
            className="arc-gallery-cursor"
            style={{ transform: 'scale(0)' }}
          >
            {cursor}
          </div>
        )}

        {/* Lista acessível para teclado e leitores de tela */}
        <ul className="sr-only">
          {items.map((item, idx) => (
            <li key={item.id}>
              <button type="button" onClick={() => onSelectItem?.(idx)}>
                {item.title}. {item.caption ?? ''}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
