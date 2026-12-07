import { ExternalLink } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Prompt from '@/components/terminal/Prompt';
import TerminalWindow from '@/components/terminal/TerminalWindow';
import { PROJECT_IDS, PROJECT_LINKS } from '@/content/shared';
import { useLanguage } from '@/i18n';

export default function Projects() {
  const { content } = useLanguage();

  return (
    <TerminalWindow id="projects" title="projects/">
      <Prompt cmd={content.ui.cmd.projects} />
      <div className="grid gap-3 sm:grid-cols-2">
        {PROJECT_IDS.map((id) => {
          const project = content.projects[id];
          const link = PROJECT_LINKS[id];
          return (
            <Card key={id} id={`project-${id}`} className="scroll-mt-24 bg-background/40 shadow-none transition-colors hover:border-primary/60">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm">
                  <span className="text-muted-foreground">./</span>
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 pt-0">
                <p className="text-sm leading-relaxed text-muted-foreground">{project.text}</p>
                {link && (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </TerminalWindow>
  );
}
