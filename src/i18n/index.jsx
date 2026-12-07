import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import en from '@/content/en';
import fr from '@/content/fr';

const DICTIONARIES = { en, fr };
// eslint-disable-next-line react-refresh/only-export-components
export const LANGUAGES = Object.keys(DICTIONARIES);
const STORAGE_KEY = 'lang';

function detectLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && DICTIONARIES[stored]) return stored;
  } catch {
    // storage unavailable (private mode): fall through to the browser language
  }
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage);

  const setLang = useCallback((next) => {
    if (!DICTIONARIES[next]) return;
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // not persisted, the choice still applies for this visit
    }
  }, []);

  const content = DICTIONARIES[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description);
  }, [lang, content]);

  const value = useMemo(() => ({ lang, setLang, content }), [lang, setLang, content]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
