import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Prompt from '@/components/terminal/Prompt';
import TerminalWindow from '@/components/terminal/TerminalWindow';
import { useLanguage } from '@/i18n';

export default function Skills() {
  const { content } = useLanguage();
  const { skills, soft, ui } = content;

  const extras = [
    { label: ui.strengths, items: soft.strengths },
    { label: ui.languages, items: soft.languages },
    { label: ui.interests, items: soft.interests },
  ];

  return (
    <TerminalWindow id="skills" title="skills/">
      <Prompt cmd={ui.cmd.skills} />
      <dl className="space-y-4">
        {skills.map((group) => (
          <div key={group.label}>
            <dt className="mb-1.5 text-xs uppercase tracking-widest text-primary">{group.label}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <Badge key={item} variant="secondary">
                  {item}
                </Badge>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <Separator />
      <dl className="grid gap-4 sm:grid-cols-3">
        {extras.map((group) => (
          <div key={group.label}>
            <dt className="mb-1.5 text-xs uppercase tracking-widest text-muted-foreground">{group.label}</dt>
            <dd className="text-sm text-muted-foreground">{group.items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </TerminalWindow>
  );
}
