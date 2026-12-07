import {
  EDUCATION,
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/profile';

const SELECTED_PRINT_PROJECT_IDS = [
  'p0',
  'p-quote',
  'p5',
  'p2',
  'p6',
  'p1',
] as const;

function stripSysPrefix(title: string): string {
  return title.replace(/^\[SYS-\d+\]\s*/i, '');
}

function PrintSectionHeading({ title }: { title: string }) {
  return (
    <h2 className="print-heading mb-1.5 border-b border-slate-300 border-l-[3px] border-l-[#165dff] pl-2 pb-0.5 text-[10.8pt] font-bold tracking-wide text-slate-900">
      {title}
    </h2>
  );
}

export function PrintResume() {
  const topProjects = SELECTED_PRINT_PROJECT_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const primaryEdu = EDUCATION[0];

  return (
    <div className="print-only w-full bg-white text-slate-900 font-sans">
      {/* Header: Complete Personal Info, Target Role & 1-Inch Photo Slot */}
      <header className="print-avoid-break flex items-center justify-between gap-4 border-b-2 border-slate-900 pb-2.5 mb-2.5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1 className="text-[20pt] font-bold tracking-tight text-slate-900 leading-none">
              {PROFILE.name}
            </h1>
            <p className="text-[9.8pt] font-semibold text-[#165dff]">
              求职意向：AI Agent 工程 / FDE 前沿部署 / 全栈系统工程师
            </p>
          </div>

          <div className="mt-2 grid grid-cols-1 gap-y-0.5 text-[8.6pt] text-slate-700">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span>
                <strong className="font-semibold text-slate-900">现居：</strong>
                {PROFILE.location}
              </span>
              <span className="text-slate-300">|</span>
              <span>
                <strong className="font-semibold text-slate-900">学历：</strong>
                {primaryEdu.degree}
              </span>
              <span className="text-slate-300">|</span>
              <span>
                <strong className="font-semibold text-slate-900">院校：</strong>
                {primaryEdu.school} · {primaryEdu.major}
              </span>
            </div>
            {PROFILE.phone || PROFILE.wechat ? (
              <>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[8.2pt]">
                  {PROFILE.phone ? (
                    <>
                      <span>
                        <strong className="font-sans font-semibold text-slate-900">手机：</strong>
                        {PROFILE.phone}
                      </span>
                      <span className="text-slate-300">|</span>
                    </>
                  ) : null}
                  <span>
                    <strong className="font-sans font-semibold text-slate-900">邮箱：</strong>
                    {PROFILE.email}
                  </span>
                  {PROFILE.wechat ? (
                    <>
                      <span className="text-slate-300">|</span>
                      <span>
                        <strong className="font-sans font-semibold text-slate-900">微信：</strong>
                        {PROFILE.wechat}
                      </span>
                    </>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[8.2pt]">
                  <span>
                    <strong className="font-sans font-semibold text-slate-900">GitHub：</strong>
                    {PROFILE.githubDisplay}
                  </span>
                  <span className="text-slate-300">|</span>
                  <span>
                    <strong className="font-sans font-semibold text-slate-900">作品集：</strong>
                    zizixiuxiu.github.io
                  </span>
                </div>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[8.2pt]">
                <span>
                  <strong className="font-sans font-semibold text-slate-900">邮箱：</strong>
                  {PROFILE.email}
                </span>
                <span className="text-slate-300">|</span>
                <span>
                  <strong className="font-sans font-semibold text-slate-900">GitHub：</strong>
                  {PROFILE.githubDisplay}
                </span>
                <span className="text-slate-300">|</span>
                <span>
                  <strong className="font-sans font-semibold text-slate-900">作品集：</strong>
                  zizixiuxiu.github.io
                </span>
              </div>
            )}
          </div>
        </div>

        {PROFILE.avatar ? (
          <div className="h-[96px] w-[72px] shrink-0 overflow-hidden rounded-[2px] border border-slate-300 bg-slate-50">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
        ) : (
          <div className="flex h-[96px] w-[72px] shrink-0 flex-col items-center justify-center rounded-[2px] border border-dashed border-slate-400 bg-slate-50 text-center text-[7.5pt] leading-tight text-slate-400">
            <span>一寸证件照</span>
            <span className="mt-0.5 text-[6.8pt]">预留位置</span>
          </div>
        )}
      </header>

      {/* Education */}
      <section className="print-avoid-break mb-2.5">
        <PrintSectionHeading title="教育背景" />
        <div className="space-y-1">
          {EDUCATION.map((edu) => (
            <div key={edu.school}>
              <div className="flex items-baseline justify-between gap-4">
                <div className="text-[9.5pt] font-bold text-slate-900">
                  {edu.school} · {edu.major} · {edu.degree}
                </div>
                <span className="shrink-0 font-mono text-[8.5pt] text-slate-600">
                  {edu.period}
                </span>
              </div>
              <p className="mt-0.5 text-[8.6pt] text-slate-700 leading-snug">
                {edu.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="print-avoid-break mb-2.5">
        <PrintSectionHeading title="专业技能" />
        <div className="grid grid-cols-1 gap-1 text-[8.7pt] leading-snug">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id}>
              <span className="font-semibold text-slate-900">
                {group.domain}：
              </span>
              <span className="text-slate-700">
                {group.items.map((item) => item.name).join(' · ')}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-2.5">
        <PrintSectionHeading title="工作与实习经历" />
        <div className="space-y-1.5">
          {EXPERIENCE_TIMELINE.map((exp) => (
            <div key={exp.title} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[9.5pt] font-bold text-slate-900">
                  {exp.title}
                </span>
                <span className="shrink-0 font-mono text-[8.4pt] text-slate-600">
                  {exp.period}
                </span>
              </div>
              <div className="text-[8.3pt] font-medium text-slate-600 mb-0.5">
                {exp.scope}
              </div>
              <ul className="space-y-0.5 pl-4 text-[8.6pt] text-slate-800 list-disc leading-snug">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Core Projects */}
      <section className="mb-2.5">
        <PrintSectionHeading title="核心项目经历" />
        <div className="space-y-1.5">
          {topProjects.map((project) => (
            <div key={project.id} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-[9.2pt] font-bold text-slate-900">
                  {stripSysPrefix(project.title)}
                </div>
                <span className="shrink-0 text-[8pt] font-medium text-slate-600">
                  {project.role}
                </span>
              </div>

              <div className="mt-0.5 font-mono text-[7.8pt] font-semibold text-[#165dff]">
                {project.metrics
                  .slice(0, 2)
                  .map((m) => `${m.label}: ${m.value}`)
                  .join(' · ')}
              </div>

              <div className="mt-0.5 font-mono text-[7.8pt] text-slate-600">
                技术栈：{project.stack.slice(0, 6).join(' / ')}
              </div>

              <ul className="mt-0.5 space-y-0.5 pl-4 text-[8.4pt] text-slate-800 list-disc leading-snug">
                <li>
                  <span className="font-semibold text-slate-900">核心方案：</span>
                  {project.summary}
                </li>
                <li>
                  <span className="font-semibold text-slate-900">关键突破与成效：</span>
                  {project.highlights[0]} {project.outcome}
                </li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Personal Summary & Engineering Philosophy */}
      <section className="print-avoid-break">
        <PrintSectionHeading title="个人总结与工程理念" />
        <p className="text-[8.7pt] leading-relaxed text-slate-800">
          {PROFILE.summary}
        </p>
      </section>
    </div>
  );
}
