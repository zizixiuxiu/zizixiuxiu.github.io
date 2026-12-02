import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import {
  CATEGORY_LIST,
  PROJECTS,
  matchProjectCategory,
  type ProjectCategory,
  type ProjectItem,
} from '../data/profile';
import { ProjectMiniFlow } from './ProjectDiagrams';
import { hasProjectPrototype } from './ProjectPrototypes';

interface ProjectBentoProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectBento({ onSelectProject }: ProjectBentoProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('全部');

  const filteredProjects = PROJECTS.filter((p) =>
    matchProjectCategory(p, selectedCategory)
  );

  return (
    <section
      id="projects"
      className="no-print border-b py-16 sm:py-22"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5" data-reveal>
          <div>
            <div
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              02 / VERIFIED ENGINEERING SYSTEMS
            </div>
            <h2
              className="mt-2.5 text-2xl font-medium tracking-[-0.025em] sm:text-[34px] sm:leading-[1.3]"
              style={{ color: 'var(--text-primary)' }}
            >
              代表工程项目与可验证架构案例
            </h2>
            <p
              className="mt-2.5 max-w-2xl text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              点击任意项目卡片打开工程复盘抽屉（包含痛点拆解、系统架构、防呆设计与交互原型）。
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="按工程领域筛选项目">
            {CATEGORY_LIST.map((category) => {
              const count = PROJECTS.filter((p) =>
                matchProjectCategory(p, category)
              ).length;
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className="lp-btn-ghost inline-flex h-8 items-center gap-1.5 rounded-[4px] border px-3 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-solid)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--accent-solid)' : 'var(--border-hairline)',
                    color: active ? '#FFFFFF' : 'var(--text-secondary)',
                  }}
                >
                  <span>{category}</span>
                  <span
                    className="font-mono text-[11px] tabular-nums"
                    style={{
                      color: active ? 'rgba(255,255,255,0.85)' : 'var(--text-muted)',
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6" data-reveal>
          {filteredProjects.map((project) => {
            const isWide = selectedCategory === '全部' && project.featured;
            return (
              <article
                key={project.id}
                className={`flex flex-col ${isWide ? 'lg:col-span-3' : 'lg:col-span-2'}`}
              >
                <button
                  type="button"
                  data-project-card={project.id}
                  onClick={() => onSelectProject(project)}
                  className="lp-card group flex flex-1 w-full flex-col justify-between border p-5 text-left"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div>
                    {/* Top Metadata Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                        <span
                          className="font-semibold"
                          style={{ color: 'var(--accent)' }}
                        >
                          {project.code}
                        </span>
                        <span style={{ color: 'var(--border-strong)' }}>/</span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {project.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                        {project.repoUrl && (
                          <span
                            className="border px-1.5 py-0.5 text-[10px]"
                            style={{
                              backgroundColor: 'var(--status-ok-bg)',
                              borderColor: 'var(--status-ok)',
                              color: 'var(--status-ok)',
                            }}
                          >
                            已开源
                          </span>
                        )}
                        {hasProjectPrototype(project.id) && (
                          <span
                            className="border px-1.5 py-0.5 text-[10px]"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              borderColor: 'var(--accent)',
                              color: 'var(--accent)',
                            }}
                          >
                            含交互原型
                          </span>
                        )}
                        <span
                          className="font-mono text-[11px] tabular-nums"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {project.year}
                        </span>
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3
                      className="mt-3 text-lg font-semibold leading-snug tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="mt-1 font-mono text-xs leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {project.subtitle}
                    </p>

                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.summary}
                    </p>

                    {/* Compact Architecture Flow Schematic */}
                    <ProjectMiniFlow projectId={project.id} />

                    {/* Key Measured Metrics Ledger */}
                    <div
                      className="mt-4 grid grid-cols-3 gap-3 border-t pt-3.5"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div
                            className="font-mono text-xs font-semibold tabular-nums sm:text-[13px]"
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
                  </div>

                  {/* Stack Tags + Open Action */}
                  <div className="mt-5 flex items-end justify-between gap-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 font-mono text-[11px]"
                          style={{
                            backgroundColor: 'var(--bg-code)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium transition-transform group-hover:translate-x-0.5"
                      style={{ color: 'var(--accent)' }}
                    >
                      <span>复盘</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </button>
                {project.repoUrl && (
                  <div
                    className="flex items-center justify-between border-x border-b px-5 py-2"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {project.repoUrl.replace('https://github.com/', '')}
                    </span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-opacity hover:opacity-80"
                      style={{ color: 'var(--accent)' }}
                    >
                      <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>GitHub 开源仓库</span>
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
