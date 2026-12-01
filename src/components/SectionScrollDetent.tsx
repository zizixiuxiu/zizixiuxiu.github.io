import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ChapterDef {
  id: string;
  code: string;
  label: string;
}

const CHAPTERS: readonly ChapterDef[] = [
  { id: 'overview', code: '00', label: '概览' },
  { id: 'architecture', code: '01', label: '架构演示' },
  { id: 'projects', code: '02', label: '代表项目' },
  { id: 'field-decisions', code: '03', label: '一线实干' },
  { id: 'benchmarks', code: '04', label: '工程基线' },
  { id: 'resume', code: '05', label: '技能与履历' },
  { id: 'contact', code: '06', label: '联系与简历' },
] as const;

const NAV_OFFSET = 64;
const WHEEL_THRESHOLD = 260;
const TOUCH_THRESHOLD = 95;
const DECAY_IDLE_MS = 280;
const TRANSITION_MS = 540;
const COOLDOWN_MS = 640;
const BOUNDARY_SLOP = 10;

interface TensionHudState {
  dir: 'down' | 'up';
  progress: number;
  target: ChapterDef;
}

function getChapterBounds() {
  const docMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  return CHAPTERS.map((ch, idx) => {
    const el = document.getElementById(ch.id);
    if (!el) {
      return { ...ch, idx, el: null, top: 0, bottom: 0, topStop: 0, bottomStop: 0 };
    }
    const rawTop = el.offsetTop;
    const rawBottom = el.offsetTop + el.offsetHeight;
    const topStop = idx === 0 ? 0 : Math.min(docMax, Math.max(0, rawTop - NAV_OFFSET));
    const bottomStop = Math.min(
      docMax,
      Math.max(topStop, rawBottom - window.innerHeight)
    );
    return {
      ...ch,
      idx,
      el,
      top: rawTop,
      bottom: rawBottom,
      topStop,
      bottomStop,
    };
  });
}

function findActiveChapterIndex(scrollY: number, bounds: ReturnType<typeof getChapterBounds>) {
  const docMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  if (docMax > 0 && scrollY >= docMax - 28) {
    return bounds.length - 1;
  }
  const viewH = Math.max(240, window.innerHeight - NAV_OFFSET);
  const probeY = scrollY + NAV_OFFSET + Math.round(viewH * 0.38);
  for (let i = bounds.length - 1; i >= 0; i -= 1) {
    if (bounds[i].el && probeY >= bounds[i].top) {
      return i;
    }
  }
  return 0;
}

function canNestedElementScroll(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const oy = style.overflowY;
    if ((oy === 'auto' || oy === 'scroll') && node.scrollHeight > node.clientHeight + 2) {
      if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 2) {
        return true;
      }
      if (deltaY < 0 && node.scrollTop > 2) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

function normalizeWheelDelta(e: WheelEvent): number {
  if (e.deltaMode === 1) return e.deltaY * 32;
  if (e.deltaMode === 2) return e.deltaY * 400;
  return e.deltaY;
}

export function SectionScrollDetent() {
  const [enabled, setEnabled] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [tension, setTension] = useState<TensionHudState | null>(null);

  const chargeRef = useRef(0);
  const dirRef = useRef<'down' | 'up' | null>(null);
  const lockUntilRef = useRef(0);
  const decayTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchLastYRef = useRef<number | null>(null);

  const clearCharge = useCallback(() => {
    chargeRef.current = 0;
    dirRef.current = null;
    if (decayTimerRef.current !== null) {
      window.clearTimeout(decayTimerRef.current);
      decayTimerRef.current = null;
    }
    setTension(null);
  }, []);

  const cancelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const animateScrollTo = useCallback(
    (targetY: number) => {
      cancelAnimation();
      const startY = window.scrollY;
      const dist = targetY - startY;
      if (Math.abs(dist) < 2) {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        return;
      }
      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / TRANSITION_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        window.scrollTo({
          top: startY + dist * eased,
          behavior: 'instant' as ScrollBehavior,
        });
        if (t < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
        }
      };
      rafRef.current = window.requestAnimationFrame(tick);
    },
    [cancelAnimation]
  );

  // Sync active chapter dot on native scroll
  useEffect(() => {
    const updateActive = () => {
      const bounds = getChapterBounds();
      setActiveIdx(findActiveChapterIndex(window.scrollY, bounds));
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  // Cancel active detent charge / rAF on anchor link clicks or hash navigation
  useEffect(() => {
    const onHash = () => {
      cancelAnimation();
      clearCharge();
    };
    const onLinkClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (target) {
        cancelAnimation();
        clearCharge();
        lockUntilRef.current = 0;
      }
    };
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onLinkClick);
    return () => {
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onLinkClick);
    };
  }, [cancelAnimation, clearCharge]);

  // Core damped boundary wheel + touch handlers
  useEffect(() => {
    if (!enabled) {
      clearCharge();
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const shouldBypass = (target: EventTarget | null, deltaY: number) => {
      if (reduceMotion.matches) return true;
      if (document.querySelector('dialog[open]') !== null) return true;
      if (canNestedElementScroll(target, deltaY)) return true;
      return false;
    };

    const scheduleDecay = () => {
      if (decayTimerRef.current !== null) {
        window.clearTimeout(decayTimerRef.current);
      }
      decayTimerRef.current = window.setTimeout(() => {
        clearCharge();
      }, DECAY_IDLE_MS);
    };

    const handleBoundaryDelta = (
      deltaY: number,
      threshold: number,
      prevent: () => void
    ) => {
      if (Math.abs(deltaY) < 0.5) return;

      const now = Date.now();
      if (now < lockUntilRef.current) {
        prevent();
        return;
      }

      const bounds = getChapterBounds();
      const idx = findActiveChapterIndex(window.scrollY, bounds);
      const cur = bounds[idx];
      if (!cur || !cur.el) return;

      const docMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;

      if (deltaY > 0 && idx < bounds.length - 1) {
        const next = bounds[idx + 1];
        const nextTopInViewport = next.top - y;
        if (
          y >= docMax - 20 ||
          next.topStop <= y + 12 ||
          nextTopInViewport <= window.innerHeight * 0.55
        ) {
          clearCharge();
          return;
        }
        // Catch fast scroll so it lands on the damped stop before crossing
        if (y < cur.bottomStop - BOUNDARY_SLOP && y + deltaY > cur.bottomStop) {
          prevent();
          window.scrollTo({ top: cur.bottomStop, behavior: 'instant' as ScrollBehavior });
          return;
        }
        if (y >= cur.bottomStop - BOUNDARY_SLOP) {
          prevent();
          if (dirRef.current !== 'down') {
            chargeRef.current = 0;
            dirRef.current = 'down';
          }
          const dampedStep = Math.min(90, Math.abs(deltaY));
          chargeRef.current = Math.min(threshold, chargeRef.current + dampedStep);
          const progress = chargeRef.current / threshold;
          setTension({
            dir: 'down',
            progress,
            target: { id: next.id, code: next.code, label: next.label },
          });
          scheduleDecay();

          if (chargeRef.current >= threshold) {
            clearCharge();
            lockUntilRef.current = now + COOLDOWN_MS;
            setActiveIdx(idx + 1);
            animateScrollTo(next.topStop);
          }
        } else if (dirRef.current) {
          clearCharge();
        }
      } else if (deltaY < 0 && idx > 0) {
        const prev = bounds[idx - 1];
        const prevTarget = idx - 1 === 0 ? 0 : prev.bottomStop;
        if (y <= 4 || prevTarget >= y - 4) {
          clearCharge();
          return;
        }
        if (y > cur.topStop + BOUNDARY_SLOP && y + deltaY < cur.topStop) {
          prevent();
          window.scrollTo({ top: cur.topStop, behavior: 'instant' as ScrollBehavior });
          return;
        }
        const upSlop = idx === bounds.length - 1 ? 32 : BOUNDARY_SLOP;
        if (y <= cur.topStop + upSlop) {
          prevent();
          if (dirRef.current !== 'up') {
            chargeRef.current = 0;
            dirRef.current = 'up';
          }
          const dampedStep = Math.min(90, Math.abs(deltaY));
          chargeRef.current = Math.min(threshold, chargeRef.current + dampedStep);
          const progress = chargeRef.current / threshold;
          setTension({
            dir: 'up',
            progress,
            target: { id: prev.id, code: prev.code, label: prev.label },
          });
          scheduleDecay();

          if (chargeRef.current >= threshold) {
            clearCharge();
            lockUntilRef.current = now + COOLDOWN_MS;
            setActiveIdx(idx - 1);
            animateScrollTo(prevTarget);
          }
        } else if (dirRef.current) {
          clearCharge();
        }
      } else if (dirRef.current) {
        clearCharge();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      const deltaY = normalizeWheelDelta(e);
      if (shouldBypass(e.target, deltaY)) return;
      handleBoundaryDelta(deltaY, WHEEL_THRESHOLD, () => e.preventDefault());
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
      touchLastYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchLastYRef.current === null || e.touches.length !== 1) return;
      const curY = e.touches[0].clientY;
      const dy = touchLastYRef.current - curY; // >0 means pulling up (scroll down)
      touchLastYRef.current = curY;
      if (shouldBypass(e.target, dy)) return;
      handleBoundaryDelta(dy, TOUCH_THRESHOLD, () => e.preventDefault());
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      touchLastYRef.current = null;
      if (chargeRef.current > 0 && chargeRef.current < TOUCH_THRESHOLD) {
        clearCharge();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      clearCharge();
      cancelAnimation();
    };
  }, [enabled, animateScrollTo, cancelAnimation, clearCharge]);

  const jumpToChapter = (idx: number) => {
    const bounds = getChapterBounds();
    const target = bounds[idx];
    if (!target || !target.el) return;
    clearCharge();
    lockUntilRef.current = Date.now() + 200;
    setActiveIdx(idx);
    animateScrollTo(target.topStop);
  };

  const pct = tension ? Math.round(tension.progress * 100) : 0;

  return (
    <>
      {/* Boundary Tension Progress HUD */}
      {tension && tension.progress > 0.02 && (
        <div
          role="status"
          aria-live="polite"
          className={`no-print pointer-events-none fixed left-1/2 z-40 w-[min(320px,calc(100vw-2rem))] -translate-x-1/2 rounded-[5px] border px-3.5 py-2.5 shadow-lg ${
            tension.dir === 'down' ? 'bottom-5' : 'top-20'
          }`}
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: tension.progress >= 0.85 ? 'var(--accent)' : 'var(--border-strong)',
          }}
        >
          <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--text-primary)' }}>
              {tension.dir === 'down' ? (
                <ChevronDown className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              ) : (
                <ChevronUp className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              )}
              <span>
                {tension.progress >= 0.85
                  ? `即将切换至 ${tension.target.code} / ${tension.target.label}`
                  : tension.dir === 'down'
                    ? `继续下拉进入 ${tension.target.code} / ${tension.target.label}`
                    : `继续上拉返回 ${tension.target.code} / ${tension.target.label}`}
              </span>
            </span>
            <span className="tabular-nums" style={{ color: 'var(--accent)' }}>
              {pct}%
            </span>
          </div>
          <div
            className="mt-2 h-[3px] w-full overflow-hidden rounded-[2px]"
            style={{ backgroundColor: 'var(--bg-code)' }}
          >
            <div
              className="h-full origin-left"
              style={{
                backgroundColor: 'var(--accent)',
                transform: `scaleX(${Math.min(1, tension.progress)})`,
                transition: 'transform 60ms linear',
              }}
            />
          </div>
        </div>
      )}

      {/* Right-Edge Desktop Chapter Rail + Damping Toggle */}
      <aside
        aria-label="章节节点定位与阻尼开关"
        className="no-print fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
      >
        <div
          className="flex flex-col items-end gap-1 rounded-[5px] border px-2 py-2.5 backdrop-blur-sm"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {CHAPTERS.map((ch, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className="group flex items-center gap-2 rounded-[3px] px-1.5 py-1 text-right transition-colors"
                title={`跳转至 ${ch.code} ${ch.label}`}
                aria-current={active ? 'location' : undefined}
              >
                <span
                  className="font-mono text-[10px] tabular-nums transition-colors"
                  style={{
                    color: active ? 'var(--accent)' : 'var(--text-muted)',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {ch.code}
                </span>
                <span
                  className="block h-[2px] rounded-full transition-all"
                  style={{
                    width: active ? '18px' : '8px',
                    backgroundColor: active ? 'var(--accent)' : 'var(--border-strong)',
                  }}
                />
              </button>
            );
          })}

          <div
            className="my-1 h-px w-full"
            style={{ backgroundColor: 'var(--border-hairline)' }}
          />

          <button
            type="button"
            aria-pressed={enabled}
            onClick={() => setEnabled((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-[3px] px-1.5 py-1 font-mono text-[10px] transition-colors"
            style={{
              color: enabled ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
            title={enabled ? '边界阻尼已开启（点击切换自由滚动）' : '边界阻尼已关闭（点击开启）'}
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: enabled ? 'var(--status-ok)' : 'var(--border-strong)',
              }}
            />
            <span>阻尼</span>
          </button>
        </div>
      </aside>
    </>
  );
}
