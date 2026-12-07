import { useEffect } from 'react';

import { Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { LANGUAGES, useLanguage } from '@/i18n';
import { cn } from '@/lib/utils';
import { PROFILE } from '@/content/shared';

const NAV = [
  { key: 'search', href: '#search' },
  { key: 'about', href: '#about' },
  { key: 'experience', href: '#experiences' },
  { key: 'projects', href: '#projects' },
  { key: 'skills', href: '#skills' },
  { key: 'contact', href: '#contact' },
];

const focusSearch = () => window.dispatchEvent(new Event('focus-search'));

export default function Navbar() {
  const { lang, setLang, content } = useLanguage();
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        focusSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const goTo = (event, href) => {
    event.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/85 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-2.5 sm:px-6">
          <a href="#hero" onClick={(e) => goTo(e, '#hero')} className="shrink-0 text-sm font-semibold text-primary">
            ~/{PROFILE.handle}
          </a>

          <nav aria-label="Primary" className="-mx-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1">
            {NAV.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                onClick={(e) => goTo(e, href)}
                className="shrink-0 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                ./{content.ui.nav[key]}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <Button variant="ghost" size="sm" className="h-8 gap-2 px-2 text-xs" onClick={focusSearch} aria-label={content.ui.search}>
              <Search />
              <kbd className="hidden rounded border bg-secondary px-1 text-[10px] text-muted-foreground sm:inline">Ctrl K</kbd>
            </Button>
            <div role="group" aria-label={content.ui.language} className="flex rounded-md border p-0.5">
              {LANGUAGES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={cn(
                    'rounded px-2 py-0.5 text-xs uppercase transition-colors',
                    lang === code ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
