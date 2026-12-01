import {
  EXPERIENCE_TIMELINE,
  IMPACT_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/profile';

/**
 * 仅供浏览器 @media print / 导出 PDF 使用的 A4 高密度纯白纸面简历视图
 */
export function PrintResume() {
  return (
    <div className="print-only text-[#111827]">
      {/* Header */}
      <header className="border-b border-[#111827] pb-3">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{PROFILE.name}</h1>
            <p className="mt-0.5 text-sm font-semibold text-[#2563EB]">{PROFILE.role}</p>
          </div>
          <div className="text-right font-mono text-[9pt] text-[#374151]">
            <div>
              {PROFILE.location} · {PROFILE.phone}
            </div>
            <div>
              {PROFILE.email} · WeChat: {PROFILE.wechat}
            </div>
            <div>{PROFILE.githubDisplay}</div>
          </div>
        </div>
        <p className="mt-2 text-[9.5pt] leading-relaxed text-[#374151]">{PROFILE.summary}</p>
      </header>

      {/* Core Quantified Highlights */}
      <section className="mt-3 grid grid-cols-4 gap-2 border-b border-[#D1D5DB] pb-3">
        {IMPACT_METRICS.map((m) => (
          <div key={m.id}>
            <div className="font-mono text-base font-bold tabular-nums">{m.value}</div>
            <div className="text-[8.5pt] font-semibold">{m.label}</div>
          </div>
        ))}
      </section>

      {/* Experience Timeline */}
      <section className="mt-3 border-b border-[#D1D5DB] pb-3">
        <h2 className="font-mono text-[9.5pt] font-bold uppercase tracking-wider text-[#111827]">
          工程实践经历
        </h2>
        <div className="mt-2 space-y-2.5">
          {EXPERIENCE_TIMELINE.map((exp) => (
            <div key={exp.period}>
              <div className="flex items-baseline justify-between text-[9.5pt]">
                <span className="font-bold">{exp.title}</span>
                <span className="font-mono text-[8.5pt] text-[#4B5563]">{exp.period}</span>
              </div>
              <div className="text-[8.5pt] text-[#4B5563]">{exp.scope}</div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9pt] text-[#1F2937]">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Key Projects */}
      <section className="mt-3 border-b border-[#D1D5DB] pb-3">
        <h2 className="font-mono text-[9.5pt] font-bold uppercase tracking-wider text-[#111827]">
          核心代表项目（已脱敏）
        </h2>
        <div className="mt-2 space-y-2.5">
          {PROJECTS.slice(0, 6).map((p) => (
            <div key={p.id}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[9.5pt] font-bold">
                  [{p.code}] {p.title}
                </span>
                <span className="shrink-0 font-mono text-[8.5pt] text-[#4B5563]">
                  {p.metrics.map((m) => m.value).join(' · ')}
                </span>
              </div>
              <p className="text-[8.8pt] leading-snug text-[#374151]">{p.summary}</p>
              <div className="mt-0.5 font-mono text-[8pt] text-[#4B5563]">
                技术栈：{p.stack.join(' / ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-3">
        <h2 className="font-mono text-[9.5pt] font-bold uppercase tracking-wider text-[#111827]">
          核心技能矩阵
        </h2>
        <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[8.8pt]">
          {SKILL_GROUPS.map((g) => (
            <div key={g.id}>
              <span className="font-bold">{g.domain}：</span>
              <span className="text-[#374151]">
                {g.items.map((i) => i.name).join('、')}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
