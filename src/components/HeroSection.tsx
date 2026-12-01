import { useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileDown,
  Github,
  MapPin,
  Terminal,
} from 'lucide-react';
import { IMPACT_METRICS, PROFILE } from '../data/profile';

interface HeroSectionProps {
  onPrintResume: () => void;
}

export function HeroSection({ onPrintResume }: HeroSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="overview"
      className="no-print border-b pt-12 pb-14 sm:pt-16 sm:pb-16"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 7 columns: Identity + Recruiter Hook */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs">
              <span
                className="inline-flex items-center gap-2 font-mono"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--status-ok)' }}
                  aria-hidden="true"
                />
                {PROFILE.availability}
              </span>
              <span className="hidden sm:inline" style={{ color: 'var(--border-strong)' }}>
                |
              </span>
              <span
                className="inline-flex items-center gap-1"
                style={{ color: 'var(--text-muted)' }}
              >
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                {PROFILE.location}
              </span>
            </div>

            <h1
              className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.16]"
              style={{ color: 'var(--text-primary)' }}
            >
              {PROFILE.name}
            </h1>
            <p
              className="mt-2 text-lg font-medium sm:text-xl"
              style={{ color: 'var(--accent)' }}
            >
              {PROFILE.role}
            </p>
            <p
              className="mt-3 font-mono text-xs tracking-wide"
              style={{ color: 'var(--text-muted)' }}
            >
              {PROFILE.subRole}
            </p>

            <p
              className="mt-5 max-w-2xl text-sm leading-relaxed sm:text-[15px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="inline-flex h-9 items-center gap-1.5 px-4 text-xs font-medium text-white transition-opacity hover:opacity-90 sm:text-sm"
                style={{ backgroundColor: 'var(--accent-solid)' }}
              >
                <span>查看代表项目</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
              </a>

              <button
                type="button"
                onClick={onPrintResume}
                className="inline-flex h-9 items-center gap-1.5 border px-3.5 text-xs font-medium transition-colors sm:text-sm"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                <FileDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>导出 A4 简历</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-9 items-center gap-1.5 border px-3 text-xs font-mono transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
                title="点击复制邮箱"
              >
                {copiedEmail ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5"
                      strokeWidth={1.5}
                      style={{ color: 'var(--status-ok)' }}
                    />
                    <span style={{ color: 'var(--status-ok)' }}>已复制邮箱</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 border px-3 text-xs font-mono transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right 5 columns: Industrial Engineering Telemetry Card */}
          <aside
            className="border p-5 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
            aria-label="工程技术概览面板"
          >
            <div
              className="flex items-center justify-between border-b pb-3"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span
                className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
                SYSTEM_OVERVIEW
              </span>
              <span
                className="font-mono text-[11px] tabular-nums"
                style={{ color: 'var(--status-ok)' }}
              >
                PRODUCTION VERIFIED
              </span>
            </div>

            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                <dt className="font-mono" style={{ color: 'var(--text-muted)' }}>
                  PRIMARY_DOMAIN
                </dt>
                <dd className="font-mono text-left sm:text-right" style={{ color: 'var(--text-primary)' }}>
                  {PROFILE.telemetry.primaryDomain}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                <dt className="font-mono" style={{ color: 'var(--text-muted)' }}>
                  UI_CONTRACT
                </dt>
                <dd className="font-mono text-left sm:text-right" style={{ color: 'var(--text-primary)' }}>
                  {PROFILE.telemetry.engineeringMode}
                </dd>
              </div>
            </dl>

            <div
              className="mt-4 border-t pt-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div
                className="mb-2.5 font-mono text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                CORE_DELIVERY_SCOPE
              </div>
              <ul className="space-y-2">
                {PROFILE.telemetry.coreFocus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0"
                      style={{ backgroundColor: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="mt-5 flex items-center justify-between border-t pt-3.5 text-xs"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span style={{ color: 'var(--text-muted)' }}>互动架构演示</span>
              <a
                href="#architecture"
                className="font-mono font-medium transition-colors"
                style={{ color: 'var(--accent)' }}
              >
                进入链路拓扑浏览器 →
              </a>
            </div>
          </aside>
        </div>

        {/* Impact Metrics Ledger Strip */}
        <div
          className="mt-12 grid grid-cols-1 border sm:grid-cols-2 lg:grid-cols-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`p-5 ${
                idx < IMPACT_METRICS.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
              } ${idx % 2 === 0 ? 'sm:border-r' : ''}`}
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div
                className="font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-[28px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {metric.value}
              </div>
              <div
                className="mt-1 text-sm font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {metric.label}
              </div>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
