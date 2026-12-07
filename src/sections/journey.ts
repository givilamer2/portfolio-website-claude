import { awards, education, gapYears, projects, trips, work } from '../data/profile';
import { icon } from '../lib/icons';
import { esc, fmtRange, fmtYM, nowYM, ymToNum } from '../lib/util';
import { openLightbox } from './lightbox';

type Lane = 'work' | 'education' | 'projects' | 'travel' | 'awards';
type Ref = { type: 'work' | 'education' | 'project' | 'trip' | 'award'; id: string };

interface Item {
  key: string;
  lane: Lane;
  start: number;
  end: number;
  label: string;
  sub?: string;
  tag?: string;
  point?: string; // short text for point markers
  ongoing?: boolean;
  ref: Ref;
}

const LANES: { id: Lane; name: string; icon: Parameters<typeof icon>[0] }[] = [
  { id: 'work', name: 'Work', icon: 'box' },
  { id: 'education', name: 'Education', icon: 'cap' },
  { id: 'projects', name: 'Projects', icon: 'pad' },
  { id: 'travel', name: 'Travel', icon: 'plane' },
  { id: 'awards', name: 'Awards', icon: 'trophy' },
];

function buildItems(): Item[] {
  const items: Item[] = [];
  work.forEach((w) =>
    items.push({ key: `w-${w.id}`, lane: 'work', start: ymToNum(w.start), end: ymToNum(w.end), label: w.org, sub: w.tagline ? `${w.role} · ${w.tagline}` : w.role, tag: w.tag, ongoing: w.end === 'now', ref: { type: 'work', id: w.id } }),
  );
  education.forEach((e) =>
    items.push({ key: `e-${e.id}`, lane: 'education', start: ymToNum(e.start), end: ymToNum(e.end), label: e.short, sub: e.degree.split(' — ')[0], ongoing: e.end === 'now', ref: { type: 'education', id: e.id } }),
  );
  projects.forEach((p) =>
    items.push({ key: `p-${p.id}`, lane: 'projects', start: ymToNum(p.start), end: ymToNum(p.end) + 1 / 12, label: p.name.split(' — ')[0], tag: p.tag, ongoing: p.end === 'now', ref: { type: 'project', id: p.id } }),
  );
  trips.forEach((t) =>
    items.push({ key: `t-${t.id}`, lane: 'travel', start: ymToNum(t.start), end: ymToNum(t.start), label: t.title, point: t.short, ref: { type: 'trip', id: t.id } }),
  );
  awards.forEach((a) =>
    items.push({ key: `a-${a.id}`, lane: 'awards', start: ymToNum(a.date), end: ymToNum(a.date), label: a.title, point: '★', ref: { type: 'award', id: a.id } }),
  );
  return items;
}

const textW = (s: string, px = 13) => s.length * px * 0.56;

export function renderJourney(el: HTMLElement) {
  const items = buildItems();
  const t0 = Math.floor(Math.min(...items.map((i) => i.start))) - 0.15;
  const t1 = ymToNum(nowYM()) + 0.1;

  el.innerHTML = `
    <div class="wrap">
      <header class="section__head">
        <h2 class="px-title">${icon('flag', { size: 22 })} my journey so far</h2>
        <p class="section__lede">School, work, side projects, trips and the odd award on one line. Click anything for details — trips jump to the map.</p>
      </header>
      <div class="journey">
        <div class="journey__scroll">
          <div class="journey__track"></div>
        </div>
        <div class="journey__detail" aria-live="polite"></div>
      </div>
    </div>`;

  const track = el.querySelector<HTMLElement>('.journey__track')!;
  const detail = el.querySelector<HTMLElement>('.journey__detail')!;
  let selected = 'w-qualitybuilds';

  const layout = () => {
    const compact = track.parentElement!.clientWidth < 640;
    const laneLabelW = compact ? 50 : 128;
    track.classList.toggle('is-compact', compact);
    const W = Math.max(track.parentElement!.clientWidth, 980) - laneLabelW - 12;
    const x = (t: number) => ((t - t0) / (t1 - t0)) * W;

    const years: number[] = [];
    const nowX = x(ymToNum(nowYM()));
    for (let y = Math.ceil(t0); y <= Math.floor(t1); y++) if (x(y) < nowX - 36) years.push(y);

    let lanesHtml = '';
    for (const lane of LANES) {
      const laneItems = items.filter((i) => i.lane === lane.id).sort((a, b) => a.start - b.start);
      const rows: number[] = []; // right edge per row
      const rowsLeftPad = new Map<string, number>();
      const placed = laneItems.map((it) => {
        const x0 = x(it.start);
        let w: number, extent: number, inside = true, flip = false;
        if (it.point) {
          w = 24;
          extent = 28;
        } else {
          w = Math.max(x(it.end) - x0, 14);
          const labelW = Math.max(textW(it.label, 14), it.sub ? textW(it.sub, 12) : 0);
          inside = w >= 84; // long enough to hold (possibly truncated) text
          flip = !inside && x0 + w + labelW + 12 > W; // no room on the right → put label on the left
          extent = inside || flip ? w : w + 8 + labelW;
          if (flip) rowsLeftPad.set(it.key, labelW + 12);
        }
        const left = it.point ? x0 - w / 2 : x0;
        const padL = rowsLeftPad.get(it.key) ?? 0;
        let row = rows.findIndex((r) => r <= left - padL - 4);
        if (row === -1) {
          rows.push(0);
          row = rows.length - 1;
        }
        rows[row] = left + extent;
        return { it, left, w, inside, flip, row };
      });
      const rowH = lane.id === 'travel' || lane.id === 'awards' ? 34 : 52;
      const h = Math.max(1, rows.length) * rowH + 16;

      lanesHtml += `
        <div class="lane lane--${lane.id}" style="height:${h}px">
          <div class="lane__label"><span class="lane__icon">${icon(lane.icon, { size: 16, accent: '#fff' })}</span><span class="lane__name">${lane.name}</span></div>
          <div class="lane__body">
            ${placed
              .map(({ it, left, w, inside, flip, row }) => {
                const top = 8 + row * rowH;
                const sel = it.key === selected ? ' is-selected' : '';
                if (it.point) {
                  return `<button class="mark mark--${lane.id}${sel}" data-key="${it.key}" style="left:${left}px;top:${top}px" title="${esc(it.label)} · ${esc(fmtYM(itemDate(it)))}">${esc(it.point)}</button>`;
                }
                return `<button class="bar bar--${lane.id}${inside ? '' : flip ? ' bar--outside bar--flip' : ' bar--outside'}${it.ongoing ? ' bar--ongoing' : ''}${sel}" data-key="${it.key}" style="left:${left}px;top:${top}px;width:${w}px">
                  <span class="bar__text">
                    ${it.tag && inside ? `<span class="bar__tag">${esc(it.tag)}</span>` : ''}
                    <span class="bar__label">${esc(it.label)}</span>
                    ${it.sub ? `<span class="bar__sub">${esc(it.sub)}</span>` : ''}
                  </span>
                </button>`;
              })
              .join('')}
          </div>
        </div>`;
    }

    const gx0 = x(ymToNum(gapYears.start));
    const gx1 = x(ymToNum(gapYears.end));

    track.style.width = `${W + laneLabelW}px`;
    track.style.setProperty('--label-w', `${laneLabelW}px`);
    track.innerHTML = `
      <div class="axis">
        ${years.map((y) => `<span class="axis__year" style="left:${x(y)}px">${y}</span>`).join('')}
        <span class="axis__now" style="left:${x(ymToNum(nowYM()))}px">Now</span>
      </div>
      <div class="lanes">
        <div class="lanes__grid">
          ${years.map((y) => `<span style="left:${x(y)}px"></span>`).join('')}
          <div class="gap-band" style="left:${gx0}px;width:${gx1 - gx0}px"><span>${esc(gapYears.label)}</span></div>
          <div class="now-line" style="left:${x(ymToNum(nowYM()))}px"></div>
        </div>
        ${lanesHtml}
      </div>`;
  };

  const itemDate = (it: Item) => {
    const r = it.ref;
    if (r.type === 'trip') return trips.find((t) => t.id === r.id)!.start;
    if (r.type === 'award') return awards.find((a) => a.id === r.id)!.date;
    return '';
  };

  const showDetail = (key: string) => {
    const it = items.find((i) => i.key === key);
    if (!it) return;
    const r = it.ref;
    let h = '';
    if (r.type === 'work') {
      const w = work.find((x) => x.id === r.id)!;
      h = `<div class="detail__kicker">${fmtRange(w.start, w.end)} · ${esc(w.place.name)}</div>
        <h3>${esc(w.role)}, ${esc(w.org)}</h3>
        <p>${esc(w.summary)}</p>
        <ul>${w.highlights.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="detail__actions">
          <a class="btn btn--small" href="#shop">see the shop ↓</a>
          ${w.url ? `<a class="btn btn--small btn--ghost" href="${esc(w.url)}" target="_blank" rel="noopener">Shopee ↗</a>` : ''}
        </div>`;
    } else if (r.type === 'education') {
      const e = education.find((x) => x.id === r.id)!;
      h = `<div class="detail__kicker">${fmtRange(e.start, e.end)} · ${esc(e.place.name)}</div>
        <h3>${esc(e.school)}</h3>
        <p class="detail__strong">${esc(e.degree)}${e.area ? ` — ${esc(e.area)}` : ''}</p>
        ${e.score || e.expected ? `<p>${[e.score, e.expected].filter(Boolean).map(esc).join(' · ')}</p>` : ''}
        <ul>${e.notes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="detail__actions">
          <button class="btn btn--small" data-place="${e.place.lat},${e.place.lng}" data-name="${esc(e.place.name)}">show on map</button>
          ${e.url ? `<a class="btn btn--small btn--ghost" href="${esc(e.url)}" target="_blank" rel="noopener">programme ↗</a>` : ''}
        </div>`;
    } else if (r.type === 'project') {
      const p = projects.find((x) => x.id === r.id)!;
      h = `<div class="detail__kicker">${fmtRange(p.start, p.end)} · ${esc(p.tag)}</div>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.description)}</p>
        ${p.highlights ? `<ul>${p.highlights.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        <div class="detail__actions">
          ${p.id === 'gamedev' ? `<a class="btn btn--small" href="#games">see the games ↓</a>` : ''}
          ${p.url ? `<a class="btn btn--small btn--ghost" href="${esc(p.url)}" target="_blank" rel="noopener">play on itch.io ↗</a>` : ''}
        </div>`;
    } else if (r.type === 'trip') {
      const t = trips.find((x) => x.id === r.id)!;
      h = `<div class="detail__kicker">${fmtYM(t.start)} · ${t.stops.map((s) => esc(s.name)).join(' → ')}</div>
        <h3>${esc(t.title)}</h3>
        ${t.code ? `<p class="detail__code">${esc(t.code)}</p>` : ''}
        <p>${esc(t.description)}</p>
        <div class="detail__actions"><button class="btn btn--small" data-trip="${t.id}">show on map ↓</button></div>`;
    } else {
      const a = awards.find((x) => x.id === r.id)!;
      h = `<div class="detail__kicker">${fmtYM(a.date)} · ${esc(a.awarder)}</div>
        <h3>${esc(a.title)}</h3>
        <p class="detail__strong detail__win">${esc(a.result)}</p>
        <p>${esc(a.summary)}</p>
        ${a.cert ? `<div class="detail__actions"><button class="btn btn--small" data-cert="${esc(a.cert)}" data-cap="${esc(a.title)}">view certificate</button></div>` : ''}`;
    }
    detail.innerHTML = `<div class="detail detail--${it.lane}">${h}</div>`;
  };

  const select = (key: string, jump = false) => {
    selected = key;
    track.querySelectorAll('.is-selected').forEach((n) => n.classList.remove('is-selected'));
    track.querySelector(`[data-key="${key}"]`)?.classList.add('is-selected');
    showDetail(key);
    const it = items.find((i) => i.key === key);
    if (jump && it?.ref.type === 'trip') goToTrip(it.ref.id);
  };

  const goToTrip = (id: string) => {
    window.dispatchEvent(new CustomEvent('select-trip', { detail: id }));
    document.getElementById('travels')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  track.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-key]');
    if (b) select(b.dataset.key!);
  });
  detail.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const trip = t.closest<HTMLElement>('[data-trip]');
    if (trip) goToTrip(trip.dataset.trip!);
    const place = t.closest<HTMLElement>('[data-place]');
    if (place) {
      const [lat, lng] = place.dataset.place!.split(',').map(Number);
      window.dispatchEvent(new CustomEvent('show-place', { detail: { lat, lng, name: place.dataset.name } }));
      document.getElementById('travels')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const cert = t.closest<HTMLElement>('[data-cert]');
    if (cert) openLightbox(cert.dataset.cert!, cert.dataset.cap ?? '');
  });

  layout();
  select(selected);
  // start scrolled to the right (recent stuff) on small screens
  const scroller = el.querySelector<HTMLElement>('.journey__scroll')!;
  scroller.scrollLeft = scroller.scrollWidth;

  let raf = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      layout();
      track.querySelector(`[data-key="${selected}"]`)?.classList.add('is-selected');
    });
  }).observe(scroller);
}
