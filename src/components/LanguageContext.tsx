'use client';

import { createContext, useContext, useEffect, ReactNode } from 'react';

type Language = 'ko' | 'en';

interface LanguageContextType {
  lang: Language;
  toggleLanguage: () => void;
  t: (ko: string, en?: string) => string;
}

const DEFAULT_VALUE: LanguageContextType = {
  lang: 'ko',
  toggleLanguage: () => {},
  t: (ko: string) => ko,
};

const LanguageContext = createContext<LanguageContextType>(DEFAULT_VALUE);

export function LanguageProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = 'ko';
    try {
      localStorage.removeItem('lang');
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <LanguageContext.Provider value={DEFAULT_VALUE}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
