import { useState, type MouseEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  FileDown,
  FileSpreadsheet,
  Github,
  GraduationCap,
  Layers,
  MapPin,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { IMPACT_METRICS, PROFILE } from '../data/profile';

interface HeroSectionProps {
  onPrintResume: () => void;
}

export function HeroSection({ onPrintResume }: HeroSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Math.round(nx * 10 * 10) / 10,
      y: Math.round(ny * 8 * 10) / 10,
    });
  };

  return (
    <section
      id="overview"
      className="no-print border-b pt-8 pb-10 sm:pt-10 sm:pb-12"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left 6 cols: Editorial Typographic Statement & CTAs */}
          <div className="lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-wider uppercase">
              <span
                className="inline-block h-[2px] w-4"
                style={{ backgroundColor: 'var(--accent)' }}
                aria-hidden="true"
              />
              <span style={{ color: 'var(--text-secondary)' }}>
                个人工程作品集与在线简历
              </span>
              <span style={{ color: 'var(--text-muted)' }}>PERSONAL PORTFOLIO</span>
              <span style={{ color: 'var(--border-strong)' }}>/</span>
              <span
                className="inline-flex items-center gap-1.5"
                style={{ color: 'var(--status-ok)' }}
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--status-ok)' }}
                  aria-hidden="true"
                />
                {PROFILE.availability}
              </span>
            </div>

            <h1 style={{ color: 'var(--text-primary)' }}>
              <span className="flex flex-wrap items-baseline gap-3">
                <span className="text-[38px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[46px] lg:text-[52px]">
                  {PROFILE.name}
                </span>
                <span
                  className="rounded-[4px] border px-2.5 py-0.5 font-mono text-xs font-medium tracking-wider sm:text-sm"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  个人工程作品集
                </span>
              </span>
              <span
                className="mt-2.5 block text-[22px] font-semibold leading-[1.3] tracking-[-0.025em] sm:whitespace-nowrap sm:text-[26px] lg:text-[29px]"
                style={{ color: 'var(--accent)' }}
              >
                把一线业务痛点，做成可验证的生产系统。
              </span>
            </h1>

            <div
              className="my-4 h-px w-full max-w-[460px]"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />

            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                {PROFILE.role}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.6} />
                重庆工程学院 · 智能科学与技术（2026 届）
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" strokeWidth={1.6} />
                {PROFILE.location}
              </span>
            </div>

            <p
              className="mt-3.5 max-w-xl text-sm leading-[1.85] sm:text-[15px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.summary}
            </p>

            {/* Primary CTA Pair */}
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="lp-btn-primary inline-flex h-10 items-center gap-2 px-5 text-sm font-medium"
              >
                <span>查看代表项目</span>
                <ArrowRight className="lp-arrow h-4 w-4" strokeWidth={1.7} />
              </a>

              <a
                href="#architecture"
                className="lp-link-arrow inline-flex h-10 items-center gap-1.5 px-1 text-sm font-medium transition-colors"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                <span>看看系统如何工作</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>

            {/* Secondary Utility Pills */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onPrintResume}
                className="lp-btn-ghost inline-flex h-8 items-center gap-1.5 border px-3 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                <FileDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>导出 A4 简历</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="lp-btn-ghost inline-flex h-8 items-center gap-1.5 border px-3 font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
                title="点击复制邮箱"
              >
                {copiedEmail ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5"
                      strokeWidth={1.5}
                      style={{ color: 'var(--status-ok)' }}
                    />
                    <span style={{ color: 'var(--status-ok)' }}>已复制邮箱</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="lp-btn-ghost inline-flex h-8 items-center gap-1.5 border px-3 font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right 6 cols: Animated Editorial Delivery Stage (Plain-Language Comprehensive Summary) */}
          <aside
            className="lp-art-grid relative overflow-hidden rounded-[6px] border p-3.5 sm:p-5 lg:col-span-6"
            style={{
              backgroundColor: 'var(--bg-band-deep)',
              borderColor: 'var(--border-hairline)',
            }}
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            aria-label="我的实战交付全景示意"
          >
            {/* Stage Top Header + Replay Button */}
            <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
              <span style={{ color: 'var(--text-muted)' }}>
                我的实战交付全景 · 一眼看懂
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="rounded-[3px] border px-1.5 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-muted)',
                  }}
                >
                  实战缩影 ↘
                </span>
                <button
                  type="button"
                  onClick={() => setReplayKey((k) => k + 1)}
                  className="lp-btn-ghost inline-flex h-6 w-6 items-center justify-center rounded-full border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                  aria-label="重播交付路径动画"
                  title="重播动效"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.7} />
                </button>
              </div>
            </div>

            {/* Keyed Choreography Stack with Gentle Parallax */}
            <div
              key={replayKey}
              className="relative"
              style={{
                transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
                transition: 'transform 220ms ease-out',
              }}
            >
              {/* Step 1: Plain-Language Problem Card */}
              <div
                className="stage-step-1 flex items-center justify-between gap-3 rounded-[5px] border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  boxShadow: '0 8px 20px rgba(13, 20, 32, 0.12)',
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                    }}
                  >
                    <FileSpreadsheet className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <div
                      className="font-mono text-[10px] tracking-wider"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      面对的一线真实难题
                    </div>
                    <div
                      className="mt-0.5 truncate text-xs font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      翻手册查价慢 · 外贸手工算柜 · 车间多表领料 · 客户长语音难整理
                    </div>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-[3px] border px-1.5 py-0.5 font-mono text-[10px]"
                  style={{
                    backgroundColor: 'var(--bg-code)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  真实痛点
                </span>
              </div>

              {/* Step 2: Vertical Connector & + Node + Plain Method Pill */}
              <div className="stage-step-2 ml-7 flex items-center gap-2.5 py-0.5">
                <div className="flex flex-col items-center">
                  <div
                    className="h-2.5 w-px"
                    style={{ backgroundColor: 'var(--border-strong)' }}
                  />
                  <span
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full border"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Plus className="h-3 w-3" strokeWidth={2} />
                  </span>
                  <div
                    className="h-2.5 w-px"
                    style={{ backgroundColor: 'var(--border-strong)' }}
                  />
                </div>

                <div
                  className="stage-step-3 inline-flex flex-wrap items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-[11.5px]"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent)',
                  }}
                >
                  <Layers className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  <span className="font-semibold">全栈 AI 与工程落地</span>
                  <span style={{ color: 'var(--text-muted)' }}>·</span>
                  <span style={{ color: 'var(--text-primary)' }}>
                    AI 问答 · 自动算料装柜 · 扫码防呆 · 自动化质检
                  </span>
                </div>
              </div>

              {/* Step 3: Layered Tilted Deliverable Proof Card */}
              <div className="relative pt-1 pb-2">
                <div
                  aria-hidden="true"
                  className="stage-backpaper absolute inset-x-2 top-2 bottom-0 rounded-[5px] border"
                  style={{
                    backgroundColor: 'var(--bg-backpaper)',
                    borderColor: 'var(--border-strong)',
                  }}
                />
                <div
                  className="stage-paper relative rounded-[5px] border p-3.5 sm:p-4"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                    boxShadow: '0 14px 28px rgba(10, 16, 28, 0.22)',
                  }}
                >
                  <div
                    className="flex items-center justify-between border-b pb-2 font-mono text-[10px]"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                      已上线验证 · 核心落地成果
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>省人省时 · 零培训上手</span>
                  </div>

                  <div
                    className="mt-2.5 text-sm font-semibold sm:text-[15px]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    把复杂技术藏在后台，让一线同事省心提效。
                  </div>

                  <div className="stage-diff mt-2.5 space-y-1.5 text-[11.5px] leading-relaxed">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        AI 群聊查价
                      </span>
                      <del
                        className="rounded-[3px] px-1.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'var(--status-del-bg)',
                          color: 'var(--status-del)',
                        }}
                      >
                        翻 512MB 手册问老员工
                      </del>
                      <ins
                        className="rounded-[3px] px-1.5 py-0.5 text-[11px] font-medium no-underline"
                        style={{
                          backgroundColor: 'var(--status-ok-bg)',
                          color: 'var(--status-ok)',
                        }}
                      >
                        飞书/企微秒查 3,896 款报价+色卡
                      </ins>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        海外外贸报价
                      </span>
                      <del
                        className="rounded-[3px] px-1.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'var(--status-del-bg)',
                          color: 'var(--status-del)',
                        }}
                      >
                        手工改表估算装柜体积
                      </del>
                      <ins
                        className="rounded-[3px] px-1.5 py-0.5 text-[11px] font-medium no-underline"
                        style={{
                          backgroundColor: 'var(--status-ok-bg)',
                          color: 'var(--status-ok)',
                        }}
                      >
                        自动核价 + 3D 装柜，误差 &lt;1%
                      </ins>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        油漆车间管理
                      </span>
                      <del
                        className="rounded-[3px] px-1.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'var(--status-del-bg)',
                          color: 'var(--status-del)',
                        }}
                      >
                        多人多表手写易领错桶
                      </del>
                      <ins
                        className="rounded-[3px] px-1.5 py-0.5 text-[11px] font-medium no-underline"
                        style={{
                          backgroundColor: 'var(--status-ok-bg)',
                          color: 'var(--status-ok)',
                        }}
                      >
                        4 角色分工，2 秒扫码领退料
                      </ins>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        大表与核单防错
                      </span>
                      <del
                        className="rounded-[3px] px-1.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'var(--status-del-bg)',
                          color: 'var(--status-del)',
                        }}
                      >
                        等近 3 分钟 + 肉眼盯 PDF
                      </del>
                      <ins
                        className="rounded-[3px] px-1.5 py-0.5 text-[11px] font-medium no-underline"
                        style={{
                          backgroundColor: 'var(--status-ok-bg)',
                          color: 'var(--status-ok)',
                        }}
                      >
                        0.84 秒算完（快 192 倍）防错切
                      </ins>
                    </div>
                  </div>

                  {/* Annotation Callout */}
                  <div
                    className="stage-diff mt-2.5 rounded-[4px] border-l-2 px-3 py-2 text-[11px] leading-relaxed"
                    style={{
                      backgroundColor: 'var(--status-warn-bg)',
                      borderColor: 'var(--status-warn-border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span
                      className="mr-1.5 font-mono font-semibold"
                      style={{ color: 'var(--status-warn)' }}
                    >
                      交付保障
                    </span>
                    上线前必过 471+ 项自动校验并支持一键回滚；配套本地语音转文字与客户沟通整理工具，把一线需求无损交给 AI 提速开发。
                  </div>
                </div>
              </div>
            </div>

            {/* Stage Footer */}
            <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
              <span className="flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                <span
                  className="inline-block h-[1px] w-4"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                既能写代码搭架构，也能下现场解决真问题。
              </span>
              <span style={{ color: 'var(--text-muted)' }}>全链路实战闭环</span>
            </div>
          </aside>
        </div>

        {/* Editorial Manifesto Strip */}
        <div
          className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t pt-4"
          style={{ borderColor: 'var(--border-hairline)' }}
          data-reveal
        >
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase">
            <span style={{ color: 'var(--text-muted)' }}>MACHINES HANDLE REPETITION. </span>
            <strong style={{ color: 'var(--text-primary)' }}>HUMANS OWN THE CALL.</strong>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>把繁琐重复交给机器，把复核与拍板留给一线。</span>
            <span style={{ color: 'var(--accent)' }}>+</span>
          </div>
        </div>

        {/* 4-Column Value / Impact Metrics Strip */}
        <div
          className="mt-4 grid grid-cols-1 overflow-hidden rounded-[5px] border sm:grid-cols-2 lg:grid-cols-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
          data-reveal
        >
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`p-4 transition-colors ${
                idx < IMPACT_METRICS.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
              } ${idx % 2 === 0 ? 'sm:border-r' : ''}`}
              style={{ borderColor: 'var(--border-hairline)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <div
                className="font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-[28px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {metric.value}
              </div>
              <div
                className="mt-1.5 text-sm font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {metric.label}
              </div>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
