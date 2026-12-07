import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')

const read = (file) => {
  const path = join(root, file)
  return existsSync(path) ? readFileSync(path, 'utf8') : ''
}

const publicFiles = [
  'README.md',
  'index.html',
  'package.json',
  'src/App.tsx',
  'src/index.css',
  'src/data/projects.ts',
  'src/data/productPreviews.ts',
  'src/data/siteContent.ts',
  'src/components/NavigationBar.tsx',
  'src/components/Hero.tsx',
  'src/components/ProductPreviews.tsx',
  'src/components/FlagshipCaseStudy.tsx',
  'src/components/ComplementaryProjects.tsx',
  'src/components/CapabilityMap.tsx',
  'src/components/ProjectDetailPage.tsx',
  'src/components/AINativeEngineering.tsx',
  'src/components/AboutSection.tsx',
  'src/components/ContactSection.tsx',
]

const fileText = new Map(publicFiles.map((file) => [file, read(file)]))
const allPublicText = [...fileText.values()].join('\n')
const projectsText = fileText.get('src/data/projects.ts')
const siteContentText = fileText.get('src/data/siteContent.ts')
const appText = fileText.get('src/App.tsx')
const packageText = fileText.get('package.json')
const firstLayerText = [
  'src/components/Hero.tsx',
  'src/components/ProductPreviews.tsx',
  'src/components/FlagshipCaseStudy.tsx',
  'src/components/ComplementaryProjects.tsx',
  'src/components/CapabilityMap.tsx',
  'src/components/AINativeEngineering.tsx',
  'src/components/AboutSection.tsx',
  'src/components/ContactSection.tsx',
]
  .map((file) => fileText.get(file))
  .join('\n')

const expectedProjects = [
  {
    slug: 'decision-research-agent',
    title: 'Decision Research Agent',
    githubUrl: 'https://github.com/iTao-AI/decision-research-agent',
    tourUrl: 'https://itao-ai.github.io/decision-research-agent/',
    releaseUrl:
      'https://github.com/iTao-AI/decision-research-agent/releases/tag/v0.2.2',
    releaseLabel: 'v0.2.2',
    captureCommit: '66d0e44ceb4a2e09fe0086207925ee79c05f656c',
    actions: ['查看初判', '核对补件', '阅读交接稿'],
    assets: [
      [
        'overview',
        'images/decision-research-agent/discovery.png',
        'examples/fieldwork/vision-desk-tour/assets/discovery.png',
      ],
      [
        'normal',
        'images/decision-research-agent/evolved.png',
        'examples/fieldwork/vision-desk-tour/assets/evolved.png',
      ],
      [
        'blocked',
        'images/decision-research-agent/draft.png',
        'examples/fieldwork/vision-desk-tour/assets/draft.png',
      ],
    ],
  },
  {
    slug: 'night-voyager',
    title: 'Night Voyager',
    githubUrl: 'https://github.com/iTao-AI/night-voyager',
    tourUrl: 'https://itao-ai.github.io/night-voyager/',
    releaseUrl: 'https://github.com/iTao-AI/night-voyager/releases/tag/v0.1.6',
    releaseLabel: 'v0.1.6',
    captureCommit: 'd11d31808e5a5c7d16d55350d6e6e4cd98c89422',
    actions: ['确认事实', '比较路线', '形成行动计划'],
    assets: [
      [
        'overview',
        'images/night-voyager/advisor-workspace-overview.png',
        'docs/assets/advisor-workspace-overview.png',
      ],
      [
        'normal',
        'images/night-voyager/advisor-normal-path.png',
        'docs/assets/advisor-normal-path.png',
      ],
      [
        'blocked',
        'images/night-voyager/advisor-blocked-recovery.png',
        'docs/assets/advisor-blocked-recovery.png',
      ],
    ],
  },
  {
    slug: 'multimodal-knowledge-engine',
    title: 'Multimodal Knowledge Engine',
    githubUrl: 'https://github.com/iTao-AI/multimodal-knowledge-engine',
    tourUrl: 'https://itao-ai.github.io/multimodal-knowledge-engine/',
    releaseUrl:
      'https://github.com/iTao-AI/multimodal-knowledge-engine/releases/tag/v0.1.7',
    releaseLabel: 'v0.1.7',
    captureCommit: 'a7112a41727f27d6908191c63d5e1fe6f86f0510',
    actions: ['阅读与引用', '查看检索', '查看恢复'],
    assets: [
      [
        'overview',
        'images/multimodal-knowledge-engine/compiled-library-viewer.png',
        'docs/how-to/assets/compiled-library-viewer-repository-samples.png',
      ],
      [
        'normal',
        'images/multimodal-knowledge-engine/evidence-publication-search.png',
        'docs/evidence-workspace/evidence-publication-search.png',
      ],
      [
        'blocked',
        'images/multimodal-knowledge-engine/evidence-insufficient-recovery.png',
        'docs/evidence-workspace/evidence-insufficient-recovery.png',
      ],
    ],
  },
]

const checks = [
  [
    'canonical project order is DRA, Night Voyager, MKE',
    () => {
      const slugs = [...projectsText.matchAll(/slug:\s*'([^']+)'/g)].map(
        ([, slug]) => slug,
      )
      return JSON.stringify(slugs) === JSON.stringify(expectedProjects.map(({ slug }) => slug))
    },
  ],
  [
    'experience-first hero keeps a visible author identity',
    () =>
      ['杨涛', 'AI Native Builder', '让 AI 推进工作，让人看清依据。', '试一个案例'].every(
        (marker) => siteContentText.includes(marker),
      ),
  ],
  ...expectedProjects.flatMap((project) => [
    [`${project.title} canonical title exists`, () => projectsText.includes(`title: '${project.title}'`)],
    [`${project.title} GitHub URL exists`, () => projectsText.includes(project.githubUrl)],
    [`${project.title} Release URL exists`, () => projectsText.includes(project.releaseUrl)],
    [`${project.title} public tour URL exists`, () => projectsText.includes(project.tourUrl)],
    [`${project.title} stable Release label exists`, () => projectsText.includes(project.releaseLabel)],
    [`${project.title} capture commit exists`, () => projectsText.includes(project.captureCommit)],
    [
      `${project.title} first-layer action language exists`,
      () => project.actions.every((action) => projectsText.includes(action)),
    ],
    [
      `${project.title} has role, problem, decisions, failure handling and personal work`,
      () => {
        const start = projectsText.indexOf(`slug: '${project.slug}'`)
        const next = expectedProjects
          .map(({ slug }) => projectsText.indexOf(`slug: '${slug}'`, start + 1))
          .filter((index) => index > start)
          .sort((a, b) => a - b)[0]
        const block = projectsText.slice(start, next ?? projectsText.length)
        return [
          'role:',
          'problem:',
          'approach:',
          'humanBoundary:',
          'normalPath:',
          'failurePath:',
          'personalWork:',
          'decisions:',
          'keywords:',
          'visuals:',
        ].every((field) => block.includes(field))
      },
    ],
  ]),
  [
    'homepage introduces the interactive case picker',
    () => fileText.get('src/components/Hero.tsx').includes('<ProductPreviews />') &&
      ['周四初判', '打开周五补件', '更新失败时', '没有匹配时', '家长提出预算', '文件准备受阻']
        .every((action) => fileText.get('src/data/productPreviews.ts').includes(action)),
  ],
  [
    'homepage continues to real product screenshots',
    () =>
      ['FlagshipCaseStudy', 'ComplementaryProjects', 'CapabilityMap'].every((marker) =>
        appText.includes(marker),
      ),
  ],
  [
    'legacy and canonical project hash routes remain supported',
    () =>
      appText.includes('canonicalMatch') &&
      appText.includes('legacyMatch') &&
      appText.includes('history.replaceState'),
  ],
  [
    'project detail navigation resets inherited page scroll',
    () => appText.includes('window.scrollTo(0, 0)'),
  ],
  [
    'complementary project visuals render one caption layer',
    () => fileText.get('src/components/ComplementaryProjects.tsx').includes('showCaption={false}'),
  ],
  [
    'first-layer internal audit language is absent',
    () =>
      [
        'consumer seam',
        'synthetic fixture',
        'projection',
        'Engineering Proof',
        'normal path',
        'failure path',
        'reproducible',
      ].every((marker) => !firstLayerText.toLowerCase().includes(marker.toLowerCase())),
  ],
  [
    'AI-native, capability and background language is natural',
    () =>
      [
        'AI 用来加速实现，判断和结果由我负责。',
        '资料能回查，判断能更新，关键决定有人负责。',
        '先理解一项具体工作怎样运转',
      ].every((marker) => allPublicText.includes(marker)),
  ],
  [
    'old video CTA and npm script are gone',
    () =>
      !allPublicText.includes('观看演示') &&
      !allPublicText.includes('npm run videos') &&
      !packageText.includes('"videos"') &&
      !projectsText.includes('videoUrl') &&
      !projectsText.includes('videoPoster'),
  ],
  [
    'social preview and favicon are declared',
    () =>
      allPublicText.includes('social-preview.svg') &&
      allPublicText.includes('%BASE_URL%favicon.svg'),
  ],
]

const forbiddenPatterns = [
  ['OpenClaw HR current identity', /\bOpenClaw HR\b/],
  ['DRA v0.1.0 current status', /\bv0\.1\.0\b/],
  ['MKE Active Development current status', /\bActive Development\b/],
  ['old Deep Search Agent identity', /\bDeep Search Agent\b/],
  ['old deep-search-agent slug', /deep-search-agent/],
  ['old RAG-OCR identity', /\bRAG-OCR\b/],
  ['old multimodal-rag-ocr slug', /multimodal-rag-ocr/],
  ['private local path', /\/Users\/[A-Za-z0-9._-]+|\/home\/[A-Za-z0-9._-]+/],
  ['env file reference', /(^|[^A-Za-z0-9_.])\.env(?:\b|_)/],
  ['likely GitHub token', /gh[pousr]_[A-Za-z0-9_]{20,}/],
  ['likely OpenAI key', /sk-[A-Za-z0-9_-]{20,}/],
  [
    'generic secret assignment',
    /\b(?:SECRET|TOKEN|PASSWORD|API_KEY)\s*[:=]\s*['"][^'"]+['"]/i,
  ],
]

const failures = []

for (const [label, check] of checks) {
  if (!check()) failures.push(label)
}

for (const [label, pattern] of forbiddenPatterns) {
  for (const [file, text] of fileText.entries()) {
    if (pattern.test(text)) failures.push(`${label} in ${file}`)
  }
}

const manifestPath = join(root, 'public', 'images', 'project-showcase-manifest.json')
if (!existsSync(manifestPath)) {
  failures.push('missing public/images/project-showcase-manifest.json')
} else {
  try {
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
    const draSlug = 'decision-research-agent'
    const mkeSlug = 'multimodal-knowledge-engine'
    const expectedAssets = expectedProjects.flatMap((project) =>
      project.assets.map(([state, publicPath, sourcePath]) => ({
        project: project.slug,
        state,
        publicPath,
        sourcePath,
        sourceCommit: project.captureCommit,
        width: project.slug === draSlug ? 1440 : project.slug === mkeSlug && state === 'overview' ? 2880 : 1600,
        height: project.slug === draSlug ? 980 : project.slug === mkeSlug && state === 'overview' ? 1800 : 1000,
        sourceUrl: `${project.githubUrl}/blob/${project.captureCommit}/${sourcePath}`,
      })),
    )

    if (!Array.isArray(manifest.assets) || manifest.assets.length !== expectedAssets.length) {
      failures.push('project showcase manifest must contain exactly nine assets')
    } else {
      for (const expected of expectedAssets) {
        const asset = manifest.assets.find(
          (candidate) =>
            candidate.project === expected.project && candidate.state === expected.state,
        )
        if (!asset) {
          failures.push(`missing manifest asset ${expected.project}/${expected.state}`)
          continue
        }
        if (asset.public_path !== expected.publicPath) {
          failures.push(`public path mismatch ${expected.project}/${expected.state}`)
        }
        if (asset.source_commit !== expected.sourceCommit) {
          failures.push(`source commit mismatch ${expected.project}/${expected.state}`)
        }
        if (asset.source_path !== expected.sourcePath) {
          failures.push(`source path mismatch ${expected.project}/${expected.state}`)
        }
        if (asset.source_url !== expected.sourceUrl) {
          failures.push(`source URL mismatch ${expected.project}/${expected.state}`)
        }
        if (asset.width !== expected.width || asset.height !== expected.height) {
          failures.push(`unexpected PNG dimensions ${expected.project}/${expected.state}`)
        }
        if (typeof asset.source_path !== 'string' || asset.source_path.startsWith('/')) {
          failures.push(`invalid source path ${expected.project}/${expected.state}`)
        }
        if (typeof asset.disclosure !== 'string' || asset.disclosure.length < 8) {
          failures.push(`missing disclosure ${expected.project}/${expected.state}`)
        }

        const assetPath = join(root, 'public', asset.public_path)
        if (!existsSync(assetPath)) {
          failures.push(`missing local visual asset public/${asset.public_path}`)
          continue
        }
        const buffer = readFileSync(assetPath)
        const digest = createHash('sha256').update(buffer).digest('hex')
        if (digest !== asset.sha256) {
          failures.push(`sha256 mismatch ${expected.project}/${expected.state}`)
        }
        const gitBlobDigest = createHash('sha1')
          .update(`blob ${buffer.length}\0`)
          .update(buffer)
          .digest('hex')
        if (gitBlobDigest !== asset.git_blob_sha1) {
          failures.push(`git blob sha1 mismatch ${expected.project}/${expected.state}`)
        }
        if (
          buffer.length < 24 ||
          buffer.toString('hex', 0, 8) !== '89504e470d0a1a0a' ||
          buffer.readUInt32BE(16) !== expected.width ||
          buffer.readUInt32BE(20) !== expected.height
        ) {
          failures.push(`PNG header mismatch ${expected.project}/${expected.state}`)
        }
      }
    }
  } catch (error) {
    failures.push(`invalid project showcase manifest: ${error.message}`)
  }
}

for (const project of expectedProjects) {
  for (const url of [project.githubUrl, project.releaseUrl]) {
    try {
      const parsed = new URL(url)
      if (parsed.protocol !== 'https:' || parsed.hostname !== 'github.com') {
        failures.push(`non-public URL ${url}`)
      }
    } catch {
      failures.push(`invalid URL ${url}`)
    }
  }
}

if (!existsSync(join(root, 'public', 'social-preview.svg'))) {
  failures.push('missing local social preview public/social-preview.svg')
}

if (failures.length > 0) {
  console.error('Public content contract failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('Public content contract passed.')
