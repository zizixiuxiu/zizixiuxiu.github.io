import React from 'react';

// ============================================================================
// 工业级 SVG 架构图与交互式流程图套件
// ----------------------------------------------------------------------------
// 严格遵循当前主题的 CSS 变量（Dark Slate Cockpit / Swiss Ledger 双模式自适应），
// 零第三方绘图库依赖，支持交互式节点点击联动与轻量数据流脉冲。
// ============================================================================

const MONO =
  'JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
const SANS =
  'Inter, PingFang SC, Microsoft YaHei, -apple-system, BlinkMacSystemFont, sans-serif';

interface DiagramNodeDef {
  id: string;
  stepIdx?: number;
  x: number;
  y: number;
  w: number;
  h: number;
  tag: string;
  title: string;
  sub: string;
  tone?: 'default' | 'accent' | 'ok' | 'warn';
}

interface DiagramEdgeDef {
  d: string;
  label?: string;
  lx?: number;
  ly?: number;
  active?: boolean;
  dashed?: boolean;
  tone?: 'default' | 'accent' | 'ok' | 'warn';
}

interface DiagramZoneDef {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  tone?: 'default' | 'accent' | 'ok' | 'warn';
}

function strokeForTone(tone?: 'default' | 'accent' | 'ok' | 'warn') {
  if (tone === 'accent') return 'var(--accent)';
  if (tone === 'ok') return 'var(--status-ok)';
  if (tone === 'warn') return 'var(--status-warn)';
  return 'var(--border-strong)';
}

function SharedDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      <marker
        id={`${idPrefix}-arrow`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--border-strong)" />
      </marker>
      <marker
        id={`${idPrefix}-arrow-accent`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)" />
      </marker>
      <marker
        id={`${idPrefix}-arrow-ok`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--status-ok)" />
      </marker>
      <marker
        id={`${idPrefix}-arrow-warn`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--status-warn)" />
      </marker>
    </defs>
  );
}

function renderDiagramCanvas({
  idPrefix,
  viewBox,
  zones = [],
  edges,
  nodes,
  activeStepIdx,
  onSelectStep,
  ariaLabel,
}: {
  idPrefix: string;
  viewBox: string;
  zones?: DiagramZoneDef[];
  edges: DiagramEdgeDef[];
  nodes: DiagramNodeDef[];
  activeStepIdx?: number;
  onSelectStep?: (idx: number) => void;
  ariaLabel: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className="h-auto w-full select-none"
      role="img"
      aria-label={ariaLabel}
    >
      <SharedDefs idPrefix={idPrefix} />

      {/* Zones / Subgraphs */}
      {zones.map((z) => {
        const zStroke = strokeForTone(z.tone);
        return (
          <g key={z.label}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              fill="var(--bg-canvas)"
              fillOpacity={0.55}
              stroke={zStroke}
              strokeWidth={1}
              strokeDasharray="4 4"
            />
            <text
              x={z.x + 10}
              y={z.y + 15}
              fill={z.tone && z.tone !== 'default' ? zStroke : 'var(--text-muted)'}
              fontSize="10"
              fontFamily={MONO}
              fontWeight="600"
              letterSpacing="0.06em"
            >
              {z.label}
            </text>
          </g>
        );
      })}

      {/* Edges */}
      {edges.map((e, i) => {
        const edgeTone = e.active ? 'accent' : e.tone ?? 'default';
        const marker =
          edgeTone === 'accent'
            ? `url(#${idPrefix}-arrow-accent)`
            : edgeTone === 'ok'
            ? `url(#${idPrefix}-arrow-ok)`
            : edgeTone === 'warn'
            ? `url(#${idPrefix}-arrow-warn)`
            : `url(#${idPrefix}-arrow)`;
        return (
          <g key={`${e.d}-${i}`}>
            <path
              d={e.d}
              fill="none"
              stroke={strokeForTone(edgeTone)}
              strokeWidth={e.active ? 2 : 1.35}
              strokeDasharray={e.dashed && !e.active ? '4 4' : undefined}
              className={e.active ? 'diagram-flow-edge' : undefined}
              markerEnd={marker}
            />
            {e.label && e.lx !== undefined && e.ly !== undefined && (
              <g>
                <rect
                  x={e.lx - (e.label.length * 4.2 + 8)}
                  y={e.ly - 10}
                  width={e.label.length * 8.4 + 16}
                  height={16}
                  fill="var(--bg-surface)"
                  stroke="var(--border-hairline)"
                  strokeWidth={0.8}
                />
                <text
                  x={e.lx}
                  y={e.ly + 1}
                  textAnchor="middle"
                  fill={edgeTone === 'default' ? 'var(--text-muted)' : strokeForTone(edgeTone)}
                  fontSize="9.5"
                  fontFamily={MONO}
                >
                  {e.label}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map((n) => {
        const isInteractive = typeof n.stepIdx === 'number' && Boolean(onSelectStep);
        const isActive =
          typeof n.stepIdx === 'number' &&
          typeof activeStepIdx === 'number' &&
          n.stepIdx === activeStepIdx;
        const borderStroke = isActive
          ? 'var(--accent)'
          : n.tone && n.tone !== 'default'
          ? strokeForTone(n.tone)
          : 'var(--border-strong)';
        const tagColor = isActive
          ? 'var(--accent)'
          : n.tone && n.tone !== 'default'
          ? strokeForTone(n.tone)
          : 'var(--text-muted)';

        return (
          <g
            key={n.id}
            onClick={
              isInteractive && n.stepIdx !== undefined
                ? () => onSelectStep?.(n.stepIdx!)
                : undefined
            }
            style={{ cursor: isInteractive ? 'pointer' : 'default' }}
            role={isInteractive ? 'button' : undefined}
            tabIndex={isInteractive ? 0 : undefined}
            onKeyDown={
              isInteractive && n.stepIdx !== undefined
                ? (ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') {
                      ev.preventDefault();
                      onSelectStep?.(n.stepIdx!);
                    }
                  }
                : undefined
            }
          >
            <rect
              x={n.x}
              y={n.y}
              width={n.w}
              height={n.h}
              fill={isActive ? 'var(--accent-soft)' : 'var(--bg-surface)'}
              stroke={borderStroke}
              strokeWidth={isActive ? 2 : 1.2}
            />
            {/* Top accent bar */}
            <rect
              x={n.x}
              y={n.y}
              width={n.w}
              height={3}
              fill={
                isActive
                  ? 'var(--accent)'
                  : n.tone && n.tone !== 'default'
                  ? strokeForTone(n.tone)
                  : 'var(--border-hairline)'
              }
            />
            <text
              x={n.x + 10}
              y={n.y + 18}
              fill={tagColor}
              fontSize="9.5"
              fontFamily={MONO}
              fontWeight="600"
            >
              {n.tag}
            </text>
            <text
              x={n.x + 10}
              y={n.y + 36}
              fill="var(--text-primary)"
              fontSize="12"
              fontFamily={SANS}
              fontWeight="600"
            >
              {n.title}
            </text>
            <text
              x={n.x + 10}
              y={n.y + 52}
              fill="var(--text-muted)"
              fontSize="9.5"
              fontFamily={MONO}
            >
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ============================================================================
// 1. ArchitectureExplorer 顶部交互式实时链路拓扑图（4 条主链路）
// ============================================================================
interface PipelineFlowSvgProps {
  pipelineId: string;
  activeNodeIdx: number;
  onSelectNode: (idx: number) => void;
}

export function PipelineFlowSvg({
  pipelineId,
  activeNodeIdx,
  onSelectNode,
}: PipelineFlowSvgProps) {
  if (pipelineId === 'ai-agent-rag') {
    const zones: DiagramZoneDef[] = [
      { x: 12, y: 10, w: 1096, h: 215, label: 'PRODUCTION AGENTIC RAG + ONTOLOGY TOPOLOGY (CLICK ANY NODE TO INSPECT)', tone: 'accent' },
    ];
    const nodes: DiagramNodeDef[] = [
      { id: 'n0', stepIdx: 0, x: 26, y: 82, w: 150, h: 64, tag: 'STEP 01 · INGRESS', title: 'IM 接入与意图早退', sub: 'Feishu / WeCom + L3护栏' },
      { id: 'n1', stepIdx: 1, x: 204, y: 34, w: 162, h: 62, tag: 'STEP 02 · INGEST', title: '双图入库与表格转义', sub: 'MinerU → Milvus + MinIO', tone: 'ok' },
      { id: 'n2', stepIdx: 2, x: 204, y: 128, w: 162, h: 64, tag: 'STEP 03 · 3-WAY', title: '三路召回与 RRF', sub: 'Vec | HyDE | Web → RRF' },
      { id: 'n3', stepIdx: 3, x: 406, y: 82, w: 196, h: 64, tag: 'STEP 04 · GROUNDING', title: 'Rerank + 本体确定性兜底', sub: '3,896 SKU · 7 对象制造本体', tone: 'warn' },
      { id: 'n4', stepIdx: 4, x: 642, y: 82, w: 206, h: 64, tag: 'STEP 05 · STATEFUL', title: 'PG Checkpoint + MCP/SSE', sub: 'AsyncPostgresSaver + 色卡' },
      { id: 'n5', stepIdx: 5, x: 888, y: 82, w: 204, h: 64, tag: 'STEP 06 · EVAL GATE', title: 'Ragas 评测与幻觉防线', sub: 'Recall · Faithfulness · Guard', tone: 'ok' },
    ];
    const edges: DiagramEdgeDef[] = [
      { d: 'M 176 114 L 190 114 L 190 160 L 204 160', active: activeNodeIdx === 0 || activeNodeIdx === 2 },
      { d: 'M 285 96 L 285 128', active: activeNodeIdx === 1, dashed: true, tone: 'ok' },
      { d: 'M 366 160 L 386 160 L 386 114 L 406 114', active: activeNodeIdx === 2 || activeNodeIdx === 3 },
      { d: 'M 101 146 L 101 206 L 504 206 L 504 146', label: '向量库离线降级直连', lx: 300, ly: 206, dashed: true, tone: 'warn', active: activeNodeIdx === 3 },
      { d: 'M 602 114 L 642 114', active: activeNodeIdx === 3 || activeNodeIdx === 4 },
      { d: 'M 848 114 L 888 114', active: activeNodeIdx === 4 || activeNodeIdx === 5 },
    ];
    return renderDiagramCanvas({
      idPrefix: 'pipe-rag',
      viewBox: '0 0 1120 236',
      zones,
      edges,
      nodes,
      activeStepIdx: activeNodeIdx,
      onSelectStep: onSelectNode,
      ariaLabel: '企业级 RAG 与本体 Agent 交互式拓扑图',
    });
  }

  if (pipelineId === 'platform') {
    const zones: DiagramZoneDef[] = [
      { x: 12, y: 10, w: 1096, h: 205, label: 'TEMPORAL + DOCKER MICROSERVICE ORCHESTRATION (CLICK ANY NODE TO INSPECT)', tone: 'accent' },
    ];
    const nodes: DiagramNodeDef[] = [
      { id: 'p0', stepIdx: 0, x: 26, y: 66, w: 158, h: 64, tag: 'STEP 01 · GATEWAY', title: 'IM WebSocket 网关', sub: 'Trace ID + 魔数预路由' },
      { id: 'p1', stepIdx: 1, x: 214, y: 66, w: 162, h: 64, tag: 'STEP 02 · WORKFLOW', title: 'Temporal 编排引擎', sub: '持久化状态机 + Retry' },
      { id: 'p2', stepIdx: 2, x: 406, y: 66, w: 166, h: 64, tag: 'STEP 03 · 12+ POOL', title: '隔离 Worker 容器池', sub: 'Docker / FastAPI / Python' },
      { id: 'p3', stepIdx: 3, x: 602, y: 66, w: 164, h: 64, tag: 'STEP 04 · VERIFY', title: '确定性质量门禁', sub: 'SHA-256 / 公式 / 契约', tone: 'warn' },
      { id: 'p4', stepIdx: 4, x: 796, y: 66, w: 146, h: 64, tag: 'STEP 05 · S3', title: 'S3 归档与回传', sub: 'Object Store + 卡片' },
      { id: 'p5', stepIdx: 5, x: 966, y: 66, w: 128, h: 64, tag: 'STEP 06 · OPS', title: '快照与回滚', sub: '22 systemd + Bare', tone: 'ok' },
    ];
    const edges: DiagramEdgeDef[] = [
      { d: 'M 184 98 L 214 98', active: activeNodeIdx === 0 || activeNodeIdx === 1 },
      { d: 'M 376 98 L 406 98', active: activeNodeIdx === 1 || activeNodeIdx === 2 },
      { d: 'M 572 98 L 602 98', active: activeNodeIdx === 2 || activeNodeIdx === 3 },
      { d: 'M 766 98 L 796 98', active: activeNodeIdx === 3 || activeNodeIdx === 4 },
      { d: 'M 942 98 L 966 98', active: activeNodeIdx === 4 || activeNodeIdx === 5 },
      { d: 'M 1030 130 L 1030 182 L 489 182 L 489 130', label: '每日快照 / 裸库秒级回滚守护', lx: 760, ly: 182, dashed: true, tone: 'ok', active: activeNodeIdx === 5 },
    ];
    return renderDiagramCanvas({
      idPrefix: 'pipe-plat',
      viewBox: '0 0 1120 236',
      zones,
      edges,
      nodes,
      activeStepIdx: activeNodeIdx,
      onSelectStep: onSelectNode,
      ariaLabel: '微服务文档编排平台拓扑图',
    });
  }

  if (pipelineId === 'erp-pdf') {
    const zones: DiagramZoneDef[] = [
      { x: 12, y: 10, w: 1096, h: 205, label: 'PROTOCOL-LEVEL ERP/MES BOOKING & PDF AUDIT PIPELINE (NO UI-RPA)', tone: 'accent' },
    ];
    const nodes: DiagramNodeDef[] = [
      { id: 'e0', stepIdx: 0, x: 26, y: 66, w: 158, h: 64, tag: 'STEP 01 · 192x', title: 'Rust 大表解析', sub: 'calamine 160.7s→0.84s', tone: 'ok' },
      { id: 'e1', stepIdx: 1, x: 212, y: 66, w: 158, h: 64, tag: 'STEP 02 · PRECHECK', title: '魔数与风控预检', sub: '拦截脏单 / 空客户名' },
      { id: 'e2', stepIdx: 2, x: 398, y: 66, w: 158, h: 64, tag: 'STEP 03 · HTTP', title: '协议级自动录单', sub: 'Session + 幂等重试' },
      { id: 'e3', stepIdx: 3, x: 584, y: 66, w: 158, h: 64, tag: 'STEP 04 · RO SQL', title: '只读 SQL 对账', sub: 'BOM / 85 号段核验' },
      { id: 'e4', stepIdx: 4, x: 770, y: 66, w: 162, h: 64, tag: 'STEP 05 · AUDIT', title: 'PDF 跨行尺寸反查', sub: '196单测 · 101金样本', tone: 'warn' },
      { id: 'e5', stepIdx: 5, x: 960, y: 66, w: 134, h: 64, tag: 'STEP 06 · PUSH', title: '证据链回传', sub: '原单PDF + 中文诊断' },
    ];
    const edges: DiagramEdgeDef[] = [
      { d: 'M 184 98 L 212 98', active: activeNodeIdx === 0 || activeNodeIdx === 1 },
      { d: 'M 370 98 L 398 98', active: activeNodeIdx === 1 || activeNodeIdx === 2 },
      { d: 'M 556 98 L 584 98', active: activeNodeIdx === 2 || activeNodeIdx === 3 },
      { d: 'M 742 98 L 770 98', active: activeNodeIdx === 3 || activeNodeIdx === 4 },
      { d: 'M 932 98 L 960 98', active: activeNodeIdx === 4 || activeNodeIdx === 5 },
      { d: 'M 851 130 L 851 182 L 291 182 L 291 130', label: '389+ 单测与 101 单回归门禁保护', lx: 571, ly: 182, dashed: true, tone: 'warn', active: activeNodeIdx === 4 },
    ];
    return renderDiagramCanvas({
      idPrefix: 'pipe-erp',
      viewBox: '0 0 1120 236',
      zones,
      edges,
      nodes,
      activeStepIdx: activeNodeIdx,
      onSelectStep: onSelectNode,
      ariaLabel: 'ERP 协议录单与反查链路拓扑图',
    });
  }

  if (pipelineId === 'vietnam-quote') {
    const zones: DiagramZoneDef[] = [
      { x: 12, y: 10, w: 1096, h: 205, label: 'VIETNAM OVERSEAS QUOTE, 2D NESTING & 3D CARTON PACKING PIPELINE (VND/USD/RMB)', tone: 'accent' },
    ];
    const nodes: DiagramNodeDef[] = [
      { id: 'v0', stepIdx: 0, x: 26, y: 66, w: 158, h: 64, tag: 'STEP 01 · IMPORT', title: '非标 Excel 抽取', sub: '12+ 工艺模板 + 异形提醒' },
      { id: 'v1', stepIdx: 1, x: 212, y: 66, w: 158, h: 64, tag: 'STEP 02 · 218KB', title: '双口径多币种核价', sub: '单柜定额 / 整单排板', tone: 'accent' },
      { id: 'v2', stepIdx: 2, x: 398, y: 66, w: 158, h: 64, tag: 'STEP 03 · 2D NEST', title: '整单 2D 排板开料', sub: '纹理约束 · 真实利用率' },
      { id: 'v3', stepIdx: 3, x: 584, y: 66, w: 168, h: 64, tag: 'STEP 04 · 3D PACK', title: '5 策略 3D 装箱', sub: 'Exact AABB 透视渲染', tone: 'ok' },
      { id: 'v4', stepIdx: 4, x: 780, y: 66, w: 156, h: 64, tag: 'STEP 05 · 409 LOCK', title: '双后端持久化', sub: 'SQLite / PG / MySQL', tone: 'warn' },
      { id: 'v5', stepIdx: 5, x: 964, y: 66, w: 130, h: 64, tag: 'STEP 06 · PARITY', title: '逐格对账导出', sub: '47/47 单测通过' },
    ];
    const edges: DiagramEdgeDef[] = [
      { d: 'M 184 98 L 212 98', active: activeNodeIdx === 0 || activeNodeIdx === 1 },
      { d: 'M 370 98 L 398 98', active: activeNodeIdx === 1 || activeNodeIdx === 2 },
      { d: 'M 556 98 L 584 98', active: activeNodeIdx === 2 || activeNodeIdx === 3 },
      { d: 'M 752 98 L 780 98', active: activeNodeIdx === 3 || activeNodeIdx === 4 },
      { d: 'M 936 98 L 964 98', active: activeNodeIdx === 4 || activeNodeIdx === 5 },
      { d: 'M 1029 130 L 1029 182 L 291 182 L 291 130', label: '36 项原表逐格对账回归守护 (±0.02%~1%)', lx: 660, ly: 182, dashed: true, tone: 'ok', active: activeNodeIdx === 5 },
    ];
    return renderDiagramCanvas({
      idPrefix: 'pipe-vq',
      viewBox: '0 0 1120 236',
      zones,
      edges,
      nodes,
      activeStepIdx: activeNodeIdx,
      onSelectStep: onSelectNode,
      ariaLabel: '越南海外报价与 3D 装箱链路拓扑图',
    });
  }

  if (pipelineId === 'paint-wms') {
    const zones: DiagramZoneDef[] = [
      { x: 12, y: 10, w: 1096, h: 205, label: 'PAINT WORKSHOP ZERO-DEP WMS v3.17 (5-ROLE RBAC · MASS CONSERVATION · 32 ERROR CLOSURE)', tone: 'ok' },
    ];
    const nodes: DiagramNodeDef[] = [
      { id: 'w0', stepIdx: 0, x: 26, y: 66, w: 156, h: 64, tag: 'STEP 01 · ORDER', title: '主管下单/订单码', sub: '规格分桶 · 标签复打' },
      { id: 'w1', stepIdx: 1, x: 210, y: 66, w: 162, h: 64, tag: 'STEP 02 · ACID', title: '调色与质量守恒池', sub: '10 子域 · BEGIN IMM', tone: 'accent' },
      { id: 'w2', stepIdx: 2, x: 400, y: 66, w: 160, h: 64, tag: 'STEP 03 · SCALE', title: '电子秤锁稳入仓', sub: '回车称重 · 作废重称', tone: 'warn' },
      { id: 'w3', stepIdx: 3, x: 588, y: 66, w: 158, h: 64, tag: 'STEP 04 · GATE QR', title: '门禁扫码 + RBAC', sub: '5 角色 · 关 PC 代发' },
      { id: 'w4', stepIdx: 4, x: 774, y: 66, w: 158, h: 64, tag: 'STEP 05 · MOBILE', title: '悬浮扫码与复秤退库', sub: 'ETag 304 · 32 码闭环', tone: 'ok' },
      { id: 'w5', stepIdx: 5, x: 960, y: 66, w: 134, h: 64, tag: 'STEP 06 · OPS', title: '催办与成本 CSV', sub: '30m冷却 · 加密备份' },
    ];
    const edges: DiagramEdgeDef[] = [
      { d: 'M 182 98 L 210 98', active: activeNodeIdx === 0 || activeNodeIdx === 1 },
      { d: 'M 372 98 L 400 98', active: activeNodeIdx === 1 || activeNodeIdx === 2 },
      { d: 'M 560 98 L 588 98', active: activeNodeIdx === 2 || activeNodeIdx === 3 },
      { d: 'M 746 98 L 774 98', active: activeNodeIdx === 3 || activeNodeIdx === 4 },
      { d: 'M 932 98 L 960 98', active: activeNodeIdx === 4 || activeNodeIdx === 5 },
      { d: 'M 853 130 L 853 182 L 291 182 L 291 130', label: '余料复秤回仓 (actual <= remain) 写回守恒池', lx: 572, ly: 182, dashed: true, tone: 'ok', active: activeNodeIdx === 4 || activeNodeIdx === 1 },
    ];
    return renderDiagramCanvas({
      idPrefix: 'pipe-pw',
      viewBox: '0 0 1120 236',
      zones,
      edges,
      nodes,
      activeStepIdx: activeNodeIdx,
      onSelectStep: onSelectNode,
      ariaLabel: '油漆车间扫码防呆 WMS 全链路拓扑图',
    });
  }

  // local-first
  const zones: DiagramZoneDef[] = [
    { x: 12, y: 10, w: 1096, h: 205, label: '127.0.0.1 ZERO-OUTBOUND · 客户沟通本地沉淀与无损转交 AI 开发链路', tone: 'ok' },
  ];
  const nodes: DiagramNodeDef[] = [
    { id: 'l0', stepIdx: 0, x: 26, y: 66, w: 156, h: 64, tag: 'STEP 01 · LOOPBACK', title: '127.0.0.1 网关', sub: 'Strict Same-Origin' },
    { id: 'l1', stepIdx: 1, x: 210, y: 66, w: 158, h: 64, tag: 'STEP 02 · CIPHER', title: 'SQLCipher 只读', sub: 'AES-256 快照挂载' },
    { id: 'l2', stepIdx: 2, x: 396, y: 66, w: 162, h: 64, tag: 'STEP 03 · CODEC', title: '多媒体与表格解析', sub: 'SILK→WAV · Office/图' },
    { id: 'l3', stepIdx: 3, x: 586, y: 66, w: 166, h: 64, tag: 'STEP 04 · ON-DEV', title: 'Swift 离线语音转写', sub: 'Apple SpeechAnalyzer', tone: 'ok' },
    { id: 'l4', stepIdx: 4, x: 780, y: 66, w: 146, h: 64, tag: 'STEP 05 · FTS', title: '全文毫秒检索', sub: 'SQLite FTS < 30ms' },
    { id: 'l5', stepIdx: 5, x: 954, y: 66, w: 140, h: 64, tag: 'STEP 06 · AI HANDOFF', title: '无损转交 AI 开发', sub: '结构化需求上下文', tone: 'accent' },
  ];
  const edges: DiagramEdgeDef[] = [
    { d: 'M 182 98 L 210 98', active: activeNodeIdx === 0 || activeNodeIdx === 1 },
    { d: 'M 368 98 L 396 98', active: activeNodeIdx === 1 || activeNodeIdx === 2 },
    { d: 'M 558 98 L 586 98', active: activeNodeIdx === 2 || activeNodeIdx === 3 },
    { d: 'M 752 98 L 780 98', active: activeNodeIdx === 3 || activeNodeIdx === 4 },
    { d: 'M 926 98 L 954 98', active: activeNodeIdx === 4 || activeNodeIdx === 5 },
    { d: 'M 669 130 L 669 180 L 853 180 L 853 130', label: '转写文本即时回写本地索引', lx: 761, ly: 180, dashed: true, tone: 'ok', active: activeNodeIdx === 3 || activeNodeIdx === 4 },
  ];
  return renderDiagramCanvas({
    idPrefix: 'pipe-local',
    viewBox: '0 0 1120 236',
    zones,
    edges,
    nodes,
    activeStepIdx: activeNodeIdx,
    onSelectStep: onSelectNode,
    ariaLabel: '端侧零外发本地工作台链路图',
  });
}

// ============================================================================
// 2. 项目抽屉完整系统架构图（覆盖全部 8 个项目 SYS-00 ~ SYS-07）
// ============================================================================
export function ProjectArchitectureDiagram({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'p0': {
      // SYS-00: Dual-graph LangGraph RAG + Ontology
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 660, h: 100, label: 'OFFLINE INGEST GRAPH (512MB 手册 → 3,896 SKU + 389 色卡)', tone: 'ok' },
        { x: 10, y: 122, w: 660, h: 196, label: 'ONLINE QUERY GRAPH (LangGraph)', tone: 'accent' },
      ];
      const nodes: DiagramNodeDef[] = [
        // Offline Ingest lane (y=32, h=64 -> bottom 96)
        { id: 'in1', x: 24, y: 32, w: 128, h: 64, tag: 'INGEST 01', title: 'MinerU 文档解析', sub: 'pdf_to_md + 图元' },
        { id: 'in2', x: 184, y: 32, w: 148, h: 64, tag: 'INGEST 02', title: '表格自然语言化', sub: 'md_split 键值对切分' },
        { id: 'in3', x: 364, y: 32, w: 138, h: 64, tag: 'INGEST 03', title: '实体识别 + 嵌入', sub: 'L2 Norm + MinIO' },
        { id: 'in4', x: 534, y: 32, w: 122, h: 64, tag: 'STORAGE', title: 'Milvus 双集合', sub: 'Product + Chunk', tone: 'ok' },
        // Online Query lane (q2 y=154..218, q3 y=238..302 -> 20px clear gap!)
        { id: 'q1', x: 24, y: 194, w: 124, h: 66, tag: 'IM GATEWAY', title: '飞书 / 企微接入', sub: 'intention_parse' },
        { id: 'q2', x: 180, y: 154, w: 140, h: 64, tag: 'BRANCH A/B/C', title: 'Vec | HyDE | Web', sub: '三路并行扇出召回' },
        { id: 'q3', x: 180, y: 238, w: 140, h: 64, tag: 'FALLBACK', title: '结构化价目/本体', sub: '3,896 SKU · 7 对象', tone: 'warn' },
        { id: 'q4', x: 356, y: 194, w: 136, h: 66, tag: 'FUSION', title: 'RRF + Rerank', sub: 'chunks_rerank 精排', tone: 'accent' },
        { id: 'q5', x: 524, y: 194, w: 132, h: 66, tag: 'STATE & EVAL', title: 'PG + MCP + Ragas', sub: '多轮SSE · 三层护栏', tone: 'ok' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 152 64 L 184 64', tone: 'ok' },
        { d: 'M 332 64 L 364 64', tone: 'ok' },
        { d: 'M 502 64 L 534 64', tone: 'ok' },
        // Clean inter-zone channel y=115, drops at x=260 (well right of zone title ending ~x=215)
        { d: 'M 595 96 L 595 115 L 260 115 L 260 154', dashed: true, tone: 'ok' },
        { d: 'M 148 216 L 164 216 L 164 186 L 180 186', active: true },
        { d: 'M 148 238 L 164 238 L 164 270 L 180 270', dashed: true, tone: 'warn' },
        { d: 'M 320 186 L 338 186 L 338 216 L 356 216', active: true },
        { d: 'M 320 270 L 338 270 L 338 238 L 356 238', tone: 'warn' },
        { d: 'M 492 227 L 524 227', active: true },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-p0',
        viewBox: '0 0 680 328',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-00 企业级多模态 RAG 与制造本体 AI Agent 架构图',
      });
    }

    case 'p1': {
      // SYS-01: Temporal + 12+ Docker Workers
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 660, h: 186, label: 'EVENT-DRIVEN DOCUMENT ORCHESTRATION PLANE', tone: 'accent' },
        { x: 10, y: 204, w: 660, h: 74, label: 'OPS & RESILIENCE PLANE (22 systemd Timers · Daily Snapshot · Bare Git Rollback)', tone: 'ok' },
      ];
      const nodes: DiagramNodeDef[] = [
        { id: 'w1', x: 24, y: 74, w: 120, h: 66, tag: 'INGRESS', title: 'IM WS 网关', sub: 'TraceID + 魔数' },
        { id: 'w2', x: 174, y: 74, w: 128, h: 66, tag: 'TEMPORAL', title: '持久化状态机', sub: 'Queue + Retry', tone: 'accent' },
        { id: 'w3', x: 334, y: 34, w: 142, h: 64, tag: 'WORKER 1..6', title: '报价 / 下车间 / PVC', sub: 'Docker 隔离池' },
        { id: 'w4', x: 334, y: 116, w: 142, h: 64, tag: 'WORKER 7..12+', title: '五金 / MPO / 月报', sub: '只读挂载隔离' },
        { id: 'w5', x: 512, y: 74, w: 142, h: 66, tag: 'VERIFY & S3', title: '质量门禁 + 回传', sub: 'run→verify + 卡片', tone: 'warn' },
        { id: 'w6', x: 24, y: 226, w: 200, h: 42, tag: 'PATROL', title: 'ops-alert@ 故障飞书告警', sub: '', tone: 'ok' },
        { id: 'w7', x: 244, y: 226, w: 200, h: 42, tag: 'SNAPSHOT', title: '08:50 全量快照 (留存30份)', sub: '', tone: 'ok' },
        { id: 'w8', x: 464, y: 226, w: 190, h: 42, tag: 'GIT BARE', title: 'sync-to-prod 灰度与回滚', sub: '', tone: 'ok' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 144 107 L 174 107', active: true },
        { d: 'M 302 96 L 318 96 L 318 66 L 334 66', active: true },
        { d: 'M 302 118 L 318 118 L 318 148 L 334 148', active: true },
        { d: 'M 476 66 L 494 66 L 494 96 L 512 96', tone: 'warn' },
        { d: 'M 476 148 L 494 148 L 494 118 L 512 118', tone: 'warn' },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-p1',
        viewBox: '0 0 680 288',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-01 微服务文档自动化平台架构图',
      });
    }

    case 'p2': {
      // SYS-02: ERP/MES Protocol Booking & PDF Audit
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 660, h: 244, label: 'PROTOCOL-LEVEL ERP/MES CLOSED-LOOP (LINUX feishu-bot ↔ WIN-LIANSI)', tone: 'accent' },
      ];
      const nodes: DiagramNodeDef[] = [
        { id: 'e1', x: 24, y: 38, w: 142, h: 66, tag: 'RUST 192x', title: 'calamine 解析', sub: '160.7s → 0.84s', tone: 'ok' },
        { id: 'e2', x: 198, y: 38, w: 142, h: 66, tag: 'PRECHECK', title: '魔数与脏单拦截', sub: '193 项预检单测' },
        { id: 'e3', x: 372, y: 38, w: 136, h: 66, tag: 'HTTP ACTOR', title: '协议级自动录单', sub: '单写锁 + 幂等重试', tone: 'accent' },
        { id: 'e4', x: 536, y: 38, w: 120, h: 66, tag: 'RO SQL', title: 'SQL 双向对账', sub: 'BOM + 85 号段' },
        { id: 'e5', x: 24, y: 152, w: 204, h: 68, tag: 'PDF GEOMETRY AUDIT', title: 'PDF 跨行尺寸防呆反查', sub: '196单测 · 101历史金样本0误报', tone: 'warn' },
        { id: 'e6', x: 264, y: 152, w: 196, h: 68, tag: 'DUAL-HOST SYNC', title: 'WIN-LIANSI 动作回执', sub: 'OrderStatus>=120 硬拦截' },
        { id: 'e7', x: 494, y: 152, w: 162, h: 68, tag: 'DELIVERY', title: '原单附件中文告警', sub: 'PDF+XLS 自动打包', tone: 'ok' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 166 71 L 198 71', active: true },
        { d: 'M 340 71 L 372 71', active: true },
        { d: 'M 508 71 L 536 71', active: true },
        { d: 'M 596 104 L 596 128 L 126 128 L 126 152', tone: 'warn' },
        { d: 'M 228 186 L 264 186', active: true },
        { d: 'M 460 186 L 494 186', tone: 'ok' },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-p2',
        viewBox: '0 0 680 262',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-02 ERP/MES 协议录单与 PDF 反查架构图',
      });
    }

    case 'p-quote': {
      // SYS-03: Vietnam Overseas Quote, 2D Nesting & 3D Carton Packer
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 660, h: 176, label: 'VIETNAM OVERSEAS QUOTE, 2D NESTING & 3D FLAT-PACK OPTIMIZER (v1.5)', tone: 'accent' },
        { x: 10, y: 194, w: 660, h: 96, label: 'MULTI-BACKEND PERSISTENCE & EXCEL PARITY GATE (47/47 TESTS)', tone: 'ok' },
      ];
      const nodes: DiagramNodeDef[] = [
        { id: 'vq1', x: 24, y: 66, w: 132, h: 66, tag: 'IMPORT', title: '非标 Excel 抽取', sub: '12+ 模板 · 异形提醒' },
        { id: 'vq2', x: 184, y: 34, w: 146, h: 64, tag: '218KB ENGINE', title: '单柜定额 / 整单核价', sub: 'VND/USD · +15mm 榫头', tone: 'accent' },
        { id: 'vq3', x: 184, y: 112, w: 146, h: 64, tag: '2D NESTING', title: '整单排板开料优化', sub: '厚度分桶 · 纹理约束' },
        { id: 'vq4', x: 362, y: 66, w: 148, h: 66, tag: '5-STRATEGY 3D', title: '3D 纸箱装箱优化', sub: '多Z轴 EP · 承重分层', tone: 'ok' },
        { id: 'vq5', x: 536, y: 66, w: 120, h: 66, tag: 'AABB 3D UI', title: '透视消隐渲染', sub: '0 Three.js · 60fps', tone: 'warn' },
        { id: 'vq6', x: 24, y: 216, w: 204, h: 64, tag: 'DB_STORE', title: 'SQLite / PG / MySQL 双后端', sub: '一键迁移与备份 CLI', tone: 'ok' },
        { id: 'vq7', x: 248, y: 216, w: 196, h: 64, tag: 'CONCURRENCY', title: 'HTTP 409 乐观并发锁', sub: '防跨国多端静默覆盖', tone: 'warn' },
        { id: 'vq8', x: 464, y: 216, w: 192, h: 64, tag: 'PARITY GATE', title: '36 原表对账 + 11 集成测试', sub: '偏差 ±0.02%~1%', tone: 'ok' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 156 88 L 170 88 L 170 66 L 184 66', active: true },
        { d: 'M 156 110 L 170 110 L 170 144 L 184 144', active: true },
        { d: 'M 330 66 L 346 66 L 346 88 L 362 88', tone: 'accent' },
        { d: 'M 330 144 L 346 144 L 346 110 L 362 110', tone: 'ok' },
        { d: 'M 510 99 L 536 99', active: true },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-vq',
        viewBox: '0 0 680 300',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-03 越南海外工厂智能报价与 3D 装箱系统架构图',
      });
    }

    case 'p3': {
      // SYS-05: 7-Entity Manufacturing Ontology Data Hub
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 196, h: 282, label: 'HETEROGENEOUS SOURCES', tone: 'default' },
        { x: 222, y: 8, w: 238, h: 282, label: '7-ENTITY ONTOLOGY GRAPH', tone: 'accent' },
        { x: 476, y: 8, w: 194, h: 282, label: 'AI API & LEDGER UI', tone: 'ok' },
      ];
      const nodes: DiagramNodeDef[] = [
        { id: 's1', x: 22, y: 36, w: 172, h: 66, tag: 'SQL SERVER', title: 'EBAP2021 ERP', sub: '98 张非空业务表' },
        { id: 's2', x: 22, y: 122, w: 172, h: 66, tag: 'SQL SERVER', title: 'IMES_SJ 联思 MES', sub: '296 张生产与账套表' },
        { id: 's3', x: 22, y: 208, w: 172, h: 66, tag: 'ARCHIVES', title: 'iShare + 报价归档', sub: 'JSON / SQLite 快照' },
        { id: 'o1', x: 236, y: 36, w: 210, h: 66, tag: 'CORE OBJECTS 1..3', title: '经销商 ↔ 合同主单 ↔ 车间单', sub: 'canonical_oid 主键对齐', tone: 'accent' },
        { id: 'o2', x: 236, y: 122, w: 210, h: 66, tag: 'CORE OBJECTS 4..5', title: '物料 SKU ↔ 工序扫码', sub: 'BOM 展开与隐藏码解码', tone: 'accent' },
        { id: 'o3', x: 236, y: 208, w: 210, h: 66, tag: 'CORE OBJECTS 6..7', title: '包装件 ↔ 发运车次', sub: '齐套率与入出库追踪', tone: 'accent' },
        { id: 'u1', x: 488, y: 68, w: 170, h: 68, tag: 'AGENT GROUNDING', title: 'AI Agent 语义查询', sub: '赋能 SYS-00 零幻觉查单', tone: 'ok' },
        { id: 'u2', x: 488, y: 176, w: 170, h: 68, tag: 'DESIGN.MD UI', title: '穿透式数据工作台', sub: '30m 增量同步 · 留痕导出', tone: 'ok' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 194 69 L 236 69', active: true },
        { d: 'M 194 155 L 236 155', active: true },
        { d: 'M 194 241 L 236 241', active: true },
        { d: 'M 341 102 L 341 122', tone: 'accent' },
        { d: 'M 341 188 L 341 208', tone: 'accent' },
        { d: 'M 446 102 L 488 102', active: true },
        { d: 'M 446 210 L 488 210', tone: 'ok' },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-p3',
        viewBox: '0 0 680 300',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-05 统一制造本体数据中台架构图',
      });
    }

    case 'p4': {
      // SYS-04: QA Gate Hub
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 660, h: 222, label: 'ZERO-DEP DETERMINISTIC QA GATE SANDBOX (SHA-256 FINGERPRINT LOCK)', tone: 'warn' },
      ];
      const nodes: DiagramNodeDef[] = [
        { id: 'g1', x: 24, y: 80, w: 132, h: 68, tag: 'READ-ONLY', title: '源库 SHA-256 锁', sub: '只读快照防污染' },
        { id: 'g2', x: 186, y: 36, w: 152, h: 64, tag: 'GOLDEN FACTORY', title: '10 类边界金样本', sub: '状态机 + 金额不变量', tone: 'accent' },
        { id: 'g3', x: 186, y: 128, w: 152, h: 64, tag: 'SANDBOX RUN', title: '6 大门禁测试套件', sub: 'API读写 / ETL 保留' },
        { id: 'g4', x: 374, y: 80, w: 136, h: 68, tag: 'RUN DIFF', title: 'SQLite 历史对比', sub: '逐次回归 Diff 记录', tone: 'warn' },
        { id: 'g5', x: 540, y: 80, w: 116, h: 68, tag: 'VERDICT', title: 'PASS / BLOCK', sub: '阻断破坏性发布', tone: 'ok' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 156 104 L 171 104 L 171 68 L 186 68', active: true },
        { d: 'M 156 124 L 171 124 L 171 160 L 186 160', active: true },
        { d: 'M 338 68 L 356 68 L 356 104 L 374 104', tone: 'accent' },
        { d: 'M 338 160 L 356 160 L 356 124 L 374 124', tone: 'warn' },
        { d: 'M 510 114 L 540 114', active: true, tone: 'ok' },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-p4',
        viewBox: '0 0 680 240',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-04 QA Gate 发布门禁中台架构图',
      });
    }

    case 'p5': {
      // SYS-04: Paint WMS v3.17 (Zero-Dep 5-Role Workshop Loop)
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 660, h: 186, label: 'PAINT WMS v3.17 ZERO-DEP WORKSHOP FLOW (0 NPM · 10 v3 MODULES · 5-ROLE RBAC)', tone: 'ok' },
        { x: 10, y: 204, w: 660, h: 96, label: 'INVARIANTS, HARDWARE LOCK & WECOM OPS', tone: 'warn' },
      ];
      const nodes: DiagramNodeDef[] = [
        { id: 'm1', x: 24, y: 74, w: 132, h: 66, tag: 'LEAD / QR', title: '下单 & 订单码', sub: '标签复打 · 规格分桶' },
        { id: 'm2', x: 184, y: 34, w: 148, h: 64, tag: 'TINTER + SCALE', title: '调色 & 秤锁稳入仓', sub: '共用原料池质量守恒', tone: 'accent' },
        { id: 'm3', x: 184, y: 116, w: 148, h: 64, tag: 'GATE QR ONLY', title: '仓库门禁强扫码', sub: '关 PC 代发 · 持桶上限', tone: 'warn' },
        { id: 'm4', x: 364, y: 74, w: 148, h: 66, tag: 'MOBILE v3.17', title: '悬浮扫码 & 复秤退库', sub: 'ETag 304 · 32 码闭环', tone: 'ok' },
        { id: 'm5', x: 538, y: 74, w: 118, h: 66, tag: 'ACID LEDGER', title: 'node:sqlite', sub: 'BEGIN IMMEDIATE', tone: 'ok' },
        { id: 'm6', x: 24, y: 226, w: 204, h: 64, tag: 'CONCURRENCY', title: '35 项并发与 Fuzz 测试', sub: '防双花 · cancelled 终态', tone: 'ok' },
        { id: 'm7', x: 248, y: 226, w: 196, h: 64, tag: 'WECOM OPS', title: '企微 30m 冷却催办', sub: '按单精确耗漆成本 CSV', tone: 'warn' },
        { id: 'm8', x: 464, y: 226, w: 192, h: 64, tag: 'VAULT', title: '加密保险库定时备份', sub: '弱网断网连续作业', tone: 'ok' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 156 96 L 170 96 L 170 66 L 184 66', active: true },
        { d: 'M 156 118 L 170 118 L 170 148 L 184 148', active: true },
        { d: 'M 332 66 L 348 66 L 348 96 L 364 96', tone: 'accent' },
        { d: 'M 332 148 L 348 148 L 348 118 L 364 118', tone: 'warn' },
        { d: 'M 512 107 L 538 107', active: true, tone: 'ok' },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-p5',
        viewBox: '0 0 680 310',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-04 油漆车间全链路扫码防呆 WMS v3.17 架构图',
      });
    }

    case 'p6': {
      // SYS-07: Local Client Communication -> Lossless AI Handoff Workbench
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 660, h: 232, label: '127.0.0.1 ZERO-OUTBOUND · 客户沟通脱敏沉淀 → 无损转交 AI 开发', tone: 'ok' },
      ];
      const nodes: DiagramNodeDef[] = [
        { id: 'c1', x: 24, y: 40, w: 182, h: 64, tag: 'AES-256 RO', title: '聊天库只读挂载', sub: 'SQLCipher 多分片快照' },
        { id: 'c2', x: 244, y: 40, w: 190, h: 64, tag: 'MULTIMODAL', title: '语音 / 图片 / 表格解析', sub: 'SILK · wxgf · Excel/PDF' },
        { id: 'c3', x: 472, y: 40, w: 184, h: 64, tag: 'SWIFT ASR', title: '客户长语音离线转写', sub: 'Apple SpeechAnalyzer', tone: 'ok' },
        { id: 'c4', x: 24, y: 148, w: 286, h: 66, tag: 'LOCAL FTS INDEX', title: '客户文字 + 语音稿 + 附件聚合', sub: '秒级还原完整需求上下文', tone: 'accent' },
        { id: 'c5', x: 356, y: 148, w: 300, h: 66, tag: 'AI HANDOFF', title: '结构化需求无损转交 AI 开发', sub: '0 泄密 · 减少人工转述丢细节', tone: 'ok' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 206 72 L 244 72', active: true },
        { d: 'M 434 72 L 472 72', active: true },
        { d: 'M 564 104 L 564 126 L 167 126 L 167 148', tone: 'ok' },
        { d: 'M 310 181 L 356 181', active: true },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-p6',
        viewBox: '0 0 680 250',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-06 纯本地加密通讯看板与离线语音转写架构图',
      });
    }

    default: {
      // SYS-07: Remote Power Telemetry & Procedural Engine
      const zones: DiagramZoneDef[] = [
        { x: 10, y: 8, w: 660, h: 104, label: 'REMOTE HARDWARE POWER TELEMETRY PIPELINE', tone: 'accent' },
        { x: 10, y: 124, w: 660, h: 104, label: 'ZERO-ASSET PROCEDURAL GRAPHICS & AUDIO SYNTHESIS', tone: 'ok' },
      ];
      const nodes: DiagramNodeDef[] = [
        { id: 't1', x: 24, y: 34, w: 146, h: 64, tag: 'WIN SENSOR', title: 'PowerShell 探针', sub: 'CPU / GPU / 实时 W' },
        { id: 't2', x: 204, y: 34, w: 146, h: 64, tag: 'SSH STREAM', title: '异步采集聚合', sub: '积分 Wh / kWh 账本', tone: 'accent' },
        { id: 't3', x: 384, y: 34, w: 270, h: 64, tag: 'DASHBOARD', title: '低开销实时功耗与电耗看板', sub: '热稳定性监控 · 历史曲线' },
        { id: 't4', x: 24, y: 150, w: 186, h: 64, tag: '0 EXTERNAL ASSETS', title: '算法生成地牢 & 帧动画', sub: 'Godot 4.7 / GDScript', tone: 'ok' },
        { id: 't5', x: 244, y: 150, w: 186, h: 64, tag: 'PCM SYNTH', title: '纯代码 8-bit 音效合成', sub: '波形生成 · 零音频文件' },
        { id: 't6', x: 464, y: 150, w: 190, h: 64, tag: '113 KB SINGLE FILE', title: 'HTML5 Canvas 弹幕引擎', sub: '对象池 · 60fps 独立运行' },
      ];
      const edges: DiagramEdgeDef[] = [
        { d: 'M 170 66 L 204 66', active: true },
        { d: 'M 350 66 L 384 66', active: true },
        { d: 'M 210 182 L 244 182', tone: 'ok' },
        { d: 'M 430 182 L 464 182', tone: 'ok' },
      ];
      return renderDiagramCanvas({
        idPrefix: 'drw-p7',
        viewBox: '0 0 680 238',
        zones,
        edges,
        nodes,
        ariaLabel: 'SYS-07 硬件功耗遥测与程序化交互引擎架构图',
      });
    }
  }
}

// ============================================================================
// 3. Bento 卡片内紧凑型流程蓝图条（让首页 8 张项目卡一眼看出架构骨架）
// ============================================================================
const MINI_SCHEMATICS: Record<
  string,
  { steps: { label: string; accent?: boolean }[]; note: string }
> = {
  p0: {
    steps: [
      { label: 'IM 接入' },
      { label: 'LangGraph 双图', accent: true },
      { label: '三路 RRF' },
      { label: '本体/SKU 兜底', accent: true },
      { label: 'Ragas' },
    ],
    note: 'Dual-Graph RAG + 7-Entity Ontology',
  },
  p1: {
    steps: [
      { label: 'WS 网关' },
      { label: 'Temporal', accent: true },
      { label: '12+ Workers' },
      { label: 'SHA 门禁', accent: true },
      { label: 'S3/回滚' },
    ],
    note: 'Isolated Containers + Snapshot Rollback',
  },
  p2: {
    steps: [
      { label: 'calamine 0.84s', accent: true },
      { label: '魔数预检' },
      { label: 'HTTP 录单' },
      { label: 'PDF 反查', accent: true },
    ],
    note: 'Protocol Booking · 389+ Tests',
  },
  'p-quote': {
    steps: [
      { label: '非标 Excel' },
      { label: '218KB 核价', accent: true },
      { label: '2D 排板' },
      { label: '3D 装箱/AABB', accent: true },
      { label: '409 锁' },
    ],
    note: 'Vietnam Multi-Currency · 47 Parity Tests',
  },
  p3: {
    steps: [
      { label: '394 异构表' },
      { label: '7 制造本体', accent: true },
      { label: '30m 增量' },
      { label: 'AI / 穿透台', accent: true },
    ],
    note: 'ERP + MES Unified Enterprise Ontology',
  },
  p4: {
    steps: [
      { label: 'SHA-256 锁' },
      { label: '10 金样本', accent: true },
      { label: '6 门禁套件' },
      { label: 'PASS/BLOCK', accent: true },
    ],
    note: 'Zero-Dep Sandbox Diff Gate',
  },
  p5: {
    steps: [
      { label: '订单码/RBAC' },
      { label: '秤锁稳 + 守恒池', accent: true },
      { label: '门禁扫码' },
      { label: '32 码闭环', accent: true },
    ],
    note: '0 npm · Node v3.17 · 35 Fuzz Tests',
  },
  p6: {
    steps: [
      { label: '客户聊天/语音' },
      { label: '本地解密+ASR', accent: true },
      { label: '表格解析' },
      { label: '无损转交 AI', accent: true },
    ],
    note: '127.0.0.1 Zero-Outbound -> AI Dev',
  },
  p7: {
    steps: [
      { label: 'SSH 探针' },
      { label: 'Wh/kWh 遥测', accent: true },
      { label: 'Godot / Canvas' },
    ],
    note: 'Power Telemetry + 0-Asset Synth',
  },
};

export function ProjectMiniFlow({ projectId }: { projectId: string }) {
  const cfg = MINI_SCHEMATICS[projectId];
  if (!cfg) return null;

  return (
    <div
      className="diagram-grid-bg mt-4 border px-3 py-2.5"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
      aria-hidden="true"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {cfg.steps.map((s, idx) => (
          <React.Fragment key={s.label}>
            <span
              className="border px-1.5 py-0.5 font-mono text-[10px] leading-tight"
              style={{
                backgroundColor: s.accent ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: s.accent ? 'var(--accent)' : 'var(--border-strong)',
                color: s.accent ? 'var(--accent)' : 'var(--text-primary)',
              }}
            >
              {s.label}
            </span>
            {idx < cfg.steps.length - 1 && (
              <span
                className="font-mono text-[10px]"
                style={{ color: 'var(--text-muted)' }}
              >
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
      <div
        className="mt-1.5 flex items-center justify-between font-mono text-[9.5px]"
        style={{ color: 'var(--text-muted)' }}
      >
        <span>FLOW_SCHEMATIC</span>
        <span>{cfg.note}</span>
      </div>
    </div>
  );
}
