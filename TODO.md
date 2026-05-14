# TODO

Linear-style backlog for the OSS release. Status values: `Backlog`, `Todo`, `In Progress`, `Done`.

## Release Foundation

| ID | Status | Priority | Owner | Task |
| --- | --- | --- | --- | --- |
| AURA-001 | Done | P0 | Docs | Remove generated platform README, metadata, env placeholders, and Vite API-key wiring. |
| AURA-002 | Done | P0 | Platform | Rename package metadata for `bymilon/aura-landing-page` and add repository, license, author, keywords, bugs, and homepage fields. |
| AURA-003 | Done | P0 | Platform | Drop unused AI SDK, Express, dotenv, Lucide, and Express type dependencies. |
| AURA-004 | Todo | P1 | Design | Add a current desktop and mobile screenshot to the README without relying on third-party image hosting. |
| AURA-005 | Todo | P1 | Platform | Add GitHub Actions for install, type-check, build, and dependency audit. |

## Product Scope

| ID | Status | Priority | Owner | Task |
| --- | --- | --- | --- | --- |
| AURA-010 | Todo | P1 | Product | Decide whether Aura is positioned as a template, showcase, or reusable starter and keep all UI copy aligned. |
| AURA-011 | Todo | P1 | Product | Replace placeholder cart, license, and social links with real routes or remove them. |
| AURA-012 | Todo | P2 | Design | Add pack detail preview behavior for users who click `Explore Pack`. |
| AURA-013 | Todo | P2 | Design | Add a changelog-friendly catalog format if gradient packs become a maintained asset library. |

## UX and Accessibility

| ID | Status | Priority | Owner | Task |
| --- | --- | --- | --- | --- |
| AURA-020 | Todo | P0 | Frontend | Respect `prefers-reduced-motion` for scroll animation and smooth scrolling. |
| AURA-021 | Todo | P1 | Frontend | Add accessible names or destinations for CTA buttons and placeholder links. |
| AURA-022 | Todo | P1 | QA | Run keyboard navigation, focus-visible, and contrast checks across desktop and mobile. |
| AURA-023 | Todo | P2 | Frontend | Improve mobile navigation if new sections or routes are added. |

## Performance

| ID | Status | Priority | Owner | Task |
| --- | --- | --- | --- | --- |
| AURA-030 | Todo | P1 | Frontend | Audit large CSS blur layers and scroll transforms on mid-range mobile hardware. |
| AURA-031 | Todo | P1 | Frontend | Replace remote font import with self-hosted font assets or a documented system-font mode. |
| AURA-032 | Todo | P2 | QA | Run Lighthouse and record baseline Core Web Vitals for the deployed demo. |

## Community

| ID | Status | Priority | Owner | Task |
| --- | --- | --- | --- | --- |
| AURA-040 | Done | P0 | Docs | Add MIT license, contribution guide, code of conduct, security policy, issue templates, and PR template. |
| AURA-041 | Todo | P1 | Maintainer | Label issues with `good first issue`, `help wanted`, `docs`, `a11y`, `performance`, and `design`. |
| AURA-042 | Todo | P1 | Maintainer | Add repository topics after pushing to GitHub. |
| AURA-043 | Todo | P2 | Docs | Add a concise changelog once the first tagged release is cut. |

## Quality

| ID | Status | Priority | Owner | Task |
| --- | --- | --- | --- | --- |
| AURA-050 | Todo | P1 | Platform | Add a formatter and ESLint baseline that matches the current code style. |
| AURA-051 | Todo | P2 | QA | Add smoke tests for rendering the main sections. |
| AURA-052 | Todo | P2 | QA | Add visual regression snapshots for desktop and mobile breakpoints. |
