# Engineering Portfolio — 王美镪 (Meiqiang Wang)

Interactive engineering portfolio and printable A4 resume showcasing production AI Agent / RAG systems, distributed orchestration platforms, protocol-level industrial automation, and local-first tools.

**Live Site:** [https://zizixiuxiu.github.io](https://zizixiuxiu.github.io)

## Features

- **Interactive Architecture Explorer (`01`)**: Switch across 6 production pipelines with synchronized SVG topology diagrams, step-by-step engineering invariants, and sample telemetry contracts.
- **Systems Matrix & Deep-Dive Drawer (`02`)**: Filterable showcase of 8 production systems with architecture topology diagrams, interactive prototype previews, and field tradeoffs.
- **Field Decisions & Deterministic Baselines (`03–04`)**: Before/after workflow reductions, latency/throughput benchmarks, and test/regression coverage matrices.
- **A4 Print-Ready Resume**: Native `@media print` A4 stylesheet (`Export A4 Resume` / `Cmd+P`) with 1-inch ID photo slot, clean section breaks, and single-source synchronization from `src/data/profile.ts`.

## Tech Stack

- React 19 · TypeScript 5.7 · Vite 6 · Tailwind CSS v4 · Lucide Icons

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle to dist/
npm run preview  # Preview built bundle locally
```
