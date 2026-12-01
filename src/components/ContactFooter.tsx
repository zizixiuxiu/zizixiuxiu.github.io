import { useState } from 'react';
import { Check, Copy, FileDown, Github, Mail, MessageSquare, Phone } from 'lucide-react';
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
    <footer id="contact" className="no-print py-14 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              05 / INTERVIEW & CONTACT
            </div>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              欢迎预约技术面试或架构复盘交流
            </h2>
            <p
              className="mt-2 max-w-xl text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              可通过下方任意方式联系我，或点击导出规范排版 A4 PDF 简历用于内部流转评估。
            </p>
          </div>

          <button
            type="button"
            onClick={onPrintResume}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 lg:self-auto"
            style={{ backgroundColor: 'var(--accent-solid)' }}
          >
            <FileDown className="h-4 w-4" strokeWidth={1.5} />
            <span>导出 A4 简历 PDF</span>
          </button>
        </div>

        {/* Contact Ledger Row (No outer double-box) */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => handleCopy('email', PROFILE.email)}
            className="flex items-center justify-between border px-4 py-3.5 text-left transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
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
            className="flex items-center justify-between border px-4 py-3.5 text-left transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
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
            className="flex items-center justify-between border px-4 py-3.5 text-left transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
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
            rel="noreferrer"
            className="flex items-center justify-between border px-4 py-3.5 text-left transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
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
          className="mt-8 flex flex-col justify-between gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-muted)',
          }}
        >
          <span className="font-mono">
            {PROFILE.handle} · All architecture diagrams & benchmarks are desensitized from verified systems.
          </span>
          <span className="font-mono">
            Edit src/data/profile.ts to update personal identity placeholders.
          </span>
        </div>
      </div>
    </footer>
  );
}
