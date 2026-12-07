// Generates /llms.txt (index), /llms-full.txt (EN) and /llms-full.fr.txt (FR) from the same
// content files the site renders, so the text for language models never drifts from the page.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import en from '../src/content/en.js';
import fr from '../src/content/fr.js';
import { EXPERIENCES, PROFILE, PROJECT_IDS, PROJECT_LINKS } from '../src/content/shared.js';

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../public');
mkdirSync(out, { recursive: true });

const period = (exp, c) => `${exp.start} → ${exp.end ?? c.ui.present}`;

function full(c) {
  const lines = [`# ${PROFILE.handle}`, '', `> ${c.hero.kicker}. ${c.hero.summary}`, ''];

  lines.push(`## ${c.ui.nav.about}`, '', ...c.about.map((p) => p + '\n'));
  for (const e of c.education) lines.push(`- ${e.title}, ${e.school} (${e.period})`);

  lines.push('', `## ${c.ui.nav.experience}`, '');
  for (const exp of EXPERIENCES) {
    lines.push(`### ${exp.role}, ${exp.company} (${period(exp, c)}, ${exp.location})`, '');
    for (const b of c.experiences[exp.id]) lines.push(`- ${b.label ? `**${b.label}**: ` : ''}${b.text}`);
    lines.push('', `${c.ui.tech}: ${exp.tech.join(', ')}`, '');
  }

  lines.push(`## ${c.ui.nav.projects}`, '');
  for (const id of PROJECT_IDS) {
    const p = c.projects[id];
    const link = PROJECT_LINKS[id];
    lines.push(`- **${p.title}**: ${p.text}${link ? ` ${link.href}` : ''}`);
  }

  lines.push('', `## ${c.ui.nav.skills}`, '');
  for (const g of c.skills) lines.push(`- **${g.label}**: ${g.items.join(', ')}`);
  lines.push(`- **${c.ui.strengths}**: ${c.soft.strengths.join(', ')}`);
  lines.push(`- **${c.ui.languages}**: ${c.soft.languages.join(', ')}`);
  lines.push(`- **${c.ui.interests}**: ${c.soft.interests.join(', ')}`);

  lines.push('', `## ${c.ui.nav.contact}`, '');
  for (const l of PROFILE.links) lines.push(`- [${l.label}](${l.href})`);
  return lines.join('\n') + '\n';
}

const index = [
  `# ${PROFILE.handle}`,
  '',
  `> ${en.hero.kicker}. ${en.hero.summary}`,
  '',
  `Personal portfolio at ${PROFILE.siteUrl}. Available in English and French.`,
  '',
  '## Content',
  '',
  `- [Full profile, English](${PROFILE.siteUrl}/llms-full.txt): experience, projects, skills`,
  `- [Profil complet, français](${PROFILE.siteUrl}/llms-full.fr.txt): expérience, projets, compétences`,
  '',
  '## Links',
  '',
  ...PROFILE.links.map((l) => `- [${l.label}](${l.href})`),
  '',
].join('\n');

writeFileSync(resolve(out, 'llms.txt'), index);
writeFileSync(resolve(out, 'llms-full.txt'), full(en));
writeFileSync(resolve(out, 'llms-full.fr.txt'), full(fr));
console.log('llms files written to public/');
