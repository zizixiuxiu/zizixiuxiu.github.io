import { ArrowUpRight, Compass, GitCompareArrows } from 'lucide-react';
import { FIELD_DECISIONS, PROJECTS, type ProjectItem } from '../data/profile';

interface FieldDecisionsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function FieldDecisionsSection({ onSelectProject }: FieldDecisionsSectionProps) {
  return (
    <section
      id="field-decisions"
      className="no-print border-b py-16 sm:py-22"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div
          className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
          data-reveal
        >
          <div>
            <div
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              03 / FIELD DELIVERY & PRODUCT TRADE-OFFS
            </div>
            <h2
              className="mt-2.5 text-2xl font-medium tracking-[-0.025em] sm:text-[34px] sm:leading-[1.3]"
              style={{ color: 'var(--text-primary)' }}
            >
              一线实干：流程减法与现场落地复盘
            </h2>
            <p
              className="mt-2.5 max-w-2xl text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              技术上线不等于一线真用起来。以下 3 组实证复盘展示如何深入车间与业务现场做减法重构、划清人机边界并推动零阻力采纳。
            </p>
          </div>

          <span
            className="inline-flex items-center gap-1.5 self-start rounded-[4px] border px-3 py-1.5 font-mono text-[11px] md:self-auto"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-muted)',
            }}
          >
            <Compass className="h-3.5 w-3.5" strokeWidth={1.5} style={{ color: 'var(--accent)' }} />
            FDE · MACHINES HANDLE REPETITION, HUMANS OWN THE CALL
          </span>
        </div>

        {/* 3-Column High-Density Decision Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3" data-reveal>
          {FIELD_DECISIONS.map((item) => {
            const linkedProject = PROJECTS.find((p) => p.id === item.projectId);
            return (
              <article
                key={item.id}
                className="lp-card flex flex-col justify-between border p-5"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div>
                  {/* Card Meta */}
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                      {item.code}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>{item.domain}</span>
                  </div>

                  <h3
                    className="mt-2.5 text-base font-semibold leading-snug tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </h3>

                  {/* Before */}
                  <div
                    className="mt-4 border-l-2 pl-3"
                    style={{ borderColor: 'var(--status-warn)' }}
                  >
                    <div
                      className="font-mono text-[10px] uppercase tracking-wider"
                      style={{ color: 'var(--status-warn)' }}
                    >
                      BEFORE · 原始现场摩擦
                    </div>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.before}
                    </p>
                  </div>

                  {/* After Role / Flow Simplification Ledger */}
                  <div
                    className="mt-4 rounded-[4px] border p-3"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div
                      className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider"
                      style={{ color: 'var(--status-ok)' }}
                    >
                      <GitCompareArrows className="h-3 w-3" strokeWidth={1.6} />
                      AFTER · 减法重构后的极简分工
                    </div>
                    <dl className="mt-2.5 space-y-2">
                      {item.afterSteps.map((step) => (
                        <div
                          key={step.actor}
                          className="flex items-baseline justify-between gap-3 border-t pt-2 first:border-t-0 first:pt-0"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          <dt
                            className="shrink-0 font-mono text-[11px] font-semibold"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {step.actor}
                          </dt>
                          <dd
                            className="text-right text-xs leading-snug"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {step.action}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Key Product Trade-off */}
                  <div className="mt-4">
                    <div
                      className="font-mono text-[10px] uppercase tracking-wider"
                      style={{ color: 'var(--accent)' }}
                    >
                      KEY TRADE-OFF · 关键产品取舍
                    </div>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.tradeoff}
                    </p>
                  </div>
                </div>

                {/* Outcome + Link to Project Drawer */}
                <div
                  className="mt-5 border-t pt-3.5"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span
                      className="mr-1.5 font-mono text-[10px] font-semibold"
                      style={{ color: 'var(--status-ok)' }}
                    >
                      ADOPTION:
                    </span>
                    {item.adoptionResult}
                  </p>
                  {linkedProject && (
                    <button
                      type="button"
                      onClick={() => onSelectProject(linkedProject)}
                      className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-medium transition-opacity hover:opacity-80"
                      style={{ color: 'var(--accent)' }}
                    >
                      <span>查看 {item.projectCode} 架构与完整复盘</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
