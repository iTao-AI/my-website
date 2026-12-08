import { siteContentEn, uiCopy } from '../data/enTranslations'
import { siteContent } from '../data/siteContent'
import { useLocale } from '../i18n/useLocale'

export function NavigationBar() {
  const { locale, setLocale } = useLocale()
  const content = locale === 'en' ? siteContentEn : siteContent
  const ui = uiCopy[locale]

  return (
    <nav className="site-nav" aria-label={ui.navAria}>
      <div className="site-nav__inner">
        <a className="site-identity" href="#home" aria-label={ui.homeAria}>
          <strong>{content.hero.name}</strong>
          <span>{content.hero.role}</span>
        </a>

        <div className="site-nav__links">
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a
            className="site-nav__github"
            href={siteContent.contact.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-[#d0d6ce] bg-[#eff2ec] p-0.5"
          >
            <button
              type="button"
              aria-pressed={locale === 'zh'}
              onClick={() => setLocale('zh')}
              className={`min-h-7 cursor-pointer rounded-md px-2 text-xs font-semibold transition-colors ${
                locale === 'zh'
                  ? 'bg-[#fffefa] text-[#1e4a38] shadow-xs'
                  : 'text-[#4c5b52] hover:text-[#1b2921]'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              aria-pressed={locale === 'en'}
              onClick={() => setLocale('en')}
              className={`min-h-7 cursor-pointer rounded-md px-2 text-xs font-semibold transition-colors ${
                locale === 'en'
                  ? 'bg-[#fffefa] text-[#1e4a38] shadow-xs'
                  : 'text-[#4c5b52] hover:text-[#1b2921]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
