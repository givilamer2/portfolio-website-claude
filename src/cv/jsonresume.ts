/**
 * Builds a JSON Resume (https://jsonresume.org/schema) from profile.ts.
 * Any JSON Resume theme or tool (e.g. `resume-cli`, LinkedIn importers,
 * ATS uploaders that accept JSON Resume) can consume this file.
 */
import { awards, education, interests, languages, profile, projects, skills, trips, work } from '../data/profile';

const iso = (ym: string) => (ym === 'now' ? undefined : ym);

export function buildJsonResume() {
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: profile.name,
      label: profile.label,
      image: profile.photo,
      email: profile.email,
      phone: profile.phone,
      url: profile.website || undefined,
      summary: profile.cvSummary,
      location: { city: profile.location.city, countryCode: profile.location.countryCode },
      profiles: profile.links
        .filter((l) => l.url.startsWith('http'))
        .map((l) => ({ network: l.label, url: l.url })),
    },
    work: work.map((w) => ({
      name: w.org,
      position: w.role,
      url: w.url,
      location: w.place.name,
      startDate: iso(w.start),
      endDate: iso(w.end),
      summary: w.summary,
      highlights: w.highlights,
    })),
    volunteer: trips
      .filter((t) => t.cv)
      .map((t) => ({
        organization: t.code ?? t.title,
        position: t.title,
        startDate: iso(t.start),
        endDate: iso(t.end ?? t.start),
        summary: t.description,
      })),
    education: education
      .filter((e) => e.cv !== false)
      .map((e) => ({
        institution: e.school,
        url: e.url,
        area: e.area ?? '',
        studyType: e.degree,
        startDate: iso(e.start),
        endDate: iso(e.end),
        score: e.score,
        courses: e.notes,
      })),
    awards: awards.map((a) => ({ title: `${a.title} — ${a.result}`, date: a.date, awarder: a.awarder, summary: a.summary })),
    projects: projects
      .filter((p) => p.cv !== false)
      .map((p) => ({ name: p.name, startDate: iso(p.start), endDate: iso(p.end), description: p.description, highlights: p.highlights ?? [], url: p.url })),
    skills: skills.map((s) => ({ name: s.name, level: ['', 'Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'][s.level], keywords: s.keywords })),
    languages: languages.map((l) => ({ language: l.language, fluency: l.fluency })),
    interests: interests.map((i) => ({ name: i.name, keywords: [i.cv] })),
  };
}
