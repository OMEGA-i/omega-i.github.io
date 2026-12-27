# Omni Embodied Generalist AI (OMEGA) Team · BehaviorGPT

[English](https://omega-i.github.io/en/) · [中文](https://omega-i.github.io/zh/)

BehaviorGPT studies how humanoids revise speech and whole-body motion when instructions change mid-task. The site presents the model through a 50-second concept film and seven technical reports.

## Structure

Every report lives at `/{en,zh}/reports/{slug}/`, with the index at `/{en,zh}/reports/`.

| No. | Slug | Body component | Media |
| --- | --- | --- | --- |
| 01 | `behaviorgpt` | `src/components/reports/BehaviorGPT.astro` | `public/behaviorgpt/` |
| 02 | `omni-thinker` | `src/components/reports/OmniThinker.astro` | `public/omni-thinker/` |
| 03 | `multimodal-parallel-generators` | `src/components/reports/Generators.astro` | `public/behaviorgpt/` |
| 04 | `semoco` | `src/components/reports/SeMoCo.astro` | `public/semoco/` |
| 05 | `omega-steer` | `src/components/reports/Steer.astro` | `public/omega-steer/` |
| 06 | `omega-tracker` | `src/components/reports/Tracker.astro` | `public/omega-tracker/` |
| 07 | `omega-playground` | `src/components/reports/Playground.astro` | `public/omega-playground/` |

Report metadata (titles, covers, links, order) is defined once in `src/reports.ts`. Film chapters and the architecture overview live in `src/content.ts`. Interactive demos for Ω-Steer, Ω-Tracker and Ω-Playground are hosted by their own repositories at [OmegaSteer](https://omega-i.github.io/OmegaSteer/), [OmegaTracker](https://omega-i.github.io/OmegaTracker/) and [OmegaPlayground](https://omega-i.github.io/OmegaPlayground/).

## Develop

Use Node 24: `npm ci`, `npm run dev`, then open `/en/` or `/zh/`. Run `npm run build && npm test` before dispatching the Pages workflow.
