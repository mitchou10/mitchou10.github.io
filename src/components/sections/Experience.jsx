import { useEffect, useState } from 'react';

import { ChevronRight } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import Prompt from '@/components/terminal/Prompt';
import TerminalWindow from '@/components/terminal/TerminalWindow';
import { EXPERIENCES } from '@/content/shared';
import { useLanguage } from '@/i18n';
import { cn } from '@/lib/utils';

const formatMonth = (value, lang) =>
  new Date(`${value}-01T00:00:00Z`).toLocaleDateString(lang, { month: '2-digit', year: 'numeric', timeZone: 'UTC' });

function Entry({ experience, bullets, defaultOpen }) {
  const { lang, content } = useLanguage();
  const { ui } = content;
  const [open, setOpen] = useState(defaultOpen);
  const entryId = `experience-${experience.id}`;

  useEffect(() => {
    const onOpen = (event) => event.detail === entryId && setOpen(true);
    window.addEventListener('open-experience', onOpen);
    return () => window.removeEventListener('open-experience', onOpen);
  }, [entryId]);
  const panelId = `exp-${experience.id}`;
  const period = `${formatMonth(experience.start, lang)} → ${experience.end ? formatMonth(experience.end, lang) : ui.present}`;

  return (
    <li id={entryId} className="scroll-mt-24 rounded-md border bg-background/40">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <ChevronRight className={cn('mt-1 h-4 w-4 shrink-0 text-primary transition-transform', open && 'rotate-90')} aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-muted-foreground">
            <span className="text-yellow-400/90">{experience.id}</span> · {period} · {experience.location}
          </span>
          <span className="mt-1 block text-sm font-semibold">{experience.role}</span>
          <span className="block text-sm text-primary">{experience.company}</span>
        </span>
      </button>
      {open && (
        <div id={panelId} className="space-y-4 border-t px-3 pb-4 pt-3 sm:pl-11 sm:pr-4">
          <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            {bullets.map((bullet) => (
              <li key={bullet.label ?? bullet.text} className="flex gap-2">
                <span className="text-primary" aria-hidden="true">
                  ›
                </span>
                <span>
                  {bullet.label && <strong className="font-semibold text-foreground">{bullet.label}: </strong>}
                  {bullet.text}
                </span>
              </li>
            ))}
          </ul>
          <div>
            <p className="mb-1.5 text-xs uppercase tracking-widest text-muted-foreground">{ui.tech}</p>
            <div className="flex flex-wrap gap-1.5">
              {experience.tech.map((tool) => (
                <Badge key={tool} variant="secondary">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}
    </li>
  );
}

export default function Experience() {
  const { content } = useLanguage();

  return (
    <TerminalWindow id="experiences" title="career.log">
      <Prompt cmd={content.ui.cmd.experience} />
      <ol className="space-y-3">
        {EXPERIENCES.map((experience, index) => (
          <Entry key={experience.id} experience={experience} bullets={content.experiences[experience.id]} defaultOpen={index === 0} />
        ))}
      </ol>
    </TerminalWindow>
  );
}
