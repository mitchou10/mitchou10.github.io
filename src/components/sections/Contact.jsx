import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons';
import Prompt from '@/components/terminal/Prompt';
import TerminalWindow from '@/components/terminal/TerminalWindow';
import { PROFILE } from '@/content/shared';
import { useLanguage } from '@/i18n';

const ICONS = { github: GithubIcon, linkedin: LinkedinIcon };

export default function Contact() {
  const { content } = useLanguage();

  return (
    <TerminalWindow id="contact" title="contact.txt">
      <Prompt cmd={content.ui.cmd.contact} />
      <p className="text-sm text-muted-foreground">{content.ui.contactIntro}</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {PROFILE.links.map((link) => {
          const Icon = ICONS[link.id];
          return (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-md border bg-background/40 p-4 transition-colors hover:border-primary/60"
              >
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-widest text-muted-foreground">{link.label}</span>
                  <span className="block truncate text-sm">{link.value}</span>
                </span>
                <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </TerminalWindow>
  );
}
