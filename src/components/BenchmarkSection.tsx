import { useState } from 'react';
import { Activity, Gauge, ShieldAlert } from 'lucide-react';
import {
  BENCHMARK_COMPARE,
  SYSTEM_BENCHMARKS,
  VERIFICATION_COVERAGE,
} from '../data/profile';

export function BenchmarkSection() {
  const [scaleMode, setScaleMode] = useState<'linear' | 'log'>('linear');

  const beforeRatio = 100;
  const afterRatio =
    scaleMode === 'linear'
      ? Math.max(0.55, (BENCHMARK_COMPARE.after.seconds / BENCHMARK_COMPARE.before.seconds) * 100)
      : (Math.log10(BENCHMARK_COMPARE.after.seconds + 1) /
          Math.log10(BENCHMARK_COMPARE.before.seconds + 1)) *
        100;

  return (
    <section
      id="benchmarks"
      className="no-print border-b py-16 sm:py-22"
      style={{
        backgroundColor: 'var(--bg-band-deep)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div data-reveal>
          <div
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            04 / MEASURED BENCHMARKS & QUALITY GATE
          </div>
          <h2
            className="mt-2.5 text-2xl font-medium tracking-[-0.025em] sm:text-[34px] sm:leading-[1.3]"
            style={{ color: 'var(--text-primary)' }}
          >
            实测性能基线与确定性质量覆盖
          </h2>
          <p
            className="mt-2.5 max-w-2xl text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            所有数据均来自生产数据样本、隔离压测脚本与自动化回归套件实测结果，拒绝模糊定性描述。
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12" data-reveal>
          {/* Left: Parser Speedup Benchmark */}
          <div
            className="flex flex-col justify-between rounded-[5px] border p-5 lg:col-span-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Gauge
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    style={{ color: 'var(--accent)' }}
                  />
                  <h3
                    className="text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {BENCHMARK_COMPARE.title}
                  </h3>
                </div>

                <div
                  className="inline-flex border p-0.5 font-mono text-[11px]"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setScaleMode('linear')}
                    className="px-2.5 py-1 transition-colors"
                    style={{
                      backgroundColor:
                        scaleMode === 'linear' ? 'var(--accent-solid)' : 'transparent',
                      color:
                        scaleMode === 'linear' ? '#FFFFFF' : 'var(--text-secondary)',
                    }}
                  >
                    线性真实比例
                  </button>
                  <button
                    type="button"
                    onClick={() => setScaleMode('log')}
                    className="px-2.5 py-1 transition-colors"
                    style={{
                      backgroundColor:
                        scaleMode === 'log' ? 'var(--accent-solid)' : 'transparent',
                      color: scaleMode === 'log' ? '#FFFFFF' : 'var(--text-secondary)',
                    }}
                  >
                    对数细节比例
                  </button>
                </div>
              </div>

              <p
                className="mt-2 font-mono text-xs leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {BENCHMARK_COMPARE.datasetNote}
              </p>

              {/* Bars */}
              <div className="mt-6 space-y-5">
                {/* Before */}
                <div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>
                      {BENCHMARK_COMPARE.before.name}
                    </span>
                    <span
                      className="font-mono font-semibold tabular-nums"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {BENCHMARK_COMPARE.before.label}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-7 w-full p-1"
                    style={{ backgroundColor: 'var(--bg-code)' }}
                  >
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${beforeRatio}%`,
                        backgroundColor: 'var(--border-strong)',
                      }}
                    />
                  </div>
                  <div
                    className="mt-1.5 text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {BENCHMARK_COMPARE.before.note}
                  </div>
                </div>

                {/* After */}
                <div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-mono font-medium" style={{ color: 'var(--accent)' }}>
                      {BENCHMARK_COMPARE.after.name}
                    </span>
                    <span
                      className="font-mono font-semibold tabular-nums"
                      style={{ color: 'var(--status-ok)' }}
                    >
                      {BENCHMARK_COMPARE.after.label}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-7 w-full p-1"
                    style={{ backgroundColor: 'var(--bg-code)' }}
                  >
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${afterRatio}%`,
                        backgroundColor: 'var(--accent)',
                      }}
                    />
                  </div>
                  <div
                    className="mt-1.5 text-[11px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {BENCHMARK_COMPARE.after.note}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mt-6 flex items-center justify-between border-t pt-4 text-xs"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span style={{ color: 'var(--text-muted)' }}>数据一致性校验结论</span>
              <span
                className="font-mono font-semibold tabular-nums"
                style={{ color: 'var(--status-ok)' }}
              >
                6,499 / 6,499 行逐字段一致
              </span>
            </div>
          </div>

          {/* Right: Test Coverage Ledger */}
          <div
            className="border p-5 lg:col-span-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  style={{ color: 'var(--status-ok)' }}
                />
                <h3
                  className="text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  自动化测试与回归门禁账本
                </h3>
              </div>
              <span
                className="font-mono text-xs tabular-nums"
                style={{ color: 'var(--status-ok)' }}
              >
                ALL GATES PASSING
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {VERIFICATION_COVERAGE.map((item) => (
                <div
                  key={item.id}
                  className="border-b pb-3 last:border-b-0 last:pb-0"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div
                      className="text-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.module}
                    </div>
                    <div
                      className="shrink-0 font-mono text-sm font-semibold tabular-nums"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.count} <span className="text-xs font-normal" style={{ color: 'var(--text-muted)' }}>{item.unit}</span>
                    </div>
                  </div>
                  <div
                    className="mt-1.5 h-1.5 w-full"
                    style={{ backgroundColor: 'var(--bg-code)' }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${(item.count / item.target) * 100}%`,
                        backgroundColor: 'var(--status-ok)',
                      }}
                    />
                  </div>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3-Col Live System Benchmarks Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3" data-reveal>
          {SYSTEM_BENCHMARKS.map((card) => (
            <article
              key={card.id}
              className="lp-card flex flex-col justify-between border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                    {card.projectCode}
                  </span>
                  <span
                    className="inline-flex items-center gap-1"
                    style={{ color: 'var(--status-ok)' }}
                  >
                    <Activity className="h-3 w-3" strokeWidth={1.6} />
                    LIVE MEASURED
                  </span>
                </div>

                <h3
                  className="mt-2 text-sm font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {card.title}
                </h3>

                <div
                  className="mt-3.5 border p-3"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div
                    className="font-mono text-2xl font-semibold tracking-tight tabular-nums"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {card.headlineValue}
                  </div>
                  <div
                    className="mt-1 text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {card.headlineLabel}
                  </div>
                </div>

                <dl className="mt-3.5 space-y-2">
                  {card.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-baseline justify-between gap-3 border-t pt-2 first:border-t-0 first:pt-0"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <dt className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {m.label}
                      </dt>
                      <dd
                        className="shrink-0 font-mono text-xs font-semibold tabular-nums"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div
                className="mt-4 border-t pt-3 font-mono text-[10.5px] leading-relaxed"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                {card.method}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
