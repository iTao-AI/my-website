import { projectsEn, uiCopy } from '../data/enTranslations'
import { publicFactsCheckedOn, type Project } from '../data/projects'
import { useLocale } from '../i18n/useLocale'
import { ProjectImage } from './ProjectImage'
import { SectionReveal } from './SectionReveal'

interface ProjectDetailPageProps {
  project: Project
}

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const { locale, withLang } = useLocale()
  const ui = uiCopy[locale]
  const en = projectsEn[project.slug]
  const isEn = locale === 'en' && Boolean(en)

  const eyebrow = isEn ? en.eyebrow : project.eyebrow
  const headline = isEn ? en.headline : project.headline
  const summary = isEn ? en.summary : project.summary
  const role = isEn ? en.role : project.role
  const problem = isEn ? en.problem : project.problem
  const approach = isEn ? en.approach : project.approach
  const advanceCopy = isEn ? en.normalPath : project.normalPath
  const stopCopy = isEn ? en.failurePath : project.failurePath
  const humanBoundary = isEn ? en.humanBoundary : project.humanBoundary
  const decisions = isEn ? en.decisions : project.decisions
  const personalWork = isEn ? en.personalWork : project.personalWork
  const publicSourceSummary = isEn ? en.publicSourceSummary : project.publicSource.summary
  const boundary = isEn ? en.boundary : project.boundary

  const visuals = project.visuals.map((v, idx) =>
    isEn && en.visuals[idx]
      ? { ...v, alt: en.visuals[idx].alt, caption: en.visuals[idx].caption }
      : v,
  )

  return (
    <main className={`project-detail project-detail--${project.accent}`}>
      <header className="project-detail__hero">
        <div className="project-detail__hero-copy">
          <a className="back-link" href="#home">
            <span aria-hidden="true">←</span> {ui.backToPortfolio}
          </a>
          <p className="section-index">{eyebrow}</p>
          <h1>{headline}</h1>
          <p className="project-detail__summary">{summary}</p>
          <p className="project-detail__role">
            <strong>{ui.myRole}</strong>
            {role}
          </p>
          <div className="project-detail__actions">
            <a className="button button--primary" href={project.githubUrl} target="_blank" rel="noreferrer">
              {ui.viewGithub}
            </a>
            <a className="button button--secondary" href={withLang(project.tourUrl)} target="_blank" rel="noreferrer">
              {ui.openTour}
            </a>
            <a className="button button--secondary" href={project.releaseUrl} target="_blank" rel="noreferrer">
              Release {project.releaseLabel}
            </a>
          </div>
        </div>

        <ProjectImage visual={visuals[0]} eager className="project-detail__hero-image" />
      </header>

      <SectionReveal className="project-detail__problem">
        <div>
          <p className="section-index">Problem</p>
          <h2>{ui.problemHeading}</h2>
        </div>
        <div>
          <p>{problem}</p>
          <p>{approach}</p>
        </div>
      </SectionReveal>

      <SectionReveal className="project-detail__workflow">
        <article>
          <span>01</span>
          <h2>{ui.workflowAdvance}</h2>
          <p>{advanceCopy}</p>
        </article>
        <article>
          <span>02</span>
          <h2>{ui.workflowStop}</h2>
          <p>{stopCopy}</p>
        </article>
        <article>
          <span>03</span>
          <h2>{ui.workflowHuman}</h2>
          <p>{humanBoundary}</p>
        </article>
      </SectionReveal>

      <SectionReveal className="project-detail__gallery">
        {visuals.slice(1).map((visual) => (
          <ProjectImage key={visual.src} visual={visual} />
        ))}
      </SectionReveal>

      <section className="project-detail__decisions">
        <SectionReveal className="section-heading section-heading--split">
          <div>
            <p className="section-index">Key decisions</p>
            <h2>{ui.decisionsHeading}</h2>
          </div>
          <p>{ui.decisionsSub}</p>
        </SectionReveal>

        <div className="decision-list">
          {decisions.map((decision, index) => (
            <SectionReveal key={decision.title}>
              <article>
                <span>0{index + 1}</span>
                <h3>{decision.title}</h3>
                <p>{decision.body}</p>
              </article>
            </SectionReveal>
          ))}
        </div>
      </section>

      <SectionReveal className="project-detail__built">
        <div>
          <p className="section-index">My work</p>
          <h2>{ui.myWorkHeading}</h2>
        </div>
        <ol>
          {personalWork.map((item, index) => (
            <li key={item}>
              <span>0{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      </SectionReveal>

      <SectionReveal className="project-detail__technical">
        <div>
          <p className="section-index">Engineering</p>
          <h2>{ui.techHeading}</h2>
        </div>
        <div className="technical-columns">
          <div>
            <h3>{ui.stackTitle}</h3>
            <ul>
              {project.stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h3>{ui.keywordsTitle}</h3>
            <ul>
              {project.keywords.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h3>{ui.opsTitle}</h3>
            <p>{project.publicSource.scope === 'release'
              ? ui.releaseScopeText(project.releaseLabel)
              : ui.currentScopeText(project.releaseLabel)}</p>
            <p>{publicSourceSummary}</p>
            <a href={project.githubUrl} target="_blank" rel="noreferrer">{ui.publicSourceLink}</a>
            <a href={`${project.githubUrl}/blob/${project.publicSource.commit}/${project.publicSource.guidePath}`} target="_blank" rel="noreferrer">{ui.readGuideLink}</a>
            <a href={project.releaseUrl} target="_blank" rel="noreferrer">{ui.stableReleaseLink} {project.releaseLabel} ↗</a>
          </div>
        </div>
      </SectionReveal>

      <details className="project-detail__boundary">
        <summary>{ui.boundarySummary}</summary>
        <p>{boundary}</p>
        <p>{ui.boundaryNote}</p>
        <p>{ui.captureCommitLabel}<code>{project.captureCommit}</code></p>
        <p>{ui.factsCheckedLabel}{publicFactsCheckedOn} · {ui.sourceCommitLabel}<code>{project.publicSource.commit}</code></p>
      </details>
    </main>
  )
}
