import { useState } from 'react';
import { Command, FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface TopNavProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onPrintResume: () => void;
}

const NAV_ITEMS = [
  { href: '#overview', label: '概览' },
  { href: '#architecture', label: '架构演示' },
  { href: '#projects', label: '代表项目' },
  { href: '#benchmarks', label: '工程基线' },
  { href: '#resume', label: '技能与履历' },
];

export function TopNav({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onPrintResume,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="no-print sticky top-0 z-40 border-b"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight transition-opacity hover:opacity-80"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: 'var(--status-ok)' }}
            aria-hidden="true"
          />
          <span className="font-mono text-xs tracking-wider" style={{ color: 'var(--text-muted)' }}>
            {PROFILE.handle}
          </span>
          <span className="hidden sm:inline" style={{ color: 'var(--border-strong)' }}>
            /
          </span>
          <span className="hidden font-semibold sm:inline">{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide transition-colors"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden h-8 items-center gap-2 border px-2.5 text-xs transition-colors sm:inline-flex"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
            aria-label="打开快速检索面板"
            title="快速检索项目与操作 (Cmd+K / Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="font-mono text-[11px] tabular-nums">K</span>
          </button>

          <button
            type="button"
            data-theme-toggle="true"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center border transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
            aria-label={theme === 'dark' ? '切换为浅色账本模式' : '切换为深色工业模式'}
            title={theme === 'dark' ? '切换浅色模式' : '切换深色模式'}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={onPrintResume}
            className="inline-flex h-8 items-center gap-1.5 px-3 text-xs font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-solid)' }}
          >
            <FileDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>导出简历</span>
          </button>

          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center border md:hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="border-t px-4 py-3 md:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-sm font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
              className="mt-1 flex items-center gap-2 border px-3 py-2 text-left text-xs"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <Command className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>快速检索项目与指令</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
