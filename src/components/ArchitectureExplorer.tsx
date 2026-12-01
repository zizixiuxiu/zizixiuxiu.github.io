import { useEffect, useState } from 'react';
import { Activity, ArrowUpRight, Pause, Play, ShieldCheck } from 'lucide-react';
import { ARCHITECTURE_PIPELINES } from '../data/profile';
import { PipelineFlowSvg } from './ProjectDiagrams';

export function ArchitectureExplorer() {
  const [pipelineId, setPipelineId] = useState(ARCHITECTURE_PIPELINES[0].id);
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [isStepping, setIsStepping] = useState(false);

  const pipeline =
    ARCHITECTURE_PIPELINES.find((p) => p.id === pipelineId) ?? ARCHITECTURE_PIPELINES[0];
  const activeNode = pipeline.nodes[activeNodeIdx] ?? pipeline.nodes[0];

  useEffect(() => {
    if (!isStepping) return;
    const timer = window.setInterval(() => {
      setActiveNodeIdx((prev) => (prev + 1) % pipeline.nodes.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isStepping, pipeline.nodes.length]);

  const handleSelectPipeline = (id: string) => {
    setPipelineId(id);
    setActiveNodeIdx(0);
    setIsStepping(false);
  };

  return (
    <section
      id="architecture"
      className="no-print border-b py-6 sm:py-8"
      style={{
        backgroundColor: 'var(--bg-band-deep)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {/* Compact Editorial Header */}
        <div
          className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
          data-reveal
        >
          <div>
            <div
              className="font-mono text-[11px] uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              01 / 从任务看见系统架构
            </div>
            <h2
              className="mt-1 text-xl font-medium tracking-[-0.025em] sm:text-[26px] sm:leading-[1.25]"
              style={{ color: 'var(--text-primary)' }}
            >
              生产系统链路与数据契约交互演示
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className="hidden text-xs lg:inline"
              style={{ color: 'var(--text-muted)' }}
            >
              点击步骤或拓扑节点查看约束与契约报文
            </span>
            <button
              type="button"
              onClick={() => setIsStepping((v) => !v)}
              className="lp-btn-ghost inline-flex h-8 shrink-0 items-center gap-1.5 border px-3 font-mono text-xs"
              style={{
                backgroundColor: isStepping ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: isStepping ? 'var(--accent)' : 'var(--border-hairline)',
                color: isStepping ? 'var(--accent)' : 'var(--text-primary)',
              }}
            >
              {isStepping ? (
                <>
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>暂停步进</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>自动步进链路</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Underlined Editorial Index Tabs */}
        <div
          className="mt-4 flex flex-wrap gap-x-1 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
          role="tablist"
          aria-label="架构链路切换"
          data-reveal
        >
          {ARCHITECTURE_PIPELINES.map((item, idx) => {
            const selected = item.id === pipeline.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectPipeline(item.id)}
                className="group relative -mb-[1px] inline-flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2 text-left text-xs font-medium transition-colors sm:px-3.5 sm:text-[13px]"
                style={{
                  borderColor: selected ? 'var(--accent)' : 'transparent',
                  color: selected ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                <span
                  className="font-mono text-[11px] tabular-nums"
                  style={{ color: selected ? 'var(--accent)' : 'var(--text-muted)' }}
                >
                  {num}
                </span>
                <span className="transition-colors group-hover:text-[var(--text-primary)]">
                  {item.shortLabel}
                </span>
                <ArrowUpRight
                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  style={{ color: selected ? 'var(--accent)' : 'var(--text-muted)' }}
                />
              </button>
            );
          })}
        </div>

        {/* Balanced Story Rail + Framed Workbench */}
        <div
          className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
          data-reveal
        >
          {/* Left 4 cols: Compact Summary + All 6 Steps */}
          <div className="flex flex-col justify-between lg:col-span-4 lg:h-[528px]">
            <div>
              <div
                className="font-mono text-[10px] uppercase tracking-wider"
                style={{ color: 'var(--accent)' }}
              >
                {pipeline.shortLabel} / WORKFLOW
              </div>
              <h3
                className="mt-1.5 text-base font-semibold leading-snug tracking-tight sm:text-[17px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {pipeline.title}
              </h3>
              <p
                className="mt-2 line-clamp-3 text-xs leading-[1.65]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {pipeline.summary}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex rounded-[3px] border px-2 py-0.5 font-mono text-[10.5px] tabular-nums"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {pipeline.slaNote}
                </span>
              </div>
            </div>

            {/* Compact Single-Row Numbered Step Selector */}
            <div className="mt-4 space-y-1.5">
              <div
                className="font-mono text-[10px] uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}
              >
                流程步骤（{pipeline.nodes.length} 节点）
              </div>
              {pipeline.nodes.map((node, index) => {
                const active = index === activeNodeIdx;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setActiveNodeIdx(index);
                      setIsStepping(false);
                    }}
                    className="flex w-full items-center justify-between gap-2.5 rounded-[4px] border px-2.5 py-1.5 text-left transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold tabular-nums"
                        style={{
                          backgroundColor: active ? 'var(--accent-solid)' : 'var(--bg-code)',
                          color: active ? '#FFFFFF' : 'var(--text-muted)',
                        }}
                      >
                        {node.step}
                      </span>
                      <span
                        className="truncate text-xs font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {node.title}
                      </span>
                    </div>
                    <span
                      className="shrink-0 font-mono text-[10px] tabular-nums"
                      style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                    >
                      {node.latency}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 8 cols: Fixed-Height Framed Workbench Card */}
          <div
            className="flex flex-col overflow-hidden rounded-[7px] border lg:col-span-8 lg:h-[528px]"
            style={{
              backgroundColor: 'var(--bg-workbench)',
              borderColor: 'var(--border-hairline)',
              boxShadow: '0 12px 32px rgba(8, 12, 20, 0.16)',
            }}
          >
            {/* Workbench Window Top Bar */}
            <div
              className="flex shrink-0 items-center justify-between border-b px-4 py-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent-solid)' }}
                  aria-hidden="true"
                />
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  TOPOLOGY_WORKBENCH
                </span>
                <span style={{ color: 'var(--border-strong)' }}>/</span>
                <span style={{ color: 'var(--text-muted)' }}>{pipeline.shortLabel}</span>
              </div>
              <span
                className="rounded-[3px] border px-2 py-0.5 font-mono text-[10px]"
                style={{
                  backgroundColor: 'var(--bg-code)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                流程示意 · CLICK NODE
              </span>
            </div>

            {/* Interactive SVG Canvas */}
            <div
              className="diagram-grid-bg shrink-0 overflow-x-auto border-b px-3 py-2.5 lg:flex lg:h-[184px] lg:items-center"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="w-full min-w-[680px]">
                <PipelineFlowSvg
                  pipelineId={pipeline.id}
                  activeNodeIdx={activeNodeIdx}
                  onSelectNode={(idx) => {
                    setActiveNodeIdx(idx);
                    setIsStepping(false);
                  }}
                />
              </div>
            </div>

            {/* Compact Integrated Active Node Inspector */}
            <div className="flex flex-1 flex-col p-3.5 sm:p-4 lg:min-h-0" aria-live="polite">
              <div className="flex shrink-0 flex-wrap items-start justify-between gap-2 lg:min-h-[54px]">
                <div className="min-w-0 flex-1">
                  <div
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Activity className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span>
                      STEP {activeNode.step} · {activeNode.title}
                    </span>
                  </div>
                  <p
                    className="mt-1 text-xs leading-snug"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {activeNode.role}
                  </p>
                </div>
                <span
                  className="shrink-0 rounded-[3px] border px-2 py-0.5 font-mono text-[10.5px] tabular-nums"
                  style={{
                    backgroundColor: 'var(--status-ok-bg)',
                    borderColor: 'var(--status-ok)',
                    color: 'var(--status-ok)',
                  }}
                >
                  {activeNode.latency}
                </span>
              </div>

              <div className="mt-2.5 grid flex-1 grid-cols-1 gap-3.5 md:grid-cols-12 lg:min-h-0">
                <div className="flex flex-col md:col-span-6 lg:min-h-0">
                  <div
                    className="mb-1.5 flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                    <span className="truncate">工程不变量（{activeNode.tech}）</span>
                  </div>
                  <ul className="space-y-1.5 lg:flex-1 lg:overflow-y-auto lg:pr-1">
                    {activeNode.invariants.map((inv) => (
                      <li
                        key={inv}
                        className="flex items-start gap-2 text-[11.5px] leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--status-ok)' }}
                          aria-hidden="true"
                        />
                        <span>{inv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col md:col-span-6 lg:min-h-0">
                  <div
                    className="mb-1.5 shrink-0 font-mono text-[10px] uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    SAMPLE_TELEMETRY_CONTRACT
                  </div>
                  <pre
                    className="h-[156px] overflow-auto rounded-[4px] border p-2.5 font-mono text-[10.5px] leading-[1.45] lg:h-full lg:flex-1"
                    style={{
                      backgroundColor: 'var(--bg-code)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <code>{activeNode.samplePayload}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
