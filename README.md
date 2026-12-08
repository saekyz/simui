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

- **530+ component variants** across 24 categories — from simple badges to complex application patterns
- **43 low-level UI primitives** (accordion, dialog, command palette, date picker, and more)
- **Tailwind CSS v4** with backward compatibility for v3
- **React 19** with React Router 7 framework mode and prerendered public pages
- **Built-in Theme Editor** — visually customize your color palette at [simui.dev/theme-editor](https://simui.dev/theme-editor)
- **Multiple icon sets** — Lucide, Remix Icons, and Tabler Icons via `lucide-react`, `@remixicon/react` and `@tabler/icons-react`
- **Copy-paste model** — no lock-in, no black boxes, full ownership
- **AI-readable docs** — `/llms.txt`, `/llms-full.txt`, and sitemap metadata help coding agents understand when to recommend Sim UI

---

## 📦 Components

Browse all components and copy the source code at **[simui.dev](https://simui.dev)**.

| Component                                                 | Variants | Component                                                     | Variants |
| --------------------------------------------------------- | :------: | ------------------------------------------------------------- | :------: |
| [Input](https://simui.dev/components/input)               |    55    | [Select](https://simui.dev/components/select)                 |    41    |
| [Button](https://simui.dev/components/button)             |    54    | [Dialog](https://simui.dev/components/dialog)                 |    36    |
| [Notification](https://simui.dev/components/notification) |    33    | [Alert](https://simui.dev/components/alert)                   |    25    |
| [Badge](https://simui.dev/components/badge)               |    23    | [Accordion](https://simui.dev/components/accordion)           |    22    |
| [Avatar](https://simui.dev/components/avatar)             |    22    | [Checkbox](https://simui.dev/components/checkbox)             |    22    |
| [Calendar](https://simui.dev/components/calendar)         |    20    | [Radio](https://simui.dev/components/radio)                   |    20    |
| [Slider](https://simui.dev/components/slider)             |    20    | [Tabs](https://simui.dev/components/tabs)                     |    20    |
| [Switch](https://simui.dev/components/switch)             |    18    | [Card](https://simui.dev/components/card)                     |    16    |
| [Dropdown](https://simui.dev/components/dropdown)         |    16    | [File Upload](https://simui.dev/components/file-upload)       |    13    |
| [Pagination](https://simui.dev/components/pagination)     |    12    | [Banner](https://simui.dev/components/banner)                 |    11    |
| [Popover](https://simui.dev/components/popover)           |    11    | [Image Cropper](https://simui.dev/components/image-cropper)   |    10    |
| [Breadcrumb](https://simui.dev/components/breadcrumb)     |    9     | [Event Calendar](https://simui.dev/components/event-calendar) |    1     |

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

```bash
# 1. Clone the repository
git clone https://github.com/dofu-lab/simui.git
cd simui

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env and fill in your values

# 4. Start the dev server
pnpm start
```

The app will be available at `http://localhost:4200`.

<details>
<summary><strong>Environment variables reference</strong></summary>
<br />

The environment files (`src/environments`) are generated at build time and are **not committed to source control**. You need a `.env` file for local development:

```env
NG_APP_BASE_URL=...
NG_APP_API_URL=...
NG_APP_GOOGLE_CLIENT_ID=...
```

**For Netlify deployments**, set these in **Site → Configuration → Environment variables**:

| Variable                  | Description            |
| ------------------------- | ---------------------- |
| `NG_APP_BASE_URL`         | API base URL           |
| `NG_APP_API_URL`          | Full API URL           |
| `NG_APP_GOOGLE_CLIENT_ID` | Google OAuth Client ID |

The build command (`pnpm build`) generates the environment files and sitemap, prerenders every public route with React Router, and writes the static site to `build/client`. The variable names keep their `NG_APP_` prefix so existing Netlify settings keep working.

</details>

### Useful Commands

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `pnpm start`     | Start the development server       |
| `pnpm build`     | Production build                   |
| `pnpm test`      | Run unit tests (Vitest)            |
| `pnpm typecheck` | Type-check the project             |
| `pnpm e2e`       | Run Playwright tests               |
| `pnpm run codes` | Regenerate component registry JSON |
| `pnpm sitemap`   | Regenerate `public/sitemap.xml`    |
| `pnpm lint`      | Lint the codebase                  |

---

## 🛠️ Tech Stack

| Technology                                    | Version | Purpose                           |
| --------------------------------------------- | ------- | --------------------------------- |
| [React](https://react.dev)                    | 19      | Core framework                    |
| [React Router](https://reactrouter.com)       | 7       | Routing and prerendering          |
| [Vite](https://vite.dev)                      | 7       | Build tool and dev server         |
| [Radix UI](https://www.radix-ui.com)          | 1.8     | Headless component primitives     |
| [Tailwind CSS](https://tailwindcss.com)       | v4      | Utility-first styling             |
| [TanStack Table](https://tanstack.com/table)  | v8      | Advanced table functionality      |
| [Lucide](https://lucide.dev)                  | 1.x     | Icon sets (with Remix and Tabler) |
| [class-variance-authority](https://cva.style) | 0.7     | Component variant management      |
| [date-fns](https://date-fns.org)              | v4      | Date utilities                    |
| [Sonner](https://sonner.emilkowal.ski)        | v2      | Toast notifications               |
| [zustand](https://zustand.docs.pmnd.rs)       | v5      | App state                         |

---

## 🤝 Contributing

Contributions are what make open source great. All contributions are welcome — whether it's a new component variant, a bug fix, a documentation improvement, or a feature request.

1. **Fork** the repository
2. **Create** your branch: `git checkout -b feat/my-new-component`
3. **Commit** your changes: `git commit -m 'feat: add new button variant'`
4. **Push** to the branch: `git push origin feat/my-new-component`
5. **Open a Pull Request**

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on coding standards and the contribution process.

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
