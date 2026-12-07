// Keyword search over the portfolio content. Pure functions (no React, no DOM) so they can be tested in Node.
// Matching is case- and accent-insensitive; every word of the query must appear (AND), as a substring.
import { EXPERIENCES, PROJECT_IDS } from '../content/shared.js';

// Same length as the input, so match offsets on the normalized text apply to the original text.
export function normalize(text) {
  return Array.from(text, (ch) => ch.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase() || ch).join('');
}

export function tokenize(query) {
  return [...new Set(normalize(query).split(/\s+/).filter(Boolean))];
}

export function buildIndex(content) {
  const { ui } = content;
  const docs = [];

  content.about.forEach((text, i) => docs.push({ id: `about-${i}`, type: 'about', title: ui.nav.about, text, tags: [], target: 'about' }));
  content.education.forEach((e, i) =>
    docs.push({ id: `education-${i}`, type: 'about', title: ui.education, text: `${e.title}, ${e.school} (${e.period})`, tags: [], target: 'about' }),
  );

  for (const exp of EXPERIENCES) {
    docs.push({
      id: `experience-${exp.id}`,
      type: 'experience',
      title: `${exp.role}, ${exp.company}`,
      text: content.experiences[exp.id].map((b) => (b.label ? `${b.label}: ${b.text}` : b.text)).join(' · '),
      tags: exp.tech,
      target: `experience-${exp.id}`,
    });
  }

  for (const id of PROJECT_IDS) {
    const p = content.projects[id];
    docs.push({ id: `project-${id}`, type: 'project', title: p.title, text: p.text, tags: [], target: `project-${id}` });
  }

  for (const g of content.skills) {
    docs.push({ id: `skill-${g.label}`, type: 'skill', title: g.label, text: '', tags: g.items, target: 'skills' });
  }
  const { soft } = content;
  docs.push({
    id: 'skill-soft',
    type: 'skill',
    title: `${ui.strengths} / ${ui.languages} / ${ui.interests}`,
    text: '',
    tags: [...soft.strengths, ...soft.languages, ...soft.interests],
    target: 'skills',
  });

  return docs.map((doc) => ({
    ...doc,
    n: { title: normalize(doc.title), text: normalize(doc.text), tags: doc.tags.map(normalize) },
  }));
}

const wordStart = (haystack, token) => new RegExp(`(^|[^a-z0-9])${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(haystack);

function scoreDoc(doc, tokens) {
  let score = 0;
  for (const token of tokens) {
    let hit = 0;
    if (doc.n.title.includes(token)) hit += wordStart(doc.n.title, token) ? 12 : 8;
    const tagHit = doc.n.tags.find((tag) => tag.includes(token));
    if (tagHit !== undefined) hit += tagHit === token ? 10 : 6;
    if (doc.n.text.includes(token)) hit += wordStart(doc.n.text, token) ? 3 : 1;
    if (hit === 0) return 0; // AND: a missing word rejects the document
    score += hit;
  }
  return score;
}

export function snippet(doc, tokens, radius = 90) {
  if (!doc.text) return doc.tags.join(', ');
  const first = Math.min(...tokens.map((t) => doc.n.text.indexOf(t)).filter((i) => i >= 0), Infinity);
  if (first === Infinity) return doc.text.length > radius * 2 ? `${doc.text.slice(0, radius * 2)}…` : doc.text;
  const start = Math.max(0, first - radius);
  const end = Math.min(doc.text.length, first + radius);
  return `${start > 0 ? '…' : ''}${doc.text.slice(start, end).trim()}${end < doc.text.length ? '…' : ''}`;
}

export function search(index, query, limit = 12) {
  const tokens = tokenize(query);
  if (tokens.length === 0) return { tokens, results: [], total: 0 };
  const scored = index
    .map((doc) => ({ doc, score: scoreDoc(doc, tokens) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  return {
    tokens,
    total: scored.length,
    results: scored.slice(0, limit).map(({ doc, score }) => ({
      id: doc.id,
      type: doc.type,
      title: doc.title,
      target: doc.target,
      score,
      snippet: snippet(doc, tokens),
      // Stack/skill tags that matched, so a hit found only in a tag is still visible. Skill docs already list every tag.
      matchedTags: doc.text ? doc.tags.filter((_, i) => tokens.some((t) => doc.n.tags[i].includes(t))) : [],
    })),
  };
}

// Splits text into [{ text, match }] segments so the UI can wrap matches without dangerouslySetInnerHTML.
export function highlight(text, tokens) {
  if (!tokens.length) return [{ text, match: false }];
  const n = normalize(text);
  const mask = new Array(text.length).fill(false);
  for (const token of tokens) {
    for (let from = n.indexOf(token); from !== -1; from = n.indexOf(token, from + 1)) {
      mask.fill(true, from, from + token.length);
    }
  }
  const parts = [];
  for (let i = 0; i < text.length; i += 1) {
    const last = parts[parts.length - 1];
    if (last && last.match === mask[i]) last.text += text[i];
    else parts.push({ text: text[i], match: mask[i] });
  }
  return parts;
}
