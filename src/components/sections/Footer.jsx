import { useLanguage } from '@/i18n';
import { PROFILE } from '@/content/shared';

export default function Footer() {
  const { content } = useLanguage();
  return (
    <footer className="border-t px-4 py-6 text-center text-xs text-muted-foreground">
      <p>
        {content.ui.footer} · &copy; {new Date().getFullYear()} {PROFILE.handle} ·{' '}
        <a href="/llms.txt" className="text-primary hover:underline">
          {content.ui.llms}
        </a>
      </p>
    </footer>
  );
}
