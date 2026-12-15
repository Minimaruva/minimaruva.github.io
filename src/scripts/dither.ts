/**
 * <grain-dither>: draws an image (or a procedural stand-in scene) as a 1-bit Bayer
 * dither or a 45° halftone in the current theme's ink. Hover shows the original.
 *
 * Markup (rendered by DitherImage.astro):
 *   <grain-dither class="gr-dither" data-mode="bayer|halftone" data-cell="3" data-tone="ink"
 *                 data-scene="sun" data-src="/img.png" data-width="600" data-height="400" data-reveal>
 *     <div class="gr-dither__frame" style="aspect-ratio: 600 / 400">
 *       <img src="/img.png" alt="…">   (optional: shown until/unless the dither draws)
 *     </div>
 *   </grain-dither>
 */

type Scene = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21],
];

function hills(ctx: CanvasRenderingContext2D, w: number, h: number, base: number, color: string, amp: number, freq: number, phase: number) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 2) {
    const t = x / w;
    const y = h * base - Math.sin(t * freq * Math.PI + phase) * h * amp - Math.sin(t * freq * 2.7 * Math.PI + phase * 2) * h * amp * 0.4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
}

const SCENES: Record<string, Scene> = {
  sun(ctx, w, h) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2b3a55'); g.addColorStop(0.55, '#e0875a'); g.addColorStop(1, '#f6d29a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const sx = w * 0.62, sy = h * 0.56, sr = h * 0.2;
    const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
    sg.addColorStop(0, '#fff8e6'); sg.addColorStop(1, '#f7b46a');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    hills(ctx, w, h, 0.66, '#6a5560', 0.05, 2.1, 0.3);
    hills(ctx, w, h, 0.77, '#3a2e40', 0.06, 3.3, 1.7);
    hills(ctx, w, h, 0.9, '#16121a', 0.04, 5.1, 0.9);
  },
  sphere(ctx, w, h) {
    ctx.fillStyle = '#ece7dc'; ctx.fillRect(0, 0, w, h);
    const r = Math.min(w, h) * 0.34, cx = w * 0.5, cy = h * 0.47;
    const shx = cx + r * 0.4, shy = cy + r;
    const sh = ctx.createRadialGradient(shx, shy, 0, shx, shy, r * 1.2);
    sh.addColorStop(0, 'rgba(20,18,16,0.6)'); sh.addColorStop(1, 'rgba(20,18,16,0)');
    ctx.fillStyle = sh; ctx.fillRect(0, 0, w, h);
    const g = ctx.createRadialGradient(cx - r * 0.38, cy - r * 0.42, r * 0.04, cx, cy, r);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#d07a58'); g.addColorStop(1, '#2a1612');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  },
  rings(ctx, w, h) {
    const cx = w * 0.3, cy = h * 0.4, max = Math.hypot(w, h);
    const img = ctx.createImageData(w, h), d = img.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const r = Math.hypot(x - cx, y - cy) / max;
      const v = 0.5 + 0.5 * Math.cos(r * 38) * (1 - r);
      const i = (y * w + x) * 4;
      d[i] = 40 + v * 200; d[i + 1] = 60 + v * 170; d[i + 2] = 80 + v * 150; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  },
  board(ctx, w, h) {
    // A chessboard in perspective-free top view with a soft light: stand-in for the chess trainer.
    const n = 8, s = Math.min(w, h) * 0.8 / n, ox = (w - s * n) / 2, oy = (h - s * n) / 2;
    ctx.fillStyle = '#d9d2c3'; ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      ctx.fillStyle = (r + c) % 2 ? '#6b5a4a' : '#efe6d3';
      ctx.fillRect(ox + c * s, oy + r * s, s, s);
    }
    const g = ctx.createRadialGradient(w * 0.3, h * 0.2, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.7);
    g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // a few "pieces" as discs
    const pieces: [number, number, string][] = [[4, 4, '#1b1714'], [3, 3, '#f8f4ea'], [5, 2, '#1b1714'], [2, 5, '#f8f4ea'], [6, 6, '#1b1714']];
    for (const [c, r, col] of pieces) {
      ctx.fillStyle = col; ctx.beginPath();
      ctx.arc(ox + (c + 0.5) * s, oy + (r + 0.5) * s, s * 0.32, 0, Math.PI * 2); ctx.fill();
    }
  },
  grid(ctx, w, h) {
    // Network-ish stand-in: nodes and edges on a gradient.
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f1ece2'); g.addColorStop(1, '#8a8f99');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const cols = [0.18, 0.5, 0.82], rows = [[0.25, 0.5, 0.75], [0.2, 0.4, 0.6, 0.8], [0.4, 0.6]];
    ctx.strokeStyle = 'rgba(30,30,40,0.55)'; ctx.lineWidth = Math.max(1, w / 300);
    for (let i = 0; i < cols.length - 1; i++) for (const a of rows[i]) for (const b of rows[i + 1]) {
      ctx.beginPath(); ctx.moveTo(cols[i] * w, a * h); ctx.lineTo(cols[i + 1] * w, b * h); ctx.stroke();
    }
    cols.forEach((x, i) => rows[i].forEach((y) => {
      ctx.fillStyle = '#20202a'; ctx.beginPath(); ctx.arc(x * w, y * h, h * 0.055, 0, Math.PI * 2); ctx.fill();
    }));
  },
};

function cssVar(el: Element, name: string, fallback: string) {
  return getComputedStyle(el).getPropertyValue(name).trim() || fallback;
}

function hexLum(hex: string): number | null {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
  if (!m) return null;
  let s = m[1];
  if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  const c = [0, 2, 4].map((i) => {
    const v = parseInt(s.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function develop(out: HTMLCanvasElement, src: HTMLCanvasElement, mode: string, cell: number, toneVar: string, contrast: number) {
  const W = src.width, H = src.height;
  out.width = W; out.height = H;
  const ctx = out.getContext('2d')!;
  const ink = cssVar(out, toneVar, '#141413');
  const ground = cssVar(out, '--surface-raised', '#faf8f3');
  // In a dark theme the ink is lighter than the ground: draw where the image is light, so it stays a positive.
  const li = hexLum(ink), lg = hexLum(ground);
  const negative = li !== null && lg !== null && li > lg;

  const step = mode === 'halftone' ? Math.max(1, Math.round(cell / 2)) : cell;
  const sw = Math.max(1, Math.ceil(W / step)), sh = Math.max(1, Math.ceil(H / step));
  const sample = document.createElement('canvas');
  sample.width = sw; sample.height = sh;
  const sctx = sample.getContext('2d', { willReadFrequently: true })!;
  sctx.imageSmoothingEnabled = true;
  sctx.imageSmoothingQuality = 'high';
  sctx.drawImage(src, 0, 0, sw, sh);
  const data = sctx.getImageData(0, 0, sw, sh).data; // throws for a cross-origin image without CORS

  const dark = (x: number, y: number) => {
    const sx = Math.max(0, Math.min(sw - 1, Math.floor(x / step)));
    const sy = Math.max(0, Math.min(sh - 1, Math.floor(y / step)));
    const i = (sy * sw + sx) * 4;
    let l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    l = Math.max(0, Math.min(1, (l - 0.5) * contrast + 0.5));
    return negative ? l : 1 - l;
  };

  ctx.fillStyle = ground; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = ink;

  if (mode === 'halftone') {
    const p = cell, a = Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a);
    const R = Math.ceil(Math.hypot(W, H) / p / 2) + 1, cx = W / 2, cy = H / 2;
    for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) {
      const x = cx + (i * ca - j * sa) * p, y = cy + (i * sa + j * ca) * p;
      if (x < -p || y < -p || x > W + p || y > H + p) continue;
      const r = Math.sqrt(dark(x, y)) * p * 0.71; // dot area tracks darkness
      if (r < 0.4) continue;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    for (let y = 0, row = 0; y < H; y += cell, row++) for (let x = 0, col = 0; x < W; x += cell, col++) {
      const t = (BAYER[row & 7][col & 7] + 0.5) / 64;
      if (dark(x + cell / 2, y + cell / 2) > t) ctx.fillRect(x, y, cell, cell);
    }
  }
}

const live = new Set<GrainDither>();
let themeObserver: MutationObserver | null = null;
function watchTheme() {
  if (themeObserver) return;
  themeObserver = new MutationObserver(() => live.forEach((el) => el.redraw()));
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}

class GrainDither extends HTMLElement {
  private src?: HTMLCanvasElement;
  private out?: HTMLCanvasElement;
  private ready = false;
  private io?: IntersectionObserver;

  connectedCallback() {
    live.add(this);
    watchTheme();
    this.io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { this.io?.disconnect(); this.load(); }
    }, { rootMargin: '200px' });
    this.io.observe(this);
  }
  disconnectedCallback() { live.delete(this); this.io?.disconnect(); }

  private load() {
    const frame = this.querySelector<HTMLElement>('.gr-dither__frame');
    if (!frame) return;
    const w = Number(this.dataset.width || 600), h = Number(this.dataset.height || 400);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const src = document.createElement('canvas');
    src.className = 'gr-dither__src'; src.setAttribute('aria-hidden', 'true');
    src.width = Math.round(w * dpr); src.height = Math.round(h * dpr);
    const out = document.createElement('canvas');
    out.className = 'gr-dither__out'; out.setAttribute('aria-hidden', 'true');
    this.src = src; this.out = out;
    const ctx = src.getContext('2d')!;

    const done = () => {
      frame.append(src, out);
      this.ready = true;
      this.redraw();
    };
    const scene = () => { (SCENES[this.dataset.scene || 'sun'] || SCENES.sun)(ctx, src.width, src.height); done(); };

    const url = this.dataset.src;
    if (!url) return scene();
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      const s = Math.max(src.width / img.naturalWidth, src.height / img.naturalHeight);
      const iw = img.naturalWidth * s, ih = img.naturalHeight * s;
      ctx.drawImage(img, (src.width - iw) / 2, (src.height - ih) / 2, iw, ih);
      done();
    };
    img.onerror = () => { /* keep the plain <img> fallback */ };
    img.src = url;
  }

  redraw() {
    if (!this.ready || !this.src || !this.out) return;
    const mode = this.dataset.mode === 'halftone' ? 'halftone' : 'bayer';
    const cell = Number(this.dataset.cell || (mode === 'halftone' ? 8 : 3));
    const dpr = this.src.width / Number(this.dataset.width || 600);
    try {
      develop(this.out, this.src, mode, Math.max(1, Math.round(cell * dpr)), '--' + (this.dataset.tone || 'ink'), Number(this.dataset.contrast || 1.15));
      this.out.style.display = '';
      this.querySelector('img')?.setAttribute('hidden', '');
    } catch {
      this.out.style.display = 'none'; // tainted canvas: leave the plain image visible
    }
  }
}

if (!customElements.get('grain-dither')) customElements.define('grain-dither', GrainDither);
