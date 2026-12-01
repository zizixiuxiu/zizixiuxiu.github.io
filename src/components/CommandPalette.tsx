import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FileDown, Search, SunMoon, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onToggleTheme: () => void;
  onPrintResume: () => void;
}

interface PaletteCommand {
  id: string;
  group: '项目复盘' | '快捷操作' | '页面跳转';
  title: string;
  subtitle: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onToggleTheme,
  onPrintResume,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setQuery('');
      setActiveIndex(0);
      dialog.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const commands = useMemo<PaletteCommand[]>(() => {
    const projectItems: PaletteCommand[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: '项目复盘',
      title: `${p.code} · ${p.title}`,
      subtitle: p.subtitle,
      keywords: `${p.code} ${p.title} ${p.category} ${p.stack.join(' ')}`,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const navItems: PaletteCommand[] = [
      {
        id: 'nav-arch',
        group: '页面跳转',
        title: '跳转至：生产系统架构交互演示',
        subtitle: '查看 Temporal / ERP-MES / 端侧零外发三条真实链路',
        keywords: '架构 拓扑 architecture temporal erp',
        run: () => {
          onClose();
          document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-bench',
        group: '页面跳转',
        title: '跳转至：192x 性能基线与质量覆盖',
        subtitle: 'openpyxl vs calamine 基准与 389+ 单测覆盖账本',
        keywords: '性能 benchmark calamine 测试 192',
        run: () => {
          onClose();
          document.getElementById('benchmarks')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-resume',
        group: '页面跳转',
        title: '跳转至：技术栈能力矩阵与履历',
        subtitle: 'CAP-01 ~ CAP-04 能力域及里程碑时间轴',
        keywords: '技能 履历 简历 skills resume',
        run: () => {
          onClose();
          document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
    ];

    const quickActions: PaletteCommand[] = [
      {
        id: 'act-print',
        group: '快捷操作',
        title: '导出 / 打印 A4 标准简历 PDF',
        subtitle: '自动切换纯净白底单/双页打印排版',
        keywords: 'print pdf 简历 导出 打印',
        run: () => {
          onClose();
          window.setTimeout(() => onPrintResume(), 80);
        },
      },
      {
        id: 'act-theme',
        group: '快捷操作',
        title: '切换深色工业模式 / 浅色账本模式',
        subtitle: 'Dark Slate Cockpit <-> Swiss Ledger',
        keywords: 'theme dark light 主题 深色 浅色',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    return [...quickActions, ...projectItems, ...navItems];
  }, [onClose, onPrintResume, onSelectProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(q) ||
        cmd.subtitle.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-label="快速命令与项目检索"
      className="native-dialog w-[min(620px,calc(100vw-2rem))]"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="flex flex-col">
        {/* Search Bar */}
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <Search
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            style={{ color: 'var(--text-muted)' }}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) => Math.max(i - 1, 0));
              } else if (e.key === 'Enter' && filtered[activeIndex]) {
                e.preventDefault();
                filtered[activeIndex].run();
              }
            }}
            placeholder="搜索项目编号、技术栈 (Temporal / Calamine / Swift) 或快捷操作..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center border"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-muted)',
            }}
            aria-label="关闭检索框"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[68dvh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div
              className="py-10 text-center text-xs font-mono"
              style={{ color: 'var(--text-muted)' }}
            >
              未找到匹配的工程项目或操作指令
            </div>
          ) : (
            <ul role="listbox">
              {(query.trim() ? filtered : filtered.slice(0, 9)).map((cmd, idx) => {
                const selected = idx === activeIndex;
                return (
                  <li key={cmd.id}>
                    <button
                      type="button"
                      onClick={cmd.run}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left transition-colors"
                      style={{
                        backgroundColor: selected ? 'var(--accent-soft)' : 'transparent',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="font-mono text-[11px]"
                            style={{ color: 'var(--accent)' }}
                          >
                            {cmd.group}
                          </span>
                          <span
                            className="truncate text-sm font-medium"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {cmd.title}
                          </span>
                        </div>
                        <p
                          className="mt-0.5 truncate text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {cmd.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0" style={{ color: 'var(--text-muted)' }}>
                        {cmd.id === 'act-print' ? (
                          <FileDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                        ) : cmd.id === 'act-theme' ? (
                          <SunMoon className="h-3.5 w-3.5" strokeWidth={1.5} />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Hints */}
        <div
          className="flex items-center justify-between border-t px-4 py-2 font-mono text-[11px]"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-muted)',
          }}
        >
          <span>Up/Down 选择 · Enter 确认</span>
          <span>Esc 关闭</span>
        </div>
      </div>
    </dialog>
  );
}
