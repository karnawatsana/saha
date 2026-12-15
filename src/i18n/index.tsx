import React, { createContext, useContext, useMemo } from 'react';
import { dictionaries, en, Key, Lang } from './strings';

type Ctx = { lang: Lang; t: (k: Key) => string };
const I18nCtx = createContext<Ctx>({ lang: 'en', t: (k) => en[k] });

export function I18nProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const value = useMemo<Ctx>(() => {
    const d = dictionaries[lang] as Partial<Record<Key, string>>;
    return { lang, t: (k) => d[k] ?? en[k] };
  }, [lang]);
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}
export const useI18n = () => useContext(I18nCtx);
export const useT = () => useContext(I18nCtx).t;
export * from './strings';
