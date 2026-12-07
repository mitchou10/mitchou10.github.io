import Prompt from '@/components/terminal/Prompt';
import TerminalWindow from '@/components/terminal/TerminalWindow';
import { useLanguage } from '@/i18n';

export default function About() {
  const { content } = useLanguage();
  const { about, education, ui } = content;

  return (
    <TerminalWindow id="about" title="about.md">
      <Prompt cmd={ui.cmd.about} />
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div>
        <p className="mb-2 text-xs uppercase tracking-widest text-primary">{ui.education}</p>
        {education.map((item) => (
          <p key={item.title} className="text-sm">
            <span className="text-foreground">{item.title}</span>
            <span className="text-muted-foreground"> — {item.school} ({item.period})</span>
          </p>
        ))}
      </div>
    </TerminalWindow>
  );
}
