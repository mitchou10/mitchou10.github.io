import { useEffect, useMemo, useRef, useState } from 'react';

import { CornerDownLeft, X } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import Prompt from '@/components/terminal/Prompt';
import TerminalWindow from '@/components/terminal/TerminalWindow';
import { useLanguage } from '@/i18n';
import { buildIndex, highlight, search } from '@/lib/search';

const MAX_RESULTS = 8;

function Highlighted({ text, tokens }) {
  return highlight(text, tokens).map((part, i) =>
    part.match ? (
      <mark key={i} className="rounded-sm bg-primary/25 px-0.5 text-foreground">
        {part.text}
      </mark>
    ) : (
      <span key={i}>{part.text}</span>
    ),
  );
}

// Scrolls to the result's target; experiences are collapsed by default, so ask them to open first.
function goToResult(result) {
  if (result.type === 'experience') {
    window.dispatchEvent(new CustomEvent('open-experience', { detail: result.target }));
  }
  requestAnimationFrame(() => {
    document.getElementById(result.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

export default function Search() {
  const { content } = useLanguage();
  const copy = content.ui.searchSection;
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');

  const index = useMemo(() => buildIndex(content), [content]);
  const { tokens, results, total } = useMemo(() => search(index, query, MAX_RESULTS), [index, query]);

  useEffect(() => {
    const focusSearch = () => {
      document.getElementById('search')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('focus-search', focusSearch);
    return () => window.removeEventListener('focus-search', focusSearch);
  }, []);

  const onKeyDown = (event) => {
    if (event.key === 'Enter' && results[0]) goToResult(results[0]);
    if (event.key === 'Escape') setQuery('');
  };

  return (
    <TerminalWindow id="search" title="grep">
      <Prompt cmd={`grep -ri "${query.trim()}" ./portfolio`} />
      <div className="relative">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={copy.placeholder}
          aria-label={copy.title}
          autoComplete="off"
          spellCheck={false}
          className="h-11 w-full rounded-md border bg-background/60 pl-3 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-ring [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label={copy.clear}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {tokens.length === 0 ? (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">{copy.hint}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground">{copy.try}:</span>
            {copy.suggestions.map((word) => (
              <button key={word} type="button" onClick={() => setQuery(word)}>
                <Badge variant="secondary" className="cursor-pointer hover:bg-accent">
                  {word}
                </Badge>
              </button>
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <p className="text-sm text-muted-foreground" role="status">
          {copy.none} <span className="text-foreground">&quot;{query.trim()}&quot;</span>
        </p>
      ) : (
        <div className="space-y-3">
          <p className="flex items-center justify-between text-xs text-muted-foreground" role="status">
            <span>{copy.count(total, results.length)}</span>
            <span className="hidden items-center gap-1 sm:flex">
              <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
              {results[0].title}
            </span>
          </p>
          <ul className="space-y-2">
            {results.map((result) => (
              <li key={result.id}>
                <a
                  href={`#${result.target}`}
                  onClick={(event) => {
                    event.preventDefault();
                    goToResult(result);
                  }}
                  className="block rounded-md border bg-background/40 p-3 transition-colors hover:border-primary/60"
                >
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Badge variant="outline" className="shrink-0">
                      {copy.types[result.type]}
                    </Badge>
                    <span className="min-w-0 wrap-break-word text-sm font-semibold">
                      <Highlighted text={result.title} tokens={tokens} />
                    </span>
                  </span>
                  <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
                    <Highlighted text={result.snippet} tokens={tokens} />
                  </span>
                  {result.matchedTags.length > 0 && (
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      {result.matchedTags.map((tag) => (
                        <Badge key={tag}>
                          <Highlighted text={tag} tokens={tokens} />
                        </Badge>
                      ))}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </TerminalWindow>
  );
}
