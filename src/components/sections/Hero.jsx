import { ArrowRight } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Prompt from '@/components/terminal/Prompt';
import TerminalWindow from '@/components/terminal/TerminalWindow';
import { useLanguage } from '@/i18n';
import { PROFILE } from '@/content/shared';

const goTo = (selector) => document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export default function Hero() {
  const { content } = useLanguage();
  const { hero, ui } = content;

  return (
    <TerminalWindow id="hero" title={`${PROFILE.handle} — zsh`} className="min-h-[26rem]">
      <Prompt cmd={ui.cmd.whoami} />
      <div className="space-y-4 pl-0 sm:pl-2">
        <p className="text-xs uppercase tracking-[0.25em] text-primary">{hero.kicker}</p>
        <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{hero.title}</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{hero.summary}</p>
        <div className="flex flex-wrap gap-2">
          {hero.stack.map((item) => (
            <Badge key={item} variant="outline">
              {item}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button onClick={() => goTo('#projects')}>
            {ui.ctaProjects}
            <ArrowRight />
          </Button>
          <Button variant="outline" onClick={() => goTo('#contact')}>
            {ui.ctaContact}
          </Button>
        </div>
      </div>
      <Prompt cmd="" cursor />
    </TerminalWindow>
  );
}
