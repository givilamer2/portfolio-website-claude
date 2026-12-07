/** Tiny helpers shared by the site and the CV. */

export const esc = (s: unknown): string =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function nowYM(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** 'YYYY-MM' → fractional year (e.g. 2021.58). 'now' → today. */
export function ymToNum(ym: string): number {
  const v = ym === 'now' ? nowYM() : ym;
  const [y, m] = v.split('-').map(Number);
  return y + ((m || 1) - 1) / 12;
}

export function fmtYM(ym: string, style: 'short' | 'numeric' = 'short'): string {
  if (ym === 'now') return 'Present';
  const [y, m] = ym.split('-');
  if (!m) return y;
  return style === 'numeric' ? `${m}/${y}` : `${MONTHS[Number(m) - 1]} ${y}`;
}

export function fmtRange(start: string, end?: string, style: 'short' | 'numeric' = 'short'): string {
  if (!end || end === start) return fmtYM(start, style);
  return `${fmtYM(start, style)} – ${fmtYM(end, style)}`;
}

export const html = (strings: TemplateStringsArray, ...vals: unknown[]): string =>
  strings.reduce((acc, s, i) => acc + s + (i < vals.length ? (Array.isArray(vals[i]) ? (vals[i] as unknown[]).join('') : String(vals[i] ?? '')) : ''), '');

/** Deterministic PRNG so the pixel art looks the same every load. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
