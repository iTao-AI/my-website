import { createContext, useContext } from 'react'

export type Locale = 'zh' | 'en'

export interface LocaleContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  withLang: (url: string) => string
}

export const LocaleContext = createContext<LocaleContextValue>({
  locale: 'zh',
  setLocale: () => {},
  withLang: (url) => url,
})

export function useLocale() {
  return useContext(LocaleContext)
}
