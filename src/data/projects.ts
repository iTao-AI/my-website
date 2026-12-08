export type ProjectVisualState = 'overview' | 'normal' | 'blocked'

export interface ProjectVisual {
  src: string
  alt: string
  width?: number
  height?: number
  caption: string
  state: ProjectVisualState
}

export interface ProjectDecision {
  title: string
  body: string
}

export interface Project {
  slug: string
  title: string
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
  decisions: readonly ProjectDecision[]
  stack: readonly string[]
  keywords: readonly string[]
  visuals: readonly ProjectVisual[]
  githubUrl: string
  releaseUrl: string
  releaseLabel: string
  publicSource: {
    commit: string
    guidePath: string
    summary: string
    scope: 'release' | 'current-source'
  }
  tourUrl: string
  captureCommit: string
  boundary: string
  accent: 'blue' | 'green' | 'rust'
}

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const publicFactsCheckedOn = '2026-12-07'

export const projects: Project[] = [
  {
    slug: 'decision-research-agent',
    title: 'Decision Research Agent',
    eyebrow: '业务调查案头 · Vision Desk',
    headline: '现场记录不断补齐，业务判断跟着更新。',
    summary:
      '面向 FDE 和业务分析的调查案头。从现场记录整理业务脉络与竞争解释，为不同角色准备追问。新材料到手后重读证据，再把研判写进可编辑的交接稿。',
    role: '我主导产品方向、架构边界、评测标准与阶段验收，编排 Gemini（Vision Desk 界面探索与实现）与 Codex（后端集成、修正与回归验收）协同交付。',
    actions: ['查看初判', '核对补件', '阅读交接稿'],
    problem:
      '调研起步时，记录零散、不同角色的解释互相冲突。补件到了，还得知道哪项判断该改、下一次去问谁。',
    approach:
      '把材料版本、业务脉络、角色追问和结构化诊断放进同一项目，给关键环节连接可回读的原文。需要公开研究时，可将单独批准的问题交给 Decision Research。',
    humanBoundary:
      '操作者按版本授权模型读取材料，核查建议并维护正式的业务判断和交接稿。',
    normalPath:
      '收下交班记录，提出几种解释并准备分角色访谈。补件回流后读原文，复核变化并修订下一步。',
    failurePath:
      '来源不足或互相冲突时，先保留未决事项和证据，继续核查。模型候选可能外推，采纳前由操作者核证。',
    personalWork: [
      '选择最值得验证的 FDE 切片，从现场调查之后的业务诊断开始',
      '设定材料按版本授权、引用回读及人工维护工作稿的边界',
      '以真实模型和合成盲例验收首件与补件，依据失败证据调整下一步研发',
    ],
    decisions: [
      {
        title: '调查围绕下一项业务决定',
        body: '让 Agent 组织竞争解释、关键信息缺口和下一次提问。补件改变判断时保留旧的依据供回查。',
      },
      {
        title: '本地调查与公开研究各有入口',
        body: '企业材料随版本授权留在诊断边界，单独批准的公开问题才会进入原生 Research。',
      },
      {
        title: '交接稿由操作者维护',
        body: '保留原文、模型候选与人工措辞之间的区别，方便核对后修订和继续跟进。',
      },
    ],
    stack: ['Python', 'FastAPI', 'DeepAgents', 'LangGraph', 'React', 'SQLite'],
    keywords: [
      'Agent Harness', 'Evidence', 'Context Engineering', 'Business Discovery', 'HITL', 'Research',
    ],
    visuals: [
      {
        src: assetUrl('images/decision-research-agent/discovery.png'),
        width: 1440,
        height: 980,
        alt: 'DRA 业务脉络显示发票调查的竞争解释和关键证据',
        caption: '本地案头的合成案例：围绕绿单是否退出人工复核整理调查起点。',
        state: 'overview',
      },
      {
        src: assetUrl('images/decision-research-agent/evolved.png'),
        width: 1440,
        height: 980,
        alt: 'DRA 业务脉络随发票补件变化的候选与证据',
        caption: '补件进入后，核对事件记录和款项归属，并保留其他发票仍待查的边界。',
        state: 'normal',
      },
      {
        src: assetUrl('images/decision-research-agent/draft.png'),
        width: 1440,
        height: 980,
        alt: 'DRA 将诊断建议整理为可编辑的人工工作稿',
        caption: '把证据和下一步写进工作稿，由操作者核对、编辑与交接。',
        state: 'blocked',
      },
    ],
    githubUrl: 'https://github.com/iTao-AI/decision-research-agent',
    releaseUrl:
      'https://github.com/iTao-AI/decision-research-agent/releases/tag/v0.2.2',
    releaseLabel: 'v0.2.2',
    tourUrl: 'https://itao-ai.github.io/decision-research-agent/',
    publicSource: {
      commit: '66d0e44ceb4a2e09fe0086207925ee79c05f656c',
      guidePath: 'docs/operations/desk-vision-v4.md',
      summary:
        'Vision Desk 包含收件、业务脉络、分角色访谈、诊断和可编辑工作稿；发布证据包含真实模型对合成发票材料的研判。',
      scope: 'release',
    },
    captureCommit: '66d0e44ceb4a2e09fe0086207925ee79c05f656c',
    boundary:
      '界面来自本地案头；发票为合成业务材料，历史真实模型运行的候选仍需人工复核。',
    accent: 'blue',
  },
  {
    slug: 'night-voyager',
    title: 'Night Voyager',
    eyebrow: '业务协作项目 · 长期留学决策',
    headline: '把一次咨询，变成可以持续跟进的留学决策流程。',
    summary:
      '围绕预算变化等咨询场景，保存顾问已确认的客户条件，比较留学路线并修订方案。顾问复核后，由学生或家长确认选择，形成决策回执与行动时间线。',
    role: '独立完成长期咨询流程、状态权限、记忆边界和顾问审核工作台的产品与工程实现。',
    actions: ['确认事实', '比较路线', '形成行动计划'],
    problem:
      '留学规划会持续数月甚至更久，条件会变化，参与者也不止一个。一次聊天很难分清哪些只是讨论、哪些已经确认、下一步由谁负责。',
    approach:
      '同一客户案例保留事实与方案版本。预算变化后，显式启动新一轮规划，再经过顾问审核和客户确认，把新的选择交给后续执行流程。',
    humanBoundary:
      'Agent 可以整理材料、发现矛盾并提出方案，但不会替顾问决定路线，也不会在客户确认前推进关键行动。',
    normalPath:
      '顾问核对客户条件后形成事实版本，系统据此比较路线；审核通过的判断进入客户确认，生成回执和行动时间线，再把同一客户案例交给执行流程。',
    failurePath:
      '预算变化、事实冲突或必要依据不足时，原方案停止推进，页面保留受阻原因并回到重新评估。',
    personalWork: [
      '把咨询、事实确认、路线研判和行动跟进拆成可持续的业务状态',
      '设计学生、家长、顾问与 Agent 之间的权限和确认关系',
      '实现长期记忆候选、人工审核、决策回执和受阻恢复界面',
    ],
    decisions: [
      {
        title: '长期记忆保存事实，不保存全部对话',
        body: '只有经过确认、后续仍有用的信息才进入客户档案；偏好变化时保留版本和来源。',
      },
      {
        title: '顾问对关键判断负责',
        body: 'Agent 提供信息整理与路线比较，顾问确认事实、风险和建议，客户再决定是否进入执行。',
      },
      {
        title: '计划变化必须能安全回退',
        body: '预算或条件变化时，系统停止原计划并重新评估，不在旧前提上继续生成看似完整的下一步。',
      },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'React', 'SSE', 'Docker'],
    keywords: [
      'State Management',
      'Long-term Memory',
      'Permissions',
      'HITL',
      'Durable Workflow',
      'Recovery',
    ],
    visuals: [
      {
        src: assetUrl('images/night-voyager/advisor-workspace-overview.png'),
        alt: 'Night Voyager 顾问工作台总览，显示客户事实、路线比较和人工判断区域',
        caption: '顾问工作台：从已确认的客户条件进入路线比较与人工判断。',
        state: 'overview',
      },
      {
        src: assetUrl('images/night-voyager/advisor-normal-path.png'),
        alt: 'Night Voyager 正常决策流程，显示决策回执和行动时间线',
        caption: '确认后的结果：路线判断转成决策回执和行动时间线。',
        state: 'normal',
      },
      {
        src: assetUrl('images/night-voyager/advisor-blocked-recovery.png'),
        alt: 'Night Voyager 预算变化后的受阻恢复界面',
        caption: '条件变化时：原计划停止，保留原因并重新评估。',
        state: 'blocked',
      },
    ],
    githubUrl: 'https://github.com/iTao-AI/night-voyager',
    releaseUrl: 'https://github.com/iTao-AI/night-voyager/releases/tag/v0.1.6',
    releaseLabel: 'v0.1.6',
    tourUrl: 'https://itao-ai.github.io/night-voyager/',
    publicSource: {
      commit: 'd11d31808e5a5c7d16d55350d6e6e4cd98c89422',
      guidePath: 'docs/operations/customer-revision-recovery.md',
      scope: 'current-source',
      summary:
        '在合成场景中调整同一客户案例的已确认预算，重新规划并取得新的顾问审核与家长同意；执行受阻后，可读取和复制已保存的重新评估交接摘要，原执行保持停止。',
    },
    captureCommit: 'd11d31808e5a5c7d16d55350d6e6e4cd98c89422',
    boundary:
      '页面展示使用本地确定性咨询场景，不代表真实客户、院校建议、录取结果或正式商业服务。',
    accent: 'green',
  },
  {
    slug: 'multimodal-knowledge-engine',
    title: 'Multimodal Knowledge Engine',
    eyebrow: '多模态资料工具 · 检索、读取与引用',
    headline: '让 Agent 找到资料、读取完整文本，并核对引用。',
    summary:
      '把本地 PDF、音频和受控短视频整理成可检索、可精确读取的资料，保留页码、时间戳与来源版本。通过 CLI / MCP 供 Agent 调用，也能导出离线查看器供人阅读和复制引用。',
    role: '独立设计并实现多模态资料处理、版本发布、检索与精确读取、MCP 接口和离线资料查看器。',
    actions: ['阅读与引用', '查看检索', '查看恢复'],
    problem:
      '找到一小段资料后，调用方往往还要读完整文本、确认页码和版本。预览被截断或资料重新处理时，也需要明确哪些内容仍然可用。',
    approach:
      '解析资料并保留来源位置，校验后发布可用版本；调用方先选资料，再检索与精确读取。已验证的导出快照可以生成独立 HTML 查看器。',
    humanBoundary:
      '调用方能够看到来源、位置和当前缺口；处理失败或信息不足时，系统返回明确边界，不用一段补写内容掩盖缺失。',
    normalPath:
      '导入并发布资料后，先发现和选择来源，再检索、精确读取与核对引用。离线查看器阅读导出快照中的文本，不重新打开原始 PDF 或媒体文件。',
    failurePath:
      '处理失败不替换当前有效版本；Ask 无匹配时返回证据不足，检索截断标明不完整，过期 Evidence 则提示重新搜索当前有效内容。',
    personalWork: [
      '设计 intake、Evidence、Publication 与 active search 之间的状态边界',
      '实现 PDF 与受控媒体处理、来源定位、检索、导出和 MCP 接口',
      '建立失败隔离、版本切换和外部 Agent 调用的确定性验证',
    ],
    decisions: [
      {
        title: 'Evidence 必须带着来源和位置',
        body: '正文、页码或时间戳、来源版本一起进入结果，外部 Agent 才能继续引用和核对。',
      },
      {
        title: '发布决定什么可以被检索',
        body: '处理完成不等于立即可用；只有成功 Publication 才能替换 active 版本。',
      },
      {
        title: '缺口应当被暴露，而不是被补写',
        body: '资料不足、解析失败或上下文不完整时返回明确状态，让调用方决定补充资料或停止回答。',
      },
    ],
    stack: ['Python', 'SQLite', 'PyMuPDF', 'faster-whisper', 'CLI', 'stdio MCP'],
    keywords: [
      'Multimodal RAG',
      'Evidence Provenance',
      'Publication',
      'Retrieval',
      'Context Completeness',
      'MCP',
    ],
    visuals: [
      {
        src: assetUrl('images/multimodal-knowledge-engine/compiled-library-viewer.png'),
        width: 2880,
        height: 1800,
        alt: 'MKE 离线资料查看器，显示资料列表、已提取文本、页码与可复制引用',
        caption: '仓库测试资料生成的离线查看器：选资料、读完整存储文本、复制带来源的引用。',
        state: 'overview',
      },
      {
        src: assetUrl('images/multimodal-knowledge-engine/evidence-publication-search.png'),
        alt: 'Multimodal Knowledge Engine Publication 检索结果，显示来源与定位信息',
        caption: '检索与发布的独立技术演示帧：只有成功发布的内容进入结果，并保留来源与位置。',
        state: 'normal',
      },
      {
        src: assetUrl('images/multimodal-knowledge-engine/evidence-insufficient-recovery.png'),
        alt: 'Multimodal Knowledge Engine 资料不足时的恢复界面',
        caption: '失败隔离的独立技术演示帧：不完整结果不会替换当前有效内容。',
        state: 'blocked',
      },
    ],
    githubUrl: 'https://github.com/iTao-AI/multimodal-knowledge-engine',
    releaseUrl:
      'https://github.com/iTao-AI/multimodal-knowledge-engine/releases/tag/v0.1.7',
    releaseLabel: 'v0.1.7',
    tourUrl: 'https://itao-ai.github.io/multimodal-knowledge-engine/',
    publicSource: {
      commit: 'a7112a41727f27d6908191c63d5e1fe6f86f0510',
      guidePath: 'docs/how-to/view-compiled-library.md',
      scope: 'current-source',
      summary:
        '先选择一份资料，再在该来源内查找 Evidence、读取完整文本并核对引用；无匹配时不借用其他来源补齐结果。已验证的导出快照还可生成单文件 HTML 阅读器。',
    },
    captureCommit: 'a7112a41727f27d6908191c63d5e1fe6f86f0510',
    boundary:
      '首图为用仓库测试资料生成的离线查看器；另两图为独立的检索／恢复演示帧，不能视为同一界面的连续操作。查看器只阅读已导出文本，不回读原始 PDF 或媒体，也不代表托管服务或真实客户部署。',
    accent: 'rust',
  },
]

export const flagshipProject = projects[0]
export const complementaryProjects = projects.slice(1)
