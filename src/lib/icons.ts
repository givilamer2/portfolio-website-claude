import type { IconName } from '../data/profile';

/**
 * Hand-drawn 8×8 pixel icons. '#' = currentColor, 'a' = accent, '.' = empty.
 * Add your own by drawing a grid below.
 */
const ICONS: Record<IconName, string[]> = {
  mail: ['........', '########', '##....##', '#.#..#.#', '#..##..#', '#......#', '########', '........'],
  pad: ['........', '.######.', '##.###a#', '#...#a.a', '##.###a#', '########', '##....##', '........'],
  itch: ['.######.', '#a#a#a##', '########', '#......#', '#.#..#.#', '#......#', '#..##..#', '########'],
  shop: ['..####..', '.#aaaa#.', '########', '#aa##aa#', '#aa##aa#', '#aaaaaa#', '#aaaaaa#', '########'],
  box: ['..####..', '.#aaaa#.', '########', '#aa##aa#', '#aa##aa#', '#aaaaaa#', '#aaaaaa#', '########'],
  cv: ['.#####..', '.#...##.', '.#....#.', '.#.##.#.', '.#....#.', '.#.###..', '.#....#.', '.######.'],
  pin: ['..####..', '.##..##.', '.#.aa.#.', '.#.aa.#.', '.##..##.', '..#..#..', '...##...', '........'],
  trophy: ['##aaaa##', '#.aaaa.#', '.#aaaa#.', '..aaaa..', '...aa...', '...aa...', '..aaaa..', '.######.'],
  cap: ['........', '...##...', '.######.', '########', '.######.', '..####.a', '..####.a', '........'],
  rocket: ['......##', '.....###', '....##a#', '...####.', '#.####..', '.###....', 'a.#.....', 'aa......'],
  leaf: ['.....###', '...#####', '..##a###', '.##a####', '.#a####.', '.a####..', 'a.......', '........'],
  pan: ['..####..', '.#aaaa#.', '#aa##aa#', '#aa##aa#', '.#aaaa#.', '..####..', '.....##.', '......##'],
  code: ['........', '..#..#..', '.#..#.#.', '#..#...#', '.#.#..#.', '..#..#..', '........', '........'],
  plane: ['...#....', '...##...', '#..###..', '########', '#..###..', '...##...', '...#....', '........'],
  flag: ['#.......', '#aaaa...', '#aaaaaa.', '#aaaa...', '#.......', '#.......', '#.......', '........'],
  globe: ['..####..', '.#a##a#.', '#aa#aa##', '#a##a#a#', '##a#aa##', '#aa#a#a#', '.#aa#a#.', '..####..'],
};

export function icon(name: IconName, opts: { size?: number; accent?: string; cls?: string } = {}): string {
  const grid = ICONS[name] ?? ICONS.cv;
  const size = opts.size ?? 16;
  const accent = opts.accent ?? 'var(--accent, #e8433f)';
  const w = grid[0].length;
  const h = grid.length;
  let rects = '';
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = row[x];
      if (c === '.') continue;
      rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c === 'a' ? accent : 'currentColor'}"/>`;
    }
  });
  return `<svg class="px-icon ${opts.cls ?? ''}" width="${size}" height="${(size * h) / w}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
