/**
 * <nn-playground>: a tiny fully-connected network trained live in the browser, from scratch
 * (no ML library), on a 2-D toy dataset. The decision boundary is drawn as a Bayer dither
 * in the theme's two inks: safelight for class 0, cyan for class 1.
 */

type Point = { x: number; y: number; label: 0 | 1 };
type Dataset = 'circle' | 'xor' | 'spiral' | 'blobs';

const BAYER4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];

/* ---------- data ---------- */
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function makeData(kind: Dataset, n = 240, noise = 0.08, seed = 7): Point[] {
  const rand = mulberry32(seed);
  const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(2 * Math.PI * rand());
  const pts: Point[] = [];
  for (let i = 0; i < n; i++) {
    let x = 0, y = 0, label: 0 | 1 = 0;
    if (kind === 'circle') {
      label = (i % 2) as 0 | 1;
      const r = label ? rand() * 0.45 : 0.65 + rand() * 0.3;
      const a = rand() * Math.PI * 2;
      x = r * Math.cos(a); y = r * Math.sin(a);
    } else if (kind === 'xor') {
      x = rand() * 2 - 1; y = rand() * 2 - 1;
      if (Math.abs(x) < 0.08) x += Math.sign(x || 1) * 0.08;
      if (Math.abs(y) < 0.08) y += Math.sign(y || 1) * 0.08;
      label = (x * y > 0 ? 1 : 0);
    } else if (kind === 'spiral') {
      label = (i % 2) as 0 | 1;
      const t = (Math.floor(i / 2) / (n / 2)) * 3.2 + 0.25;
      const r = t / 3.6;
      const a = t * 2.1 + label * Math.PI;
      x = r * Math.cos(a); y = r * Math.sin(a);
    } else {
      label = (i % 2) as 0 | 1;
      const cx = label ? 0.45 : -0.45, cy = label ? 0.35 : -0.35;
      x = cx + gauss() * 0.22; y = cy + gauss() * 0.22;
    }
    x += gauss() * noise; y += gauss() * noise;
    pts.push({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)), label });
  }
  return pts;
}

/* ---------- the network ---------- */
class MLP {
  sizes: number[];
  W: Float64Array[] = [];
  b: Float64Array[] = [];
  private a: Float64Array[];
  private d: Float64Array[];
  private gW: Float64Array[];
  private gb: Float64Array[];

  constructor(sizes: number[], seed = 1) {
    this.sizes = sizes;
    const rand = mulberry32(seed);
    const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(2 * Math.PI * rand());
    for (let l = 1; l < sizes.length; l++) {
      const nIn = sizes[l - 1], nOut = sizes[l];
      const w = new Float64Array(nIn * nOut);
      for (let i = 0; i < w.length; i++) w[i] = gauss() * Math.sqrt(1 / nIn); // Xavier-style
      this.W.push(w);
      this.b.push(new Float64Array(nOut));
    }
    this.a = sizes.map((s) => new Float64Array(s));
    this.d = sizes.map((s) => new Float64Array(s));
    this.gW = this.W.map((w) => new Float64Array(w.length));
    this.gb = this.b.map((b) => new Float64Array(b.length));
  }

  /** Forward pass; hidden layers use tanh, the output a sigmoid. Returns P(class 1). */
  forward(x: number, y: number): number {
    const a = this.a;
    a[0][0] = x; a[0][1] = y;
    const L = this.W.length;
    for (let l = 0; l < L; l++) {
      const nIn = this.sizes[l], nOut = this.sizes[l + 1], w = this.W[l], b = this.b[l], prev = a[l], out = a[l + 1];
      for (let j = 0; j < nOut; j++) {
        let z = b[j];
        for (let i = 0; i < nIn; i++) z += w[j * nIn + i] * prev[i];
        out[j] = l === L - 1 ? 1 / (1 + Math.exp(-z)) : Math.tanh(z);
      }
    }
    return a[L][0];
  }

  /** One epoch of full-batch gradient descent on binary cross-entropy. Returns the mean loss. */
  train(data: Point[], lr: number): number {
    const L = this.W.length;
    this.gW.forEach((g) => g.fill(0));
    this.gb.forEach((g) => g.fill(0));
    let loss = 0;
    for (const p of data) {
      const out = this.forward(p.x, p.y);
      const o = Math.min(1 - 1e-7, Math.max(1e-7, out));
      loss += -(p.label * Math.log(o) + (1 - p.label) * Math.log(1 - o));
      // Output delta for sigmoid + BCE simplifies to (prediction − target).
      this.d[L][0] = out - p.label;
      for (let l = L - 1; l >= 0; l--) {
        const nIn = this.sizes[l], nOut = this.sizes[l + 1], w = this.W[l];
        const delta = this.d[l + 1], prev = this.a[l], gW = this.gW[l], gb = this.gb[l];
        for (let j = 0; j < nOut; j++) {
          gb[j] += delta[j];
          for (let i = 0; i < nIn; i++) gW[j * nIn + i] += delta[j] * prev[i];
        }
        if (l > 0) {
          const dPrev = this.d[l];
          for (let i = 0; i < nIn; i++) {
            let s = 0;
            for (let j = 0; j < nOut; j++) s += w[j * nIn + i] * delta[j];
            dPrev[i] = s * (1 - prev[i] * prev[i]); // tanh'
          }
        }
      }
    }
    const n = data.length;
    for (let l = 0; l < L; l++) {
      const w = this.W[l], gW = this.gW[l], b = this.b[l], gb = this.gb[l];
      for (let i = 0; i < w.length; i++) w[i] -= (lr * gW[i]) / n;
      for (let j = 0; j < b.length; j++) b[j] -= (lr * gb[j]) / n;
    }
    return loss / n;
  }

  accuracy(data: Point[]): number {
    let ok = 0;
    for (const p of data) if ((this.forward(p.x, p.y) > 0.5 ? 1 : 0) === p.label) ok++;
    return ok / data.length;
  }
}

/* ---------- the element ---------- */
function cssVar(el: Element, name: string, fallback: string) {
  return getComputedStyle(el).getPropertyValue(name).trim() || fallback;
}

class NNPlayground extends HTMLElement {
  private board!: HTMLCanvasElement;
  private chart!: HTMLCanvasElement;
  private stats!: HTMLElement;
  private playBtn!: HTMLButtonElement;
  private data: Point[] = [];
  private net!: MLP;
  private losses: number[] = [];
  private epoch = 0;
  private running = false;
  private visible = false;
  private raf = 0;
  private dataset: Dataset = 'circle';
  private layers = 2;
  private neurons = 6;
  private lr = 1;

  connectedCallback() {
    this.board = this.querySelector('[data-board]')!;
    this.chart = this.querySelector('[data-chart]')!;
    this.stats = this.querySelector('[data-stats]')!;
    this.playBtn = this.querySelector('[data-play]')!;

    this.querySelectorAll<HTMLButtonElement>('[data-dataset]').forEach((b) =>
      b.addEventListener('click', () => { this.dataset = b.dataset.dataset as Dataset; this.reset(); }));
    const bindRange = (attr: string, set: (v: number) => void, fmt = (v: number) => String(v)) => {
      const input = this.querySelector<HTMLInputElement>(`[${attr}]`)!;
      const out = this.querySelector<HTMLElement>(`[${attr}-out]`);
      const apply = () => { set(Number(input.value)); if (out) out.textContent = fmt(Number(input.value)); };
      input.addEventListener('input', () => { apply(); this.reset(); });
      apply();
    };
    bindRange('data-layers', (v) => (this.layers = v));
    bindRange('data-neurons', (v) => (this.neurons = v));
    bindRange('data-lr', (v) => (this.lr = [0.03, 0.1, 0.3, 1, 3][v]), (v) => String([0.03, 0.1, 0.3, 1, 3][v]));
    this.playBtn.addEventListener('click', () => (this.running ? this.pause() : this.play()));
    this.querySelector('[data-step]')!.addEventListener('click', () => { this.pause(); this.trainSteps(10); this.draw(); });
    this.querySelector('[data-reset]')!.addEventListener('click', () => this.reset());

    new IntersectionObserver((es) => {
      this.visible = es.some((e) => e.isIntersecting);
      if (this.visible && this.running) this.loop();
    }).observe(this);
    new MutationObserver(() => this.draw()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    this.reset();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) this.play();
  }

  private reset() {
    this.data = makeData(this.dataset);
    this.net = new MLP([2, ...Array(this.layers).fill(this.neurons), 1], 3);
    this.losses = [];
    this.epoch = 0;
    this.querySelectorAll<HTMLButtonElement>('[data-dataset]').forEach((b) =>
      b.setAttribute('aria-checked', String(b.dataset.dataset === this.dataset)));
    this.draw();
  }

  private play() { this.running = true; this.playBtn.textContent = 'Pause'; this.loop(); }
  private pause() { this.running = false; this.playBtn.textContent = 'Train'; cancelAnimationFrame(this.raf); }

  private loop = () => {
    cancelAnimationFrame(this.raf);
    if (!this.running || !this.visible) return;
    this.trainSteps(10);
    this.draw();
    if (this.epoch >= 8000) { this.pause(); return; }
    this.raf = requestAnimationFrame(this.loop);
  };

  private trainSteps(n: number) {
    for (let i = 0; i < n; i++) {
      const loss = this.net.train(this.data, this.lr);
      this.epoch++;
      if (this.epoch % 2 === 0) this.losses.push(loss);
    }
  }

  private draw() {
    const c = this.board, ctx = c.getContext('2d')!;
    const S = c.width, cells = 64, cs = S / cells;
    const ground = cssVar(c, '--surface-raised', '#faf8f3');
    const c0 = cssVar(c, '--safelight', '#c8361d'), c1 = cssVar(c, '--cyan', '#0b6b78'), ink = cssVar(c, '--ink', '#141413');
    ctx.fillStyle = ground; ctx.fillRect(0, 0, S, S);
    // Decision boundary as a dither: the more confident the network, the denser the dots.
    for (let gy = 0; gy < cells; gy++) for (let gx = 0; gx < cells; gx++) {
      const x = (gx + 0.5) / cells * 2 - 1, y = 1 - (gy + 0.5) / cells * 2;
      const p = this.net.forward(x, y);
      const conf = Math.abs(p - 0.5) * 2 * 0.62;
      if (conf > (BAYER4[gy & 3][gx & 3] + 0.5) / 16) {
        ctx.fillStyle = p > 0.5 ? c1 : c0;
        ctx.fillRect(Math.floor(gx * cs), Math.floor(gy * cs), Math.ceil(cs), Math.ceil(cs));
      }
    }
    // Data points: filled squares in their class colour, outlined in ink.
    const r = Math.max(3, S / 90);
    ctx.lineWidth = Math.max(1, S / 300);
    for (const p of this.data) {
      const px = (p.x + 1) / 2 * S, py = (1 - p.y) / 2 * S;
      ctx.fillStyle = p.label ? c1 : c0; ctx.strokeStyle = ink;
      ctx.beginPath(); ctx.rect(px - r, py - r, r * 2, r * 2); ctx.fill(); ctx.stroke();
    }
    this.drawChart(ink, c0);
    const last = this.losses[this.losses.length - 1];
    const acc = this.net.accuracy(this.data);
    this.stats.textContent = `Epoch ${this.epoch} · loss ${last === undefined ? '—' : last.toFixed(3)} · accuracy ${(acc * 100).toFixed(0)}%`;
  }

  private drawChart(ink: string, accent: string) {
    const c = this.chart, ctx = c.getContext('2d')!, W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = cssVar(c, '--line', '#d6d1c6'); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, H - 0.5); ctx.lineTo(W, H - 0.5); ctx.stroke();
    const L = this.losses;
    if (L.length < 2) return;
    const max = Math.max(0.8, ...L.slice(0, 20));
    ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.beginPath();
    L.forEach((v, i) => {
      const x = (i / Math.max(1, L.length - 1)) * W, y = H - Math.min(1, v / max) * (H - 4) - 2;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.stroke();
    void ink;
  }
}

if (!customElements.get('nn-playground')) customElements.define('nn-playground', NNPlayground);
