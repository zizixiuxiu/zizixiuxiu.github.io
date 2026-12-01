import { useState } from 'react';
import { ArrowRight, Check, Copy, FileDown, Github, Mail, MessageSquare, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ContactFooterProps {
  onPrintResume: () => void;
}

export function ContactFooter({ onPrintResume }: ContactFooterProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <footer
      id="contact"
      className="no-print relative overflow-hidden py-16 sm:py-22"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      {/* Subtle Oversized Editorial Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute top-10 left-8 hidden h-48 w-48 lg:block"
        style={{ color: 'var(--accent)', opacity: 0.06 }}
      >
        <path
          d="M24 96 L96 24 M44 24 H96 V76"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="square"
        />
      </svg>

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Closing CTA */}
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <div
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            06 / 让工程能力，进入下一步
          </div>
          <h2
            className="mt-3 text-3xl font-medium leading-[1.32] tracking-[-0.03em] sm:text-[40px]"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="block">下一套核心系统，</span>
            <span className="mt-1 block">从这次交流开始。</span>
          </h2>
          <p
            className="mx-auto mt-3.5 max-w-lg text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            可通过下方任意方式联系我预约技术面试或架构复盘，或直接导出规范排版 A4 PDF 简历。
          </p>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onPrintResume}
              className="lp-btn-primary inline-flex h-11 items-center justify-center gap-2 px-6 text-sm font-medium"
            >
              <FileDown className="h-4 w-4" strokeWidth={1.6} />
              <span>导出 A4 简历 PDF</span>
              <ArrowRight className="lp-arrow h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Contact Ledger Row */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          <button
            type="button"
            onClick={() => handleCopy('email', PROFILE.email)}
            className="lp-card flex items-center justify-between border px-4 py-3.5 text-left"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="min-w-0">
              <div
                className="flex items-center gap-1.5 font-mono text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>EMAIL</span>
              </div>
              <div
                className="mt-1 truncate font-mono text-xs"
                style={{ color: 'var(--text-primary)' }}
              >
                {PROFILE.email}
              </div>
            </div>
            {copiedKey === 'email' ? (
              <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--status-ok)' }} />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy('wechat', PROFILE.wechat)}
            className="lp-card flex items-center justify-between border px-4 py-3.5 text-left"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="min-w-0">
              <div
                className="flex items-center gap-1.5 font-mono text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>WECHAT</span>
              </div>
              <div
                className="mt-1 truncate font-mono text-xs"
                style={{ color: 'var(--text-primary)' }}
              >
                {PROFILE.wechat}
              </div>
            </div>
            {copiedKey === 'wechat' ? (
              <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--status-ok)' }} />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy('phone', PROFILE.phone)}
            className="lp-card flex items-center justify-between border px-4 py-3.5 text-left"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="min-w-0">
              <div
                className="flex items-center gap-1.5 font-mono text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>PHONE</span>
              </div>
              <div
                className="mt-1 truncate font-mono text-xs tabular-nums"
                style={{ color: 'var(--text-primary)' }}
              >
                {PROFILE.phone}
              </div>
            </div>
            {copiedKey === 'phone' ? (
              <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--status-ok)' }} />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
            )}
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-card flex items-center justify-between border px-4 py-3.5 text-left"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="min-w-0">
              <div
                className="flex items-center gap-1.5 font-mono text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>GITHUB</span>
              </div>
              <div
                className="mt-1 truncate font-mono text-xs"
                style={{ color: 'var(--text-primary)' }}
              >
                {PROFILE.githubDisplay}
              </div>
            </div>
          </a>
        </div>

        <div
          className="mt-10 flex flex-col justify-between gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-muted)',
          }}
        >
          <span className="font-mono">
            {PROFILE.handle} · All architecture diagrams, benchmarks &amp; prototypes are desensitized from verified systems.
          </span>
          <span className="font-mono">
            {PROFILE.location} · 重庆工程学院 · 智能科学与技术（2026 届本科）
          </span>
        </div>
      </div>
    </footer>
  );
}
