import { siteContentEn } from '../data/enTranslations'
import { siteContent } from '../data/siteContent'
import { useLocale } from '../i18n/useLocale'
import { ProductPreviews } from './ProductPreviews'

export function Hero() {
  const { locale } = useLocale()
  const { hero } = locale === 'en' ? siteContentEn : siteContent

  return (
    <section id="home" className="border-b border-[#d8dcd4] bg-[radial-gradient(ellipse_at_top_right,#e6ede4,transparent_65%)]">
      <div className="mx-auto grid w-[var(--page)] items-center gap-7 py-8 md:gap-11 md:py-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:py-16">
        <div className="min-w-0 text-[#1a2820]">
          <p className="mb-4 text-sm font-semibold text-[#3e5a4a]">{hero.name} · {hero.role}</p>
          <h1 className="mb-4 max-w-[12em] text-[clamp(2.1rem,4.8vw,4.5rem)] leading-[1.12] font-semibold tracking-[-0.045em]">
            {hero.title}
          </h1>
          <p className="mb-5 max-w-[31rem] text-[0.94rem] leading-relaxed text-[#405249] sm:text-lg">{hero.description}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#experience">{hero.primaryAction}</a>
            <a className="button button--secondary" href="#about">{hero.secondaryAction}</a>
          </div>
        </div>
        <ProductPreviews />
      </div>
    </section>
  )
}
