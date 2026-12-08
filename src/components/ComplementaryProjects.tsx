import { useEffect, useState } from 'react'
import { projectsEn, uiCopy } from '../data/enTranslations'
import type { Project } from '../data/projects'
import { useLocale } from '../i18n/useLocale'
import { ProjectImage } from './ProjectImage'
import { SectionReveal } from './SectionReveal'

interface ComplementaryProjectsProps {
  projects: readonly Project[]
}

function ComplementaryCase({ project, index }: { project: Project; index: number }) {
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

  const eyebrow = locale === 'en' && en ? en.eyebrow : project.eyebrow
  const headline = locale === 'en' && en ? en.headline : project.headline
  const summary = locale === 'en' && en ? en.summary : project.summary
  const actions = locale === 'en' && en ? en.actions : project.actions

  return (
    <article className={`complementary-case complementary-case--${project.accent}`}>
      <div className="complementary-case__copy">
        <p className="section-index">0{index + 2} / {eyebrow}</p>
        <h3>{headline}</h3>
        <p>{summary}</p>

        <ol className="project-actions" aria-label={project.title}>
          {actions.map((action, actionIndex) => (
            <li key={action}>
              <button
                type="button"
                aria-pressed={activeIndex === actionIndex}
                onClick={() => setActiveIndex(actionIndex)}
              >
                <span>0{actionIndex + 1}</span>
                {action}
              </button>
            </li>
          ))}
        </ol>

        <div className="casebook-links">
          <a href={`#/projects/${project.slug}`}>{ui.viewFullCase}</a>
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={project.releaseUrl} target="_blank" rel="noreferrer">
            Release {project.releaseLabel}
          </a>
        </div>
      </div>

      <div className="complementary-case__stage" aria-live="polite">
        <ProjectImage key={activeVisual.src} visual={activeVisual} eager={activeIndex > 0} showCaption={false} />
        <p className="complementary-case__state">
          <span>{actions[activeIndex]}</span>
          {activeVisual.caption}
        </p>
      </div>
    </article>
  )
}

export function ComplementaryProjects({ projects }: ComplementaryProjectsProps) {
  const { locale } = useLocale()
  const ui = uiCopy[locale]

  return (
    <section id="projects" className="complementary-section">
      <SectionReveal className="section-heading section-heading--split">
        <div>
          <p className="section-index">Selected work</p>
          <h2>{ui.selectedWorkTitle}</h2>
        </div>
        <p>{ui.selectedWorkSubtitle}</p>
      </SectionReveal>

      <div className="complementary-list">
        {projects.map((project, index) => (
          <SectionReveal key={project.slug}>
            <ComplementaryCase project={project} index={index} />
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
