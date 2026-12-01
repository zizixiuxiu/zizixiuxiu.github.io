import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CATEGORY_LIST,
  PROJECTS,
  matchProjectCategory,
  type ProjectCategory,
  type ProjectItem,
} from '../data/profile';
import { ProjectMiniFlow } from './ProjectDiagrams';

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
      className="no-print border-b py-14 sm:py-18"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5">
          <div>
            <div
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              02 / VERIFIED ENGINEERING SYSTEMS
            </div>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              代表工程项目与可验证架构案例
            </h2>
            <p
              className="mt-2 max-w-2xl text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              点击任意项目卡片打开工程复盘抽屉（包含痛点拆解、系统架构、防呆设计与实测交付成果）。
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
                  className="inline-flex h-8 items-center gap-1.5 border px-3 text-xs font-medium transition-colors"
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
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {filteredProjects.map((project) => {
            const isWide = selectedCategory === '全部' && project.featured;
            return (
              <article
                key={project.id}
                className={isWide ? 'lg:col-span-3' : 'lg:col-span-2'}
              >
                <button
                  type="button"
                  data-project-card={project.id}
                  onClick={() => onSelectProject(project)}
                  className="group flex h-full w-full flex-col justify-between border p-5 text-left transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                    e.currentTarget.style.borderColor = 'var(--border-strong)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-surface)';
                    e.currentTarget.style.borderColor = 'var(--border-hairline)';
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
                      <span
                        className="font-mono text-[11px] tabular-nums"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {project.year}
                      </span>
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
