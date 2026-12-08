import { useEffect, useState } from 'react'
import { projectsEn, uiCopy } from '../data/enTranslations'
import type { Project } from '../data/projects'
import { useLocale } from '../i18n/useLocale'
import { ProjectImage } from './ProjectImage'
import { SectionReveal } from './SectionReveal'

interface FlagshipCaseStudyProps {
  project: Project
}

export function FlagshipCaseStudy({ project }: FlagshipCaseStudyProps) {
  const { locale } = useLocale()
  const ui = uiCopy[locale]
  const en = projectsEn[project.slug]
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    project.visuals.forEach((v) => {
      const img = new Image()
      img.src = v.src
    })
  }, [project.visuals])

  const baseVisual = project.visuals[activeIndex]
  const activeVisual =
    locale === 'en' && en
      ? {
          ...baseVisual,
          alt: en.visuals[activeIndex]?.alt ?? baseVisual.alt,
          caption: en.visuals[activeIndex]?.caption ?? baseVisual.caption,
        }
      : baseVisual

  const headline = locale === 'en' && en ? en.headline : project.headline
  const summary = locale === 'en' && en ? en.summary : project.summary
  const role = locale === 'en' && en ? en.role : project.role
  const advanceCopy = locale === 'en' && en ? en.normalPath : project.normalPath
  const stopCopy = locale === 'en' && en ? en.failurePath : project.failurePath
  const actions = locale === 'en' && en ? en.actions : project.actions

  return (
    <section id="flagship" className="flagship-section project-field project-field--blue">
      <SectionReveal className="casebook-shell">
        <div className="casebook-copy">
          <p className="section-index">{ui.flagshipIndex}</p>
          <h2>{headline}</h2>
          <p className="casebook-summary">{summary}</p>

          <dl className="casebook-facts">
            <div>
              <dt>{ui.myRole}</dt>
              <dd>{role}</dd>
            </div>
            <div>
              <dt>{ui.howItAdvances}</dt>
              <dd>{advanceCopy}</dd>
            </div>
            <div>
              <dt>{ui.whenItStops}</dt>
              <dd>{stopCopy}</dd>
            </div>
          </dl>

          <div className="casebook-links">
            <a href={`#/projects/${project.slug}`}>{ui.viewFullCase}</a>
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              {ui.viewGithub}
            </a>
            <a href={project.releaseUrl} target="_blank" rel="noreferrer">
              Release {project.releaseLabel}
            </a>
          </div>
        </div>

        <div className="flagship-stage">
          <div className="flagship-stage__controls" aria-label={project.title}>
            {actions.map((action, index) => (
              <button
                key={action}
                type="button"
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
              >
                <span>0{index + 1}</span>
                {action}
              </button>
            ))}
          </div>

          <div className="flagship-stage__surface" aria-live="polite">
            <ProjectImage key={activeVisual.src} visual={activeVisual} eager={activeIndex > 0} />
          </div>
        </div>
      </SectionReveal>
    </section>
  )
}
