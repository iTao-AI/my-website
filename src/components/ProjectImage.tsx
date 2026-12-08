import { uiCopy } from '../data/enTranslations'
import type { ProjectVisual } from '../data/projects'
import { useLocale } from '../i18n/useLocale'

interface ProjectImageProps {
  visual: ProjectVisual
  eager?: boolean
  className?: string
  showCaption?: boolean
}

export function ProjectImage({
  visual,
  eager = false,
  className = '',
  showCaption = true,
}: ProjectImageProps) {
  const { locale } = useLocale()
  const ui = uiCopy[locale]

  return (
    <figure className={`project-image ${className}`.trim()}>
      <div className="project-image__viewport">
        <a href={visual.src} target="_blank" rel="noreferrer" aria-label={`${visual.alt} — ${ui.openOriginalImage}`} title={ui.openOriginalImage}>
          <img
            src={visual.src}
            alt={visual.alt}
            width={visual.width ?? 1600}
            height={visual.height ?? 1000}
            loading={eager ? 'eager' : 'lazy'}
          />
        </a>
      </div>
      {showCaption ? <figcaption>{visual.caption}</figcaption> : null}
    </figure>
  )
}
