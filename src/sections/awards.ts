import { alsoTookPartIn, awards } from '../data/profile';
import { icon } from '../lib/icons';
import { esc, fmtYM } from '../lib/util';
import { openLightbox } from './lightbox';

export function renderAwards(el: HTMLElement) {
  const sorted = [...awards].sort((a, b) => b.date.localeCompare(a.date));
  el.innerHTML = `
    <div class="wrap">
      <header class="section__head">
        <h2 class="px-title">${icon('trophy', { size: 22, accent: '#e3b341' })} awards</h2>
        <p class="section__lede">Only the ones where I actually won something.</p>
      </header>
      <ol class="awards">
        ${sorted
          .map(
            (a) => `
          <li class="award">
            <div class="award__year">${a.date.slice(0, 4)}</div>
            <div class="award__body">
              <h3>${esc(a.title)}</h3>
              <p class="award__result">${icon('trophy', { size: 12, accent: '#e3b341' })} ${esc(a.result)}</p>
              <p class="award__meta">${esc(a.awarder)} · ${fmtYM(a.date)}</p>
              <p>${esc(a.summary)}</p>
            </div>
            ${a.cert ? `<button class="award__cert" data-cert="${esc(a.cert)}" data-cap="${esc(a.title)} — ${esc(a.result)}" aria-label="View certificate"><img src="${esc(a.cert)}" alt="" loading="lazy" /><span>certificate</span></button>` : ''}
          </li>`,
          )
          .join('')}
      </ol>
      ${alsoTookPartIn.length ? `<p class="awards__also">Also took part in: ${alsoTookPartIn.map(esc).join(' · ')}</p>` : ''}
    </div>`;
  el.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-cert]');
    if (b) openLightbox(b.dataset.cert!, b.dataset.cap ?? '');
  });
}
