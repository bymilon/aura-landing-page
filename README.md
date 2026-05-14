# Aura Landing Page

Open-source React landing page for cinematic gradient packs and digital materials.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61dafb.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8.svg)](https://tailwindcss.com/)

Aura is a polished single-page interface for product teams, designers, and frontend engineers who want a strong visual starting point without a marketing-template aftertaste. It ships with scroll-driven motion, smooth scrolling, a curated gradient catalog, and a compact component structure that is easy to fork.

## Features

- Editorial landing page with hero, catalog, philosophy, CTA, and footer sections.
- Scroll-based animation with Motion.
- Smooth page movement with Lenis.
- Tailwind CSS 4 theme tokens in `src/index.css`.
- Typed gradient catalog in `src/data/gradients.ts`.
- Small reusable UI surface: button primitive, class merging utility, and section components.
- Static-host friendly Vite build.

## Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- Motion
- Lenis

## Quick Start

```bash
git clone git@github.com:bymilon/aura-landing-page.git
cd aura-landing-page
bun install
bun run dev
```

The dev server runs at `http://localhost:3000`.

## Scripts

```bash
bun run dev      # Start Vite on port 3000
bun run build    # Create a production build in dist/
bun run preview  # Preview the production build
bun run lint     # Type-check with TypeScript
```

## Project Structure

```txt
src/
  components/       Page sections and shared UI
  components/ui/    Reusable primitives
  data/             Gradient catalog data
  lib/              Utility helpers
  App.tsx           Page composition
  index.css         Tailwind theme and global styles
  main.tsx          React entry point
```

## Customization

- Edit catalog content in `src/data/gradients.ts`.
- Adjust theme tokens and global styles in `src/index.css`.
- Reorder or remove sections in `src/App.tsx`.
- Replace placeholder links in `src/components/Navigation.tsx`, `src/components/FinalCTA.tsx`, and `src/components/Footer.tsx`.

Aura does not require API keys or a backend service.

## Roadmap

See [TODO.md](TODO.md) for the release backlog. Good first contributions are tagged there.

## Contributing

Issues and pull requests are welcome. Keep changes focused, include screenshots for visual changes, and run:

```bash
bun run lint
bun run build
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Security

Do not open public issues for vulnerabilities. Follow [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).
