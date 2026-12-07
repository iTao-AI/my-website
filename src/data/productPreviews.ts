import { projects } from './projects'

const draSource = 'https://github.com/iTao-AI/decision-research-agent/blob/66d0e44ceb4a2e09fe0086207925ee79c05f656c/examples/fieldwork/vision-desk-tour'
const mkeSource = 'https://github.com/iTao-AI/multimodal-knowledge-engine/blob/v0.1.7/docs/evidence-workspace'
const nvOperations = 'https://github.com/iTao-AI/night-voyager/blob/v0.1.6/docs/operations/'
const nvSource = nvOperations + 'connected-demo.md'

interface PreviewStage {
  action: string
  heading: string
  signals: readonly { label: string; value: string }[]
  consequence: string
  evidence: { label: string; text: string; corroboration?: string; url: string }
}

interface ProductPreview {
  label: string
  product: (typeof projects)[number]
  theme: 'moss' | 'ocean' | 'indigo'
  question: string
  guide: { label: string; url: string }
  stages: readonly [PreviewStage, ...PreviewStage[]]
}

export const productPreviews = [
  {
    label: 'DRA',
    product: projects[0],
    theme: 'moss',
    question: '看板变绿，可以跳过人工复核吗？',
    guide: { label: '打开 DRA 在线导览', url: 'https://itao-ai.github.io/decision-research-agent/' },
    stages: [
      {
        action: '周四初判',
        heading: '先查绿灯是怎么来的',
        signals: [
          { label: '旧票 A-17', value: '看板变绿' },
          { label: '新票 A-26', value: '仍未关闭' },
        ],
        consequence: '接口同事怀疑事件重放，应收同事怀疑旧票确实已付。现有记录支持继续查这两条线索。',
        evidence: {
          label: '展开周四交班原句',
          text: '客服的截图只看得出客户发了一笔 2,000 英镑，没带票号。',
          url: draSource + '/initial.txt',
        },
      },
      {
        action: '打开周五补件',
        heading: '同一笔 £2,000，两份记录指向不同发票',
        signals: [
          { label: '款项应用记录', value: '旧票 A-17' },
          { label: '客户汇款通知', value: '新票 A-26' },
        ],
        consequence: 'A-17 的事件记录只有一次状态变化。应收组长只批准在内测副本比较规则，真单继续人工复核。',
        evidence: {
          label: '展开周五补件原句',
          text: '只读明细显示该笔 2,000 英镑进了榛湾的客户现金余额，转账附言没写票号，应用记录指向 A-17。',
          corroboration: '应收组长用银行追踪号核对客户当天的汇款通知，通知明确写给 A-26 付首笔 2,000 英镑。',
          url: draSource + '/followup.txt',
        },
      },
    ],
  },
  {
    label: 'MKE',
    product: projects[2],
    theme: 'ocean',
    question: '找到一条资料后，还能回到原位置吗？',
    guide: {
      label: '打开 MKE 项目指南',
      url: 'https://github.com/iTao-AI/multimodal-knowledge-engine/tree/v0.1.7#readme',
    },
    stages: [
      {
        action: '查到结果',
        heading: '这条转写有出处',
        signals: [
          { label: '媒体来源', value: 'short-audio.mp4' },
          { label: '时间戳', value: '1.2–2.2 秒' },
        ],
        consequence: '检索返回已发布版本里的原句和时间戳，供调用方继续核查。',
        evidence: {
          label: '展开转写原句',
          text: 'Active publication search finds spoken timestamp proof.',
          url: mkeSource + '/evidence-publication-search.html',
        },
      },
      {
        action: '更新失败时',
        heading: '有效版本继续提供检索',
        signals: [
          { label: '新一轮处理', value: '失败' },
          { label: '当前发布版本', value: '继续有效' },
        ],
        consequence: '导入出错时，使用者仍能从之前成功发布的资料回查出处。',
        evidence: {
          label: '展开公开证据帧',
          text: 'active_publication_impact=unchanged',
          url: mkeSource + '/evidence-insufficient-recovery.html',
        },
      },
      {
        action: '没有匹配时',
        heading: '这次没有足够的证据',
        signals: [
          { label: '检索状态', value: '证据不足' },
          { label: '可引用结果', value: '0 条' },
        ],
        consequence: '调用方可以换问题或补材料。空结果仍会明确返回。',
        evidence: {
          label: '展开公开证据帧',
          text: 'answer_status=insufficient_evidence',
          url: mkeSource + '/evidence-insufficient-recovery.html',
        },
      },
    ],
  },
  {
    label: 'Night Voyager',
    product: projects[1],
    theme: 'indigo',
    question: '家庭提出预算后，谁来确认下一步？',
    guide: { label: '打开 Night Voyager 走查', url: nvSource },
    stages: [
      {
        action: '家长提出预算',
        heading: '预算提议等待顾问确认',
        signals: [
          { label: '家长提议', value: '30–40 万元' },
          { label: '由谁确认', value: '指定顾问' },
        ],
        consequence: '规划读取已确认事实。顾问要先核对预算，再明确启动规划。',
        evidence: {
          label: '展开角色分工说明',
          text: '家长提出预算，指定顾问确认，之后才能启动方案规划。',
          url: nvOperations + 'collaboration-walkthrough.md',
        },
      },
      {
        action: '顾问确认预算',
        heading: '新事实确认后，顾问主动启动规划',
        signals: [
          { label: '预算状态', value: '已确认' },
          { label: '规划输入', value: '新的案例修订' },
        ],
        consequence: '规划根据已确认条件比较路线。顾问仍须审核结果，才能交给家庭选择。',
        evidence: {
          label: '展开规划说明',
          text: '从协作页确认事实后进入规划页，再由顾问明确创建规划任务。',
          url: nvOperations + 'collaboration-walkthrough.md',
        },
      },
      {
        action: '查看家庭回执',
        heading: '顾问审核后，由家长确认选择',
        signals: [
          { label: '确认路线', value: '澳大利亚' },
          { label: '家长接受区间', value: '30.55–40 万元' },
        ],
        consequence: '路线、接受区间和家长的确认保存在同一案例的决策回执。',
        evidence: {
          label: '展开回执说明',
          text: '回执保留家庭最终选择和明确接受的预算区间。',
          url: nvSource,
        },
      },
      {
        action: '文件准备受阻',
        heading: '原执行暂停，顾问重新评估',
        signals: [
          { label: '原执行', value: '保留历史' },
          { label: '下一步', value: '单独授权' },
        ],
        consequence: '顾问可以接手续评，仍能读到此前确认、暂停原因和交接内容。',
        evidence: {
          label: '展开交接说明',
          text: '计划执行受阻后，重评保留原执行与已有交接，继续前需要单独授权。',
          url: nvSource,
        },
      },
    ],
  },
] satisfies readonly ProductPreview[]
