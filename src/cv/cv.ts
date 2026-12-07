/**
 * Standardised CV — single column, A4, plain text-first so it reads well in
 * applicant tracking systems. Built from the same profile.ts as the website.
 *
 * URL options:  ?photo=0  hide the photo   ?phone=0  hide the phone number
 */
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '../styles/cv.css';
import { awards, education, interests, languages, profile, projects, skills, trips, work } from '../data/profile';
import { esc, fmtRange, fmtYM } from '../lib/util';
import { buildJsonResume } from './jsonresume';

const params = new URLSearchParams(location.search);
const opts = {
  photo: params.get('photo') !== '0',
  phone: params.get('phone') !== '0',
};
const PDF_NAME = `${profile.name.replace(/\s+/g, '_')}_CV.pdf`;

const R = (s: string, e?: string) => fmtRange(s, e, 'numeric');
const url = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function entry(title: string, when: string, sub: string, where: string, body: string) {
  return `
  <article class="entry">
    <div class="entry__row"><h3>${title}</h3><span class="entry__when">${when}</span></div>
    ${sub || where ? `<div class="entry__row entry__row--sub"><span>${sub}</span><span>${where}</span></div>` : ''}
    ${body}
  </article>`;
}
const list = (items: string[]) => (items.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '');

function render() {
  const contact = [
    `${esc(profile.location.city)}, ${esc(profile.location.country)}`,
    `<a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>`,
    opts.phone ? `<a href="tel:${esc(profile.phone.replace(/\s/g, ''))}">${esc(profile.phone)}</a>` : '',
    `Nationality: ${esc(profile.nationality)}`,
  ].filter(Boolean);
  const links = [
    profile.website ? profile.website : '',
    ...profile.links.filter((l) => l.url.startsWith('http')).map((l) => l.url),
  ].filter(Boolean);

  const cvTrips = trips.filter((t) => t.cv).sort((a, b) => b.start.localeCompare(a.start));

  document.getElementById('cv')!.innerHTML = `
    <header class="cv-head">
      <div>
        <h1>${esc(profile.name)}</h1>
        <p class="cv-label">${esc(profile.label)}</p>
        <p class="cv-contact">${contact.join('<span class="sep">|</span>')}</p>
        <p class="cv-contact">${links.map((l) => `<a href="${esc(l)}">${esc(url(l))}</a>`).join('<span class="sep">|</span>')}</p>
      </div>
      ${opts.photo ? `<img class="cv-photo" src="${esc(profile.photo)}" alt="" />` : ''}
    </header>

    <section>
      <h2>Profile</h2>
      <p>${esc(profile.cvSummary)}</p>
    </section>

    <section>
      <h2>Education</h2>
      ${education
        .filter((e) => e.cv !== false)
        .map((e) =>
          entry(
            esc(e.degree),
            R(e.start, e.end),
            e.url ? `<a href="${esc(e.url)}">${esc(e.school)}</a>` : esc(e.school),
            esc(e.place.name),
            `${[e.score, e.expected].filter(Boolean).length ? `<p class="entry__meta">${[e.score, e.expected].filter(Boolean).map(esc).join(' · ')}</p>` : ''}${list(e.notes)}`,
          ),
        )
        .join('')}
    </section>

    <section>
      <h2>Work experience</h2>
      ${work
        .map((w) =>
          entry(
            esc(w.role),
            R(w.start, w.end),
            w.url ? `<a href="${esc(w.url)}">${esc(w.org)}</a>` : esc(w.org),
            esc(w.place.name),
            `<p>${esc(w.summary)}</p>${list(w.highlights)}`,
          ),
        )
        .join('')}
    </section>

    <section>
      <h2>Projects</h2>
      ${projects
        .filter((p) => p.cv !== false)
        .map((p) => entry(esc(p.name), R(p.start, p.end), p.url ? `<a href="${esc(p.url)}">${esc(url(p.url))}</a>` : '', '', `<p>${esc(p.description)}</p>${list(p.highlights ?? [])}`))
        .join('')}
    </section>

    <section>
      <h2>Awards</h2>
      <ul class="plain">
        ${[...awards]
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((a) => `<li><div class="entry__row"><span><strong>${esc(a.title)}</strong> — ${esc(a.result)}, ${esc(a.awarder)}</span><span class="entry__when">${fmtYM(a.date, 'numeric')}</span></div><div class="entry__desc">${esc(a.summary)}</div></li>`)
          .join('')}
      </ul>
    </section>

    <section>
      <h2>Skills</h2>
      <dl class="kv">
        ${skills.map((s) => `<dt>${esc(s.name)}</dt><dd>${s.keywords.map(esc).join(', ')}</dd>`).join('')}
      </dl>
    </section>

    <section>
      <h2>Languages</h2>
      <p>${languages.map((l) => `<strong>${esc(l.language)}</strong> — ${esc(l.fluency)}`).join('<span class="sep">|</span>')}</p>
    </section>

    ${
      cvTrips.length
        ? `<section>
      <h2>Volunteering &amp; international experience</h2>
      <ul class="plain">
        ${cvTrips.map((t) => `<li><div class="entry__row"><span><strong>${esc(t.title)}</strong>${t.code ? ` — ${esc(t.code)}` : ''}</span><span class="entry__when">${fmtYM(t.start, 'numeric')}</span></div><div class="entry__desc">${esc(t.description)}</div></li>`).join('')}
      </ul>
    </section>`
        : ''
    }

    <section>
      <h2>Interests</h2>
      <ul>${interests.map((i) => `<li>${esc(i.cv)}</li>`).join('')}</ul>
    </section>
  `;
}

function downloadJson() {
  const blob = new Blob([JSON.stringify(buildJsonResume(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'resume.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function renderToolbar() {
  const bar = document.getElementById('toolbar')!;
  // A pre-rendered PDF exists after `npm run build`
  let hasPdf = false;
  try {
    const r = await fetch(`/${PDF_NAME}`, { method: 'HEAD' });
    hasPdf = r.ok && (r.headers.get('content-type') ?? '').includes('pdf');
  } catch {
    /* dev server */
  }
  const toggle = (key: 'photo' | 'phone', label: string) => {
    const p = new URLSearchParams(location.search);
    p.set(key, opts[key] ? '0' : '1');
    return `<a class="tb-toggle ${opts[key] ? 'on' : ''}" href="?${p}">${label}</a>`;
  };
  bar.innerHTML = `
    <a class="tb-back" href="/">← back to site</a>
    <div class="tb-group">
      ${toggle('photo', 'photo')}
      ${toggle('phone', 'phone')}
    </div>
    <div class="tb-group">
      ${hasPdf ? `<a class="tb-btn" href="/${PDF_NAME}" download>Download PDF</a>` : ''}
      <button class="tb-btn ${hasPdf ? 'tb-btn--ghost' : ''}" data-act="print">${hasPdf ? 'Print' : 'Save as PDF'}</button>
      <button class="tb-btn tb-btn--ghost" data-act="json">JSON Resume</button>
    </div>`;
  bar.addEventListener('click', (e) => {
    const act = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act;
    if (act === 'print') window.print();
    if (act === 'json') downloadJson();
  });
}

render();
renderToolbar();
document.title = `${profile.name} — CV`;
// exposed for scripts/export-cv.mjs
(window as unknown as { __resume: unknown }).__resume = buildJsonResume();
if (location.hash === '#json') downloadJson();
