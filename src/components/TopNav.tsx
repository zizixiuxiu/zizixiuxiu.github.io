import { useEffect, useState } from 'react';
import { ArrowRight, Command, FileDown, Menu, Moon, Sun, X } from 'lucide-react';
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
  { href: '#field-decisions', label: '一线实干' },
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
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <header
      className="no-print sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#overview"
          className="flex items-center gap-3 text-sm font-medium tracking-tight transition-opacity hover:opacity-85"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] font-mono text-[11px] font-semibold text-white"
            style={{ backgroundColor: 'var(--accent-solid)' }}
            aria-hidden="true"
          >
            MQ
          </span>
          <span className="font-semibold">{PROFILE.name}</span>
          <span className="hidden sm:inline" style={{ color: 'var(--border-strong)' }}>
            |
          </span>
          <span
            className="hidden text-xs font-medium tracking-wide sm:inline"
            style={{ color: 'var(--text-muted)' }}
          >
            个人工程作品集
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium tracking-wide transition-colors"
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
            className="lp-btn-ghost hidden h-8 items-center gap-2 border px-2.5 text-xs sm:inline-flex"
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
            className="lp-btn-ghost inline-flex h-8 w-8 items-center justify-center border"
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
            className="lp-btn-primary inline-flex h-8 items-center gap-1.5 px-3.5 text-xs font-medium"
          >
            <FileDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>导出简历</span>
            <ArrowRight className="lp-arrow hidden h-3 w-3 sm:inline" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            className="lp-btn-ghost inline-flex h-8 w-8 items-center justify-center border md:hidden"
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

      {/* Bottom 2px Live Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-[1px] left-0 h-[2px] origin-left"
        style={{
          backgroundColor: 'var(--accent)',
          transform: `scaleX(${scrollProgress})`,
          transition: 'transform 80ms linear',
        }}
      />

      {mobileMenuOpen && (
        <div
          className="border-t px-5 py-3 md:hidden"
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
              className="lp-btn-ghost mt-1 flex items-center gap-2 border px-3 py-2 text-left text-xs"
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
