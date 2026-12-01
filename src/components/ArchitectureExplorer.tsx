import { useEffect, useState } from 'react';
import { Activity, ChevronRight, Pause, Play, ShieldCheck } from 'lucide-react';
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
      className="no-print border-b py-14 sm:py-18"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              01 / INTERACTIVE ARCHITECTURE TOPOLOGY
            </div>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              生产系统链路与数据契约交互演示
            </h2>
            <p
              className="mt-2 max-w-2xl text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              点击下方任意架构节点或切换业务链路，查看每个环节的工程职责、防呆不变量与脱敏事件报文。
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsStepping((v) => !v)}
            className="inline-flex h-9 shrink-0 items-center gap-2 self-start border px-3.5 text-xs font-mono transition-colors md:self-auto"
            style={{
              backgroundColor: isStepping ? 'var(--accent-soft)' : 'var(--bg-surface)',
              borderColor: isStepping ? 'var(--accent)' : 'var(--border-hairline)',
              color: isStepping ? 'var(--accent)' : 'var(--text-primary)',
            }}
          >
            {isStepping ? (
              <>
                <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>暂停步进演示</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>自动步进链路</span>
              </>
            )}
          </button>
        </div>

        {/* Segmented Pipeline Switcher */}
        <div
          className="mt-7 inline-flex max-w-full flex-wrap border p-1"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
          role="tablist"
          aria-label="架构链路切换"
        >
          {ARCHITECTURE_PIPELINES.map((item) => {
            const selected = item.id === pipeline.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectPipeline(item.id)}
                className="px-3.5 py-2 text-xs font-medium transition-colors sm:text-[13px]"
                style={{
                  backgroundColor: selected ? 'var(--accent-solid)' : 'transparent',
                  color: selected ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Pipeline Summary Strip */}
        <div
          className="mt-5 flex flex-col justify-between gap-2 border-l-2 pl-4 sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--accent)' }}
        >
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pipeline.summary}
          </p>
          <span
            className="shrink-0 font-mono text-[11px] tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            {pipeline.slaNote}
          </span>
        </div>

        {/* Visual Interactive Flowchart Canvas */}
        <div
          className="diagram-grid-bg mt-6 overflow-x-auto border p-3 sm:p-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="min-w-[760px]">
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

        {/* Interactive Grid: Node Topology Ledger + Detail Inspector */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 cols: Unified 2x3 Interactive Nodes Ledger */}
          <div
            className="grid grid-cols-1 border sm:grid-cols-2 lg:col-span-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {pipeline.nodes.map((node, index) => {
              const active = index === activeNodeIdx;
              const isLeftCol = index % 2 === 0;
              const isLastRowDesktop = index >= pipeline.nodes.length - 2;
              const isLastMobile = index === pipeline.nodes.length - 1;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setActiveNodeIdx(index);
                    setIsStepping(false);
                  }}
                  className={`group flex flex-col justify-between p-4 text-left transition-colors ${
                    isLeftCol ? 'sm:border-r' : ''
                  } ${!isLastMobile ? 'border-b' : ''} ${
                    isLastRowDesktop ? 'sm:border-b-0' : ''
                  }`}
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-[11px] font-semibold tabular-nums"
                        style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                      >
                        STEP {node.step}
                      </span>
                      <span
                        className="font-mono text-[11px] tabular-nums"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {node.latency}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <h3
                        className="text-sm font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {node.title}
                      </h3>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                        style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                      />
                    </div>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {node.role}
                    </p>
                  </div>

                  <div
                    className="mt-3 pt-2.5 font-mono text-[11px]"
                    style={{
                      color: active ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  >
                    {node.tech}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 5 cols: Active Node Inspector */}
          <aside
            className="flex flex-col justify-between border p-5 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
            aria-live="polite"
          >
            <div>
              <div
                className="flex items-center justify-between border-b pb-3"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  <Activity className="h-3.5 w-3.5" strokeWidth={1.5} />
                  NODE_INSPECTOR · STEP {activeNode.step}
                </span>
                <span
                  className="font-mono text-[11px] tabular-nums"
                  style={{ color: 'var(--status-ok)' }}
                >
                  {activeNode.latency}
                </span>
              </div>

              <h3
                className="mt-4 text-lg font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {activeNode.title}
              </h3>
              <p
                className="mt-1 font-mono text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                {activeNode.tech}
              </p>

              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {activeNode.role}
              </p>

              <div className="mt-5">
                <div
                  className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>工程不变量与防呆约束</span>
                </div>
                <ul className="space-y-2">
                  {activeNode.invariants.map((inv) => (
                    <li
                      key={inv}
                      className="flex items-start gap-2 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span
                        className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0"
                        style={{ backgroundColor: 'var(--status-ok)' }}
                        aria-hidden="true"
                      />
                      <span>{inv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5">
              <div
                className="mb-2 font-mono text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                SAMPLE_TELEMETRY_CONTRACT
              </div>
              <pre
                className="overflow-x-auto border p-3 font-mono text-[11px] leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-code)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                <code>{activeNode.samplePayload}</code>
              </pre>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
