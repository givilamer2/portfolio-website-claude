/**
 * Procedural pixel art — no image assets needed.
 *  - drawHero(): the animated landscape behind the hero
 *  - drawThumb(): little scenes for game cards
 */
import { rng, reducedMotion } from './util';

type Ctx = CanvasRenderingContext2D;

const px = (c: Ctx, x: number, y: number, col: string, w = 1, h = 1) => {
  c.fillStyle = col;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};

function disc(c: Ctx, cx: number, cy: number, r: number, col: string) {
  c.fillStyle = col;
  for (let dy = -r; dy <= r; dy++) {
    const span = Math.floor(Math.sqrt(r * r - dy * dy + r * 0.6));
    c.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2 + 1, 1);
  }
}

/** Vertical banded gradient with a checker-dither between bands. */
function bands(c: Ctx, x: number, y0: number, w: number, cols: string[], bandH: number) {
  cols.forEach((col, i) => {
    const y = y0 + i * bandH;
    c.fillStyle = col;
    c.fillRect(x, y, w, bandH);
    if (i > 0) {
      c.fillStyle = cols[i - 1];
      for (let xx = 0; xx < w; xx += 2) {
        c.fillRect(x + xx, y, 1, 1);
        c.fillRect(x + xx + 1, y + 1, 1, 1);
      }
    }
  });
}

function tree(c: Ctx, x: number, base: number, r: number, pal: string[], trunk = '#5a3a2e') {
  c.fillStyle = trunk;
  c.fillRect(x - 1, base - r - 2, 3, r + 3);
  disc(c, x, base - r * 2, r, pal[2]);
  disc(c, x - 1, base - r * 2 - 1, r - 1, pal[1]);
  disc(c, x - Math.ceil(r / 3), base - r * 2 - Math.ceil(r / 3), Math.max(1, Math.floor(r / 2)), pal[0]);
}

function pine(c: Ctx, x: number, base: number, h: number, col: string, snow?: string) {
  for (let i = 0; i < h; i++) {
    const w = Math.floor((i / h) * (h / 2.2)) + 1;
    c.fillStyle = col;
    c.fillRect(x - w, base - h + i, w * 2 + 1, 1);
    if (snow && i % 4 === 0) {
      c.fillStyle = snow;
      c.fillRect(x - w, base - h + i, w * 2 + 1, 1);
    }
  }
  c.fillStyle = '#4a2f26';
  c.fillRect(x, base, 1, 2);
}

/* ───────────────────────────── HERO ───────────────────────────── */

export function drawHero(canvas: HTMLCanvasElement) {
  const W = 320;
  const H = 180;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const R = rng(20210401);

  // static layer
  const base = document.createElement('canvas');
  base.width = W;
  base.height = H;
  const b = base.getContext('2d')!;

  bands(b, 0, 0, W, ['#25476a', '#2d5b7a', '#38708c', '#4a879d', '#5f9fb0', '#7db9c2', '#9dd0d2', '#bfe3dc'], 13);

  const horizon = 108;

  // far mountains (snowy — a nod to Manali)
  const far: number[] = [];
  for (let x = 0; x < W; x++) {
    far[x] = 70 + Math.sin(x * 0.021 + 1.3) * 16 + Math.sin(x * 0.057) * 7 + Math.sin(x * 0.13 + 2) * 2.5;
  }
  let peakX = 0;
  for (let x = 0; x < W; x++) {
    if (far[x] < far[peakX]) peakX = x;
    for (let y = Math.floor(far[x]); y < horizon; y++) {
      const depth = y - far[x];
      let col = '#7d9db3';
      if (depth < 5 && far[x] < 74) col = depth < 2 ? '#f2f7f8' : '#d6e6ec';
      else if (x % 7 < 3 && depth > 6) col = '#7395ab';
      px(b, x, y, col);
    }
  }
  // little red flag on the highest peak
  px(b, peakX, far[peakX] - 7, '#3a2238', 1, 7);
  px(b, peakX + 1, far[peakX] - 7, '#e8433f', 3, 2);
  px(b, peakX + 1, far[peakX] - 5, '#c22f2f', 2, 1);

  // mid mountains
  for (let x = 0; x < W; x++) {
    const h = 92 + Math.sin(x * 0.034 + 4) * 9 + Math.sin(x * 0.09 + 1) * 3;
    for (let y = Math.floor(h); y < horizon; y++) px(b, x, y, (x + y) % 9 === 0 ? '#5d8299' : '#56798f');
  }

  // sea
  bands(b, 0, horizon, W, ['#4f9fb3', '#4592a8', '#3b859c'], 6);

  // hills
  const hill = (yBase: number, amp: number, f: number, ph: number, cols: string[]) => {
    const tops: number[] = [];
    for (let x = 0; x < W; x++) {
      const t = yBase + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.7 + ph * 2) * (amp / 3);
      tops[x] = t;
      for (let y = Math.floor(t); y < H; y++) {
        const d = y - t;
        px(b, x, y, d < 1 ? cols[0] : d < 3 ? cols[1] : cols[2]);
      }
    }
    return tops;
  };
  const h1 = hill(128, 6, 0.028, 0.5, ['#a6d35a', '#7fb64a', '#5f9a40']);
  for (let i = 0; i < 16; i++) {
    const x = Math.floor(R() * W);
    tree(b, x, h1[x] + 2, 3 + Math.floor(R() * 3), ['#b4dd6a', '#7fb64a', '#4a8236']);
  }
  const h2 = hill(146, 5, 0.04, 2.2, ['#8cc152', '#5f9a40', '#457a34']);
  for (let i = 0; i < 9; i++) {
    const x = Math.floor(R() * W);
    tree(b, x, h2[x] + 3, 5 + Math.floor(R() * 4), ['#a6d35a', '#5f9a40', '#3a6a2e']);
  }
  // foreground plum ground + grass + flowers (DaFluffyPotato-ish)
  const h3 = hill(166, 3, 0.06, 1, ['#6e3b5a', '#4e2a45', '#3a2238']);
  for (let x = 0; x < W; x += 2) {
    if (R() < 0.6) px(b, x, h3[x] - 1 - Math.floor(R() * 2), '#7fb64a', 1, 2);
    if (R() < 0.06) {
      px(b, x, h3[x] - 3, '#e8433f');
      px(b, x, h3[x] - 2, '#5f9a40');
    }
  }

  // clouds
  const clouds = Array.from({ length: 7 }, () => ({
    x: R() * W,
    y: 10 + R() * 45,
    s: 0.6 + R() * 0.9,
    v: 0.04 + R() * 0.06,
    seed: Math.floor(R() * 1e6),
  }));
  const drawCloud = (cx: number, cy: number, s: number, seed: number) => {
    const r = rng(seed);
    const n = 4 + Math.floor(r() * 3);
    const puffs = Array.from({ length: n }, (_, i) => ({
      x: cx + (i - n / 2) * 6 * s,
      y: cy - r() * 4 * s,
      r: Math.max(2, Math.round((4 + r() * 4) * s)),
    }));
    puffs.forEach((p) => disc(ctx, p.x, p.y + 2, p.r, '#cfe6ea'));
    puffs.forEach((p) => disc(ctx, p.x, p.y, p.r, '#f6fbfb'));
  };

  // birds
  const birds = Array.from({ length: 3 }, (_, i) => ({ x: 40 + i * 70, y: 30 + i * 9, v: 0.18 + i * 0.05 }));

  // sea sparkles
  const sparkles = Array.from({ length: 24 }, () => ({ x: R() * W, y: horizon + 1 + Math.floor(R() * 16), w: 2 + Math.floor(R() * 5), p: R() * 6 }));

  let t = 0;
  const frame = () => {
    ctx.drawImage(base, 0, 0);
    // clouds drawn over sky but under mountains would need re-compositing; keep them high in the sky
    clouds.forEach((cl) => {
      const x = ((cl.x - t * cl.v) % (W + 60) + W + 60) % (W + 60) - 30;
      drawCloud(x, cl.y, cl.s, cl.seed);
    });
    birds.forEach((bd) => {
      const x = (bd.x + t * bd.v) % (W + 20) - 10;
      const flap = Math.floor(t / 6 + bd.x) % 2;
      ctx.fillStyle = '#2b3a4a';
      ctx.fillRect(Math.round(x), Math.round(bd.y), 1, 1);
      ctx.fillRect(Math.round(x) - 1, Math.round(bd.y) - flap, 1, 1);
      ctx.fillRect(Math.round(x) + 1, Math.round(bd.y) - flap, 1, 1);
    });
    sparkles.forEach((s) => {
      const on = Math.sin(t * 0.08 + s.p) > 0.3;
      if (on) px(ctx, (s.x + Math.sin(t * 0.02 + s.p) * 3) % W, s.y, '#bfe8ee', s.w, 1);
    });
    t++;
  };

  frame();
  if (reducedMotion()) return;
  let last = 0;
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  const loop = (ts: number) => {
    if (visible && ts - last > 66) {
      last = ts;
      frame();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ───────────────────────────── THUMBS ───────────────────────────── */

export type ThumbTheme = 'snow' | 'forest' | 'cave' | 'sea' | 'desert';

function dude(c: Ctx, x: number, y: number, body: string, hat?: string) {
  px(c, x, y, '#f2c9a0', 3, 3); // head
  px(c, x, y + 1, '#1d1d28'); // eye
  if (hat) px(c, x - 1, y - 1, hat, 5, 2);
  px(c, x - 1, y + 3, body, 5, 4);
  px(c, x, y + 7, '#2b2b3a', 1, 2);
  px(c, x + 2, y + 7, '#2b2b3a', 1, 2);
}

export function drawThumb(canvas: HTMLCanvasElement, theme: ThumbTheme, seed = 1) {
  const W = 96;
  const H = 54;
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d')!;
  const R = rng(seed * 7919);

  if (theme === 'snow') {
    bands(c, 0, 0, W, ['#8cc4e0', '#a5d4ea', '#bfe2f2', '#d8eef8'], 9);
    for (let x = 0; x < W; x++) {
      const t = 30 + Math.sin(x * 0.08) * 3;
      for (let y = Math.floor(t); y < H; y++) px(c, x, y, y - t < 1 ? '#ffffff' : (x + y) % 11 ? '#e6f2f8' : '#cfe4ef');
    }
    [8, 20, 72, 86].forEach((x, i) => pine(c, x, 32 + (i % 2), 14 + (i % 3) * 2, '#2f5f4a', '#f2f8fb'));
    dude(c, 26, 33, '#e8433f', '#b02a2a');
    dude(c, 64, 33, '#3c7fd0', '#2a5a9a');
    // snowballs mid-flight
    [[36, 34], [44, 32], [52, 33]].forEach(([x, y]) => px(c, x, y, '#ffffff', 2, 2));
    for (let i = 0; i < 30; i++) px(c, R() * W, R() * 30, '#ffffff');
  } else if (theme === 'forest') {
    bands(c, 0, 0, W, ['#5aa2b8', '#7db9c2', '#a3d2cf'], 10);
    for (let x = 0; x < W; x++) {
      const t = 36 + Math.sin(x * 0.07 + 1) * 3;
      for (let y = Math.floor(t); y < H; y++) px(c, x, y, y - t < 1 ? '#a6d35a' : y - t < 3 ? '#7fb64a' : '#4e2a45');
    }
    for (let i = 0; i < 6; i++) tree(c, 6 + i * 17 + R() * 6, 37, 4 + Math.floor(R() * 3), ['#b4dd6a', '#7fb64a', '#3a6a2e']);
    dude(c, 44, 27, '#7a4fbf', '#3a2238');
    // chest
    px(c, 62, 32, '#8a5a2b', 7, 5);
    px(c, 62, 33, '#e3b341', 7, 1);
    px(c, 65, 34, '#e3b341');
  } else if (theme === 'cave') {
    c.fillStyle = '#1e1426';
    c.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 6)
      for (let x = (y / 6) % 2 ? -5 : 0; x < W; x += 10) {
        px(c, x + 1, y + 1, R() < 0.5 ? '#2c1f38' : '#33243f', 8, 4);
      }
    px(c, 0, 40, '#3a2a48', W, 14);
    for (let x = 0; x < W; x += 4) px(c, x, 40, '#4e3a60', 3, 1);
    [18, 76].forEach((x) => {
      disc(c, x, 20, 7, 'rgba(255,170,60,0.12)');
      disc(c, x, 20, 4, 'rgba(255,170,60,0.18)');
      px(c, x, 21, '#6b4a2b', 1, 5);
      px(c, x - 1, 18, '#ffb347', 3, 3);
      px(c, x, 17, '#fff1a8');
    });
    dude(c, 44, 31, '#3c7fd0');
    // slime
    px(c, 60, 37, '#6fd36a', 6, 3);
    px(c, 61, 36, '#6fd36a', 4, 1);
    px(c, 61, 37, '#1d1d28');
    px(c, 64, 37, '#1d1d28');
  } else if (theme === 'sea') {
    bands(c, 0, 0, W, ['#5aa2b8', '#7db9c2', '#a3d2cf'], 8);
    bands(c, 0, 24, W, ['#4f9fb3', '#4592a8', '#3b859c', '#33758a'], 8);
    px(c, 30, 20, '#8a5a2b', 30, 4);
    px(c, 44, 6, '#e6dccb', 1, 14);
    px(c, 45, 7, '#f6f1e6', 9, 10);
  } else {
    bands(c, 0, 0, W, ['#f2b66d', '#f6c987', '#f9dca4'], 10);
    for (let x = 0; x < W; x++) {
      const t = 34 + Math.sin(x * 0.05) * 4;
      for (let y = Math.floor(t); y < H; y++) px(c, x, y, y - t < 1 ? '#f3d38e' : '#d9a85e');
    }
  }
}
