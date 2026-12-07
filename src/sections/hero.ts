import { profile, games, shop } from '../data/profile';
import { icon } from '../lib/icons';
import { drawHero, drawThumb } from '../lib/pixelart';
import { esc } from '../lib/util';

export function renderHero(el: HTMLElement) {
  const [first, ...rest] = profile.name.split(' ');
  const last = rest.join(' ');

  const strip = [
    ...games.map((g, i) => ({ title: g.title, href: '#games', kind: 'thumb' as const, theme: g.thumb, seed: i + 1, image: g.image, sub: g.status })),
    { title: shop.name, href: '#shop', kind: 'img' as const, image: shop.products[0].img, sub: 'shop', theme: undefined, seed: 0 },
    { title: 'Places', href: '#travels', kind: 'map' as const, sub: 'travels', theme: undefined, seed: 0, image: undefined },
    { title: 'Journey', href: '#journey', kind: 'journey' as const, sub: 'timeline', theme: undefined, seed: 0, image: undefined },
  ];

  el.innerHTML = `
    <canvas class="hero__bg" aria-hidden="true"></canvas>
    <div class="hero__shade" aria-hidden="true"></div>

    <div class="hero__inner">
      <h1 class="hero__title" aria-label="${esc(profile.name)}">
        <span class="hero__first">${esc(first)}</span>
        <span class="hero__last">${esc(last)}</span>
      </h1>

      <div class="hero__card">
        <img class="hero__photo" src="${esc(profile.photo)}" alt="Photo of ${esc(first)}" width="96" height="96" />
        <p class="hero__lines">${profile.heroLines.map(esc).join('<br/>')}</p>
        <p class="hero__sub">${esc(profile.heroSub)}</p>
        <div class="hero__links">
          ${profile.links
            .map(
              (l) => `<a class="round-btn" href="${esc(l.url)}" ${l.url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} title="${esc(l.label)}" aria-label="${esc(l.label)}">${icon(l.icon, { size: 18, accent: '#ffd25a' })}</a>`,
            )
            .join('')}
        </div>
      </div>
    </div>

    <div class="hero__strip-wrap">
      <div class="hero__strip" tabindex="0" aria-label="Things I work on">
        ${strip
          .map(
            (s) => `
          <a class="strip-card" href="${s.href}">
            ${
              s.kind === 'thumb'
                ? s.image
                  ? `<img src="${esc(s.image)}" alt="" />`
                  : `<canvas data-theme="${s.theme}" data-seed="${s.seed}"></canvas>`
                : s.kind === 'img'
                  ? `<img src="${esc(s.image!)}" alt="" />`
                  : `<div class="strip-card__art strip-card__art--${s.kind}"></div>`
            }
            <span class="strip-card__title">${esc(s.title)}</span>
            <span class="strip-card__sub">${esc(s.sub)}</span>
          </a>`,
          )
          .join('')}
      </div>
      <button class="hero__next" aria-label="Scroll cards">›</button>
    </div>
  `;

  drawHero(el.querySelector<HTMLCanvasElement>('.hero__bg')!);
  el.querySelectorAll<HTMLCanvasElement>('.strip-card canvas').forEach((c) =>
    drawThumb(c, c.dataset.theme as never, Number(c.dataset.seed)),
  );

  const stripEl = el.querySelector<HTMLElement>('.hero__strip')!;
  el.querySelector('.hero__next')!.addEventListener('click', () => {
    const max = stripEl.scrollWidth - stripEl.clientWidth;
    stripEl.scrollTo({ left: stripEl.scrollLeft >= max - 4 ? 0 : stripEl.scrollLeft + 260, behavior: 'smooth' });
  });
}
