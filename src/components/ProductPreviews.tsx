import { useState } from 'react'
import { productPreviewsEn, uiCopy } from '../data/enTranslations'
import { productPreviews } from '../data/productPreviews'
import { useLocale } from '../i18n/useLocale'

const themes = {
  moss: {
    chip: 'text-[#255744] bg-[#e6efe7] border-[#adc6b6]',
    card: 'border-[#cbd9cc] bg-[#edf3eb]',
    text: 'text-[#315d49]',
  },
  ocean: {
    chip: 'text-[#1f5261] bg-[#e5eef1] border-[#aac6d0]',
    card: 'border-[#c9dbe1] bg-[#edf4f6]',
    text: 'text-[#255666]',
  },
  indigo: {
    chip: 'text-[#3e4777] bg-[#e9ebf5] border-[#b9bfd8]',
    card: 'border-[#cfd3e6] bg-[#f0f1f9]',
    text: 'text-[#4c547f]',
  },
}

export function ProductPreviews() {
  const { locale, withLang } = useLocale()
  const ui = uiCopy[locale]
  const [productIndex, setProductIndex] = useState(0)
  const [stageIndices, setStageIndices] = useState([0, 0, 0])
  const preview = productPreviews[productIndex]
  const previewEn = productPreviewsEn[productIndex]
  const stageIndex = stageIndices[productIndex]
  const stage = preview.stages[stageIndex]
  const stageEn = previewEn.stages[stageIndex]
  const theme = themes[preview.theme]

  const question = locale === 'en' ? previewEn.question : preview.question
  const guideLabel = locale === 'en' ? previewEn.guideLabel : preview.guideLabel
  const heading = locale === 'en' ? stageEn.heading : stage.heading
  const signals = locale === 'en' ? stageEn.signals : stage.signals
  const consequence = locale === 'en' ? stageEn.consequence : stage.consequence
  const evidenceLabel = locale === 'en' ? stageEn.evidence.label : stage.evidence.label
  const evidenceText = locale === 'en' ? stageEn.evidence.text : stage.evidence.text
  const corroboration =
    locale === 'en'
      ? ('corroboration' in stageEn.evidence ? stageEn.evidence.corroboration : undefined)
      : ('corroboration' in stage.evidence ? stage.evidence.corroboration : undefined)

  return (
    <section id="experience" aria-label={ui.previewSectionAria}
      className="min-w-0 scroll-mt-6 rounded-[1.5rem] border border-[#d3d8d0] bg-[#fffefa] p-3 shadow-[0_18px_65px_#25352614] sm:p-5">
      <div role="group" aria-label={ui.previewPickerAria}
        className="mb-4 grid grid-cols-[0.82fr_0.82fr_1.4fr] gap-1.5 sm:gap-2">
        {productPreviews.map((entry, index) => (
          <button key={entry.label} type="button" aria-pressed={index === productIndex}
            onClick={() => setProductIndex(index)}
            className={`min-h-11 cursor-pointer whitespace-nowrap rounded-xl border px-2 text-xs font-semibold transition-colors sm:text-sm ${index === productIndex
              ? themes[entry.theme].chip
              : 'border-[#dedfd7] bg-[#f8f8f3] text-[#46504c] hover:bg-[#eeefe8]'}`}>
            {entry.label}
          </button>
        ))}
      </div>

      <div className={`rounded-[1rem] border p-4 sm:p-6 ${theme.card}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
          <p className={`m-0 text-xs font-semibold ${theme.text}`}>{ui.caseReplayBadge} · {preview.product.releaseLabel}</p>
          <p className="m-0 text-xs text-[#47534c]">{preview.product.title}</p>
        </div>
        <h2 className="mt-3 mb-4 text-lg leading-snug font-semibold text-[#202b24] sm:text-2xl">{question}</h2>
        <div role="group" aria-label={ui.previewStageAria} className="mb-4 flex flex-wrap gap-2">
          {preview.stages.map((stageItem, index) => (
            <button key={stageItem.action} type="button" aria-pressed={index === stageIndex}
              onClick={() => setStageIndices((previous) => previous.map((entry, i) => i === productIndex ? index : entry))}
              className={`min-h-11 cursor-pointer rounded-lg border px-3 text-[0.81rem] font-semibold sm:text-sm ${index === stageIndex
                ? theme.chip
                : 'border-[#c1cfc8] bg-[#fffefa] text-[#26342d] hover:bg-white'}`}>
              {locale === 'en' ? previewEn.stages[index].action : stageItem.action}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="rounded-xl border border-[#202b2424] bg-[#fffefa] p-3.5 sm:p-4">
          <h3 className="mb-3 text-base leading-snug font-bold text-[#202b24] sm:text-lg">{heading}</h3>
          <dl className="mb-3 grid grid-cols-2 gap-2">
            {signals.map(({ label, value }) => (
              <div key={label} className={`min-w-0 rounded-lg border p-2.5 sm:p-3 ${theme.card}`}>
                <dt className="mb-1 text-[0.72rem] text-[#47534c] sm:text-xs">{label}</dt>
                <dd className="m-0 text-sm font-semibold break-words text-[#1e2b23] sm:text-base">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="m-0 text-[0.84rem] leading-relaxed text-[#38453c] sm:text-sm">{consequence}</p>
        </div>
        <details key={`${preview.label}-${stageIndex}-${locale}`} className="mt-3 text-xs leading-relaxed text-[#35443a] sm:text-sm">
          <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold">
            <span aria-hidden="true" className="text-lg leading-none">＋</span>{evidenceLabel}
          </summary>
          <div className="space-y-2 border-l-2 border-[#8c9f92] pl-3 break-words">
            <p className="m-0">{evidenceText}</p>
            {corroboration ? <p className="m-0">{corroboration}</p> : null}
          </div>
          <a className="inline-flex min-h-11 items-center pl-3 underline decoration-[#8c9f92] underline-offset-4"
            href={stage.evidence.url} target="_blank" rel="noreferrer">{ui.verifyPublicSource}</a>
        </details>
      </div>

      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 px-2 text-[0.81rem] font-semibold">
        <a className={`inline-flex min-h-11 items-center hover:underline ${theme.text}`} href={withLang(preview.product.tourUrl)}
          target="_blank" rel="noreferrer">{guideLabel} ↗</a>
        <a className="inline-flex min-h-11 items-center text-[#303d34] hover:underline"
          href={`#/projects/${preview.product.slug}`}>{ui.viewCaseAndImpl} <span aria-hidden="true" className="ml-1">→</span></a>
      </div>
    </section>
  )
}
