import { useLanguage } from '@/i18n';
import { PROFILE } from '@/content/shared';

const APP_VERSION = import.meta.env.VITE_APP_VERSION || 'dev';
const REPO = 'https://github.com/mitchou10/mitchou10.github.io';

export default function Footer() {
  const { content } = useLanguage();
  return (
    <footer className="border-t px-4 py-6 text-center text-xs text-muted-foreground">
      <p>
        {content.ui.footer} · &copy; {new Date().getFullYear()} {PROFILE.handle} ·{' '}
        <a href="/llms.txt" className="text-primary hover:underline">
          {content.ui.llms}
        </a>{' '}
        ·{' '}
        <a href={`${REPO}/releases/tag/v${APP_VERSION}`} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          v{APP_VERSION}
        </a>
      </p>
    </footer>
  );
}
