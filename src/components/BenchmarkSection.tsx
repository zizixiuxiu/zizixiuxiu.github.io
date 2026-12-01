import { useState } from 'react';
import { Gauge, ShieldAlert } from 'lucide-react';
import { BENCHMARK_COMPARE, VERIFICATION_COVERAGE } from '../data/profile';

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
      className="no-print border-b py-14 sm:py-18"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <div
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            03 / MEASURED BENCHMARKS & QUALITY GATE
          </div>
          <h2
            className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-primary)' }}
          >
            实测性能基线与确定性质量覆盖
          </h2>
          <p
            className="mt-2 max-w-2xl text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            所有数据均来自真实生产排产样本与回归测试库实测结果，拒绝模糊定性描述。
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Parser Speedup Benchmark */}
          <div
            className="flex flex-col justify-between border p-5 lg:col-span-6"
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

            <div className="mt-5 space-y-4">
              {VERIFICATION_COVERAGE.map((item) => (
                <div
                  key={item.id}
                  className="border-b pb-4 last:border-b-0 last:pb-0"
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
                    className="mt-2 h-1.5 w-full"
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
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
