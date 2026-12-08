import { siteContentEn } from '../data/enTranslations'
import { siteContent } from '../data/siteContent'
import { useLocale } from '../i18n/useLocale'
import { SectionReveal } from './SectionReveal'

export function AboutSection() {
  const { locale } = useLocale()
  const { about } = locale === 'en' ? siteContentEn : siteContent

  return (
    <section id="about" className="about-section">
      <SectionReveal className="about-layout">
        <div>
          <p className="section-index">{about.eyebrow}</p>
          <h2>{about.title}</h2>
        </div>
        <div className="about-copy">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </SectionReveal>
    </section>
  )
}
