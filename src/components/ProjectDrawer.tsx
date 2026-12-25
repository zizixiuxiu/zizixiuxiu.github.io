import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Compass, Github, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { ProjectArchitectureDiagram } from './ProjectDiagrams';
import { ProjectPrototypePreview, hasProjectPrototype } from './ProjectPrototypes';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onSelectProject,
}: ProjectDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [visualTab, setVisualTab] = useState<'diagram' | 'prototype'>('diagram');

  useEffect(() => {
    setVisualTab('diagram');
  }, [project?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="drawer-project-title"
      className="native-drawer"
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
      {project && (
        <div className="flex h-full flex-col">
          {/* Sticky Drawer Header */}
          <header
            className="flex shrink-0 items-start justify-between gap-4 border-b px-5 py-4 sm:px-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums">
                <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                  {project.code}
                </span>
                <span style={{ color: 'var(--border-strong)' }}>/</span>
                <span style={{ color: 'var(--text-muted)' }}>{project.category}</span>
                <span style={{ color: 'var(--border-strong)' }}>/</span>
                <span style={{ color: 'var(--text-muted)' }}>{project.role}</span>
              </div>
              <h2
                id="drawer-project-title"
                className="mt-1.5 text-lg font-semibold leading-snug sm:text-xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {project.title}
              </h2>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 border px-3 font-mono text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent)',
                  }}
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>查看源码</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              )}
              {project.companionRepos?.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 border px-2.5 font-mono text-[11px] font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Github className="h-3 w-3" strokeWidth={1.5} />
                  <span>{repo.label}</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                </a>
              ))}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-colors"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
                aria-label="关闭项目详情"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </header>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
            {/* Verified Metrics Grid */}
            <div
              className="grid grid-cols-1 border sm:grid-cols-3"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {project.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`p-3.5 ${
                    idx < project.metrics.length - 1
                      ? 'border-b sm:border-b-0 sm:border-r'
                      : ''
                  }`}
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div
                    className="font-mono text-sm font-semibold tabular-nums"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {m.value}
                  </div>
                  <div
                    className="mt-0.5 text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-6">
              {/* 00 Architecture Diagram / Interactive Prototype Switcher */}
              <section>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    {visualTab === 'diagram'
                      ? '00 / 系统架构与数据流拓扑图'
                      : '00 / 一线交互原型预览（已脱敏）'}
                  </div>
                  {hasProjectPrototype(project.id) ? (
                    <div
                      className="inline-flex border p-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                      }}
                      role="tablist"
                      aria-label="切换架构图与交互原型"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={visualTab === 'diagram'}
                        onClick={() => setVisualTab('diagram')}
                        className="px-2.5 py-1 transition-colors"
                        style={{
                          backgroundColor:
                            visualTab === 'diagram' ? 'var(--accent-solid)' : 'transparent',
                          color:
                            visualTab === 'diagram' ? '#FFFFFF' : 'var(--text-secondary)',
                        }}
                      >
                        架构与数据流图
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={visualTab === 'prototype'}
                        onClick={() => setVisualTab('prototype')}
                        className="px-2.5 py-1 transition-colors"
                        style={{
                          backgroundColor:
                            visualTab === 'prototype' ? 'var(--accent-solid)' : 'transparent',
                          color:
                            visualTab === 'prototype' ? '#FFFFFF' : 'var(--text-secondary)',
                        }}
                      >
                        界面原型交互预览
                      </button>
                    </div>
                  ) : (
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      DESENSITIZED BLUEPRINT · SVG
                    </span>
                  )}
                </div>

                {visualTab === 'diagram' ? (
                  <div
                    className="diagram-grid-bg mt-2.5 overflow-x-auto border p-3"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <ProjectArchitectureDiagram projectId={project.id} />
                  </div>
                ) : (
                  <div
                    className="mt-2.5 border p-3"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <ProjectPrototypePreview projectId={project.id} />
                  </div>
                )}
              </section>

              {/* 01 Problem */}
              <section>
                <div
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  01 / 业务背景与工程痛点
                </div>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.problem}
                </p>
              </section>

              {/* 02 Architecture */}
              <section>
                <div
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  02 / 核心架构与关键技术决策
                </div>
                <ul className="mt-2.5 space-y-2.5">
                  {project.architecture.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <Layers
                        className="mt-1 h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.5}
                        style={{ color: 'var(--accent)' }}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Product Decisions & Field Adoption (when present) */}
              {project.productDecisions && project.productDecisions.length > 0 && (
                <section
                  className="border p-4"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div
                    className="font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    02.5 / 产品取舍与一线落地推进（FDE）
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {project.productDecisions.map((decision) => (
                      <li
                        key={decision}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <Compass
                          className="mt-1 h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.5}
                          style={{ color: 'var(--accent)' }}
                        />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 03 Highlights */}
              <section>
                <div
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  03 / 防呆机制与可靠性亮点
                </div>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <CheckCircle2
                        className="mt-1 h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.5}
                        style={{ color: 'var(--status-ok)' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 04 Outcome & Deliverables */}
              <section
                className="border-t pt-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  04 / 落地结果与交付物
                </div>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.outcome}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.deliverables.map((d) => (
                    <span
                      key={d}
                      className="border px-2.5 py-1 text-xs"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </section>

              {/* Full Stack */}
              <section
                className="border-t pt-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div
                  className="mb-2.5 font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  FULL_TECH_STACK
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 font-mono text-xs"
                      style={{
                        backgroundColor: 'var(--bg-code)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Sticky Footer Switcher */}
          <footer
            className="flex shrink-0 items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-7"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {prevProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 text-xs font-mono transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>上一项目 ({prevProject.code})</span>
              </button>
            ) : (
              <span />
            )}

            {nextProject && (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 text-xs font-mono transition-colors"
                style={{ color: 'var(--accent)' }}
              >
                <span>下一项目 ({nextProject.code})</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            )}
          </footer>
        </div>
      )}
    </dialog>
  );
}
