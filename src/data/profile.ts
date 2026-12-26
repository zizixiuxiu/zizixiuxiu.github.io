// ============================================================================
// 个人资料与作品集唯一数据源 (Single Source of Truth)
// ----------------------------------------------------------------------------
// 说明：
// 1. 只需修改下方 PROFILE 对象中的个人字段（姓名、邮箱、GitHub、电话、微信号等），
//    页面展示、顶部导航、底部联系方式与 A4 打印简历将自动同步更新。
// 2. 所有项目案例、架构链路与量化指标均已严格脱敏（不包含企业名称、内网地址或真实客户名）。
// ============================================================================

export type ProjectCategory =
  | '全部'
  | 'AI Agent 与 RAG'
  | '平台与自动化'
  | '业务系统与中台'
  | '端侧与硬件监控'
  | '创意与前端实验';

export interface ImpactMetric {
  id: string;
  value: string;
  unit?: string;
  label: string;
  detail: string;
}

export interface PipelineNode {
  id: string;
  step: string;
  title: string;
  tech: string;
  latency: string;
  role: string;
  invariants: string[];
  samplePayload: string;
}

export interface ArchitecturePipeline {
  id: string;
  shortLabel: string;
  title: string;
  summary: string;
  slaNote: string;
  nodes: PipelineNode[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, '全部'>;
  featured: boolean;
  year: string;
  role: string;
  summary: string;
  metrics: ProjectMetric[];
  stack: string[];
  problem: string;
  architecture: string[];
  productDecisions?: string[];
  highlights: string[];
  outcome: string;
  deliverables: string[];
  repoUrl?: string;
  companionRepos?: { label: string; url: string }[];
}

export interface FieldDecisionItem {
  id: string;
  code: string;
  projectId: string;
  projectCode: string;
  domain: string;
  title: string;
  before: string;
  afterSteps: {
    actor: string;
    action: string;
  }[];
  tradeoff: string;
  adoptionResult: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  domain: string;
  summary: string;
  items: {
    name: string;
    usage: string;
  }[];
}

export interface TimelineItem {
  period: string;
  title: string;
  scope: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  school: string;
  degree: string;
  major: string;
  note?: string;
}

export interface CoverageItem {
  id: string;
  module: string;
  count: number;
  unit: string;
  target: number;
  note: string;
}

export interface SystemBenchmarkCard {
  id: string;
  projectCode: string;
  title: string;
  headlineValue: string;
  headlineLabel: string;
  metrics: {
    label: string;
    value: string;
  }[];
  method: string;
}

// ----------------------------------------------------------------------------
// 1. 个人信息配置
// ----------------------------------------------------------------------------
export const PROFILE = {
  /** 你的真实姓名或常用技术署名 */
  name: '王美镪',
  /** 顶部左侧短标识（纯等宽文字前缀） */
  handle: 'ENG.PORTFOLIO',
  /** 主求职头衔 */
  role: 'AI 工程化与全栈系统工程师 · Agent / RAG 与工业自动化架构',
  /** 技术栈一句话摘要 */
  subRole: 'Python · TypeScript · React · LangGraph · Milvus · Docker · Temporal',
  /** 所在城市 */
  location: '中国 · 重庆',
  /** 求职状态文案（显示在顶部状态点旁） */
  availability: 'Open to Work · AI Agent 工程 / FDE 前沿部署 / 全栈系统架构',
  /** 联系邮箱 */
  email: '2165254976@qq.com',
  /** GitHub 主页链接 */
  github: 'https://github.com/zizixiuxiu',
  /** GitHub 展示标签 */
  githubDisplay: 'github.com/zizixiuxiu',
  /** 联系电话（公网留空；如需本地私下导出含手机号的 A4 PDF，可在不入库的 .env.local 配置 VITE_RESUME_PHONE） */
  phone: (import.meta.env.VITE_RESUME_PHONE ?? '').trim(),
  /** 微信 ID（公网留空；如需本地私下导出含微信号的 A4 PDF，可在不入库的 .env.local 配置 VITE_RESUME_WECHAT） */
  wechat: (import.meta.env.VITE_RESUME_WECHAT ?? '').trim(),
  /** 个人证件照路径（放到 public/avatar.jpg 后填写 '/avatar.jpg'；留空则显示预留相框） */
  avatar: '',
  /** 供 HR 与技术面试官 10 秒快速浏览的自我定位（2 句） */
  summary:
    '具备从生产级 AI Agent / RAG 知识库与企业制造本体建模，到分布式微服务编排、协议层自动化及工业级前端工作台的全链路独立交付能力。坚持深入一线做流程减法：把繁琐重复交给机器，把复核与拍板留给一线，让员工真正敢信、愿用 AI；配合确定性防呆门禁，在真实生产现场实现零培训高采纳与百倍级效率提升。',
  /** 右侧系统概览卡中的当前工程焦点 */
  telemetry: {
    primaryDomain: 'AI Agent Engineering + Full-Stack Systems',
    engineeringMode: 'Deterministic Gate & Ontology RAG',
    coreFocus: [
      'LangGraph + Milvus 企业级多路 RAG 与制造本体 Agent',
      'Temporal + Docker 多 Worker 文档微服务编排',
      '协议层 ERP/MES 自动化与确定性质量门禁',
      'React / TypeScript 工业级工作台与端侧零外发系统',
    ],
  },
};

// ----------------------------------------------------------------------------
// 2. 顶部核心量化成果条（严格对应真实可验证指标）
// ----------------------------------------------------------------------------
export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'ai-rag',
    value: '3,896+ SKU',
    label: '企业级多模态 RAG 与本体引擎',
    detail: 'LangGraph 三路并行召回 + RRF/Rerank + 389 色卡 + 394 表 7 对象制造本体',
  },
  {
    id: 'speedup',
    value: '192x',
    label: '稀疏大表解析加速',
    detail: 'openpyxl 160.7s 优化至 python-calamine 0.84s（6,499 行零差异）',
  },
  {
    id: 'workers',
    value: '12+',
    label: '生产级隔离能力 Worker',
    detail: 'Temporal 持久化编排 + Docker 容器隔离 + 飞书/企微双通道路由',
  },
  {
    id: 'tests',
    value: '700+',
    label: '全栈自动化单测与回归基线',
    detail: '196 PDF 反查 + 227 ERP 预检 + 96 协作看板 + 62 WMS + 47 海外核价 + 41 黄金回归（17 仓 50/50 门禁 + 258 接口契约零漂移）',
  },
];

// ----------------------------------------------------------------------------
// 3. 交互式系统架构拓扑数据（支持切换 4 条真实架构链路）
// ----------------------------------------------------------------------------
export const ARCHITECTURE_PIPELINES: ArchitecturePipeline[] = [
  {
    id: 'ai-agent-rag',
    shortLabel: 'AI 智能查价与问答',
    title: '飞书/企微智能查价、选材对比与跨系统业务问答链路',
    summary:
      '融合 LangGraph 双状态图（文档解析入库 + 三路并行检索查询）、PostgreSQL 多轮持久化 Checkpoint、Milvus 双集合向量检索与 7 对象制造本体，经飞书/企微双通道向一线业务提供可追溯、防幻觉的智能查价与查单服务。',
    slaNote: 'LangGraph 双图 + 三路召回 RRF/Rerank + 三层护栏 + 向量库故障优雅降级',
    nodes: [
      {
        id: 'rag-im-ingress',
        step: '01',
        title: '双端 IM 接入与意图早退',
        tech: 'Feishu WS / WeCom + intention_parse',
        latency: '~60ms 意图分流',
        role: '统一接入飞书与企业微信多轮自由对话，执行意图识别、领域护栏过滤与闲聊早退剪枝',
        invariants: [
          '非业务寒暄与越界请求在意图节点直接短路返回，不消耗下游向量与重排算力',
          '内置三层领域护栏，防止 Prompt 越权引导与无依据报价编造',
          '按会话 thread_id 绑定上下文，支持追问花色、基材、厚度与尺寸测算',
        ],
        samplePayload: `{
  "thread_id": "im_grp_9f2a1c",
  "node": "intention_parse",
  "intent": "pricebook_and_material_compare",
  "should_continue": true,
  "guardrail_tier": "STRICT_DOMAIN_L3"
}`,
      },
      {
        id: 'rag-ingest-graph',
        step: '02',
        title: '双图入库与表格语义化',
        tech: 'LangGraph Ingest + MinerU + Custom Chunker',
        latency: '512 MB 手册提纯',
        role: '经 pdf_to_md -> md_img_handle -> md_split -> product_recognize -> text_to_embedding 五节点完成离线结构化入库',
        invariants: [
          '将复杂 HTML/Markdown 价目表转写为自然语言键值对，显著提升向量召回与重排理解度',
          '产品实体与文档切片分库写入 MilvusProduct / MilvusChunk 双集合并做 L2 归一化',
          '原件与色卡图元归档至 MinIO，同步提纯 3,896 条结构化 SKU 与 389 张色卡映射',
        ],
        samplePayload: `{
  "graph": "IngestGraphState",
  "stages": [
    "pdf_to_md",
    "md_img_handle",
    "md_split",
    "product_recognize",
    "text_to_embedding"
  ],
  "milvus_collections": ["products", "chunks"],
  "sku_rows": 3896,
  "swatches": 389
}`,
      },
      {
        id: 'rag-parallel-recall',
        step: '03',
        title: '三路并行召回与 RRF 融合',
        tech: 'LangGraph Query + PyMilvus + HyDE + Web',
        latency: '并行扇出 / 汇聚',
        role: 'product_confirm 对齐型号/花色/厚度（9/12/18/21mm）后，并行触发向量召回、HyDE 假设文档召回与动态联网补召',
        invariants: [
          'embedding_search / hyde_search / web_search 三分支在状态图内并发执行并自动汇合',
          '通过 rrf_merge 倒数排名融合消除单一检索源偏差，兼顾精确型号与模糊口语描述',
          '按需动态决定是否开启外部检索，平衡知识时效性与响应延时',
        ],
        samplePayload: `{
  "node": "rrf_merge",
  "branches": [
    "embedding_search",
    "hyde_search",
    "web_search"
  ],
  "extracted_attrs": {
    "thickness": "18mm",
    "surface": "同步木纹"
  },
  "merged_candidates": 24
}`,
      },
      {
        id: 'rag-rerank-ontology',
        step: '04',
        title: '精排重排与本体确定性兜底',
        tech: 'Rerank + 7-Entity Ontology + Pricebook',
        latency: '< 180ms 精确回查',
        role: '对召回切片执行 chunks_rerank 精排；涉及价格核算与工单状态时直连结构化价目引擎与统一制造本体',
        invariants: [
          '关键价格字段（出厂价/零售价/加工费）强制由确定性结构化库核验，杜绝 LLM 数值幻觉',
          '向量库离线或降级时自动切换确定性型号/价目检索链路，核心查价服务 100% 不中断',
          '关联 394 张异构 ERP/MES 表抽象的 7 大制造本体对象，支持跨系统穿透问答',
        ],
        samplePayload: `{
  "node": "chunks_rerank",
  "vector_fallback_ready": true,
  "ontology_objects": ["ContractOrder", "WorkshopOrder", "MaterialSKU"],
  "verified_price_types": ["基础出厂价", "同步木纹出厂价"]
}`,
      },
      {
        id: 'rag-checkpoint-mcp',
        step: '05',
        title: 'PG 持久化会话与 MCP/流式输出',
        tech: 'AsyncPostgresSaver + SSE + MCP Adapters',
        latency: 'SSE 首字流式回传',
        role: '基于 PostgreSQL Checkpoint 持久化多轮对话状态，集成 langchain-mcp-adapters / openai-agents 工具扩展与流式输出',
        invariants: [
          '多轮对话历史与中间计算状态落盘 PostgreSQL，容器重启不丢上下文',
          '通过 MCP 协议与标准工具接口解耦业务查询能力，便于跨端 Agent 复用',
          '回答自动附带对应色卡缩略图与结构化对比表，直接服务一线报价与选材沟通',
        ],
        samplePayload: `{
  "checkpointer": "AsyncPostgresSaver",
  "tool_protocol": "langchain-mcp-adapters",
  "stream_mode": "custom_sse",
  "attached_swatch": "swatches/wood_grain_042.webp"
}`,
      },
      {
        id: 'rag-eval-guard',
        step: '06',
        title: 'Ragas 质量评测与幻觉防线',
        tech: 'Ragas Eval + Structured Guardrails',
        latency: '持续回归验收',
        role: '引入 ragas 评测框架与脱敏查价样本集，持续追踪召回率、忠实度与切块策略收益',
        invariants: [
          '每次调整 chunk 粒度、表格自然语言化模板或重排阈值前执行离线对照验证',
          '输出强制附带溯源依据与价格口径说明，未命中明确提示缺口而不猜测',
          '全链路日志与错误告警接入宿主机统一运维体系，支持灰度与一键回滚',
        ],
        samplePayload: `{
  "eval_framework": "ragas",
  "checked_dimensions": ["context_recall", "faithfulness", "price_exact_match"],
  "hallucination_guard": "PASS"
}`,
      },
    ],
  },
  {
    id: 'platform',
    shortLabel: '群聊单据自动核算',
    title: '飞书群聊单据自动核算、车间转码与归档交付链路',
    summary:
      '通过 IM WebSocket 网关接入群内非结构化文件与指令，由 Temporal 持久化工作流调度 12+ 独立 Docker Worker，并在交付前执行确定性质量门禁与对象存储归档。',
    slaNote: '端到端追踪码 + 并发隔离 + 每日快照/裸库 Git 秒级回滚',
    nodes: [
      {
        id: 'im-gw',
        step: '01',
        title: 'IM WebSocket 网关',
        tech: 'Node.js / WebSocket',
        latency: '~45ms 接入响应',
        role: '长连接消息事件消费、文件流下载、意图路由与会话幂等去重',
        invariants: [
          '支持群聊文件类型与命名规则预路由，拦截无效格式上传',
          '为每次请求注入唯一 Trace ID，串联全链路日志与错误码',
          '内置背压控制与断线重连，保障消息不漏不重',
        ],
        samplePayload: `{
  "trace_id": "GW-E3001/1130-29ff",
  "channel": "group_webhook",
  "attachment": { "magic": "OLE2_XLS", "size_bytes": 289704 },
  "route": "quote.make_preliminary_v2"
}`,
      },
      {
        id: 'temporal',
        step: '02',
        title: 'Temporal 编排引擎',
        tech: 'Temporal Workflow + RetryPolicy',
        latency: '持久化状态机',
        role: '长耗时任务编排、异常自动重试、并发限流与超时补偿',
        invariants: [
          '工作流状态持久化，容器重启后可从断点恢复继续执行',
          '按能力域隔离 Task Queue，避免大文件阻塞高频轻任务',
          '区分可重试瞬态故障与业务数据错误，禁止无意义死循环重试',
        ],
        samplePayload: `{
  "workflow": "DocumentPipelineWorkflow",
  "task_queue": "worker-heavy-io",
  "retry_policy": { "max_attempts": 3, "non_retryable": ["EmptySheetError"] },
  "step": "DISPATCH_ISOLATED_WORKER"
}`,
      },
      {
        id: 'workers',
        step: '03',
        title: '隔离 Worker 容器池',
        tech: 'Docker / FastAPI / Python',
        latency: '12+ 独立服务',
        role: '执行报价核算、下车间转码、MPO/WebP 图片归一化、PVC 汇总与五金拆分',
        invariants: [
          '每个能力模块独立容器镜像与健康检查，故障不级联扩散',
          '文件魔数深度识别（ZIP/OLE2/WebP/MPO），拒绝仅靠后缀盲猜',
          '统一结构化错误码与人工可读中文诊断建议输出',
        ],
        samplePayload: `{
  "worker": "quote-maker-svc",
  "mode": "PRELIM_NO_ORDER_ID",
  "parsed_sections": ["frame", "hardware", "solid_wood_optional"],
  "status": "GENERATED"
}`,
      },
      {
        id: 'verify-gate',
        step: '04',
        title: '确定性质量门禁',
        tech: 'SHA-256 / Calamine / AST 校验',
        latency: '< 1.2s 校验耗时',
        role: '执行 run -> verify 双阶段验收，校验公式完整性、表头契约与关键数值不变量',
        invariants: [
          '强制校验导出表格的公式引用、缓存值与关键列非空约束',
          '识别空附件或缺失单号等边界场景并触发明确告警降级策略',
          '阻止未通过门禁的中间产物直接写回群聊或生产库',
        ],
        samplePayload: `{
  "gate": "verify_artifact",
  "checks": { "header_contract": "PASS", "formula_eval": "PASS", "row_count": 78 },
  "sha256": "e3b0c44298fc1c14...855"
}`,
      },
      {
        id: 'archive',
        step: '05',
        title: 'S3 归档与回传路由',
        tech: 'S3 Object Storage + Card API',
        latency: '~180ms 上传交付',
        role: '将产物文件持久化至对象存储，并生成交互式结果卡片或警告原件回传用户',
        invariants: [
          '原始输入与最终输出按日期与 Trace ID 双重归档，支持审计回溯',
          '异常分支自动打包原单 PDF 与对比导出表一并回传，减少人工二次翻找',
          '脱敏日志同步落盘，便于每日巡检与故障复盘',
        ],
        samplePayload: `{
  "archive_key": "2026/11/30/quote_prelim_289704b.xlsx",
  "delivery": "IM_CARD_WITH_ATTACHMENT",
  "notice": "无单号初报价模式：已显式标注待复核项"
}`,
      },
      {
        id: 'ops-patrol',
        step: '06',
        title: '巡检快照与裸库回滚',
        tech: 'systemd timers + Git Bare',
        latency: '22 项定时任务',
        role: '全天候容器探活、夜间数据快照备份与内部裸库代码版本一键回滚',
        invariants: [
          '代码部署前自动打全量状态快照，支持单条命令回滚至任意健康节点',
          '隔离研发试验分支与生产内部裸库，杜绝未验证代码误推上线',
          '日志轮转与磁盘水位监控常驻守护，防止容器磁盘写满事故',
        ],
        samplePayload: `{
  "snapshot": "20261127-142431-pre-deploy",
  "bare_repo_rev": "210d2a8",
  "healthy_containers": "12/12",
  "patrol_status": "ALL_GREEN"
}`,
      },
    ],
  },
  {
    id: 'erp-pdf',
    shortLabel: 'ERP 自动录单防错',
    title: '工厂 ERP/MES 全自动录单与生产单防错核对链路',
    summary:
      '彻底替代易受分辨率与弹窗干扰的 UI-RPA 模拟点击：直连 HTTP 协议层完成自动抽单、魔数识别、预检、录单、只读 SQL 核验与 PDF 跨页尺寸防呆反查。',
    slaNote: '192x Excel 读取加速 + 389+ 单测护航 + 101 单历史基线回归',
    nodes: [
      {
        id: 'calamine-ingest',
        step: '01',
        title: '稀疏大表高速解析',
        tech: 'Python + python-calamine',
        latency: '160.7s -> 0.84s',
        role: '以 Rust 底层引擎读取 11 MB 级稀疏排产大表与报价明细表',
        invariants: [
          '经 6,499 行真实生产数据逐单元格比对，解析结果 100% 零差异',
          '自动修剪空尾部行列与异常合并单元格，避免内存膨胀 OOM',
          '解析耗时从近 3 分钟压降至亚秒级，支持高频交互式触发',
        ],
        samplePayload: `{
  "engine": "python-calamine",
  "workbook_mb": 11.4,
  "rows_verified": 6499,
  "elapsed_sec": 0.84,
  "baseline_openpyxl_sec": 160.7
}`,
      },
      {
        id: 'magic-precheck',
        step: '02',
        title: '魔数路由与风控预检',
        tech: 'Node.js / Python Precheck',
        latency: '< 120ms',
        role: '通过文件头魔数识别工艺类型与真伪后缀，拦截缺客户名、制图误传等脏数据',
        invariants: [
          '识别非标准目录来源（如草稿制图文件），阻断错误流转进入生产库',
          '校验工艺前缀与目标系统匹配性，防止板式与实木流程混传',
          '空 BOM 行（如纯色板单）安全跳过，不触发无效告警',
        ],
        samplePayload: `{
  "precheck_id": "CHK-8567",
  "customer_name": "VERIFIED_NON_EMPTY",
  "bom_rows": 78,
  "decision": "PASS_TO_BOOKING"
}`,
      },
      {
        id: 'proto-booking',
        step: '03',
        title: 'HTTP 协议级自动录单',
        tech: 'Node.js HTTP Session',
        latency: '~650ms / 单',
        role: '维持安全会话签名与风控重试机制，直连后端接口完成录单、审核与同步',
        invariants: [
          '区分服务端瞬态故障码（如 -1）与鉴权失效，执行有界退避重试',
          '全流程无浏览器 UI 依赖，可在无头 Linux 容器稳定高并发运行',
          '所有写操作附带幂等单号校验，防止网络抖动造成重复录单',
        ],
        samplePayload: `{
  "action": "order.commit_and_sync",
  "retry_state": { "transient_code": -1, "attempt": 1, "max": 3 },
  "erp_status": "AUDITED_AND_SYNCED"
}`,
      },
      {
        id: 'sql-reconcile',
        step: '04',
        title: '只读 SQL 双向对账',
        tech: 'Read-Only SQL Connector',
        latency: '~95ms 查询',
        role: '实时直连异构业务库核对单据状态、BOM 编码与 85 号段分流校验',
        invariants: [
          '严格使用只读连接凭证与白名单查询视图，零越权写库风险',
          '基于统一制造本体解码隐藏 ERP 字段规则，对齐物料与工单状态',
          '跨平台兼容 Linux 与 Windows 路径环境，消除硬编码环境依赖',
        ],
        samplePayload: `{
  "query_mode": "READ_ONLY",
  "order_match": true,
  "detail_rows": 78,
  "segment_check": "PASS"
}`,
      },
      {
        id: 'pdf-audit',
        step: '05',
        title: 'PDF 跨行拼接与尺寸反查',
        tech: 'pdftotext -layout + Regex AST',
        latency: '75 单 < 4s',
        role: '对比导出料单与订单通原单 PDF，精确核对大板厚度、板件尺寸、门楣配件与定制线条',
        invariants: [
          '支持多行折行尺寸智能拼接（如跨行长宽文本），消除格式拆行误报',
          '区分标准线条与见图生产定制线条，避免正常定制单被拦截',
          '覆盖 196 项单测与 101 单历史真实样本回归，实现零误报交付',
        ],
        samplePayload: `{
  "batch_orders": 75,
  "matched": 75,
  "wrapped_dim_stitched": 4,
  "false_positives": 0
}`,
      },
      {
        id: 'dual-alert',
        step: '06',
        title: '自动附件回传与友好告警',
        tech: 'IM Bot + Webhook Dual Push',
        latency: '即时群通知',
        role: '发现真异常时自动附带原单 PDF 与料单 XLS，并以可读中文解释根因',
        invariants: [
          '异常群消息屏蔽原始堆栈，自动翻译为“缺什么、为什么、怎么改”',
          '按本地路径去重打包原单与料单，一线审核人员点开即可核对',
          '非阻断性差异自动归类至“不用管”清单，大幅降低人工干扰噪音',
        ],
        samplePayload: `{
  "alert_level": "ACTION_REQUIRED",
  "attached_files": ["original_order.pdf", "export_bom.xls"],
  "summary": "板件尺寸不匹配 1 处（已自动附上对比原单）"
}`,
      },
    ],
  },
  {
    id: 'vietnam-quote',
    shortLabel: '越南报价与 3D 装柜',
    title: '越南海外工厂外贸智能报价、开料排板与 3D 装柜链路',
    summary:
      '针对越南海外定制家具工厂一线报价与装柜痛点：支持上传非标客户 Excel 自动抽取 SKU、单柜定额/整单 2D 排板双口径多币种核价、5 策略 3D 纸箱装箱优化与自研透视渲染，配合双后端持久化、HTTP 409 乐观锁与 47 项原表对账回归。',
    slaNote: 'VND/USD/RMB 多币种 · 3D AABB 透视渲染 · HTTP 409 并发锁 · 47 项对账测试',
    nodes: [
      {
        id: 'vq-import',
        step: '01',
        title: '非标 Excel 导入与 SKU 抽取',
        tech: 'excel_io + sku_parser + template_extractor',
        latency: '支持 12+ 客户母表',
        role: '自动识别有框/无框/纯前框/Slim Shaker 等多工艺客户表格，抽取柜型尺寸、数量并标记异形柜提醒',
        invariants: [
          '兼容不同海外客户千奇百怪的表头与合并单元格，避免手工逐行誊抄出错',
          '自动识别烤炉饰条、异形高柜等特殊边界并显式弹出复核提醒与跟踪清单',
          '内置越南跨国高延迟网络传输与首屏响应优化（v1.3.7）',
        ],
        samplePayload: `{
  "template": "framed_overlay_v1.4",
  "parsed_skus": 48,
  "irregular_alerts": ["OVEN_FASCIA_TRIM_CHECK"],
  "currency": "VND -> USD"
}`,
      },
      {
        id: 'vq-calc',
        step: '02',
        title: '双口径算料与多币种核价内核',
        tech: 'calc_engine (218 KB) + presets',
        latency: '常规柜 ±0.02%~1%',
        role: '支持前端快速报单价的「单柜定额计价」与后端生产细算的「整单排板核价」双模式无缝切换',
        invariants: [
          '精准处理前框 +15mm 榫头、吊柜背横拉条、低良率实木损耗等一线工艺细节',
          '将易被误改公式的巨型 Excel 固化为可版本化、可单测的 Python 核价引擎',
          '同步输出单柜 BOM 展开明细、加工费、汇率换算与利润率透视',
        ],
        samplePayload: `{
  "pricing_basis": "whole_order_nesting",
  "tenon_allowance_mm": 15,
  "vnd_to_usd_rate": 25400,
  "parity_delta_pct": 0.04
}`,
      },
      {
        id: 'vq-nesting',
        step: '03',
        title: '整单 2D 排板开料优化',
        tech: 'nesting_engine (2D Guillotine / Bin)',
        latency: '亚秒级板材利用率',
        role: '按基材种类与厚度汇总整单全部板件，自动排样计算真实板材耗用量与余料率',
        invariants: [
          '严格区分柜体板、背板与门板纹理方向（可旋转/不可旋转约束）',
          '直接输出各厚度基材的精确整张开料张数，替代经验拍脑袋估损耗',
          '支持客户自定义 BOM 补录与单件尺寸微调后实时重算',
        ],
        samplePayload: `{
  "sheet_spec_mm": "1220x2440",
  "thickness_groups": ["18mm_PB", "12mm_PLY", "5mm_BACK"],
  "utilization_rate": 0.864
}`,
      },
      {
        id: 'vq-packer',
        step: '04',
        title: '5 策略 3D 平板纸箱装箱与渲染',
        tech: 'carton_packer + Exact AABB 3D Viewer',
        latency: '5 策略择优 + 60fps',
        role: '多 Z 轴 3D 珍珠棉/空腔装箱优化 + 准确承重分层，前端自研透视相机半空间消隐 3D 可视化器',
        invariants: [
          '并行评估 5 种装箱策略并按体积最小与承重合规自动择优，对齐 4 类通用箱规与 A1 箱',
          '前端零 Three.js 重依赖，基于精确 AABB 拓扑遮挡排序实现无穿模 3D 透视交互',
          '一线包装与外贸跟单可直观拖拽旋转查看每箱叠放层序与 CBM 装柜体积',
        ],
        samplePayload: `{
  "strategies_evaluated": 5,
  "selected": "multi_z_ep_pocket",
  "total_cartons": 62,
  "total_cbm": 24.85
}`,
      },
      {
        id: 'vq-db',
        step: '05',
        title: '双后端持久化与 HTTP 409 乐观锁',
        tech: 'db_store (SQLite / PG / MySQL) + Lock',
        latency: '防多端静默覆盖',
        role: '支持本地 SQLite 与生产 PostgreSQL/MySQL 无缝切换，通过版本号乐观锁拦截并发改单冲突',
        invariants: [
          '多地报价员（国内总部 + 越南厂）协作编辑同一工程单时，过期提交返回 HTTP 409 保护',
          '内置一键备份、还原与跨库迁移 CLI，保障历史报价单与自定义工艺预设不丢失',
          '完整留存工程单版本与审核轨迹，随时回溯任意一笔外贸报价口径',
        ],
        samplePayload: `{
  "backend": "postgresql | sqlite | mysql",
  "optimistic_lock": "HTTP_409_CONFLICT_GUARD",
  "backup_cli": "VERIFIED"
}`,
      },
      {
        id: 'vq-parity',
        step: '06',
        title: '原表逐格对账与一键外贸导出',
        tech: 'test_excel_parity (36+11 Tests)',
        latency: '47 / 47 回归通过',
        role: '将系统算料、VND 中间拆解、单价与装箱体积与 12 份真实客户原表逐格自动对账并导出交付件',
        invariants: [
          '36 项原表逐格对账用例 + 11 项系统集成测试护航每次工艺参数迭代',
          '一键导出带完整汇总与明细的客户报价 Excel，省去人工反复核对公式耗时',
          '明确标注标准柜与异形件核价边界，辅助报价主管快速签发',
        ],
        samplePayload: `{
  "excel_parity_tests": "36/36 PASS",
  "system_tests": "11/11 PASS",
  "verified_workbooks": 12
}`,
      },
    ],
  },
  {
    id: 'paint-wms',
    shortLabel: '油漆极简扫码领料',
    title: '油漆车间四角色极简扫码领退料与质量守恒闭环链路',
    summary:
      '专为油漆车间一线打造的零依赖（0 npm 包）高可靠扫码防呆仓管系统：打通主管下单、调色配料、电子秤锁稳称重、仓库门禁扫码出库与喷漆工复秤退库全链路，通过 32 项错误码闭环与共用原料池质量守恒彻底消灭车间账实漂移。',
    slaNote: '0 npm 依赖 · Node >=22.5 + node:sqlite · 5 角色 RBAC · 62 项全量单测',
    nodes: [
      {
        id: 'pw-order',
        step: '01',
        title: '主管下单与订单码绑定',
        tech: 'PC / Mobile + Order QR Code',
        latency: '扫码自动绑单',
        role: '主管下达色号调色单并随时复打大仓/订单标签；工人扫码自动关联订单与账号，杜绝混单认领',
        invariants: [
          '工单状态机覆盖 pending_plan -> pending_issue -> in_tinting -> completed 及 cancelled 终态，零死锁',
          '支持订单码跟着工单流转，大仓入库重量决定桶规格并按规格区分开桶与复用',
          '拦截重复下单并禁止已完工单被误追加原料',
        ],
        samplePayload: `{
  "work_order": "WO-20261127-018",
  "state": "pending_plan -> pending_issue",
  "spec_kg_per_bucket": 20,
  "reprint_label": "ENABLED"
}`,
      },
      {
        id: 'pw-tint',
        step: '02',
        title: '调色配料与共用原料池守恒',
        tech: '10-Module src/v3 Domain + BEGIN IMMEDIATE',
        latency: '强事务防双花',
        role: '调色员扫码锁定原料桶配料，支持多单共用台面原料桶并实时维护物理质量守恒池',
        invariants: [
          '全部写操作采用 SQLite BEGIN IMMEDIATE + 条件 WHERE status 乐观校验，彻底防并发双花',
          '共用原料桶提前退库时自动计入同池已产成品与退回净重，禁止超重虚称成品',
          '5,010 行核心领域逻辑拆解为 10 个高内聚 ESM 子模块，可维护性与单测覆盖兼得',
        ],
        samplePayload: `{
  "tx_mode": "BEGIN_IMMEDIATE",
  "shared_raw_pool_kg": 18.5,
  "mass_conservation": "VERIFIED",
  "domain_modules": 10
}`,
      },
      {
        id: 'pw-scale',
        step: '03',
        title: '电子秤锁稳称重与成品入仓',
        tech: 'Scale Stability Lock + Enter Key Flow',
        latency: '防抖稳定自动锁定',
        role: '成品调色完成后通过电子秤稳定读数锁定 + 回车一键称重入库，支持未出库误称作废重称',
        invariants: [
          '内置电子秤读数稳定性锁定机制，避免车间震动或未放稳导致的误录重量',
          '未出库成品桶支持合法「作废重称」并自动回退工单进度，误入库原料桶支持合规报废销账',
          '支持仓管在达标或客户减量时按已称实重安全结单',
        ],
        samplePayload: `{
  "scale_lock": "STABLE_3_SAMPLES",
  "net_weight_kg": 4.65,
  "bucket_code": "CP-20261127-042",
  "audio_haptic_cue": "OK_BEEP"
}`,
      },
      {
        id: 'pw-gate',
        step: '04',
        title: '仓库门禁强扫码与 RBAC 收敛',
        tech: 'Gate QR Only + 5-Role RBAC Matrix',
        latency: '杜绝 PC 代发漏洞',
        role: '强制现场扫描仓库门禁码完成实物出库，严格收敛主管/班组长/调色/仓管/喷漆 5 角色前后端权限',
        invariants: [
          '关闭 PC 端代发出库后门，确保「实物过门禁」与「系统扣账」一一对应',
          '对单人持桶上限（8/20 桶）与超计划领料执行强制拦截，并在手机弹窗按需展开原因录入闭环',
          '跨终端对齐 PC 7 Tab 与移动端角色菜单，消除按钮误露与 403 死胡同',
        ],
        samplePayload: `{
  "gate_qr": "WHG-MAIN-01",
  "role": "painter",
  "held_buckets": "6 / 8",
  "rbac_check": "PASS"
}`,
      },
      {
        id: 'pw-mobile',
        step: '05',
        title: '车间移动端与复秤退库闭环',
        tech: 'Glacier Sapphire UI + ETag 304 + jsQR',
        latency: '单手 2 秒扫码',
        role: '移动端采用 Apple Wallet 风格工单卡 + 底部悬浮扫码 Dock，支持弱网 ETag 304 同步、转交接手与复秤退料',
        invariants: [
          '退回复秤强制校验 actualQty <= remain_qty，杜绝退料重于领料的账实倒挂',
          '32 个后端 4xx 业务错误码全部与前端解困交互闭环（接手/转交超上限自动弹原因框）',
          '按需懒加载 jsQR 解码并内置断网状态指示器，配合语音与触觉反馈适配一线戴手套作业',
        ],
        samplePayload: `{
  "ui_theme": "Glacier_Sapphire_v3.17",
  "sync_status": "304_NOT_MODIFIED",
  "error_closure_codes": "32/32_CLOSED",
  "return_check": "actual <= remain"
}`,
      },
      {
        id: 'pw-ops',
        step: '06',
        title: '企微超时催办、成本核算与加密备份',
        tech: 'WeCom Nudge + Order-Cost CSV + Vault',
        latency: '30m 冷却防刷屏',
        role: '超时未闭环工单经企微自动催办，自动导出按单精确耗漆成本 CSV 并定时执行加密保险库备份',
        invariants: [
          '看板超时催办内置 30 分钟去重冷却，避免一线群聊消息轰炸',
          '按单精准核算真实净耗漆重量与金额并导出 CSV，支撑工厂精细化成本复盘',
          '62 项自动化单测（含并发双花、综合 Fuzz 压测与状态机回归）护航零回归',
        ],
        samplePayload: `{
  "wecom_cooldown_min": 30,
  "cost_export": "order_paint_cost_202611.csv",
  "vault_backup": "ENCRYPTED_OK",
  "tests": "62/62 PASS"
}`,
      },
    ],
  },
  {
    id: 'local-first',
    shortLabel: '沟通沉淀转 AI 开发',
    title: '客户沟通记录本地脱敏沉淀与无损转交 AI 开发链路',
    summary:
      '把散落在聊天记录、长语音、报价表格与截图里的客户需求，在纯本机（127.0.0.1 零云端上传）环境下快速解密检索、离线语音转文字并结构化打包，无损转交给 AI 做需求分析与快速开发迭代。',
    slaNote: '100% 本地回环隐私保护 · 离线语音转文字 · 客户需求无损直供 AI 开发',
    nodes: [
      {
        id: 'loopback-srv',
        step: '01',
        title: '127.0.0.1 本地安全网关',
        tech: 'Python Local HTTP Server',
        latency: '< 5ms 本地响应',
        role: '强制仅监听本机回环地址，承载静态前端与按需解密 API 请求',
        invariants: [
          '绑定 127.0.0.1，拒绝局域网或公网外部连接访问隐私库',
          '零遥测、零云端上传，所有计算与索引均在用户本机闭环完成',
          '支持轻量分页、会话筛选与高密度时间线检索',
        ],
        samplePayload: `{
  "bind_host": "127.0.0.1",
  "outbound_requests": 0,
  "cors_policy": "STRICT_SAME_ORIGIN"
}`,
      },
      {
        id: 'sqlcipher',
        step: '02',
        title: 'SQLCipher 实时按需解密',
        tech: 'SQLCipher + Key Derivation',
        latency: '毫秒级只读游标',
        role: '基于用户本地派生密钥只读挂载加密 SQLite 分片库与索引库',
        invariants: [
          '以只读快照方式挂载，绝不篡改或锁定宿主客户端原始数据库',
          '自动跨多库分片聚合消息、联系人与附件元信息',
          '分页懒加载避免全量读入导致内存飙升',
        ],
        samplePayload: `{
  "cipher": "AES-256-CBC (SQLCipher)",
  "mount_mode": "READ_ONLY_WAL",
  "indexed_shards": 4
}`,
      },
      {
        id: 'media-decode',
        step: '03',
        title: '多媒体离线解码流水线',
        tech: 'SILK -> WAV / wxgf -> JPEG',
        latency: '本地缓存命中 < 2ms',
        role: '将私有语音编码 SILK 转为标准 WAV，并将加密/HEVC 图像无损解码为浏览器可用格式',
        invariants: [
          '解码结果按内容哈希落盘本地缓存目录，二次访问秒开',
          '内置文档转换预览能力，支持本地浏览 Excel、Word 与 PDF',
          '异常损坏帧平滑降级占位，不阻断整页消息流渲染',
        ],
        samplePayload: `{
  "audio": { "src": "msg.silk", "out": "cache/audio.wav", "sample_rate": 24000 },
  "image": { "src": "dat_wxgf", "out": "cache/img.jpg" }
}`,
      },
      {
        id: 'swift-asr',
        step: '04',
        title: 'Swift 端侧离线语音识别',
        tech: 'Swift CLI + macOS SpeechAnalyzer',
        latency: '端侧离线推理',
        role: '通过自定义 Swift 原生桥接程序调用系统端侧语音识别模型批量转写长语音',
        invariants: [
          '无需配置任何云端语音 API Key 或上传敏感音频至第三方服务器',
          '支持长音频分段识别与精确时间戳文本回填',
          '转写文本即时写入本地检索索引，支持按口述内容搜聊天记录',
        ],
        samplePayload: `{
  "bridge": "wx_speech.swift",
  "engine": "Apple SpeechAnalyzer (On-Device)",
  "network_required": false,
  "transcript_confidence": 0.94
}`,
      },
      {
        id: 'search-index',
        step: '05',
        title: '本地全文检索与过滤',
        tech: 'FTS / SQLite Indexed Query',
        latency: '< 30ms 检索延迟',
        role: '支持按发送人、时间区间、消息类型与语音转写文本毫秒级过滤',
        invariants: [
          '统一标准化文本、文件与语音转写结果至同一检索视图',
          '高亮关键词上下文并支持跳转到对应会话上下文前后文',
          '长列表虚拟化/增量加载保证万级消息流畅滚动',
        ],
        samplePayload: `{
  "query": "报价确认",
  "scopes": ["text", "asr_transcript", "file_names"],
  "took_ms": 18
}`,
      },
      {
        id: 'workbench-ui',
        step: '06',
        title: '需求结构化打包转交 AI 开发',
        tech: 'Context Export + AI Coding Handoff',
        latency: '100% 上下文保真',
        role: '将筛选出的客户文字、语音转写稿、报价表与原图整理为结构化需求上下文，无损投喂 AI 快速分析与开发',
        invariants: [
          '保留完整会话时间线、口述约束与附件数据，避免人工转述需求时漏掉关键细节',
          '一键预览与复制脱敏后的需求片段，直接接入 AI Coding 工具完成原型验证与迭代',
          '双栏工作台遵循 Swiss Ledger 高对比度规范，语音波形播放与转文字无缝联动',
        ],
        samplePayload: `{
  "view": "SplitWorkbench",
  "handoff_target": "AI_CODING_AGENT",
  "context_loss": "0%",
  "includes": ["chat_thread", "asr_text", "parsed_xlsx"]
}`,
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 4. 工程证据与性能基准数据
// ----------------------------------------------------------------------------
export const BENCHMARK_COMPARE = {
  title: '稀疏排产大表解析优化对比',
  datasetNote: '实测样本：11 MB 真实排产工作簿 / 6,499 行稀疏结构（逐字段比对 0 差异）',
  before: {
    name: 'openpyxl (read_only)',
    seconds: 160.7,
    label: '160.70 s',
    note: 'Python 纯解析逐行 XML 反序列化瓶颈',
  },
  after: {
    name: 'python-calamine (Rust)',
    seconds: 0.84,
    label: '0.84 s',
    note: 'Rust calamine 底层流式读取 · 提速 ~192 倍',
  },
};

export const SYSTEM_BENCHMARKS: SystemBenchmarkCard[] = [
  {
    id: 'bench-rag',
    projectCode: 'SYS-00',
    title: 'AI 智能查价引擎 · 3,896 SKU 确定性检索与护栏',
    headlineValue: '30 / 30',
    headlineLabel: '真实 SKU 查价命中（100% 离线降级可用）',
    metrics: [
      { label: '热查 P50 / P95', value: '473.8 / 535.2 ms' },
      { label: '冷加载 + 首查', value: '749.8 ms' },
      { label: '非业务闲聊拦截', value: '12 / 12 (0.043 ms)' },
    ],
    method: '实测口径：生产 prices.csv (3,896 SKU) + has_kb_intent 领域护栏压测',
  },
  {
    id: 'bench-quote',
    projectCode: 'SYS-03',
    title: '越南海外核价、2D 排板与 5 策略 3D 装箱引擎',
    headlineValue: '220.9 ms',
    headlineLabel: '7,131 台柜体超大工程单（含 2D 排板全算）',
    metrics: [
      { label: '34 SKU 标准单 P50 / P95', value: '8.60 / 8.92 ms' },
      { label: '5 策略 3D 装箱中位', value: '5.08 ms / SKU' },
      { label: '原表逐格对账回归', value: '47 / 47 PASS (24.19s)' },
    ],
    method: '实测口径：calc_engine + carton_packer 10 轮中位数 + unittest 47 项自动化对账',
  },
  {
    id: 'bench-wms',
    projectCode: 'SYS-04',
    title: '油漆零依赖 WMS · SQLite 强事务并发吞吐',
    headlineValue: '18,383 tx/s',
    headlineLabel: 'BEGIN IMMEDIATE 原子出库 + 审计流水双写',
    metrics: [
      { label: '单笔事务 P50 / P95 / P99', value: '0.039 / 0.132 / 0.177 ms' },
      { label: '冷启建库 + 1,000 桶初始化', value: '1.93 ms' },
      { label: '并发 / 双花 / Fuzz 套件', value: '62 / 62 PASS' },
    ],
    method: '实测口径：Node >=22.5 内置 node:sqlite WAL + 500 笔原子出库基准 + node --test',
  },
];

export const VERIFICATION_COVERAGE: CoverageItem[] = [
  {
    id: 'pdf-audit',
    module: 'PDF 作业单防呆反查单测（SYS-02）',
    count: 196,
    unit: '项单测',
    target: 196,
    note: '覆盖折行尺寸拼接、厚度识别、标准/定制线条分化、异常归类',
  },
  {
    id: 'erp-booking',
    module: 'ERP 协议录单与预检门禁（SYS-02）',
    count: 193,
    unit: '项单测',
    target: 193,
    note: '覆盖文件魔数识别、目录拦截、服务端异常退避重试、双端路径适配',
  },
  {
    id: 'golden-orders',
    module: '真实历史作业单回归基线（SYS-02）',
    count: 101,
    unit: '单样本',
    target: 101,
    note: '历史真实复杂单据全量回归（101/101 零误报通过）',
  },
  {
    id: 'quote-parity',
    module: '越南海外核价与原表对账（SYS-03）',
    count: 47,
    unit: '项单测',
    target: 47,
    note: '36 项真实客户 Excel 逐格对账 + 11 项系统集成测试（24.19s 全过）',
  },
  {
    id: 'wms-fuzz',
    module: '油漆 WMS 状态机与 Fuzz 回归（SYS-04）',
    count: 62,
    unit: '项单测',
    target: 62,
    note: '覆盖 14 类车间场景、并发双花竞态、物理质量守恒与 32 错误码闭环',
  },
  {
    id: 'qa-suites',
    module: '多仓统一门禁与离线黄金回归（SYS-06）',
    count: 50,
    unit: '项门禁',
    target: 50,
    note: '覆盖 17 仓并行/串行与容器隔离门禁（50/50 PASS）、41 例离线黄金回归与 15 组 258 接口契约零漂移（agent-eval-kit v2.1.0）',
  },
];

// ----------------------------------------------------------------------------
// 5. 代表工程项目库（9 个真实脱敏项目，覆盖 AI Agent/RAG、自动化平台、海外报价、车间 WMS、端侧）
// ----------------------------------------------------------------------------
export const PROJECTS: ProjectItem[] = [
  {
    id: 'p0',
    code: 'SYS-00',
    title: '企业级 AI 智能查价与业务问答助手（飞书/企微双端）',
    subtitle: 'LangGraph 双状态图 + PyMilvus/PG Checkpoint + 三路并行召回 RRF/Rerank + 飞书/企微双通道',
    category: 'AI Agent 与 RAG',
    featured: true,
    year: '2026',
    role: 'AI 工程化架构设计与端到端独立落地（FDE）',
    summary:
      '面向制造企业真实报价与业务问答场景打造的生产级 Agentic RAG 平台。融合 LangGraph 入库/查询双状态图、三路并行召回（向量 + HyDE + 动态联网）、RRF 融合与 Rerank 精排、PostgreSQL 多轮持久化会话，并接入 3,896 条结构化价目与 394 表抽象的 7 实体制造本体实现零幻觉查价与双端 IM 闭环交付。',
    metrics: [
      { label: '结构化 SKU / 色卡', value: '3,896+ / 389' },
      { label: '检索编排架构', value: '三路并行 + RRF' },
      { label: '生产防线设计', value: '三层护栏 + 优雅降级' },
    ],
    stack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'PyMilvus',
      'PostgreSQL Checkpoint',
      'MCP Adapters',
      'Ragas',
      'MinIO',
    ],
    problem:
      '企业核心免漆/油漆价格手册高达 512 MB 且包含大量非标准合并单元格表格、花色色卡图元与复杂工艺加价规则；一线业务与报价员在飞书/企微群聊中高频跨维度查价与追问，传统纯向量切块极易破坏表格语义并引发 LLM 价格幻觉。',
    architecture: [
      'LangGraph 双状态图引擎：离线 Ingest 图（MinerU PDF 转 Markdown -> 图元提取 -> 表格自然语言化切分 -> 产品实体识别 -> L2 归一化入库）与在线 Query 图彻底解耦。',
      '三路并行召回与精排流水线：意图早退剪枝后对齐型号/花色/厚度（9–21mm），并发执行 embedding_search、hyde_search 与动态 web_search，经 rrf_merge 融合与 chunks_rerank 精排。',
      '确定性结构化与制造本体兜底：将 512 MB 手册提纯为 3,896 条精确价目 + 389 张色卡映射，并对接 7 对象统一制造本体，支持向量库异常时自动优雅降级，核心查价 100% 不中断。',
      '持久化状态与工具协议扩展：采用 AsyncPostgresSaver 持久化多轮对话与尺寸测算状态，引入 langchain-mcp-adapters / openai-agents 扩展工具能力，并通过 SSE 流式对接飞书 WebSocket 与企业微信。',
    ],
    highlights: [
      '攻克工业复杂表格 RAG 痛点：将 HTML/Markdown 价目表转写为语义完整的自然语言键值对，配合 Ragas 评测框架持续验证切块与重排效果。',
      '设计三层领域护栏与意图早退机制：拦截越界请求与非业务寒暄，强制价格口径由确定性库核验，从架构层面杜绝数值编造。',
      '打通多模态业务体验：回答支持多维选材对比、尺寸费用测算，并自动附带对应色卡缩略图与价格口径说明。',
    ],
    productDecisions: [
      '嵌入式零培训入口：放弃再造独立 AI 查价网站，直接接入飞书与企微现有业务群聊，让一线客服和报价员按自然口语提问即可获答，采纳门槛降到零。',
      '可信优先于全能：价格数字一律由结构化价目库确定性兜底，查不到明确告知缺口而非让大模型“猜测报价”，并在向量库故障时自动降级，守住业务信任底线。',
    ],
    outcome:
      '已在企业飞书与企微生产群聊稳定上线，成为一线查价、选材对比与跨系统业务问答的智能中枢，沉淀出可复用的企业级 Agentic RAG 与本体融合落地范式。',
    deliverables: [
      'LangGraph 双图 Agentic RAG 服务端',
      '512 MB 工业手册提纯与色卡索引管线',
      '飞书/企微多轮对话网关与 Ragas 评测方案',
    ],
    repoUrl: 'https://github.com/zizixiuxiu/im-agent-gateway',
    companionRepos: [
      {
        label: 'agentic-rag-eval-starter',
        url: 'https://github.com/zizixiuxiu/agentic-rag-eval-starter',
      },
    ],
  },
  {
    id: 'p1',
    code: 'SYS-01',
    title: '飞书群聊单据自动核算与车间转码中枢',
    subtitle: 'Temporal 持久化编排 + 12+ 隔离 Docker Worker + IM 双通道网关',
    category: '平台与自动化',
    featured: true,
    year: '2026',
    role: '独立架构设计与全栈核心开发',
    summary:
      '为高频、多格式的制造与报价单据处理打造的分布式文档自动化中枢。以 Temporal 状态机调度 12+ 隔离微服务容器，结合确定性质量门禁与对象存储归档，实现群内发文件即自动化核算、转码、审计与回传。',
    metrics: [
      { label: '隔离能力服务', value: '12+ Workers' },
      { label: '追踪与交付模式', value: 'run -> verify' },
      { label: '自动化巡检定时', value: '22 systemd' },
    ],
    stack: ['Python', 'Temporal', 'Docker', 'Node.js', 'FastAPI', 'S3 Storage', 'systemd'],
    problem:
      '一线群聊每天涌入大量非标准命名、格式混杂的报价单、下单明细、图片及排产表，人工分拣转码与跨表核算耗时极长，且传统单一脚本极易因异常输入崩溃、阻塞全队甚至输出静默错误结果。',
    architecture: [
      'IM WebSocket 网关层：统一收口多群文件流与指令事件，执行文件魔数校验与全局 Trace ID 注入。',
      'Temporal 持久化工作流引擎：将长耗时解析、图片转码与多表汇总拆解为可重试、可观测的独立 Activity。',
      'Docker 隔离 Worker 池：按能力域拆分报价生成、下车间转码、MPO/WebP 归一化、PVC 分单、五金汇总与月报导出等 12+ 服务。',
      '确定性验证门禁与回滚底座：先运行再强校验公式/缓存/表头契约，配合每日全量快照与内部裸库 Git 秒级回滚。',
    ],
    highlights: [
      '构建结构化错误码与中文根因诊断系统，屏蔽晦涩堆栈，直接提示“缺什么行/哪张表异常/如何处理”。',
      '支持复杂边界兜底（如无编单号源表自动切换初报价模式并显式标红警告，避免流程直接卡死）。',
      '实现容器只读代码挂载与隔离缓存目录设计，兼具安全性与高并发稳定性。',
    ],
    productDecisions: [
      '以“群内发文件即处理”替代网页上传：一线跟单习惯在群里收发报价单和图纸，直接监听群聊文件流自动路由并回传结果卡片，不改变任何既有协作习惯。',
      '把技术报错翻译成业务人话：将异常堆栈统一收口为“缺哪列、为何拦截、如何修改”，让非技术岗无需找开发就能自行修复源表重试。',
    ],
    outcome:
      '打通多部门日常表格与单据流转自动化链路，将原本依赖资深专员人工核对转码的多类重复操作收敛为稳定在线、可审计、可一键回滚的微服务平台。',
    deliverables: ['微服务架构与编排引擎', '12+ 能力 Worker 镜像', '统一监控巡检与快照回滚脚本'],
  },
  {
    id: 'p2',
    code: 'SYS-02',
    title: '工厂 ERP/MES 全自动录单与生产单防错核对系统',
    subtitle: '协议层直连替代脆弱 RPA · 192x 稀疏大表解析提速 · 389+ 自动化测试',
    category: '平台与自动化',
    featured: true,
    year: '2026',
    role: '核心架构设计与全链路可靠性负责人',
    summary:
      '用纯协议级 HTTP 自动录单 + 只读 SQL 对账 + PDF 原单多维几何反查，彻底取代易受屏幕分辨率与弹窗崩溃影响的传统 UI-RPA，实现从排产抓单到车间零误报防呆交付的闭环。',
    metrics: [
      { label: '大表解析提速', value: '160.7s -> 0.84s' },
      { label: '自动化单元测试', value: '196 + 193' },
      { label: '历史基线回归', value: '101 / 101 通过' },
    ],
    stack: ['Python', 'Node.js', 'python-calamine', 'Read-Only SQL', 'pdftotext', 'pytest / unittest'],
    problem:
      '旧流程依赖模拟鼠标点击录单与人工肉眼核对数十页生产 PDF 料单：11 MB 排产大表读取一次近 3 分钟；制图草稿或错误工艺文件误传会污染 ERP 账套；PDF 跨行折行常导致严重漏检或高频误报。',
    architecture: [
      'Rust calamine 解析层：将 11 MB / 6,499 行稀疏 Excel 读取从 openpyxl 160.7s 优化至 0.84s，并执行逐单元格 0 差异比对。',
      '协议层预检与风控网关：引入文件头魔数检测、制图目录隔离与空客户名硬拦截，区分服务端 -1 瞬态异常与鉴权失效。',
      'PDF 多维几何审计引擎：采用布局保留文本解析 + 上下文跨行尺寸拼接算法，精确对齐件数、大板厚度、门楣配件与定制线条。',
      '证据链自动打包推送：发现尺寸/厚度真异常时自动去重挂载原单 PDF 与导出料单回传群聊，核对耗时降至秒级。',
    ],
    highlights: [
      '建立 196 项 PDF 反查测试 + 193 项 ERP 预检测试 + 101 单真实历史基线库，每次修改先过回归再上线。',
      '跨平台消除 Windows/Linux 硬编码路径与编码差异，实现容器内无缝运行与双端消息推送。',
      '智能区分“真错废料风险”与“可放行差异”，大幅降低现场审核人员被虚假告警打断的频率。',
    ],
    productDecisions: [
      '主动做告警降噪：把标准定制差异与折行排版归入“不用管”静默清单，只对真正会导致车间错切废料的尺寸/厚度异常弹红警，根治一线审核员的告警疲劳。',
      '证据链一步到位：发现真异常时自动把原单 PDF 与导出料单打包回传群聊，审核员点开就能对照确认，无需再去共享盘层层翻找。',
    ],
    outcome:
      '以近乎零人工干预完成每日批量单据抓取、录单与多维复核，消除错切废料隐患并实现批量任务 100% 稳定交付。',
    deliverables: ['协议级自动录单引擎', 'PDF 多维防呆反查器', '389+ 用例与 101 单回归测试库'],
  },
  {
    id: 'p-quote',
    code: 'SYS-03',
    title: '越南海外工厂外贸智能报价、开料排板与 3D 装柜系统',
    subtitle: '218 KB 算料核价内核 · 5 策略 3D 平板装箱 & AABB 透视渲染 · 多币种 & HTTP 409 并发锁',
    category: '业务系统与中台',
    featured: true,
    year: '2026',
    role: '独立全栈架构设计与核心算法开发',
    summary:
      '为越南海外定制家具工厂打造的外贸核价与装柜一体化工作台。支持上传非标客户 Excel 自动抽取 SKU、单柜定额与整单 2D 排板双口径核价（VND/USD/RMB）、5 策略 3D 纸箱装箱优化及零 Three.js 自研透视 3D 渲染器，并针对越南跨国高延迟网络深度优化。',
    metrics: [
      { label: '核心算料引擎', value: '220.9ms / 7千台' },
      { label: '3D 装箱优化', value: '5.08ms/SKU · AABB' },
      { label: '原表对账回归', value: '47 / 47 PASS' },
    ],
    stack: [
      'Python',
      '2D Nesting',
      '3D Carton Packer',
      'Exact AABB 3D Viewer',
      'PostgreSQL / SQLite / MySQL',
      'Excel Parity Tests',
    ],
    problem:
      '越南海外工厂的报价员长期手工维护数十个巨型多币种 Excel 公式表，稍改错一格就会导致整单报亏；前端快报与后端开料细算口径割裂，平板纸箱装柜 CBM 体积靠经验拍脑袋估算，且跨国高延迟网络下多报价员协作极易静默互相覆盖。',
    architecture: [
      '非标表格导入与工艺预设引擎（excel_io + sku_parser + template_extractor）：自动适配有框、无框、纯前框、Slim Shaker 等 12+ 份真实海外工程单，精准处理 +15mm 榫头与异形高柜提醒复核。',
      '双口径核价与 2D 排板引擎（calc_engine + nesting_engine）：支持「单柜定额计价」与「整单排板核价」一键切换，按基材厚度与纹理约束计算真实开料张数与利用率。',
      '5 策略 3D 装箱优化与自研透视渲染器（carton_packer + Exact AABB Viewer）：多 Z 轴珍珠棉/空腔装箱与承重分层，前端通过精确 AABB 拓扑遮挡排序与半空间消隐实现 60fps 无穿模交互预览。',
      '双后端持久化与并发保护（db_store）：统一支持 SQLite / PostgreSQL / MySQL 迁移与备份 CLI，通过 HTTP 409 乐观并发锁防止跨国多端编辑静默覆盖，并专项优化越南高延迟响应。',
    ],
    highlights: [
      '建立 36 项原表逐格对账测试（test_excel_parity.py）+ 11 项系统测试，47/47 全通过，常规标准柜与原始 Excel 偏差控制在 ±0.02% ~ 1% 以内。',
      '彻底替代手工复杂 Excel 算料，让海外一线业务员上传客户清单即可一键生成精准报价单与 3D 装箱 CBM 清单。',
    ],
    productDecisions: [
      '尊重业务双口径而非强推单一模式：和国内外贸与越南报价团队对齐后，将系统拆为「前端单柜定额快报」与「后端整单 2D 排板细算」，同时满足谈单速度与采购精度。',
      '划清人机复核边界赢得老员工信任：不鼓吹全自动替代人工，拿 12 份真实客户原表逐格验证标准柜准度，同时对烤炉饰条/异形高柜显式标黄留给人工复核跟踪。',
    ],
    outcome:
      '已在越南海外报价与外贸跟单业务投入实战使用，将单份工程单核价与装箱核算从数小时手工查表压缩至分钟级可验证交付。',
    deliverables: [
      '多币种算料核价与 2D 排板内核',
      '5 策略 3D 平板装箱优化器与透视渲染台',
      '双后端持久化 / 409 锁与 47 项对账回归测试集',
    ],
    repoUrl: 'https://github.com/zizixiuxiu/smart-quote-3d-packing',
  },
  {
    id: 'p5',
    code: 'SYS-04',
    title: '油漆车间四角色极简扫码领退料管理系统（v3.17）',
    subtitle: '0 npm 依赖 Node ESM + 电子秤锁稳 + 门禁强扫码 + 5 角色 RBAC + 物理质量守恒',
    category: '业务系统与中台',
    featured: true,
    year: '2026',
    role: '独立全栈架构设计、状态机审计与一线交付',
    summary:
      '深入油漆车间一线迭代至 v3.17 的高可靠扫码防呆仓管系统：零第三方 npm 依赖（Node >=22.5 + 内置 node:sqlite + 10 个领域子模块），打通主管下单、调色配料、电子秤锁稳称重、仓库门禁出库与喷漆工复秤退库全链路，彻底消灭车间领错桶与账实漂移。',
    metrics: [
      { label: '运行时依赖 / 模块', value: '0 npm · 10 子域' },
      { label: '强事务实测吞吐', value: '18,383 tx/s' },
      { label: '并发与 Fuzz 回归', value: '62 / 62 PASS' },
    ],
    stack: [
      'Node.js >=22.5 ESM',
      'node:sqlite (BEGIN IMMEDIATE)',
      'Glacier Sapphire Mobile UI',
      '5-Role RBAC',
      'Scale Stability Lock',
      'WeCom Nudge',
    ],
    problem:
      '油漆车间涉及主管、班组长、调色、仓管、喷漆 5 类一线岗位跨 PC/手机/企微协同：传统纸笔台账频发领错色号、超上限持桶、共用原料桶退库导致质量守恒击穿、电子秤抖动误读以及误录死锁，车间弱网内网环境也难以维护臃肿依赖。',
    architecture: [
      '零依赖模块化后端：纯 Node.js ESM + 内置 node:sqlite，将 5,010 行核心领域逻辑重构为 10 个高内聚 src/v3 子模块；全写操作采用 BEGIN IMMEDIATE + 乐观状态校验彻底防并发双花。',
      '全量状态机与物理质量守恒防线：经系统化排雷一次性清零 13 项 P0/P1/P2 缺口，补齐 cancelled 终态、共用原料池质量守恒校验、原料误录报废与未出库成品作废重称，确保 32 个后端 4xx 错误码在前端全部可一键解困。',
      '现场防呆硬件与权限闭环：接入电子秤稳定性锁定 + 回车即称重/退料、订单码自动绑人、大仓标签随时复打与仓库门禁二维码强出库（关闭 PC 代发漏洞），前后端严格对齐 5 角色 RBAC。',
      '一线极致移动端体验（v3.17）：打造 Glacier Sapphire 浅色工业 UI（Apple Wallet 风格工单卡 + 悬浮扫码 Dock + 语音/触觉反馈），结合 ETag 304 弱网同步、懒加载 jsQR、按单成本 CSV 导出与企微 30 分钟冷却催办。',
    ],
    highlights: [
      '全部使用原生 node --test 构建 62 项测试套件（涵盖并发双花、综合 Fuzz 压测与 14 类真实车间场景），零外部依赖一条命令即启。',
      '从一线员工实际吐槽出发持续打磨 17 个版本（标签复打、按入库重量定桶规格、超上限弹窗补原因），真正做到车间师傅戴手套也能 2 秒扫码上手。',
    ],
    productDecisions: [
      '四角色职责解耦与极致减步：推翻早期每人填一堆复杂表单的设计，将复杂流转全部下沉到状态机——重构为主管只下单出码、调色工只管调色领料、仓管收口内部周转称重、领料工扫码直接领取。',
      '防呆与容错并行：主动关闭 PC 端代发出库强制现场走门禁码保账实一致；面对持桶超上限不冷冰冰报 409 卡死工人，而是自动弹出快捷原因选项让一线 2 秒选完放行。',
    ],
    outcome:
      '在油漆车间生产环境稳定替代传统纸笔与手工表，实现每一桶原料/成品从入库、调色、领用到复秤退库的全程单事务可溯源与精确按单成本核算。',
    deliverables: [
      '零依赖 10 模块 v3 WMS 服务端与三端界面',
      '5 角色 RBAC 矩阵与 32 错误码闭环体系',
      '62 项并发/Fuzz 单测与加密自动备份方案',
    ],
    repoUrl: 'https://github.com/zizixiuxiu/zero-dep-workshop-wms',
    companionRepos: [
      {
        label: 'fde-delivery-playbook',
        url: 'https://github.com/zizixiuxiu/fde-delivery-playbook',
      },
    ],
  },
  {
    id: 'p3',
    code: 'SYS-05',
    title: '跨 ERP/MES 全链路订单进度穿透看板与统一数据底座',
    subtitle: '394 张异构 ERP/MES 表治理 · 7 大标准制造实体 · 增量只读同步与穿透工作台',
    category: '业务系统与中台',
    featured: true,
    year: '2026',
    role: '全栈设计与数据架构负责人',
    summary:
      '打通异构 ERP（98 张非空表）、联思 MES（296 张生产表）与 HTTP 归档数据的统一企业本体数据中台。将碎片化底层表与隐藏编码规则收敛为 7 大标准制造对象，既服务管理层穿透看板，也作为 SYS-00 AI Agent 查单的确定性语义底座。',
    metrics: [
      { label: '统一本体实体', value: '7 核心对象' },
      { label: '异构源表治理', value: '394 张生产表' },
      { label: '同步刷新机制', value: '30m 增量快照' },
    ],
    stack: ['Python', 'SQLite', 'SQL Server (RO)', 'Ontology Modeling', 'HTML5/JS Ledger UI'],
    problem:
      '工厂不同时期引入的易生产 ERP、联思 MES 与手工归档表结构割裂、隐藏状态编码复杂，管理层与客服无法一屏穿透查询一笔订单从接单、拆单、车间扫码到装车发运的真实状态，AI Agent 也难以直接可靠查询裸表。',
    architecture: [
      '统一制造本体（Ontology）抽象：将 394 张异构表收敛为经销商、合同主单、车间工单、物料 SKU、工序扫码、包装件与发运车次 7 大核心实体与标准关系图谱（schema.json + engine.py）。',
      '解耦增量 ETL 与只读对账：通过独立虚拟环境与 30 分钟定时刷新（data-hub-refresh.timer）抽取只读快照重建本地 SQLite，严格保留人工标注与审计留痕。',
      '穿透式工作台与 API 赋能：提供高密度 DESIGN.md 筛查界面、只读核验、防误删快照导出，并向飞书机器人与 AI Agent 暴露标准化实体查询接口。',
    ],
    highlights: [
      '沉淀完整制造本体解码规格文档，消除跨系统单号映射与隐藏状态码黑盒。',
      '与 QA Gate（SYS-06）深度联动，确保每次 ETL 规则升级绝不破坏人工修订与历史齐套口径。',
    ],
    outcome:
      '实现跨 ERP/MES 单据全生命周期一屏穿透追踪，并为企业级 AI Agent 提供了零幻觉的确定性业务语义层。',
    deliverables: ['统一制造本体规格与解码引擎', '多源增量同步服务 (data-hub)', '高密度穿透数据工作台'],
    repoUrl: 'https://github.com/zizixiuxiu/ontosql-harness',
  },
  {
    id: 'p4',
    code: 'SYS-06',
    title: '多仓统一回归门禁、影子重构与 AI Agent 评测中台（v2.1）',
    subtitle: '17 仓 50/50 门禁 · 258 接口契约零漂移 · 15 服务影子重构 · agent-eval-kit v2.1.0',
    category: '业务系统与中台',
    featured: false,
    year: '2026',
    role: '独立设计与开源发布',
    summary:
      '融合制造数据中台 QA Gate（SHA-256 沙盒与金样本回放）与统一多仓工程门禁底座：支撑 17 个仓库 50/50 项门禁（48 快速 + 2 容器）与 41 例离线黄金回归、15 组 258 接口契约自动对账零漂移，驱动 15 项线上服务/前后端完成行为等价影子重构（清理 7,501 行冗余代码，协作看板消除 N+1 并经 Brotli 压至 99 KB；另在影子验证完成 10 端口单进程收敛空载 RSS -94.5% 与 4 个单文件 HTML 拆至 <=592L），并将通用能力脱敏开源为 agent-eval-kit v2.1.0。',
    metrics: [
      { label: '统一门禁 / 黄金回归', value: '50/50 · 41 例' },
      { label: '接口契约 / 配置治理', value: '258 接口 · 120 份' },
      { label: '影子重构 / 代码瘦身', value: '15 服务 · -7,501L' },
    ],
    stack: [
      'Python 3.11+',
      'agent-eval-kit v2.1',
      'API Contract Gate',
      'HTML Parity Gate',
      'Shadow HTTP Diff',
      'Zero-Comment Gate',
    ],
    problem:
      '跨多服务（Python/JS/容器）演进与 AI 辅助重构中，脚本修改极易引入行为漂移、接口文档腐化、超时子进程泄漏或静默破坏历史订单齐套口径；同时 Prompt 与模型迭代缺乏零成本可复现的回归门禁。',
    architecture: [
      '多仓门禁执行器（aekit gates）：支持 YAML/JSON 清单与并行/exclusive 串行隔离；以 start_new_session=True 启动并在超时时发送 SIGKILL 清理整个进程组，杜绝后台孙进程泄漏。',
      '纯 Python 零注释与接口契约门禁（aekit lint-comments / lint-contracts）：AST/词法状态机拦截 PY/JS/MJS 冗余注释与文档串，并自动对账文档契约与实际路由，守住 15 组 258 接口零漂移。',
      '影子等价与模块化前端校验（aekit shadow-diff / check-html-parity / trail）：对比生产/影子 HTTP JSON（忽略嵌套易变键）、验证模块化拆分后 HTML 的占位符/DOM ID/事件与 API 路径等价性，TSV 审计台账防公式注入。',
      'AI Agent 确定性回归与 VCR 回放（agent-eval-kit v2.1.0）：8 项确定性评分器（含防 NaN/Inf 的 numeric_close）、SHA-256 Cassette 回放及 KV Prefix 上下文静态审计。',
    ],
    highlights: [
      '驱动 15 项生产服务完成影子隔离重构、独立对抗审查与零故障切换，净减 7,501 行过期脚本；协作看板消除 N+1（<40ms）且 Brotli 包 507 KB -> 99 KB；影子验证完成 10 端口单进程收敛（空载 RSS 643.7 -> 35.6 MB）与 4 个单文件 HTML 模块化拆分（<=592L）。',
      '脱敏开源为 MIT 许可的 agent-eval-kit v2.1.0，通过 ruff、mypy --strict、pytest 与 GitHub Actions Python 3.11/3.12 CI。',
    ],
    outcome:
      '统一收口 AI Agent Prompt 回归、API 契约防漂移、前端拆分校验与传统多仓工程质量门禁，上线前一键验证全部关键不变量并保留不可篡改回滚证据。',
    deliverables: [
      '多仓门禁执行器、258 接口契约门禁与 41 例离线黄金回归套件',
      '15 服务行为等价影子重构、Batch 2 影子验证与 120 份零漂移基线',
      '开源 CLI 工具包 agent-eval-kit v2.1.0',
    ],
    repoUrl: 'https://github.com/zizixiuxiu/agent-eval-kit',
    companionRepos: [
      {
        label: 'fde-delivery-playbook',
        url: 'https://github.com/zizixiuxiu/fde-delivery-playbook',
      },
    ],
  },
  {
    id: 'p6',
    code: 'SYS-07',
    title: '本地客户沟通沉淀与 AI 需求无损转交工作台',
    subtitle: '127.0.0.1 零外发 + 客户聊天/长语音/表格一键解析 + 无损投喂 AI 快速分析开发',
    category: '端侧与硬件监控',
    featured: false,
    year: '2026',
    role: '全栈与 macOS 原生桥接开发',
    summary:
      '解决“客户与一线沟通细节散落聊天工具、手工转述给 AI 极易丢需求”的实战痛点：严格在 127.0.0.1 纯本地安全读取加密聊天记录、离线转写长语音并解析报价表格，将零散沟通上下文无损转化为结构化需求材料，直接交给 AI 快速分析与编码落地。',
    metrics: [
      { label: '云端隐私外发', value: '0 Bytes' },
      { label: '语音转写方式', value: '端侧离线 ASR' },
      { label: '核心业务价值', value: '沟通无损转 AI' },
    ],
    stack: ['Python', 'SQLCipher', 'Swift (macOS)', 'SpeechAnalyzer', 'SILK/WAV', 'AI Context Export'],
    problem:
      '与客户和一线员工的大量真实需求、临时改口、报价截图、Excel 附件与几十秒长语音都散落在聊天工具里：原生客户端检索极慢、人工听语音整理极易遗漏边界条件，而直接把客户语音上传第三方云端又存在严格泄密风险，导致交给 AI 辅助开发时上下文失真、反复返工。',
    architecture: [
      '本地只读安全网关（127.0.0.1）：仅监听本机回环并结合 SQLCipher 只读快照挂载，绝不改动宿主数据，确保客户聊天记录零外发。',
      '多模态沟通素材统一解析：实现 SILK 语音转 WAV、加密图元（wxgf/HEVC）转码，以及群内 Excel/Word/PDF 附件的即时解析预览。',
      '原生 Swift 端侧离线转写（wx_speech.swift）：直接调用 macOS 系统级 SpeechAnalyzer 零联网转写客户长语音，并将口述内容即时纳入全文检索。',
      'AI 需求无损转交工作台：按会话/关键词毫秒级拉出完整前因后果（文字 + 语音稿 + 表格明细），一键脱敏打包投喂给 AI 进行需求分析与快速开发。',
    ],
    productDecisions: [
      '打通“现场沟通 → AI 开发”最后一公里：不只是做一个聊天记录查看器，而是围绕 FDE 高频收集一线需求的真实工作流，把散乱的口述语音和群文件变成 AI 能直接吃透的高保真需求文档。',
    ],
    highlights: [
      '语音条播放、一键离线转文字与全文检索打通，几秒就能翻出几周前客户的口头约定与原表。',
      '所有转码与解析产物按哈希缓存，高频回看零重复计算，全程 0 字节上传公有云。',
    ],
    outcome:
      '大幅缩短“客户提需求 → 整理上下文 → AI 辅助分析与快速开发”的转化周期，在严格守住企业沟通隐私的前提下显著降低需求漏项与返工率。',
    deliverables: ['本地解密与媒体/表格解析服务', 'Swift 端侧离线 ASR 桥接', '客户沟通转 AI 上下文工作台'],
  },
  {
    id: 'p7',
    code: 'SYS-08',
    title: '远程主机实时功耗电费监控台 & 零素材程序化交互实验',
    subtitle: 'PowerShell 实时功耗采集 + Godot 4.7 全程序化游戏 + Canvas 弹幕引擎',
    category: '端侧与硬件监控',
    featured: false,
    year: '2026',
    role: '全栈与图形交互开发',
    summary:
      '融合底层系统工程探测与前沿前端/图形交互表达的一组特色工程作品：包括基于 SSH 远程探针的实时功率与累计电耗看板，以及不依赖任何外部图片/音频素材的程序化游戏与 Canvas 引擎实验。',
    metrics: [
      { label: '遥测指标维度', value: 'CPU / GPU / Wh / kWh' },
      { label: '像素游戏素材依赖', value: '0 外部资源' },
      { label: '单文件 Canvas 游戏', value: '113 KB 独立运行' },
    ],
    stack: ['PowerShell', 'Python', 'SSH Telemetry', 'Godot 4.7 / GDScript', 'HTML5 Canvas', 'PCM Synth'],
    problem:
      '一方面需要低开销持续监控远程主力计算节点在高负载下的实时功耗（W）与累计耗电量（Wh/kWh）；另一方面也希望在图形与前端交互层面验证脱离重型框架、纯代码驱动渲染与音频合成的能力。',
    architecture: [
      '低开销功耗遥测管线：Windows 侧无感 PowerShell 硬件传感器采样 -> 异步采集后端聚合 -> 实时仪表盘折线与累计电耗账本。',
      '《烬火地牢》程序化像素 Roguelike（Godot 4.7）：算法实时生成地牢地形、角色帧动画及 8-bit PCM 合成音效，零外部美术音频文件。',
      '单文件 HTML5 像素战机游戏：113 KB 单文件独立实现帧同步循环、弹幕对象池、碰撞判定与合成打击音效。',
    ],
    highlights: [
      '体现从底层 OS 传感器/串口思维到上层高精度图形渲染与 60fps 交互动效的跨栈掌控力。',
      '所有前端交互组件坚持原生 Web 能力优先，避免不必要的运行时体积膨胀。',
    ],
    outcome:
      '既解决了实际工作站的功耗与热稳定性可观测性难题，也完整沉淀了一套纯代码生成视觉与交互系统的工程范式。',
    deliverables: ['远程功耗监控看板', 'Godot 4.7 全程序化 Roguelike', '单文件 Canvas 射击引擎'],
    repoUrl: 'https://github.com/zizixiuxiu/remote-pc-power-monitor',
  },
];

// 注意：将“创意与前端实验”映射到专属筛选标签中也可作为独立补充查看
export const CATEGORY_LIST: ProjectCategory[] = [
  '全部',
  'AI Agent 与 RAG',
  '平台与自动化',
  '业务系统与中台',
  '端侧与硬件监控',
  '创意与前端实验',
];

// 为复合领域筛选增加精准匹配辅助：确保 AI Agent、端侧与前端实验标签返回完整相关案例
export function matchProjectCategory(project: ProjectItem, selected: ProjectCategory): boolean {
  if (selected === '全部') return true;
  if (selected === 'AI Agent 与 RAG') {
    return project.id === 'p0' || project.id === 'p1' || project.id === 'p3' || project.id === 'p4';
  }
  if (selected === '创意与前端实验') {
    return project.id === 'p-quote' || project.id === 'p5' || project.id === 'p7';
  }
  return project.category === selected;
}

// ----------------------------------------------------------------------------
// 5.5 一线调研、职责减法与产品落地取舍复盘（FDE 实战视角）
// ----------------------------------------------------------------------------
export const FIELD_DECISIONS: FieldDecisionItem[] = [
  {
    id: 'dec-paint-wms',
    code: 'DEC-01',
    projectId: 'p5',
    projectCode: 'SYS-04',
    domain: '车间减步重构 · 17 版迭代',
    title: '职责解耦与极致减步：把复杂留给系统，把最短动作留给一线',
    before:
      '早期版本每个岗位都需手工填报复杂表单、选单选人并跨角色核对，车间戴手套与高节奏环境下操作步骤过多，一线抵触情绪重。',
    afterSteps: [
      { actor: '油漆主管', action: '只做「下单 + 生成/复打订单码」' },
      { actor: '调色工', action: '只管「接单调色 + 领对应原料」' },
      { actor: '仓管员', action: '收口「入库分桶 / 秤锁稳 / 内部运转」' },
      { actor: '领料工', action: '「扫码自动绑单 → 直接领取 → 复秤退回」' },
    ],
    tradeoff:
      '主动关闭 PC 代发出库强推门禁扫码以保账实一致；面对持桶超上限不冷冰冰报 409 卡死工人，改为弹窗一键选原因 2 秒放行。',
    adoptionResult: '跨 5 角色零阻力替代纸笔台账，车间师傅戴手套也能 2 秒完成领退闭环。',
  },
  {
    id: 'dec-vietnam-quote',
    code: 'DEC-02',
    projectId: 'p-quote',
    projectCode: 'SYS-03',
    domain: '跨国业务抽象 · 信任建设',
    title: '海外核价双口径拆分：用「显式人机边界」赢得老报价员信任',
    before:
      '海外工厂长期手改巨型多币种 Excel，前端快报与后端开料口径打架；硬推“全自动黑盒”反而让资深报价员因不放心而不敢对外发价。',
    afterSteps: [
      { actor: '前端询价', action: '单柜定额快报（秒级出客户单价）' },
      { actor: '后端接单', action: '整单 2D 排板 + 3D 装箱 CBM 细算' },
      { actor: '异形长尾', action: '烤炉饰条/高柜显式标黄交人工复核' },
    ],
    tradeoff:
      '不吹“100% 替代人工”，拿 12 份真实客户原表跑通 36 项逐格对账验证标准柜 ±0.02%~1% 精度，同时给异形柜留透明人工复核追踪。',
    adoptionResult: '打消跨国业务团队疑虑，单份工程单核价与装柜估算从数小时压缩至分钟级。',
  },
  {
    id: 'dec-im-adoption',
    code: 'DEC-03',
    projectId: 'p0',
    projectCode: 'SYS-00',
    domain: '零培训嵌入式交付 · 告警降噪',
    title: '放弃造新后台：把 AI 查价与自动化直接嵌进一线日常群聊',
    before:
      '设计师、跟单员与审核员不愿记新账号、切新系统；传统脚本一异常就甩英文堆栈或高频误报，一线看不懂只能退回手工核对。',
    afterSteps: [
      { actor: '触发入口', action: '飞书/企微发文件或 @机器人即运行（0 培训）' },
      { actor: '错误翻译', action: '屏蔽堆栈，直出「缺什么 / 为什么 / 怎么改」' },
      { actor: '告警降噪', action: '非阻断差异归“不用管”，真错自动附原单 PDF' },
    ],
    tradeoff:
      '克制“做炫酷独立门户”的工程展示欲，换取多部门自然采纳；后端额外投入三层护栏与向量库离线降级，确保报价零幻觉、不中断。',
    adoptionResult: '一线无需培训即可在日常工作流中高频调用，审核误报打断与翻找原单耗时大幅下降。',
  },
];

// ----------------------------------------------------------------------------
// 6. 技术栈与能力矩阵（按真实工程域分组，杜绝伪百分比进度条）
// ----------------------------------------------------------------------------
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-agent',
    code: 'CAP-01',
    domain: 'AI Agent、RAG 与企业本体工程',
    summary: '专注生产级 Agentic RAG、多轮持久化状态机、企业语义本体与评测护栏，拒绝脆弱 Demo。',
    items: [
      { name: 'LangGraph / OpenAI Agents / MCP', usage: '双图入库与查询编排、AsyncPostgresSaver 会话与工具协议接入' },
      { name: 'PyMilvus / HyDE / RRF / Rerank', usage: '三路并行召回、表格自然语言化切分与向量降级兜底' },
      { name: 'Ragas / 三层领域护栏 / agent-eval-kit v2.0', usage: 'VCR Cassette 回放、KV Prefix 审计、8 项确定性评分器（含防 NaN/Inf）与防幻觉校验' },
      { name: '企业制造本体建模（Ontology）', usage: '统一抽象 394 张异构 ERP/MES 表为 7 大标准推理实体' },
    ],
  },
  {
    id: 'backend',
    code: 'CAP-02',
    domain: '后端服务与分布式编排',
    summary: '覆盖从零依赖极简服务到高可靠容器编排集群的设计，擅长打通封闭旧系统的协议级自动化。',
    items: [
      { name: 'Python / FastAPI / AsyncIO', usage: 'AI 服务端、SSE 流式接口、PDF/Excel 高性能引擎主力' },
      { name: 'Node.js (>=22 ESM) / WebSocket', usage: '飞书/企微 IM 网关、HTTP 协议录单与原生 SQLite WMS' },
      { name: 'Temporal + Docker Compose', usage: '12+ 隔离 Worker 持久化工作流编排、S3/MinIO 归档与容错' },
      { name: 'PostgreSQL / SQLite / 只读 SQL', usage: '连接池状态存储、SQLCipher 加密只读挂载与跨库对账' },
    ],
  },
  {
    id: 'frontend',
    code: 'CAP-03',
    domain: '前端工程与工业级交互工作台',
    summary: '擅长高密度数据工作台、复杂状态机交互与 DESIGN.md 视觉规范体系落地。',
    items: [
      { name: 'React / TypeScript / Tailwind CSS', usage: '强类型组件化架构、交互式拓扑与流式 AI 界面开发' },
      { name: '现代原生 Web APIs', usage: '<dialog> / Print A4 CSS / CSS 变量 / SVG & Canvas' },
      { name: 'DESIGN.md 工程规范体系', usage: '多系统统一色彩语义、等宽数字对齐与高对比度排版' },
      { name: '端侧桌面集成（Swift / PowerShell）', usage: 'macOS 离线 SpeechAnalyzer 桥接与远程主机功耗遥测' },
    ],
  },
  {
    id: 'data-ops',
    code: 'CAP-04',
    domain: '高性能解析、确定性门禁与运维交付',
    summary: '注重确定性与可验证性，具备生产服务器独立运维、安全收敛与秒级回滚实战能力。',
    items: [
      { name: 'python-calamine / MinerU / pdftotext', usage: 'Rust 引擎 192x 大表提速（160.7s -> 0.84s）与跨行 PDF 审计' },
      { name: '金样本门禁、契约防漂移与零漂移治理', usage: '17 仓 50/50 门禁、41 例黄金回归、258 接口契约对账、HTML 等价校验与 120 份配置零漂移' },
      { name: 'Linux / systemd / Git 裸库回滚', usage: '22 项定时巡检、每日自动快照、OnFailure 飞书告警与秒级回滚' },
      { name: '内网安全与跨 OS 交付', usage: 'Tailscale 用户态接入、Samba/回环端口收敛与双机闭环' },
    ],
  },
];

// ----------------------------------------------------------------------------
// 7. 工程实践与工作履历（按时间倒序）
// ----------------------------------------------------------------------------
export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    period: '2026.03 — 至今',
    title: '重庆固豪木业 · AI 前沿部署工程师（FDE）& 全栈系统主责开发',
    scope: '国内外制造基地数字化与 AI 中枢（Agentic RAG / 越南海外核价装箱 / 油漆防呆 WMS / 分布式平台）',
    highlights: [
      '独立落地生产级企业 RAG 与制造本体 AI Agent（LangGraph 双图 + PyMilvus + PG Checkpoint + Ragas + 飞书/企微双通道），提纯 512 MB 手册为 3,896 条结构化 SKU 与 389 色卡，并通过三层护栏与降级链路保障核心查价零幻觉、不中断。',
      '深入国内外生产一线解决真实痛点：独立交付「越南海外工厂智能报价、2D 排板与 5 策略 3D 装箱工作台」（218 KB 内核 + 自研 AABB 3D 透视渲染 + HTTP 409 乐观锁 + 47 项原表对账）以及迭代至 v3.17 的「油漆车间全链路扫码防呆 WMS」（0 npm 依赖 + 18,383 tx/s 强事务吞吐 + 电子秤锁稳 + 5 角色 RBAC + 32 错误码解困闭环 + 62 项并发/Fuzz 测试）。',
      '搭建 Temporal + 12+ Docker Worker 文档微服务平台与协议级 ERP/MES 自动录单及 PDF 反查引擎，将 11 MB 排产大表解析提速 192x（160.7s -> 0.84s），沉淀 389+ 单测、101 单历史金样本与 394 表 7 对象制造本体。',
      '构建 17 仓统一门禁（50/50 PASS）、41 例离线黄金回归与 15 组 258 接口契约防漂移底座，完成 15 项服务行为等价影子重构（净删 7,501 行冗余代码，协作看板消除 N+1 + Brotli 507KB->99KB，并在影子验证完成 10 端口单进程收敛空载 RSS -94.5% 与 4 个单文件 HTML 拆至 <=592L）及 120 份配置零漂移治理；脱敏开源 agent-eval-kit v2.1.0、ontosql-harness、im-agent-gateway 与 fde-delivery-playbook。',
    ],
  },
  {
    period: '2025.12 — 2026.02',
    title: '成都柯西姆科技有限公司 · 技术实习生（全栈与工程实践）',
    scope: '业务系统开发与工程工具交付',
    highlights: [
      '参与公司核心业务系统模块开发与前后端接口联调，遵循接口契约与工程规范完成阶段性迭代交付。',
    ],
  },
  {
    period: '2025.09 — 2025.11',
    title: '重庆伴岸信息技术有限责任公司 · 技术实习生（应用开发与项目实践）',
    scope: '企业信息化系统研发与测试交付',
    highlights: [
      '参与企业信息化应用系统研发实践，负责业务需求梳理、功能模块实现与联调测试。',
    ],
  },
];

// ----------------------------------------------------------------------------
// 8. 教育背景
// ----------------------------------------------------------------------------
export const EDUCATION: EducationItem[] = [
  {
    period: '2022.09 — 2026.06',
    school: '重庆工程学院',
    degree: '全日制本科（2026 届毕业生）',
    major: '智能科学与技术',
    note: '主修人工智能基础、数据结构与算法、操作系统、数据库原理与软件工程实践',
  },
];
