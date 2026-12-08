export const siteContentEn = {
  navigation: [
    { label: 'Cases', href: '#experience' },
    { label: 'Approach', href: '#approach' },
    { label: 'About', href: '#about' },
  ],
  hero: {
    name: 'Yang Tao',
    role: 'AI Native Builder',
    title: 'Let AI move work forward, while humans see every basis.',
    description:
      'Three open-source products built to trace source evidence, update business judgments as new facts arrive, and govern multi-role decisions when conditions change.',
    primaryAction: 'Try a case',
    secondaryAction: 'About me',
  },
  capability: {
    eyebrow: 'Three problems, one engineering stance',
    title: 'Evidence stays traceable, judgments evolve, humans own key calls.',
    description:
      'All three standalone systems share one architectural boundary: models explore and synthesize, while provenance, state transitions, and final sign-off stay visible in the operator workspace.',
    layers: [
      {
        index: '01',
        title: 'Turn raw files into verifiable evidence',
        project: 'Multimodal Knowledge Engine',
        description:
          'Preserve exact source page or timestamp before publishing into active search.',
      },
      {
        index: '02',
        title: 'Revise judgment as new evidence arrives',
        project: 'Decision Research Agent',
        description:
          'Keep field notes, competing explanations, and next verification steps on one desk.',
      },
      {
        index: '03',
        title: 'Keep high-stakes decisions human-governed',
        project: 'Night Voyager',
        description:
          'Place confirmed facts, route trade-offs, and next actions inside a durable workflow.',
      },
    ],
  },
  aiNative: {
    eyebrow: 'AI-native Engineering',
    title: 'AI accelerates implementation; I own judgment and outcomes.',
    description:
      'I work daily with Codex, Claude Code, and Gemini for design exploration, implementation, and cross-review. Problem framing, architecture boundaries, evaluation criteria, code review, root-cause debugging, and final acceptance stay with me.',
    principles: [
      {
        index: '01',
        title: 'Frame the problem and boundaries first',
        description:
          'Define the goal, source of truth, non-negotiable boundaries, and what counts as done.',
      },
      {
        index: '02',
        title: 'Make every implementation verifiable',
        description:
          'Validate behavior with deterministic tests, browser checks, and diff review—never mistaking generation speed for shipping quality.',
      },
      {
        index: '03',
        title: 'Own the final result end to end',
        description:
          'When defects surface, isolate root causes, fix them, and re-verify before signing off.',
      },
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'Understand the workflow first, then decide where AI belongs.',
    paragraphs: [
      'Trained in automation engineering, I later worked across study-abroad consulting, sales, and business operations. Those years taught me to map how real work runs before deciding where AI actually creates leverage.',
      'Moving into AI Agent engineering, I brought that discipline into three open-source systems: define state, authority, and verification boundaries first, then choose models, tools, and engineering architecture.',
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Looking for an engineer who ships grounded Agents into real workflows? Let’s talk.',
    description: 'Try an interactive case above, then inspect the public source and release proofs.',
    email: 'tao.i@outlook.com',
    github: 'https://github.com/iTao-AI',
  },
} as const

export const productPreviewsEn = [
  {
    question: 'The dashboard turned green—can we skip manual review?',
    guideLabel: 'Open DRA walkthrough',
    stages: [
      {
        action: 'Thu initial call',
        heading: 'Verify how the green status appeared first',
        signals: [
          { label: 'Old invoice A-17', value: 'Turned green' },
          { label: 'New invoice A-26', value: 'Still open' },
        ],
        consequence:
          'Integration suspects an event replay; AR suspects the customer actually paid the old invoice. Current records warrant checking both hypotheses.',
        evidence: {
          label: 'Show Thursday handoff quote',
          text: 'Support screenshot only shows a £2,000 customer payment with no invoice number.',
        },
      },
      {
        action: 'Open Fri follow-up',
        heading: 'Same £2,000, two records pointing to different invoices',
        signals: [
          { label: 'Payment application', value: 'Old invoice A-17' },
          { label: 'Remittance advice', value: 'New invoice A-26' },
        ],
        consequence:
          'A-17 had only one state transition. The AR lead approves rule comparison on a sandbox copy only—live invoices stay under manual review.',
        evidence: {
          label: 'Show Friday follow-up quote',
          text: 'Read-only ledger shows £2,000 entered customer cash balance with no reference memo; application points to A-17.',
          corroboration:
            'AR lead matched the bank trace to the customer remittance advice, which explicitly specifies £2,000 as the first payment for A-26.',
        },
      },
    ],
  },
  {
    question: 'After finding a snippet, can you still jump back to the exact source?',
    guideLabel: 'Open MKE Evidence tour',
    stages: [
      {
        action: 'Verified hit',
        heading: 'This transcript hit carries exact provenance',
        signals: [
          { label: 'Media source', value: 'short-audio.mp4' },
          { label: 'Timestamp', value: '1.2–2.2 s' },
        ],
        consequence:
          'Search returns the verbatim span and timestamp from the active publication so callers can verify directly.',
        evidence: {
          label: 'Show transcript quote',
          text: 'Active publication search finds spoken timestamp proof.',
        },
      },
      {
        action: 'On update failure',
        heading: 'The last good publication stays queryable',
        signals: [
          { label: 'New run', value: 'Failed' },
          { label: 'Active publication', value: 'Unchanged' },
        ],
        consequence:
          'When re-ingestion fails, callers continue querying previously published evidence without corruption.',
        evidence: {
          label: 'Show public evidence frame',
          text: 'active_publication_impact=unchanged',
        },
      },
      {
        action: 'When no match',
        heading: 'Explicit refusal instead of fabricated answer',
        signals: [
          { label: 'Retrieval status', value: 'Insufficient evidence' },
          { label: 'Citable results', value: '0 items' },
        ],
        consequence:
          'Callers can refine the query or add materials; empty results are returned explicitly.',
        evidence: {
          label: 'Show public evidence frame',
          text: 'answer_status=insufficient_evidence',
        },
      },
    ],
  },
  {
    question: 'When a family proposes a new budget, who approves the next step?',
    guideLabel: 'Open Night Voyager replay',
    stages: [
      {
        action: 'Family proposes budget',
        heading: 'Budget proposal awaits advisor confirmation',
        signals: [
          { label: 'Family proposal', value: 'CNY 300k–400k' },
          { label: 'Confirmed by', value: 'Assigned advisor' },
        ],
        consequence:
          'Planning reads confirmed facts only. The advisor verifies the budget before explicitly starting planning.',
        evidence: {
          label: 'Show role authority note',
          text: 'Family submits a budget proposal; the assigned advisor must confirm it before planning can start.',
        },
      },
      {
        action: 'Advisor confirms budget',
        heading: 'Confirmed fact triggers a new planning revision',
        signals: [
          { label: 'Budget status', value: 'Confirmed' },
          { label: 'Planning input', value: 'New case revision' },
        ],
        consequence:
          'Planning compares routes against confirmed terms. The advisor still reviews results before sending to the family.',
        evidence: {
          label: 'Show planning note',
          text: 'After confirming facts in collaboration view, the advisor explicitly launches a planning run.',
        },
      },
      {
        action: 'View family receipt',
        heading: 'After advisor review, the family signs off',
        signals: [
          { label: 'Confirmed route', value: 'Australia' },
          { label: 'Accepted range', value: 'CNY 305.5k–400k' },
        ],
        consequence:
          'The chosen route, accepted budget band, and family confirmation are saved in one case decision receipt.',
        evidence: {
          label: 'Show receipt note',
          text: 'The receipt persists the family’s final choice and explicitly accepted budget band.',
        },
      },
      {
        action: 'Documents blocked',
        heading: 'Execution pauses cleanly for advisor reassessment',
        signals: [
          { label: 'Prior execution', value: 'History preserved' },
          { label: 'Next step', value: 'Explicit sign-off' },
        ],
        consequence:
          'The advisor resumes reassessment with full visibility into prior approvals, pause reason, and handoff context.',
        evidence: {
          label: 'Show handoff note',
          text: 'When document prep stalls, reassessment preserves prior execution and handoff; resuming requires separate authorization.',
        },
      },
    ],
  },
] as const

export const projectsEn: Record<
  string,
  {
    eyebrow: string
    headline: string
    summary: string
    role: string
    actions: readonly string[]
    problem: string
    approach: string
    humanBoundary: string
    normalPath: string
    failurePath: string
    personalWork: readonly string[]
    decisions: readonly { title: string; body: string }[]
    visuals: readonly { alt: string; caption: string }[]
    publicSourceSummary: string
    boundary: string
  }
> = {
  'decision-research-agent': {
    eyebrow: 'Fieldwork Desk · Vision Desk',
    headline: 'As field records arrive, business judgment updates with proof.',
    summary:
      'An evidence-grounded Decision Copilot for FDEs and business analysts. Synthesize raw field notes into competing explanations and role-specific interviews, re-read evidence when follow-ups arrive, and write human-editable handoff drafts.',
    role: 'Owned product direction, architecture boundaries, evaluation criteria, and stage acceptance—orchestrating Gemini (Vision Desk UI exploration & implementation) and Codex (backend integration, fixes, and regression verification).',
    actions: ['Initial Call', 'Verify Follow-Up', 'Read Handoff'],
    problem:
      'Early field discovery starts with scattered notes and conflicting stakeholder stories. When follow-up records land, teams need to know which judgment changed and whom to ask next.',
    approach:
      'Keep material versions, business context, role interviews, and structured diagnosis in one project with direct source readback. Public web research runs only on explicitly approved questions.',
    humanBoundary:
      'Operators grant model access per material version, verify proposals against source text, and own the official working draft.',
    normalPath:
      'Ingest a shift handoff note, generate competing explanations and role-specific questions, then re-read follow-up records to revise the next step.',
    failurePath:
      'When evidence is thin or conflicting, keep open items visible instead of forcing a conclusion; model extrapolations are verified by the operator before adoption.',
    personalWork: [
      'Scoped the highest-value FDE slice: moving from messy fieldwork into verifiable opportunity diagnosis',
      'Defined per-version material authorization, source readback, and human-owned working draft boundaries',
      'Evaluated initial and follow-up runs with live models and synthetic blind cases, using failure evidence to guide iteration',
    ],
    decisions: [
      {
        title: 'Center investigation on the next business decision',
        body: 'Have the Agent organize competing explanations, evidence gaps, and targeted questions while preserving prior evidence when follow-ups revise the call.',
      },
      {
        title: 'Separate local fieldwork from public research',
        body: 'Enterprise records stay inside version-authorized local diagnosis; only explicitly approved public questions invoke open research.',
      },
      {
        title: 'Keep handoff drafts human-owned',
        body: 'Maintain a clear line between source quotes, model candidates, and operator phrasing for accountable handoffs.',
      },
    ],
    visuals: [
      {
        alt: 'DRA business context desk showing competing explanations and key evidence for invoice review',
        caption: 'Synthetic local desk case: framing whether green invoices can exit manual review.',
      },
      {
        alt: 'DRA context evolving after follow-up invoice records arrive',
        caption: 'After follow-up records arrive: verify event logs and payment allocation while keeping unverified invoices bounded.',
      },
      {
        alt: 'DRA opportunity diagnosis and human-editable working handoff draft',
        caption: 'Turn verified evidence and next steps into an editable working draft for operator sign-off.',
      },
    ],
    publicSourceSummary:
      'Vision Desk ships local intake, business context, role interviews, diagnosis, and editable handoff drafts; release evidence includes live-model runs on synthetic invoice records.',
    boundary:
      'Captures come from the local desk running on synthetic invoice records; live-model candidates still require operator verification.',
  },
  'night-voyager': {
    eyebrow: 'Workflow Product · Long-Horizon Study-Abroad Planning',
    headline: 'Turn one consultation into a durable, multi-role decision workflow.',
    summary:
      'Built for evolving study-abroad planning: persist advisor-confirmed client facts, compare routes as budgets shift, require advisor review before family sign-off, and generate decision receipts with action timelines.',
    role: 'Independently designed and built the long-horizon consulting workflow, role-based state authority, memory boundaries, and advisor review workbench.',
    actions: ['Confirm Facts', 'Compare Routes', 'Action Plan'],
    problem:
      'Study-abroad planning spans months with changing constraints and multiple participants. Chat threads blur what was merely discussed versus confirmed, and who owns the next step.',
    approach:
      'Version facts and plans inside one client case. When budgets change, explicitly trigger a new planning revision, pass through advisor review and family confirmation, and hand off cleanly to execution.',
    humanBoundary:
      'Agents organize records, flag conflicts, and propose options, but never pick routes for the advisor or advance key actions without client sign-off.',
    normalPath:
      'Advisor confirms client terms into a fact revision; system compares routes; reviewed judgment goes to family sign-off, creating a decision receipt and action timeline.',
    failurePath:
      'When budgets shift, facts conflict, or evidence is missing, execution stops cleanly, records the blocker, and routes back to advisor reassessment.',
    personalWork: [
      'Modeled consulting, fact confirmation, route evaluation, and follow-up as durable business states',
      'Designed role permissions and sign-off boundaries across student, family, advisor, and Agent',
      'Implemented long-term memory candidates, human review, decision receipts, and blocked-state recovery UI',
    ],
    decisions: [
      {
        title: 'Long-term memory stores confirmed facts, not raw chat logs',
        body: 'Only verified, reusable information enters the client profile; preference updates retain version history and provenance.',
      },
      {
        title: 'Advisors own high-stakes judgment',
        body: 'Agents synthesize options and trade-offs; advisors verify facts and risks before clients decide whether to execute.',
      },
      {
        title: 'Plan changes must halt and recover safely',
        body: 'When constraints shift, the system stops the old plan for reassessment instead of extrapolating on stale premises.',
      },
    ],
    visuals: [
      {
        alt: 'Night Voyager advisor workbench overview with confirmed client facts and route comparison',
        caption: 'Advisor workbench: move from confirmed client facts into route comparison and review.',
      },
      {
        alt: 'Night Voyager confirmed decision receipt and action timeline',
        caption: 'After confirmation: reviewed route turns into a persisted decision receipt and action timeline.',
      },
      {
        alt: 'Night Voyager blocked execution and reassessment handoff screen',
        caption: 'When conditions change: prior execution halts cleanly with reason preserved for reassessment.',
      },
    ],
    publicSourceSummary:
      'Adjusts confirmed budget in a synthetic case, re-runs planning with fresh advisor review and family consent, and preserves a copyable reassessment handoff when execution pauses.',
    boundary:
      'Screens come from a deterministic local synthetic case and do not represent real clients, admissions advice, or commercial services.',
  },
  'multimodal-knowledge-engine': {
    eyebrow: 'Multimodal Evidence Engine · Search, Read & Cite',
    headline: 'Let Agents find materials, read exact text, and verify citations.',
    summary:
      'Turns local PDFs, audio, and bounded short videos into searchable, exact-read evidence with page numbers, timestamps, and publication versions—callable via CLI/MCP and exportable to a single-file offline HTML viewer.',
    role: 'Independently designed and built multimodal intake, atomic publication, exact-read retrieval, stdio MCP interface, and offline library viewer.',
    actions: ['Read & Cite', 'Inspect Search', 'Failure Recovery'],
    problem:
      'After matching a snippet, callers still need exact full text, page/timestamp locators, and clear guarantees about what remains valid when previews truncate or re-ingestion fails.',
    approach:
      'Parse files with exact source locators and publish atomically only after validation; callers select a source before searching and exact-reading. Verified exports bundle into a standalone offline HTML viewer.',
    humanBoundary:
      'Callers see source, locator, and explicit gaps; on failure or missing evidence, MKE returns structured boundaries instead of filling gaps with guessed prose.',
    normalPath:
      'Ingest and publish sources, discover and scope a source, then search, exact-read, and verify citations. The offline viewer reads exported snapshots without reopening original binaries.',
    failurePath:
      'Failed runs never replace the active publication; no-match Ask returns insufficient evidence; truncated results flag incompleteness; stale evidence prompts fresh search.',
    personalWork: [
      'Designed state boundaries across intake, Evidence, Publication, and active search',
      'Implemented PDF & bounded media processing, provenance locators, retrieval, export, and stdio MCP tools',
      'Built deterministic verification covering failure isolation, version switching, and external Agent calls',
    ],
    decisions: [
      {
        title: 'Every Evidence row carries source and locator',
        body: 'Text, page or timestamp, and publication version travel together so downstream Agents can cite and verify.',
      },
      {
        title: 'Publication governs what enters search',
        body: 'Completed parsing does not make data live; only a validated Publication swaps the active version.',
      },
      {
        title: 'Expose gaps rather than papering over them',
        body: 'Insufficient evidence, parse failures, or incomplete context return explicit states so callers decide whether to add files or stop.',
      },
    ],
    visuals: [
      {
        alt: 'MKE offline library viewer showing sources, extracted text, page numbers, and copyable citations',
        caption: 'Offline viewer generated from repo fixtures: pick a source, read full stored text, and copy provenance-backed citations.',
      },
      {
        alt: 'MKE active publication search frame showing source and timestamp locator',
        caption: 'Search & publication technical frame: only validated publications enter results with exact source locators.',
      },
      {
        alt: 'MKE failure isolation recovery frame showing previous active publication retained',
        caption: 'Failure-isolation technical frame: incomplete runs never overwrite the active publication.',
      },
    ],
    publicSourceSummary:
      'Select a source, search and exact-read Evidence within it without borrowing across sources on misses, and export verified snapshots into a single-file offline HTML viewer.',
    boundary:
      'First visual is the offline viewer built from repo samples; the next two are standalone search/recovery technical frames rather than one continuous UI flow. Does not represent a hosted service.',
  },
}

export const uiCopy = {
  zh: {
    navAria: '主导航',
    homeAria: '杨涛的作品集首页',
    previewSectionAria: '产品互动案例',
    previewPickerAria: '选择要体验的产品',
    previewStageAria: '切换案例步骤',
    caseReplayBadge: '案例回放',
    verifyPublicSource: '核对公开出处 ↗',
    viewCaseAndImpl: '查看案例与实现',
    flagshipIndex: '01 / 旗舰工程项目',
    myRole: '我的职责',
    howItAdvances: '怎样推进',
    whenItStops: '什么时候停下',
    viewFullCase: '查看完整案例',
    viewGithub: '查看 GitHub',
    openTour: '打开在线导览',
    selectedWorkTitle: '从真实界面了解咨询协作与资料回查。',
    selectedWorkSubtitle:
      '一个处理长期协作中的事实、路线与人工确认；一个处理本地资料进入 Agent 前的来源、发布与检索。',
    openOriginalImage: '打开原图',
    backToPortfolio: '返回作品集',
    problemHeading: '这个项目要解决什么问题',
    workflowAdvance: '工作怎样向前推进',
    workflowStop: '失败时怎样停下来',
    workflowHuman: '人工判断在哪里',
    decisionsHeading: '我做的关键取舍',
    decisionsSub: '这些取舍决定了模型能看见什么、能做什么，以及结果在什么条件下才可以进入下一步。',
    myWorkHeading: '我实际完成的工作',
    techHeading: '技术实现与可核验入口',
    stackTitle: '技术栈',
    keywordsTitle: 'Agent 工程关键词',
    opsTitle: '操作与源码',
    publicSourceLink: '公开源码 ↗',
    readGuideLink: '阅读当前流程指南 ↗',
    stableReleaseLink: '稳定 Release',
    boundarySummary: '当前展示边界',
    boundaryNote: '图片来自已核对的公开源码；当前流程与稳定 Release 分别通过上方链接查看。',
    captureCommitLabel: '图片公开来源提交：',
    factsCheckedLabel: '公开内容核对：',
    sourceCommitLabel: '源码提交：',
    releaseScopeText: (label: string) => `以下流程来自稳定版 ${label}。`,
    currentScopeText: (label: string) => `以下流程来自 ${label} 之后的公开源码。`,
    publicProjectsAria: '公开项目',
  },
  en: {
    navAria: 'Main navigation',
    homeAria: 'Yang Tao Portfolio Home',
    previewSectionAria: 'Interactive product cases',
    previewPickerAria: 'Select product case',
    previewStageAria: 'Switch case stage',
    caseReplayBadge: 'Case Replay',
    verifyPublicSource: 'Verify public source ↗',
    viewCaseAndImpl: 'Case study & implementation',
    flagshipIndex: '01 / Flagship Engineering Project',
    myRole: 'My Role',
    howItAdvances: 'How It Moves Forward',
    whenItStops: 'When It Stops',
    viewFullCase: 'Full case study',
    viewGithub: 'View GitHub',
    openTour: 'Open live walkthrough',
    selectedWorkTitle: 'Real interfaces for multi-role workflows and evidence retrieval.',
    selectedWorkSubtitle:
      'One governs confirmed facts, route trade-offs, and sign-offs over time; the other keeps local files traceable before any Agent retrieves them.',
    openOriginalImage: 'Open full image',
    backToPortfolio: 'Back to portfolio',
    problemHeading: 'What problem this system solves',
    workflowAdvance: 'How work moves forward',
    workflowStop: 'How it stops on failure',
    workflowHuman: 'Where human judgment sits',
    decisionsHeading: 'Key architectural trade-offs',
    decisionsSub: 'These boundaries govern what models can read, what they can propose, and when output can advance.',
    myWorkHeading: 'What I personally built & owned',
    techHeading: 'Technical implementation & verification',
    stackTitle: 'Tech Stack',
    keywordsTitle: 'Agent Engineering Focus',
    opsTitle: 'Runbooks & Source',
    publicSourceLink: 'Public source ↗',
    readGuideLink: 'Read workflow runbook ↗',
    stableReleaseLink: 'Stable Release',
    boundarySummary: 'Showcase & verification boundary',
    boundaryNote: 'Visuals come from verified public source commits; inspect the workflow runbook and stable release above.',
    captureCommitLabel: 'Visual capture commit: ',
    factsCheckedLabel: 'Public facts verified: ',
    sourceCommitLabel: 'Source commit: ',
    releaseScopeText: (label: string) => `Workflow documented from stable release ${label}.`,
    currentScopeText: (label: string) => `Workflow documented from public source after ${label}.`,
    publicProjectsAria: 'Open-source projects',
  },
} as const
