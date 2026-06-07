import { createContext, useContext } from 'react';
import type { Locale } from './translations';

interface I18nContextValue {
  locale: Locale;
  t: (key: string, params?: Record<string, string | number>) => string;
  setLocale: (locale: Locale) => void;
}

export const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  t: (key: string) => key,
  setLocale: () => {},
});

export function useI18n() {
  return useContext(I18nContext);
}
