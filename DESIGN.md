# DESIGN.md — Engineering Portfolio & Resume Console

## 1. North Star & Design Philosophy
**Swiss Industrial Cockpit / Engineering Ledger**:
A high-contrast, typographically disciplined engineering portfolio and interview-ready resume workbench. Designed to let recruiters scan impact within 10 seconds while enabling technical interviewers to inspect distributed architectures, verified performance benchmarks, and end-to-end engineering invariants.

### Anti-AI-Slop Invariants
- **Zero decorative bloat**: No 2-letter gradient brand boxes, no purple/cyan neon glows, no rainbow category badge soup, no pure `#000000` backgrounds, and zero emojis anywhere in UI chrome.
- **Restrained icon & color usage**: Use 1.5px stroke `lucide-react` icons strictly for navigation, status, and actions. Use a single technical cobalt accent (`#3B82F6` dark / `#2563EB` light) for active selection and interactive focus, plus muted status indicators (`#10B981` healthy/verified, `#F59E0B` verification gate).
- **Space first, lines last**: Establish hierarchy via generous vertical spacing, crisp typography scale, and subtle surface shifts; reserve `1px solid` structural hairlines strictly for section boundaries, interactive cards, and data ledgers (no nested boxed borders inside bordered containers).
- **Truthful metrics only**: Every metric, duration, test count, and version badge uses monospace `tabular-nums` typography and reflects verified, desensitized production data.

---

## 2. Color Tokens & Themes

### Dark Mode (Default — Industrial Slate Cockpit)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0F1115` | Main application canvas |
| `--bg-surface` | `#161920` | Elevated cards, inspector panels, dialogs |
| `--bg-surface-hover` | `#1D212B` | Interactive card hover / segmented active pill |
| `--bg-code` | `#0B0D11` | Monospace payload & architecture telemetry blocks |
| `--border-hairline` | `#262B36` | Primary `1px solid` structural hairline |
| `--border-strong` | `#343B4A` | Hover / active control border |
| `--text-primary` | `#F1F3F6` | Headings, key metric values, primary copy |
| `--text-secondary` | `#9BA3B4` | Body summaries, technical descriptions |
| `--text-muted` | `#6E7789` | Monospace labels, table headers, timestamps |
| `--accent` | `#3B82F6` | Active navigation, topology step, focus ring |
| `--accent-soft` | `rgba(59, 130, 246, 0.12)` | Active node highlight background |
| `--status-ok` | `#10B981` | Verified checks / availability dot |
| `--status-warn` | `#F59E0B` | Baseline / QA gate indicator |

### Light Mode (`[data-theme="light"]` — Swiss Ledger)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F6F7F9` | Page canvas |
| `--bg-surface` | `#FFFFFF` | Cards & panels |
| `--bg-surface-hover` | `#EEF1F6` | Hover / active tab surface |
| `--bg-code` | `#F1F4F9` | Monospace code/payload surface |
| `--border-hairline` | `#E2E5EC` | `1px solid` structural hairline |
| `--border-strong` | `#C8D0DC` | Active / hover hairline |
| `--text-primary` | `#111827` | Headings, key metric values |
| `--text-secondary` | `#4B5563` | Body copy |
| `--text-muted` | `#6B7280` | Monospace field labels |
| `--accent` | `#2563EB` | Interactive accent & focus ring |
| `--accent-soft` | `rgba(37, 99, 235, 0.08)` | Active topology node tint |

---

## 3. Typography & Rhythm
- **Sans Font Stack**: `"Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`
- **Monospace Font Stack**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- **Tabular Numbers**: Mandatory `.tabular-nums` (`font-variant-numeric: tabular-nums`) on all metrics, durations, test counts, dates, and code IDs.
- **Container & Spacing**: Centered container (`max-width: 1200px`), horizontal padding `16px` mobile / `24px` tablet / `32px` desktop, section vertical spacing `py-14` to `py-20`, viewport height `min-height: 100dvh` (never `100vh`).

---

## 4. Native Web Standards & Accessibility
- **Modals & Command Palette**: Native `<dialog closedby="any" aria-labelledby="...">` opened via `.showModal()`, with `overscroll-behavior: contain` and click-backdrop close fallback.
- **Motion Discipline**: Animate strictly `transform` and `opacity` (150ms–220ms `cubic-bezier(0.2, 0.8, 0.2, 1)`), wrapped with `@media (prefers-reduced-motion: reduce)` fallbacks.
- **A4 Print Resume (`@media print`)**: Automatically switches to high-contrast `#FFFFFF` paper / `#111827` ink, hides interactive navigation, theme controls, command palette, and drawers, and renders a clean print-optimized resume layout.
