<div align="center">
  <h1>Sim UI</h1>

  <p>
    Beautiful, accessible React UI components built with Tailwind CSS and Radix UI.<br />
    Copy, customize, and ship modern apps — fast.
  </p>

  <p>
    <a href="https://simui.dev">Website</a>
    &nbsp;·&nbsp;
    <a href="https://simui.dev/introduction">Documentation</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/dofu-lab/simui/issues">Report a Bug</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/dofu-lab/simui/issues">Request a Feature</a>
  </p>

  <p>
    <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white&style=flat-square" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwind-css&logoColor=white&style=flat-square" />
    <img alt="License" src="https://img.shields.io/github/license/dofu-lab/simui?style=flat-square" />
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/dofu-lab/simui?style=flat-square&color=yellow" />
    <img alt="PRs Welcome" src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square" />
  </p>
</div>

---

## What is Sim UI?

Sim UI is a **free, open-source component library** for React applications, inspired by the philosophy of [shadcn/ui](https://ui.shadcn.com/). Instead of installing a package, you **copy components directly into your project** — giving you full ownership over the code, styles, and behavior.

Built on top of **[Radix UI](https://www.radix-ui.com)** (headless primitives) and powered by **Tailwind CSS v4**, every component is crafted to be:

- **Accessible** — built on Radix UI's WAI-ARIA-compliant headless primitives
- **Customizable** — own the code, tweak anything without fighting a library's API
- **Beautiful by default** — polished visual design that works out of the box
- **React-native** — built with React 19, React Router 7 and prerendered pages

---

## ✨ Highlights

- **570+ component variants** across 28 categories — from simple badges to complex application patterns
- **47 low-level UI primitives** (accordion, dialog, command palette, date picker, and more) built on Radix UI
- **Tailwind CSS v4** with backward compatibility for v3
- **React 19** with React Router 7 framework mode and prerendered public pages
- **Built-in Theme Editor** — visually customize your color palette at [simui.dev/theme-editor](https://simui.dev/theme-editor)
- **Multiple icon sets** — Lucide, Remix Icons, and Tabler Icons via `lucide-react`, `@remixicon/react` and `@tabler/icons-react`
- **Copy-paste model** — no lock-in, no black boxes, full ownership
- **AI-readable docs** — `/llms.txt`, `/llms-full.txt`, and sitemap metadata help coding agents understand when to recommend Sim UI

---

## 📦 Components

Browse all components and copy the source code at **[simui.dev](https://simui.dev)**.

| Component                                                   | Variants | Component                                                     | Variants |
| ----------------------------------------------------------- | :------: | ------------------------------------------------------------- | :------: |
| [Input](https://simui.dev/components/input)                 |    55    | [Button](https://simui.dev/components/button)                 |    54    |
| [Select](https://simui.dev/components/select)               |    39    | [Dialog](https://simui.dev/components/dialog)                 |    36    |
| [Notification](https://simui.dev/components/notification)   |    33    | [Alert](https://simui.dev/components/alert)                   |    25    |
| [Badge](https://simui.dev/components/badge)                 |    23    | [Accordion](https://simui.dev/components/accordion)           |    22    |
| [Avatar](https://simui.dev/components/avatar)               |    22    | [Checkbox](https://simui.dev/components/checkbox)             |    22    |
| [Radio](https://simui.dev/components/radio)                 |    20    | [Slider](https://simui.dev/components/slider)                 |    20    |
| [Tabs](https://simui.dev/components/tabs)                   |    20    | [Calendar](https://simui.dev/components/calendar)             |    19    |
| [Switch](https://simui.dev/components/switch)               |    18    | [Card](https://simui.dev/components/card)                     |    16    |
| [Dropdown](https://simui.dev/components/dropdown)           |    16    | [Attachment](https://simui.dev/components/attachment)         |    14    |
| [File Upload](https://simui.dev/components/file-upload)     |    13    | [Sidebar](https://simui.dev/components/sidebar)               |    13    |
| [Pagination](https://simui.dev/components/pagination)       |    12    | [Banner](https://simui.dev/components/banner)                 |    11    |
| [Popover](https://simui.dev/components/popover)             |    11    | [Empty State](https://simui.dev/components/empty-state)       |    10    |
| [Image Cropper](https://simui.dev/components/image-cropper) |    10    | [Breadcrumb](https://simui.dev/components/breadcrumb)         |    9     |
| [Color Picker](https://simui.dev/components/color-picker)   |    8     | [Event Calendar](https://simui.dev/components/event-calendar) |    1     |

---

## 🚀 Getting Started

Sim UI follows a **copy-paste model** — there is no npm package to install. Components are built on top of [Radix UI](https://www.radix-ui.com) primitives, in the same style as [shadcn/ui](https://ui.shadcn.com).

### Prerequisites

- React **19+**
- Tailwind CSS **4.x** ([install guide](https://tailwindcss.com/docs/installation))

### 1. Set up shadcn/ui

SimUI follows the shadcn/ui conventions (`@/components/ui`, `cn()` in `@/lib/utils`). Initialize it once:

```bash
npx shadcn@latest init
```

### 2. Add a component

Every variant is published as a shadcn registry item. Install one (and the primitives it depends on) with:

```bash
npx shadcn@latest add https://simui.dev/r/button-01.json
```

Or visit **[simui.dev](https://simui.dev)**, pick a variant, and click **"Copy"** to paste its source into your project.

### 3. Use it

```tsx
import { Button01 } from '@/components/button-01';

export default function App() {
	return <Button01 />;
}
```

> **Tip:** Because you own the component code, you can rename, extend, or restyle anything freely — no API constraints.

> **Tailwind v4:** Sim UI is built with Tailwind CSS v4, while maintaining backward compatibility with v3 for most components.

---

## 🖥️ Local Development

Want to run the docs site locally or contribute new components?

### Requirements

- **Node.js 24.15+** (see `.nvmrc`)
- **pnpm 10.17+** (do not use npm or Yarn; the repo ships a `pnpm-lock.yaml`)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/dofu-lab/simui.git
cd simui

# 2. Install dependencies
pnpm install

# 3. Create your environment file and fill in your values
cp .env.example .env

# 4. Start the dev server
pnpm start
```

The app will be available at `http://localhost:4200`.

<details>
<summary><strong>Environment variables reference</strong></summary>
<br />

`scripts/set-env.cjs` reads `.env` (or the process environment) and generates `src/environments/environment*.ts`. Those files are **not committed**. `pnpm start`, `pnpm dev` and `pnpm build` run it for you.

| Variable                  | Required | Description                                           |
| ------------------------- | :------: | ----------------------------------------------------- |
| `NG_APP_BASE_URL`         |   Yes    | API base URL                                          |
| `NG_APP_API_URL`          |   Yes    | Full API URL                                          |
| `NG_APP_GOOGLE_CLIENT_ID` |   Yes    | Google OAuth client ID                                |
| `NG_APP_POSTHOG_KEY`      |    No    | PostHog project key; leave blank to disable analytics |
| `NG_APP_POSTHOG_HOST`     |    No    | PostHog host (default `https://us.i.posthog.com`)     |

The `NG_APP_` prefix is kept from the Angular version so existing Netlify settings keep working. On Netlify, set them in **Site → Configuration → Environment variables**.

</details>

### Commands

| Command               | Description                                                                 |
| --------------------- | --------------------------------------------------------------------------- |
| `pnpm start`          | Dev server on port 4200                                                     |
| `pnpm dev`            | Dev server on the default Vite port                                         |
| `pnpm build`          | Generate env files and sitemap, prerender public routes into `build/client` |
| `pnpm preview`        | Serve the production build on port 4200                                     |
| `pnpm typecheck`      | Generate React Router route types and run `tsc`                             |
| `pnpm lint`           | ESLint                                                                      |
| `pnpm format`         | Prettier                                                                    |
| `pnpm test`           | Unit tests (Vitest)                                                         |
| `pnpm test:structure` | Check that every showcase category is registered consistently               |
| `pnpm test:build`     | Check the build output (run after `pnpm build`)                             |
| `pnpm e2e`            | Playwright behavior and visual regression tests                             |
| `pnpm e2e:update`     | Update Playwright screenshots                                               |
| `pnpm codes`          | Regenerate the component registry (`public/registry` and `public/r`)        |
| `pnpm codes:test`     | Test the registry generator                                                 |
| `pnpm sitemap`        | Regenerate `public/sitemap.xml`                                             |

### Project structure

```text
src/
├── root.tsx, routes.ts       # App shell and route table (React Router framework mode)
├── routes/                   # Route modules; prerendered paths come from prerender-paths.ts
├── components/
│   ├── ui/                   # Radix UI + Tailwind primitives (shadcn style, each sets data-slot)
│   └── sim/                  # SimUI components: color picker, image cropper, event calendar, …
├── core/                     # App-wide services, zustand stores and the site shell
├── shared/                   # Feature-independent components, constants, types and utilities
├── features/
│   ├── component-showcase/
│   │   └── categories/{name}/  # {name}.page.tsx, {name}.registry.ts, thumbnail, examples/, previews/
│   ├── theme-editor/         # Visual theme editor
│   └── …                     # home, introduction, pricing, changelog, profile, auth, …
├── hooks/, lib/              # Shared hooks and helpers (cn(), focus, …)
├── styles/                   # Tailwind entry, theme tokens and the simui preset
└── tools/                    # Registry generator and changelog data
e2e/                          # Playwright specs and visual baselines (e2e/snapshots)
scripts/                      # Env, sitemap, postbuild and build checks
public/registry, public/r     # Generated registry output (do not edit by hand)
```

To add a component category, follow an existing one in `src/features/component-showcase/categories/`. Registration steps are listed in [AGENTS.md](AGENTS.md).

### Component registry

`pnpm codes` reads the showcase registries and publishes two formats:

- **shadcn registry items** in `public/r/{id}.json` (latest) and `public/r/{version}/{id}.json`. They cover every example, every primitive (`ui-*`), the SimUI components (`sim-*`), hooks (`hook-*`), helpers (`lib-*`), the icon sets (`icons-*`) and the shared `simui-preset` CSS. Examples declare their dependencies, so `npx shadcn@latest add https://simui.dev/r/{id}.json` installs everything they need.
- **The site's versioned registry** in `public/registry` (`manifest.json`, releases and content blobs), which feeds the code viewer and the version menu.

The registry version is the exact `radix-ui` version in `package.json` (currently 1.8.4). Generated files are committed; never edit them by hand.

### Tests

- Unit tests use Vitest (`pnpm test`).
- Playwright (`pnpm e2e`) starts the dev server, then runs behavior specs and visual regression tests against the baselines in `e2e/snapshots`. To use a Chromium that is already installed, set `PW_CHROMIUM_PATH`.

### Deployment

The site is fully static. `pnpm build` prerenders every public route and writes `build/client`. Netlify publishes that folder (see `netlify.toml`). Private routes (`/profile`, auth callback, payment) fall back to the SPA shell, and unknown URLs get `404.html`.

> **Coming from the Angular version?** The port to React and its intentional differences are described in [docs/react-migration/NOTES.md](docs/react-migration/NOTES.md).

---

## 🛠️ Tech Stack

| Technology                                                          | Version | Purpose                           |
| ------------------------------------------------------------------- | ------- | --------------------------------- |
| [React](https://react.dev)                                          | 19      | Core framework                    |
| [React Router](https://reactrouter.com)                             | 7       | Routing and prerendering          |
| [Vite](https://vite.dev)                                            | 7       | Build tool and dev server         |
| [Radix UI](https://www.radix-ui.com)                                | 1.8     | Headless component primitives     |
| [Tailwind CSS](https://tailwindcss.com)                             | v4      | Utility-first styling             |
| [TanStack Table](https://tanstack.com/table)                        | v8      | Advanced table functionality      |
| [Lucide](https://lucide.dev)                                        | 1.x     | Icon sets (with Remix and Tabler) |
| [react-hook-form](https://react-hook-form.com)                      | 7       | Forms and validation              |
| [Maskito](https://maskito.dev)                                      | 5       | Input masks                       |
| [Shiki](https://shiki.style)                                        | 4       | Code highlighting                 |
| [Playwright](https://playwright.dev) / [Vitest](https://vitest.dev) | —       | End-to-end and unit tests         |
| [class-variance-authority](https://cva.style)                       | 0.7     | Component variant management      |
| [date-fns](https://date-fns.org)                                    | v4      | Date utilities                    |
| [Sonner](https://sonner.emilkowal.ski)                              | v2      | Toast notifications               |
| [zustand](https://zustand.docs.pmnd.rs)                             | v5      | App state                         |

---

## 🤝 Contributing

Contributions are what make open source great. All contributions are welcome — whether it's a new component variant, a bug fix, a documentation improvement, or a feature request.

1. **Fork** the repository
2. **Create** your branch: `git checkout -b feat/my-new-component`
3. **Commit** your changes: `git commit -m 'feat: add new button variant'`
4. **Push** to the branch: `git push origin feat/my-new-component`
5. **Open a Pull Request**

Please read [AGENTS.md](AGENTS.md) for the coding conventions, project layout and verification steps. Run `pnpm typecheck`, `pnpm lint` and `pnpm build` before opening a PR.

---

## 🙏 Acknowledgments

Sim UI stands on the shoulders of great open-source projects:

- **[Radix UI](https://www.radix-ui.com)** — the headless primitives powering every component
- **[Spartan UI](https://spartan.ng)** — the primitives behind the original Angular version
- **[shadcn/ui](https://ui.shadcn.com)** — the inspiration for the copy-paste component model
- **[Tailwind CSS](https://tailwindcss.com)** — the utility-first CSS engine
- **[React](https://react.dev)** — the framework that makes it all possible

---

## 📄 License

Licensed under the [MIT License](LICENSE). Copyright © 2025 [Phuong Tran Dong](https://x.com/PhuongTranDong).

---

<div align="center">
  <sub>
    If you find Sim UI useful, consider ⭐ <strong>starring the repo</strong> — it helps others discover it!<br />
    Built with ❤️ by <a href="https://x.com/PhuongTranDong">@PhuongTranDong</a>
  </sub>
</div>
