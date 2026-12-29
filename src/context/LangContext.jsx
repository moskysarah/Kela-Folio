import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { storage } from '../lib/storage';

export const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => (storage.get('lang') === 'en' ? 'en' : 'fr'));
  const [theme, setTheme] = useState(() => (storage.get('theme') === 'light' ? 'light' : 'dark'));
  useEffect(() => {
    document.documentElement.lang = lang;
    storage.set('lang', lang);
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    storage.set('theme', theme);
  }, [theme]);
  const a = useCallback((e, n) => (lang === 'fr' ? e : n), [lang]);
  const T = useCallback((e) => (e ? e[lang] || e.fr || e.en : ''), [lang]);
  return (
    <LangContext.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme: () => setTheme((e) => (e === 'dark' ? 'light' : 'dark')),
        L: a,
        T,
      }}
    >
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
