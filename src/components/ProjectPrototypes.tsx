import { useState } from 'react';
import {
  CheckCircle2,
  FileSpreadsheet,
  Mic,
  Play,
  QrCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

// ============================================================================
// 脱敏交互式前端原型预览套件（覆盖 6 大代表系统：SYS-00 / 03 / 04 / 05 / 06 / 07）
// 严格遵循当前主题 CSS 变量（Dark Slate Cockpit / Swiss Ledger 双主题自适应），
// 零第三方依赖、零真实企业/客户名称、全数据脱敏且所有控件皆可真实点击交互。
// ============================================================================

export const PROTOTYPE_PROJECT_IDS = new Set([
  'p0',
  'p-quote',
  'p5',
  'p3',
  'p4',
  'p6',
]);

export function hasProjectPrototype(projectId: string): boolean {
  return PROTOTYPE_PROJECT_IDS.has(projectId);
}

// ----------------------------------------------------------------------------
// 1. SYS-00: 飞书/企微智能查价与三层护栏交互原型
// ----------------------------------------------------------------------------
function RagPricebookPrototype() {
  const [queryIdx, setQueryIdx] = useState(0);

  const presets = [
    {
      id: 'q1',
      label: '18mm 同步木纹深胡桃出厂价多少？',
      channel: '飞书生产群 · @AI查价助手',
      trace: '473.8ms · 确定性价目库直出 · 0 幻觉',
      guardrail: 'PASS (L3 领域校验通过)',
      tone: 'ok' as const,
      summary:
        '已命中 SKU 价目条目「同步木纹饰面系列（18mm 颗粒基材）」，价格经结构化价目库核验：',
      rows: [
        { k: '基础出厂价（18mm）', v: '¥ 168 / ㎡' },
        { k: '同步木纹出厂价（18mm）', v: '¥ 218 / ㎡' },
        { k: '封边及异形加工费', v: '+ ¥ 24 / m' },
      ],
      swatch: { code: 'SW-042', name: '深胡桃同步木纹（脱敏示例色卡）', hex: '#5C4033' },
      sources: ['prices.csv #1408', 'swatches.json #042', '确定性价目兜底'],
    },
    {
      id: 'q2',
      label: '对比 18mm 颗粒板与多层板加价差异',
      channel: '企微客服群 · 多维选材对比',
      trace: '512.4ms · 三路并行召回 + RRF + Rerank',
      guardrail: 'PASS (跨材质口径对齐)',
      tone: 'accent' as const,
      summary:
        '基于 LangGraph 三路召回（向量 + HyDE + 规则库）融合重排，18mm 基材核心价差与工艺差异如下：',
      rows: [
        { k: '18mm 环保颗粒板（基础）', v: '¥ 168 / ㎡（标准防潮）' },
        { k: '18mm 实木多层板（升级）', v: '¥ 236 / ㎡（+¥ 68 / ㎡）' },
        { k: '推荐适用场景', v: '厨卫/水槽柜优先多层板' },
      ],
      swatch: null,
      sources: ['Milvus Chunk #882', 'Rerank Top-1 (0.94)', '工艺选材规则表'],
    },
    {
      id: 'q3',
      label: '今天天气怎么样？（测试 L3 护栏）',
      channel: '意图早退剪枝演示 · has_kb_intent',
      trace: '0.043ms · 意图节点直接短路（0 向量/LLM 消耗）',
      guardrail: 'SHORT-CIRCUIT (非业务请求拦截)',
      tone: 'warn' as const,
      summary:
        'L3 领域护栏判定该输入属于非查价/非生产业务寒暄，已在 intention_parse 节点直接早退，不触发 Milvus 检索与大模型推理。',
      rows: [
        { k: '意图判定结果', v: 'should_continue = false' },
        { k: '下游算力节省', v: '跳过 3 路召回 & Rerank' },
        { k: '引导回复', v: '“请发送型号/花色/厚度进行查价”' },
      ],
      swatch: null,
      sources: ['has_kb_intent = False', '12/12 闲聊实测拦截'],
    },
  ];

  const cur = presets[queryIdx];

  return (
    <div className="space-y-3">
      {/* Preset Prompt Switcher */}
      <div className="flex flex-wrap gap-1.5">
        {presets.map((p, idx) => {
          const active = idx === queryIdx;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setQueryIdx(idx)}
              className="border px-2.5 py-1.5 text-left font-mono text-[11px] transition-colors"
              style={{
                backgroundColor: active ? 'var(--accent-solid)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--accent-solid)' : 'var(--border-hairline)',
                color: active ? '#FFFFFF' : 'var(--text-secondary)',
              }}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Simulated IM Bot Card */}
      <div
        className="border p-3.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 font-mono text-[10.5px]"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <span style={{ color: 'var(--text-muted)' }}>{cur.channel}</span>
          <span
            style={{
              color:
                cur.tone === 'ok'
                  ? 'var(--status-ok)'
                  : cur.tone === 'warn'
                  ? 'var(--status-warn)'
                  : 'var(--accent)',
            }}
          >
            {cur.guardrail}
          </span>
        </div>

        {/* User Bubble */}
        <div className="mt-3 flex justify-end">
          <div
            className="border px-3 py-1.5 text-xs"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent)',
              color: 'var(--text-primary)',
            }}
          >
            {cur.label}
          </div>
        </div>

        {/* Bot Reply Card */}
        <div
          className="mt-3 border p-3"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
              AI 查价与问答回复卡片
            </span>
            <span className="font-mono text-[10px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {cur.trace}
            </span>
          </div>

          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {cur.summary}
          </p>

          <dl
            className="mt-2.5 divide-y border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {cur.rows.map((r) => (
              <div
                key={r.k}
                className="flex items-baseline justify-between gap-3 px-2.5 py-1.5 text-xs"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <dt style={{ color: 'var(--text-secondary)' }}>{r.k}</dt>
                <dd
                  className="font-mono font-semibold tabular-nums"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {r.v}
                </dd>
              </div>
            ))}
          </dl>

          {cur.swatch && (
            <div
              className="mt-2.5 flex items-center justify-between gap-3 border px-2.5 py-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block h-5 w-5 border"
                  style={{
                    backgroundColor: cur.swatch.hex,
                    borderColor: 'var(--border-strong)',
                  }}
                  aria-hidden="true"
                />
                <span className="text-xs" style={{ color: 'var(--text-primary)' }}>
                  附带色卡：{cur.swatch.name}
                </span>
              </div>
              <span className="font-mono text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                {cur.swatch.code}
              </span>
            </div>
          )}

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {cur.sources.map((s) => (
              <span
                key={s}
                className="border px-1.5 py-0.5 font-mono text-[10px]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 2. SYS-03: 越南海外智能报价与 3D 装箱工作台原型
// ----------------------------------------------------------------------------
function VietnamQuotePrototype() {
  const [basis, setBasis] = useState<'quota' | 'nesting'>('quota');
  const [currency, setCurrency] = useState<'VND' | 'USD'>('VND');
  const [activeLayer, setActiveLayer] = useState<'side' | 'door' | 'back' | 'ep'>('door');

  const rate = 25400; // VND per USD
  const rows = [
    {
      sku: 'B24',
      dims: '610×876×610',
      qty: 12,
      quotaVnd: 2850000,
      nestingVnd: 2690000,
      status: '已校准 ±0.1%',
      warn: false,
    },
    {
      sku: 'W3030',
      dims: '762×762×305',
      qty: 16,
      quotaVnd: 2140000,
      nestingVnd: 2010000,
      status: '已校准 ±0.2%',
      warn: false,
    },
    {
      sku: 'DB30-3',
      dims: '762×876×610',
      qty: 6,
      quotaVnd: 3920000,
      nestingVnd: 3740000,
      status: '+15mm 榫头校验',
      warn: false,
    },
    {
      sku: 'OVEN-TALL-84',
      dims: '838×2134×610',
      qty: 2,
      quotaVnd: 7450000,
      nestingVnd: 7180000,
      status: '异形件待复核',
      warn: true,
    },
  ];

  const formatMoney = (vnd: number) => {
    if (currency === 'VND') {
      return `${(vnd / 1000000).toFixed(2)}M ₫`;
    }
    return `$ ${(vnd / rate).toFixed(2)}`;
  };

  const totalVnd = rows.reduce(
    (acc, r) => acc + (basis === 'quota' ? r.quotaVnd : r.nestingVnd) * r.qty,
    0
  );

  const layers = [
    { id: 'door' as const, name: '门板层', spec: '2× 18mm 同步木纹 · Z=38..56mm', cbm: '0.042 m³' },
    { id: 'side' as const, name: '侧板层', spec: '2× 18mm 颗粒板 · Z=12..30mm', cbm: '0.036 m³' },
    { id: 'back' as const, name: '背板/隔板', spec: '5mm 背板 + 18mm 活动层板', cbm: '0.021 m³' },
    { id: 'ep' as const, name: 'EP 珍珠棉缓冲', spec: '四向护角 + 多 Z 轴防磕碰填充', cbm: '0.008 m³' },
  ];

  const activeLayerMeta = layers.find((l) => l.id === activeLayer) ?? layers[0];

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border p-2.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="inline-flex border p-0.5 font-mono text-[11px]" style={{ borderColor: 'var(--border-hairline)' }}>
          <button
            type="button"
            onClick={() => setBasis('quota')}
            className="px-2.5 py-1 transition-colors"
            style={{
              backgroundColor: basis === 'quota' ? 'var(--accent-solid)' : 'transparent',
              color: basis === 'quota' ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            单柜定额计价
          </button>
          <button
            type="button"
            onClick={() => setBasis('nesting')}
            className="px-2.5 py-1 transition-colors"
            style={{
              backgroundColor: basis === 'nesting' ? 'var(--accent-solid)' : 'transparent',
              color: basis === 'nesting' ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            整单 2D 排板核价
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex border p-0.5 font-mono text-[11px]" style={{ borderColor: 'var(--border-hairline)' }}>
            {(['VND', 'USD'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className="px-2 py-1 transition-colors"
                style={{
                  backgroundColor: currency === c ? 'var(--accent-solid)' : 'transparent',
                  color: currency === c ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--status-ok)' }}>
            总计: {formatMoney(totalVnd)}
          </span>
        </div>
      </div>

      {/* Split Grid: Left Quoting Table + Right Isometric 3D Carton Viewer */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div
          className="overflow-x-auto border md:col-span-7"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr
                className="border-b font-mono text-[10.5px]"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                <th className="px-2.5 py-2">SKU</th>
                <th className="px-2.5 py-2">数量</th>
                <th className="px-2.5 py-2">单价 ({currency})</th>
                <th className="px-2.5 py-2">口径校验</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const unit = basis === 'quota' ? r.quotaVnd : r.nestingVnd;
                return (
                  <tr
                    key={r.sku}
                    className="border-b last:border-b-0"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <td className="px-2.5 py-2">
                      <div className="font-mono font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {r.sku}
                      </div>
                      <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        {r.dims}
                      </div>
                    </td>
                    <td className="px-2.5 py-2 font-mono tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                      {r.qty}
                    </td>
                    <td className="px-2.5 py-2 font-mono font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                      {formatMoney(unit)}
                    </td>
                    <td className="px-2.5 py-2 font-mono text-[10.5px]">
                      <span
                        className="inline-flex items-center gap-1"
                        style={{ color: r.warn ? 'var(--status-warn)' : 'var(--status-ok)' }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: r.warn ? 'var(--status-warn)' : 'var(--status-ok)' }}
                        />
                        {r.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div
            className="flex items-center justify-between border-t px-2.5 py-1.5 font-mono text-[10px]"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-muted)',
            }}
          >
            <span>{basis === 'nesting' ? '2D 板材利用率: 86.4% (省 6.1%)' : '单柜快速报价模式'}</span>
            <span>HTTP 409 乐观锁保护</span>
          </div>
        </div>

        {/* Isometric 3D Carton Packing Preview */}
        <div
          className="flex flex-col justify-between border p-3 md:col-span-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span style={{ color: 'var(--accent)' }}>3D FLAT-PACK VIEWER</span>
            <span style={{ color: 'var(--text-muted)' }}>5策略择优 · 0.107m³</span>
          </div>

          <svg viewBox="0 0 240 132" className="my-2 h-auto w-full" aria-label="3D 平板纸箱堆叠示意">
            {/* Outer Carton Wireframe */}
            <polygon
              points="120,14 218,46 120,78 22,46"
              fill="none"
              stroke="var(--border-strong)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <polygon
              points="22,46 120,78 120,120 22,88"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />
            <polygon
              points="120,78 218,46 218,88 120,120"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />

            {/* Stacked Layers (bottom to top: back, side, door, ep) */}
            <g
              onClick={() => setActiveLayer('back')}
              style={{ cursor: 'pointer' }}
            >
              <polygon
                points="32,82 120,111 208,82 120,53"
                fill={activeLayer === 'back' ? 'var(--accent-soft)' : 'var(--bg-canvas)'}
                stroke={activeLayer === 'back' ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={activeLayer === 'back' ? 1.8 : 1}
              />
            </g>
            <g
              onClick={() => setActiveLayer('side')}
              style={{ cursor: 'pointer' }}
            >
              <polygon
                points="32,70 120,99 208,70 120,41"
                fill={activeLayer === 'side' ? 'var(--accent-soft)' : 'var(--bg-surface-hover)'}
                stroke={activeLayer === 'side' ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={activeLayer === 'side' ? 1.8 : 1}
              />
            </g>
            <g
              onClick={() => setActiveLayer('door')}
              style={{ cursor: 'pointer' }}
            >
              <polygon
                points="32,58 120,87 208,58 120,29"
                fill={activeLayer === 'door' ? 'var(--accent-soft)' : 'var(--bg-surface)'}
                stroke={activeLayer === 'door' ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={activeLayer === 'door' ? 1.8 : 1}
              />
            </g>
            <g
              onClick={() => setActiveLayer('ep')}
              style={{ cursor: 'pointer' }}
            >
              <polygon
                points="160,36 208,52 208,62 160,46"
                fill={activeLayer === 'ep' ? 'var(--status-ok)' : 'var(--border-strong)'}
                fillOpacity={activeLayer === 'ep' ? 0.35 : 0.45}
                stroke={activeLayer === 'ep' ? 'var(--status-ok)' : 'var(--border-strong)'}
                strokeWidth={1.2}
              />
            </g>
          </svg>

          <div className="flex flex-wrap gap-1">
            {layers.map((l) => {
              const active = l.id === activeLayer;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setActiveLayer(l.id)}
                  className="border px-2 py-0.5 font-mono text-[10px]"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                    borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  {l.name}
                </button>
              );
            })}
          </div>
          <div className="mt-2 font-mono text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
            {activeLayerMeta.spec} · {activeLayerMeta.cbm}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 3. SYS-04: 油漆车间四角色极简移动端 + 100×120mm 热敏标签原型
// ----------------------------------------------------------------------------
function PaintWmsPrototype() {
  const [role, setRole] = useState<'lead' | 'tinter' | 'keeper' | 'painter'>('painter');
  const [showOverLimitModal, setShowOverLimitModal] = useState(false);
  const [overReason, setOverReason] = useState<string | null>(null);

  const roles = {
    lead: {
      label: '油漆主管',
      actionTitle: '下达调色单并出码',
      cardCode: 'WO-2611-018',
      cardDesc: '色号 SW-042 暖白 · 计划 20 KG · 20KG 桶规',
      primaryBtn: '生成订单码 / 复打大仓标签',
      hint: '主管不再管原料库存与现场发料，下单出码即完成。',
    },
    tinter: {
      label: '调色工',
      actionTitle: '接单调色 + 领对应原料',
      cardCode: 'YL-2026-109',
      cardDesc: '扫原料桶自动锁定工单 · 共用台面池余量 18.5 KG',
      primaryBtn: '扫码领原料配料',
      hint: '调色只关注配料本身，质量守恒池由系统自动核算。',
    },
    keeper: {
      label: '仓管员',
      actionTitle: '仓库内部运转与秤锁稳',
      cardCode: 'CP-20261127-042',
      cardDesc: '电子秤读数锁稳: 4.65 KG（按入库规格自动分桶）',
      primaryBtn: '回车锁稳入库 · 亮出仓库门禁码',
      hint: '已关闭 PC 代发漏洞，成品入仓与退回均由仓管内部收口。',
    },
    painter: {
      label: '领料工',
      actionTitle: '免填表单 · 2 秒扫码直领',
      cardCode: 'WHG-MAIN-01',
      cardDesc: '扫订单码自动绑人 → 扫门禁码直接领桶（当前持桶 8/8）',
      primaryBtn: '扫码直接领料出库',
      hint: '全程免选单免填表；支持余料复秤退回（实重<=余重校验）。',
    },
  }[role];

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
      {/* Left: Mobile Workshop Scanner Frame */}
      <div
        className="border p-3.5 md:col-span-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10.5px]" style={{ color: 'var(--accent)' }}>
            MOBILE WORKSHOP UI · GLACIER SAPPHIRE
          </span>
          <span className="font-mono text-[10px]" style={{ color: 'var(--status-ok)' }}>
            ETag 304 · 32码闭环
          </span>
        </div>

        {/* Role Switcher */}
        <div className="mt-2.5 grid grid-cols-4 gap-1">
          {(['lead', 'tinter', 'keeper', 'painter'] as const).map((r) => {
            const active = r === role;
            const titles = { lead: '油漆主管', tinter: '调色工', keeper: '仓管员', painter: '领料工' };
            return (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRole(r);
                  setShowOverLimitModal(false);
                  setOverReason(null);
                }}
                className="border px-1.5 py-1.5 text-center font-mono text-[11px] transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-solid)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-solid)' : 'var(--border-hairline)',
                  color: active ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {titles[r]}
              </button>
            );
          })}
        </div>

        {/* Apple Wallet Style Work Card */}
        <div
          className="mt-3 border p-3"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              {roles.cardCode}
            </span>
            <span style={{ color: 'var(--accent)' }}>{roles.label}唯一主动作</span>
          </div>
          <div className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {roles.actionTitle}
          </div>
          <p className="mt-1 font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            {roles.cardDesc}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (role === 'painter') setShowOverLimitModal((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--accent-solid)',
                borderColor: 'var(--accent-solid)',
                color: '#FFFFFF',
              }}
            >
              <QrCode className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{roles.primaryBtn}</span>
            </button>

            {role === 'painter' && (
              <button
                type="button"
                onClick={() => setShowOverLimitModal((v) => !v)}
                className="border px-2.5 py-1.5 font-mono text-[11px]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--status-warn)',
                  color: 'var(--status-warn)',
                }}
              >
                {showOverLimitModal ? '收起 409 解困弹窗' : '模拟持桶超上限 (409 解困)'}
              </button>
            )}
          </div>

          {showOverLimitModal && (
            <div
              className="mt-3 border p-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--status-warn)',
              }}
            >
              <div className="font-mono text-[10.5px] font-semibold" style={{ color: 'var(--status-warn)' }}>
                ERR_HELD_LIMIT_EXCEEDED · 自动展开 2 秒解困（不卡死现场）
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {['多单并发', '换班临时代管', '大单补漆'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setOverReason(chip)}
                    className="border px-2 py-1 font-mono text-[10.5px]"
                    style={{
                      backgroundColor: overReason === chip ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                      borderColor: overReason === chip ? 'var(--accent)' : 'var(--border-hairline)',
                      color: overReason === chip ? 'var(--accent)' : 'var(--text-primary)',
                    }}
                  >
                    {chip}
                  </button>
                ))}
              </div>
              {overReason && (
                <div className="mt-2 font-mono text-[10.5px]" style={{ color: 'var(--status-ok)' }}>
                  已附带 over_reason=&quot;{overReason}&quot; 自动重提交并放行出库
                </div>
              )}
            </div>
          )}
        </div>

        <p className="mt-2.5 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
          {roles.hint}
        </p>
      </div>

      {/* Right: 100mm x 120mm Thermal Bucket Label Preview */}
      <div
        className="flex flex-col justify-between border p-3.5 md:col-span-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center justify-between font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
          <span>100mm × 120mm 热敏贴纸</span>
          <span>支持随时复打</span>
        </div>

        <div
          className="mt-2.5 border-2 p-2.5"
          style={{
            backgroundColor: '#FFFFFF',
            borderColor: '#18181B',
            color: '#18181B',
          }}
        >
          <div className="flex items-center justify-between bg-[#18181B] px-2 py-1 font-mono text-[11px] font-bold text-white">
            <span>CP 成品调色桶</span>
            <span>WO-2611-018</span>
          </div>
          <div className="mt-2 grid grid-cols-12 items-center gap-2">
            <div className="col-span-7 space-y-1 font-mono text-[11px]">
              <div className="font-bold">CP-20261127-042</div>
              <div>色号：SW-042 暖白</div>
              <div className="text-sm font-bold tabular-nums">实重：4.65 KG</div>
              <div className="text-[10px] text-[#52525B]">一桶一码 · 扫码强溯源</div>
            </div>
            <div className="col-span-5 flex justify-end">
              {/* Crisp Deterministic SVG QR Matrix */}
              <svg viewBox="0 0 36 36" className="h-16 w-16 border border-[#18181B] p-0.5" aria-label="桶码二维码">
                <rect x="2" y="2" width="10" height="10" fill="#18181B" />
                <rect x="4" y="4" width="6" height="6" fill="#FFFFFF" />
                <rect x="6" y="6" width="2" height="2" fill="#18181B" />
                <rect x="24" y="2" width="10" height="10" fill="#18181B" />
                <rect x="26" y="4" width="6" height="6" fill="#FFFFFF" />
                <rect x="28" y="6" width="2" height="2" fill="#18181B" />
                <rect x="2" y="24" width="10" height="10" fill="#18181B" />
                <rect x="4" y="26" width="6" height="6" fill="#FFFFFF" />
                <rect x="6" y="28" width="2" height="2" fill="#18181B" />
                <path
                  d="M15 3h3v3h-3zM19 6h3v3h-3zM15 10h6v3h-6zM3 15h6v3H3zM12 15h5v5h-5zM20 15h4v3h-4zM27 15h6v4h-6zM15 22h5v3h-5zM23 21h4v5h-4zM29 24h4v4h-4zM15 29h6v4h-6zM25 30h8v3h-8z"
                  fill="#18181B"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 4. SYS-05: 跨 ERP/MES 7 实体订单穿透看板原型
// ----------------------------------------------------------------------------
function OntologyHubPrototype() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const orders = [
    {
      id: 'ORD-2611-0842',
      dealer: '华东经销商 A（脱敏）',
      erpStatus: '已审同步 (85 号段)',
      kitRate: '100% 齐套',
      entities: [
        { name: '经销商', state: '正常履约', tone: 'ok' as const },
        { name: '合同主单', state: '已审核', tone: 'ok' as const },
        { name: '拆单工单', state: '4/4 完工', tone: 'ok' as const },
        { name: '物料 SKU', state: '78 项对齐', tone: 'ok' as const },
        { name: '工序扫码', state: '包装入库', tone: 'ok' as const },
        { name: '包装件', state: '18 / 18 包', tone: 'ok' as const },
        { name: '发运车次', state: '已装车发运', tone: 'ok' as const },
      ],
    },
    {
      id: 'ORD-2611-0859',
      dealer: '西南经销商 B（脱敏）',
      erpStatus: '生产扫码中',
      kitRate: '75% 齐套',
      entities: [
        { name: '经销商', state: '正常履约', tone: 'ok' as const },
        { name: '合同主单', state: '已审核', tone: 'ok' as const },
        { name: '拆单工单', state: '3/4 完工', tone: 'accent' as const },
        { name: '物料 SKU', state: '64 项对齐', tone: 'ok' as const },
        { name: '工序扫码', state: '油漆线待扫', tone: 'warn' as const },
        { name: '包装件', state: '12 / 16 包', tone: 'warn' as const },
        { name: '发运车次', state: '待配载', tone: 'warn' as const },
      ],
    },
  ];

  const cur = orders[selectedIdx];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {orders.map((o, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="border p-3 text-left transition-colors"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {o.id}
                </span>
                <span style={{ color: idx === 0 ? 'var(--status-ok)' : 'var(--status-warn)' }}>
                  {o.kitRate}
                </span>
              </div>
              <div className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {o.dealer} · {o.erpStatus}
              </div>
            </button>
          );
        })}
      </div>

      {/* 7-Entity Ontology Penetration Strip */}
      <div
        className="border p-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center justify-between font-mono text-[10.5px]">
          <span style={{ color: 'var(--accent)' }}>7-ENTITY ONTOLOGY PENETRATION</span>
          <span style={{ color: 'var(--text-muted)' }}>394 张 ERP/MES 源表穿透视图</span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {cur.entities.map((e) => {
            const dotColor =
              e.tone === 'ok'
                ? 'var(--status-ok)'
                : e.tone === 'warn'
                ? 'var(--status-warn)'
                : 'var(--accent)';
            return (
              <div
                key={e.name}
                className="border p-2"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: dotColor }} />
                  {e.name}
                </div>
                <div className="mt-1 font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {e.state}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 5. SYS-06: 上线前自动防出错校验台（QA Gate Hub）原型
// ----------------------------------------------------------------------------
function QaGatePrototype() {
  const [runCount, setRunCount] = useState(1);

  const suites = [
    { name: '01 · 结构完整性校验', detail: 'Schema + 非空主键 + 孤儿外键扫描', ms: 18 },
    { name: '02 · 本体状态机不变量', detail: '订单/工单流转合法性无死锁', ms: 24 },
    { name: '03 · 10 类边界金样本回放', detail: '拆单/退单/齐套率金额零漂移', ms: 62 },
    { name: '04 · 沙盒 API 全读写测试', detail: 'SHA-256 只读锁隔离临时沙盒', ms: 41 },
    { name: '05 · ETL 人工编辑保留', detail: '重跑同步不覆盖人工修订与备注', ms: 29 },
    { name: '06 · 生产环境只读探活', detail: '非阻断接口与磁盘水位检测', ms: 35 },
  ];

  return (
    <div
      className="border p-3.5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <ShieldCheck className="h-4 w-4" strokeWidth={1.6} style={{ color: 'var(--status-ok)' }} />
          <span style={{ color: 'var(--text-primary)' }}>RUN #{String(runCount).padStart(3, '0')}</span>
          <span style={{ color: 'var(--text-muted)' }}>· SHA-256 只读沙盒锁</span>
        </div>

        <button
          type="button"
          onClick={() => setRunCount((c) => c + 1)}
          className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px]"
          style={{
            backgroundColor: 'var(--accent-solid)',
            borderColor: 'var(--accent-solid)',
            color: '#FFFFFF',
          }}
        >
          <Play className="h-3 w-3" strokeWidth={1.6} />
          运行一次门禁校验
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {suites.map((s) => (
          <div
            key={s.name}
            className="flex items-start justify-between gap-2 border p-2.5"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} style={{ color: 'var(--status-ok)' }} />
                {s.name}
              </div>
              <div className="mt-0.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {s.detail}
              </div>
            </div>
            <span className="shrink-0 font-mono text-[10.5px] tabular-nums" style={{ color: 'var(--status-ok)' }}>
              PASS · {s.ms + (runCount % 3)}ms
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 6. SYS-07: 本地客户沟通沉淀与 AI 需求无损转交工作台原型
// ----------------------------------------------------------------------------
function ClientToAiHandoffPrototype() {
  const [transcribed, setTranscribed] = useState(true);
  const [packedForAi, setPackedForAi] = useState(true);

  return (
    <div className="space-y-3">
      <div
        className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 font-mono text-[10.5px]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <span style={{ color: 'var(--status-ok)' }}>127.0.0.1 STRICT LOOPBACK · 0 BYTES CLOUD OUTBOUND</span>
        <span style={{ color: 'var(--text-muted)' }}>SQLCipher RO + Swift SpeechAnalyzer</span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        {/* Left: Raw Client Thread (Text + Voice + Excel) */}
        <div
          className="space-y-2.5 border p-3 md:col-span-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="font-mono text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
            1. 客户原话与群附件（本地解密实时检索）
          </div>

          <div
            className="border p-2.5 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            “上次那个越南工程单，门板厚度还是按 18mm 算，但烤炉高柜必须提醒人工核一下，不要直接自动放行。”
          </div>

          {/* Voice Message + Offline Swift ASR Button */}
          <div
            className="border p-2.5"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: 'var(--text-primary)' }}>
                <Mic className="h-3.5 w-3.5" strokeWidth={1.6} style={{ color: 'var(--accent)' }} />
                客户语音 · 38&quot; (SILK → WAV)
              </span>
              <button
                type="button"
                onClick={() => setTranscribed((v) => !v)}
                className="shrink-0 whitespace-nowrap border px-2 py-0.5 font-mono text-[10px]"
                style={{
                  backgroundColor: transcribed ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: transcribed ? 'var(--accent)' : 'var(--border-strong)',
                  color: transcribed ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {transcribed ? '已离线转写' : '点此端侧转写'}
              </button>
            </div>
            {transcribed && (
              <p
                className="mt-2 border-l-2 pl-2 text-[11.5px] leading-relaxed"
                style={{ borderColor: 'var(--status-ok)', color: 'var(--text-secondary)' }}
              >
                [Swift 端侧 ASR] 另外前框榫头别忘了多加 15 毫米，下周我们要给客户用单柜定额快报，下单后再按整单排板。
              </p>
            )}
          </div>

          {/* Excel Attachment Chip */}
          <div
            className="flex items-center justify-between border px-2.5 py-2 font-mono text-[11px]"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
              <FileSpreadsheet className="h-3.5 w-3.5" strokeWidth={1.5} style={{ color: 'var(--status-ok)' }} />
              客户报价清单_脱敏.xlsx
            </span>
            <button
              type="button"
              onClick={() => setPackedForAi((v) => !v)}
              className="shrink-0 whitespace-nowrap border px-2 py-0.5 text-[10px]"
              style={{
                backgroundColor: 'var(--accent-solid)',
                borderColor: 'var(--accent-solid)',
                color: '#FFFFFF',
              }}
            >
              {packedForAi ? '刷新 AI 上下文包' : '无损打包转交 AI'}
            </button>
          </div>
        </div>

        {/* Right: Structured Lossless Context Output for AI */}
        <div
          className="flex flex-col justify-between border p-3 md:col-span-6"
          style={{
            backgroundColor: 'var(--bg-code)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div>
            <div className="flex items-center justify-between font-mono text-[10.5px]">
              <span style={{ color: 'var(--accent)' }}>2. AI_DEV_HANDOFF_CONTEXT.md</span>
              <span style={{ color: 'var(--status-ok)' }}>无损结构化输出</span>
            </div>
            {packedForAi ? (
              <pre
                className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >{`# 需求上下文（来源：客户聊天+离线语音+Excel）
- 业务口径：支持「单柜快报」与「整单排板」双模式
- 工艺硬约束：前框榫头 +15mm；门板基准 18mm
- 边界风控：烤炉高柜(OVEN-TALL) 标黄交人工复核
- 附件解析：已提取 4 组 SKU 尺寸与汇率参数
-> 可直接投喂 AI Coding 生成代码与单测`}</pre>
            ) : (
              <div className="mt-6 text-center font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                点击左侧「无损打包转交 AI」生成结构化需求上下文
              </div>
            )}
          </div>
          <div className="mt-2 border-t pt-2 font-mono text-[10px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
            省去人工反复听语音/整理文档 · 0 遗漏直连 AI 开发
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 统一入口分发
// ----------------------------------------------------------------------------
export function ProjectPrototypePreview({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'p0':
      return <RagPricebookPrototype />;
    case 'p-quote':
      return <VietnamQuotePrototype />;
    case 'p5':
      return <PaintWmsPrototype />;
    case 'p3':
      return <OntologyHubPrototype />;
    case 'p4':
      return <QaGatePrototype />;
    case 'p6':
      return <ClientToAiHandoffPrototype />;
    default:
      return null;
  }
}
