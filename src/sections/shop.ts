import { shop, work } from '../data/profile';
import { icon } from '../lib/icons';
import { esc, fmtYM } from '../lib/util';

const SHOW = 8;

export function renderShop(el: HTMLElement) {
  const qb = work.find((w) => w.id === 'qualitybuilds')!;
  const sorted = [...shop.products].sort((a, b) => b.sold - a.sold);
  const totalSold = sorted.reduce((n, p) => n + p.sold, 0);
  const rounded = Math.floor(totalSold / 500) * 500;

  const card = (p: (typeof sorted)[number], hidden: boolean) => `
    <article class="product${hidden ? ' is-extra' : ''}">
      <div class="product__img">
        <img src="${esc(p.img)}" alt="" loading="lazy" width="360" height="360" />
      </div>
      <div class="product__body">
        <h4 class="product__title">${esc(p.title)}</h4>
        <div class="product__price"><small>$</small>${p.price.toFixed(2)}</div>
        <div class="product__meta">
          <span class="product__rating">★ ${p.rating.toFixed(1)}</span>
          <span class="product__sold">${p.sold ? `${esc(p.soldLabel ?? p.sold)} sold` : 'new listing'}</span>
        </div>
      </div>
    </article>`;

  el.innerHTML = `
    <div class="wrap">
      <header class="section__head">
        <h2 class="px-title">${icon('box', { size: 22, accent: '#f0b86e' })} quality builds</h2>
        <p class="section__lede">My keyboard & PC peripherals shop on Shopee Singapore, running since ${fmtYM(shop.since)}.</p>
      </header>

      <div class="shop">
        <div class="shop__banner">
          <div class="shop__logo">
            <span class="shop__box">${icon('box', { size: 34, accent: '#f0b86e' })}</span>
            <span class="shop__name">QUALITY<br/>BUILDS</span>
          </div>
          <dl class="shop__stats">
            <div><dt>shop rating</dt><dd>★ ${shop.rating}</dd></div>
            <div><dt>since</dt><dd>${fmtYM(shop.since)}</dd></div>
            <div><dt>sold (listings below)</dt><dd>${rounded.toLocaleString('en')}+</dd></div>
            <div><dt>brands</dt><dd>${shop.brands.map(esc).join(' · ')}</dd></div>
          </dl>
        </div>

        <div class="shop__grid">
          <div class="shop__story">
            <p>${esc(qb.summary)}</p>
            <h4>What running it actually involves</h4>
            <ul>${qb.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
            <a class="btn" href="${esc(shop.url)}" target="_blank" rel="noopener">visit the shop ↗</a>
          </div>
          <div class="shop__products">
            <div class="products">
              ${sorted.map((p, i) => card(p, i >= SHOW)).join('')}
            </div>
            ${sorted.length > SHOW ? `<button class="btn btn--ghost shop__more" aria-expanded="false">show all ${sorted.length} listings</button>` : ''}
            <p class="shop__note">Images, prices and sales counts are taken from the store listings (prices in SGD).</p>
          </div>
        </div>
      </div>
    </div>`;

  const more = el.querySelector<HTMLButtonElement>('.shop__more');
  more?.addEventListener('click', () => {
    const open = el.querySelector('.products')!.classList.toggle('show-all');
    more.setAttribute('aria-expanded', String(open));
    more.textContent = open ? 'show fewer' : `show all ${sorted.length} listings`;
  });
}
