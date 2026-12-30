import { create } from 'zustand';
import { translations } from './translations';

type Locale = 'pt' | 'en';

interface I18nStore {
  locale: Locale;
  t: (key: string) => any;
  setLocale: (locale: Locale) => void;
}

function getNestedValue(obj: any, key: string): any {
  return key.split('.').reduce((acc, k) => acc?.[k], obj);
}

function makeT(locale: Locale) {
  return (key: string) => getNestedValue(translations[locale], key) ?? key;
}

const storedLocale = (localStorage.getItem('locale') as Locale) || 'en';

export const useI18n = create<I18nStore>((set) => ({
  locale: storedLocale,
  t: makeT(storedLocale),
  setLocale: (locale: Locale) => {
    localStorage.setItem('locale', locale);
    set({ locale, t: makeT(locale) });
  },
}));
