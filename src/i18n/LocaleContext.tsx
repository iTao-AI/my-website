import { useEffect, useState, type ReactNode } from 'react'
import { LocaleContext, type Locale } from './useLocale'

const STORAGE_KEY = 'itao_portfolio_lang'

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh'
  const params = new URLSearchParams(window.location.search)
  const queryLang = params.get('lang')
  if (queryLang === 'en' || queryLang === 'zh') return queryLang
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'zh') return saved
  } catch {
    // Ignore storage access restrictions
  }
  return 'zh'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN'
    document.title =
      locale === 'en'
        ? 'Yang Tao · AI Native Builder'
        : '杨涛 · AI Native Builder'
  }, [locale])

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access restrictions
    }
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const url = new URL(window.location.href)
      if (next === 'en') {
        url.searchParams.set('lang', 'en')
      } else {
        url.searchParams.delete('lang')
      }
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
    }
  }

  const withLang = (url: string) => {
    if (locale !== 'en') return url
    try {
      const parsed = new URL(url)
      if (parsed.hostname === 'itao-ai.github.io') {
        parsed.searchParams.set('lang', 'en')
        return parsed.toString()
      }
    } catch {
      // Return original URL if relative or non-standard
    }
    return url
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, withLang }}>
      {children}
    </LocaleContext.Provider>
  )
}
