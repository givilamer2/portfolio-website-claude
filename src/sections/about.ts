import { interests, languages, profile, skills } from '../data/profile';
import { icon } from '../lib/icons';
import { esc } from '../lib/util';

const dots = (n: number) => `<span class="dots" aria-label="${n} of 5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;

export function renderAbout(el: HTMLElement) {
  el.innerHTML = `
    <div class="wrap">
      <header class="section__head">
        <h2 class="px-title">${icon('globe', { size: 22, accent: '#5f9a40' })} about</h2>
      </header>
      <div class="about">
        <div class="about__intro">
          <img class="about__photo" src="${esc(profile.photo)}" alt="${esc(profile.name)}" width="160" height="160" loading="lazy" />
          <div>${profile.about.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        </div>

        <div class="about__cols">
          <div>
            <h3 class="mini-title">skills</h3>
            <div class="skills">
              ${skills
                .map(
                  (s) => `
                <div class="skill">
                  <div class="skill__head"><span>${esc(s.name)}</span>${dots(s.level)}</div>
                  <div class="tags">${s.keywords.map((k) => `<span class="tag">${esc(k)}</span>`).join('')}</div>
                </div>`,
                )
                .join('')}
            </div>
            <h3 class="mini-title">languages</h3>
            <div class="langs">
              ${languages.map((l) => `<div class="lang"><span>${esc(l.language)}</span><span class="lang__lvl">${esc(l.fluency)}</span>${dots(l.level)}</div>`).join('')}
            </div>
          </div>
          <div>
            <h3 class="mini-title">outside of work</h3>
            <div class="interests">
              ${interests
                .map(
                  (i) => `
                <div class="interest">
                  <span class="interest__icon">${icon(i.icon, { size: 24 })}</span>
                  <div><h4>${esc(i.name)}</h4><p>${esc(i.text)}</p></div>
                </div>`,
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

export function renderFooter(el: HTMLElement) {
  el.innerHTML = `
    <div class="wrap footer__inner">
      <div>
        <h2 class="px-title px-title--light">say hi</h2>
        <p>Happy to talk about internships, e-commerce, games or travel tips.</p>
        <a class="footer__mail" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
        ${profile.showPhoneOnWebsite ? `<p>${esc(profile.phone)}</p>` : ''}
      </div>
      <div class="footer__cv">
        <h3 class="mini-title">CV</h3>
        <a class="btn btn--light" href="/cv.html">view / print CV</a>
        <a class="btn btn--ghost-light" href="/cv.html#json">JSON Resume</a>
        <p class="footer__small">Generated from the same data as this site.</p>
      </div>
    </div>
    <div class="wrap footer__bottom">
      <span>© ${new Date().getFullYear()} ${esc(profile.name)}</span>
      <span>${esc(profile.location.city)}, ${esc(profile.location.country)}</span>
    </div>`;
}
