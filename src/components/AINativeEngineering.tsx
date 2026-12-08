import { siteContentEn } from '../data/enTranslations'
import { siteContent } from '../data/siteContent'
import { useLocale } from '../i18n/useLocale'
import { SectionReveal } from './SectionReveal'

export function AINativeEngineering() {
  const { locale } = useLocale()
  const { aiNative } = locale === 'en' ? siteContentEn : siteContent

  return (
    <section className="ai-native-section">
      <SectionReveal className="ai-native-layout">
        <header>
          <p className="section-index">{aiNative.eyebrow}</p>
          <h2>{aiNative.title}</h2>
          <p>{aiNative.description}</p>
        </header>

        <ol className="ai-native-principles">
          {aiNative.principles.map((principle) => (
            <li key={principle.index}>
              <span>{principle.index}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </SectionReveal>
    </section>
  )
}
