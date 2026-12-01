import { EXPERIENCE_TIMELINE, SKILL_GROUPS } from '../data/profile';

export function SkillsAndTimeline() {
  return (
    <section
      id="resume"
      className="no-print border-b py-14 sm:py-18"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Skills Matrix */}
        <div>
          <div
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            04 / CAPABILITY MATRIX & EXPERIENCE
          </div>
          <h2
            className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-primary)' }}
          >
            技术栈能力矩阵与工程履历
          </h2>
          <p
            className="mt-2 max-w-2xl text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            按真实生产场景与交付职责组织能力域，可直接作为面试技术深挖索引。
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <h3
                  className="text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {group.domain}
                </h3>
                <span
                  className="font-mono text-[11px]"
                  style={{ color: 'var(--accent)' }}
                >
                  {group.code}
                </span>
              </div>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {group.summary}
              </p>

              <dl
                className="mt-4 space-y-2.5 border-t pt-3.5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt
                      className="shrink-0 font-mono text-xs font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.name}
                    </dt>
                    <dd
                      className="text-xs sm:text-right"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.usage}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="mt-12">
          <h3
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--text-muted)' }}
          >
            DELIVERY_TIMELINE
          </h3>

          <div
            className="mt-4 border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {EXPERIENCE_TIMELINE.map((exp, idx) => (
              <div
                key={exp.period}
                className={`grid grid-cols-1 gap-4 p-5 lg:grid-cols-12 ${
                  idx < EXPERIENCE_TIMELINE.length - 1 ? 'border-b' : ''
                }`}
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="lg:col-span-3">
                  <div
                    className="font-mono text-xs font-semibold tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    {exp.period}
                  </div>
                  <div
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {exp.scope}
                  </div>
                </div>

                <div className="lg:col-span-9">
                  <h4
                    className="text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {exp.title}
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className="mt-2 inline-block h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: 'var(--border-strong)' }}
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
