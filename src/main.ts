import '@fontsource/pixelify-sans/500.css';
import '@fontsource/pixelify-sans/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/900.css';
import '@fontsource/jetbrains-mono/400.css';
import './styles/main.css';

import { renderHero } from './sections/hero';
import { renderJourney } from './sections/journey';
import { renderTravels } from './sections/travels';
import { renderShop } from './sections/shop';
import { renderGames } from './sections/games';
import { renderAwards } from './sections/awards';
import { renderAbout, renderFooter } from './sections/about';
import { initLightbox } from './sections/lightbox';

const $ = (id: string) => document.getElementById(id)!;

renderHero($('top'));
renderJourney($('journey'));
renderTravels($('travels'));
renderShop($('shop'));
renderGames($('games'));
renderAwards($('awards'));
renderAbout($('about'));
renderFooter($('contact'));
initLightbox();

// nav: solid after the hero, highlight current section
const nav = $('nav');
const hero = $('top');
new IntersectionObserver(([e]) => nav.classList.toggle('is-solid', !e.isIntersecting), { rootMargin: '-64px 0px 0px 0px' }).observe(hero);

const links = [...nav.querySelectorAll<HTMLAnchorElement>('.nav__links a[href^="#"]')];
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === `#${e.target.id}`));
    });
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
document.querySelectorAll('main > section').forEach((s) => spy.observe(s));

// gentle reveal on scroll
const reveal = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        reveal.unobserve(e.target);
      }
    }),
  { rootMargin: '0px 0px -10% 0px' },
);
document.querySelectorAll('.section__head, .journey, .travels, .shop, .game, .award, .about').forEach((n) => {
  n.classList.add('reveal');
  reveal.observe(n);
});
