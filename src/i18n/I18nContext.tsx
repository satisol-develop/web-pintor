import { createContext, useContext, useState, type ReactNode } from 'react';
import { translations } from './translations';
import type { Language } from '../types';

type I18nContextType = {
  lang: Language;
  setLang: (l: Language) => void;
  t: (path: string) => string;
};

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('es');

  const t = (path: string): string => {
    const keys = path.split('.');
    let current: unknown = translations;
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = (current as Record<string, unknown>)[key];
      } else {
        return path;
      }
    }
    if (current && typeof current === 'object') {
      return (current as Record<string, string>)[lang] ?? path;
    }
    return typeof current === 'string' ? current : path;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
