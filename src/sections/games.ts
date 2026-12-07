import { games } from '../data/profile';
import { icon } from '../lib/icons';
import { drawThumb } from '../lib/pixelart';
import { esc } from '../lib/util';

export function renderGames(el: HTMLElement) {
  el.innerHTML = `
    <div class="wrap">
      <header class="section__head">
        <h2 class="px-title">${icon('pad', { size: 22, accent: '#ffd25a' })} games</h2>
        <p class="section__lede">Small games I've made or am making. Most of them are works in progress — that's half the fun.</p>
      </header>
      <div class="games">
        ${games
          .map(
            (g, i) => `
          <article class="game">
            <div class="game__thumb">
              ${g.image ? `<img src="${esc(g.image)}" alt="Screenshot of ${esc(g.title)}" />` : `<canvas data-theme="${g.thumb}" data-seed="${i + 1}" aria-hidden="true"></canvas>`}
              <span class="game__title-art">${esc(g.title)}</span>
              <span class="game__status game__status--${g.status.replace(' ', '-')}">${esc(g.status)}</span>
            </div>
            <div class="game__body">
              <div class="game__meta">${esc(g.engine)} · ${esc(g.year)}</div>
              <h3>${esc(g.title)}</h3>
              <p>${esc(g.blurb)}</p>
              ${g.url ? `<a class="btn btn--small btn--light" href="${esc(g.url)}" target="_blank" rel="noopener">play on itch.io ↗</a>` : `<span class="game__soon">more when it's playable</span>`}
            </div>
          </article>`,
          )
          .join('')}
      </div>
    </div>`;
  el.querySelectorAll<HTMLCanvasElement>('canvas[data-theme]').forEach((c) => drawThumb(c, c.dataset.theme as never, Number(c.dataset.seed)));
}
