# SimUI: Angular → React migration plan

Status: executed on branch `claude/project-thread-i9jodp`. The reference Angular
implementation lives in git history (last Angular commit `5fd8a65`).

## 1. Inventory of the Angular codebase

| Area | Location (Angular) | Size | Notes |
| --- | --- | --- | --- |
| Showcase categories | `src/app/features/component-showcase/categories/*` | 28 categories, ~530 examples, ~47k LOC | Each category = page, registry, thumbnail, `examples/`, sidebar has 13 full-screen preview routes |
| Showcase shell | `component-showcase/shared`, `layout`, catalogs | ~1.5k LOC | Grid, card, code sheet, full view (`?full`/`?full=preview`), suggestion, header |
| Theme editor | `features/theme-editor` | ~7k LOC | Color config, presets, history, save/versions, overview + playground + tasks demos |
| Other pages | home, introduction, pricing, payment, profile, auth callback, author, changelog, legal | ~2.5k LOC | |
| Core | `src/app/core` | ~3.2k LOC | Auth (Google, JWT silent refresh), analytics (PostHog), SEO, theme/appearance, registry versions, code loader, shiki, HTTP services, header/footer, dialogs |
| Shared | `src/app/shared` | ~1.6k LOC | theme presets, shadow utils, color pipes, registry manifest types |
| Spartan Helm UI | `src/libs/ui/*` | 48 primitives, ~10k LOC | Vendor-style copies of Spartan Helm on top of `@spartan-ng/brain` |
| Sim libs | `src/libs/sim/*` | color-picker, event-calendar, file, slider (~4.9k LOC) | |
| Tooling | `src/tools/generators.ts`, `scripts/*` | registry publisher, sitemap, env, catalog/SSR tests | |
| E2E | `e2e/*` | 30 specs, 897 baseline snapshots | Previews at `/components/{category}?full=preview#{id}` |

## 2. Target stack (decisions)

| Concern | Angular | React choice | Why |
| --- | --- | --- | --- |
| Build | Angular CLI + `@angular/build` | **Vite 7 + TypeScript (strict)** | Requested default, fastest DX |
| Routing + SSR/prerender | Angular router, `@angular/ssr` prerender + client-only routes | **React Router 7 framework mode**, `ssr: false` + `prerender` | Keeps prerendered HTML for every public route (SEO parity) and client-only rendering for `/profile`, `/auth/google/callback`, `/payment/success` via the SPA fallback |
| SEO | `SeoService` + route `data` | Route `meta()` exports built from the same `SeoRouteData` (title, description, keywords, canonical, OG/Twitter, JSON-LD) | Rendered into prerendered HTML |
| Headless primitives | `@spartan-ng/brain` (+ CDK) | **Radix UI** (`radix-ui`), `cmdk`, `sonner`, `input-otp`, `react-resizable-panels`, `vaul`-free sheet on Radix Dialog | Spartan is the Angular port of shadcn/ui; Radix is its upstream |
| Styled layer | Spartan Helm (`src/libs/ui`) | **`src/components/ui`** — shadcn-style components using the *exact* Helm class strings (with `ng-icon` selectors mapped to `svg`) | Visual parity with the Angular baselines; shadcn-compatible import paths (`@/components/ui/button`) so copied examples work in any shadcn project |
| Icons | `@ng-icons/*` (lucide, remix, tabler) | `lucide-react`, `@remixicon/react`, `@tabler/icons-react` | Same icon sets. Icons default to `1em` like `ng-icon`, so Tailwind text-size classes keep working |
| State | Signals + injectable services | Hooks + `zustand` stores for app-wide singletons (auth, appearance, registry versions, theme storage) | |
| HTTP | `HttpClient` + interceptor + RxJS | `fetch` wrapper that adds the bearer token and handles 401 | RxJS removed |
| Forms | `FormsModule`/Reactive forms | Controlled components | Examples are presentational |
| Masks | `@maskito/angular` | `@maskito/react` | |
| Tables | `@tanstack/angular-table` | `@tanstack/react-table` | |
| Image cropper | `@sim-space/image-cropper` (Angular) | Ported in-repo to `src/components/sim/image-cropper` | Same compound API (root/image/crop area/zoom) |
| Scrollbars | `ngx-scrollbar` | Radix ScrollArea | |
| Code highlight | shiki | shiki | unchanged |
| Analytics | posthog-js | posthog-js | unchanged events |
| Styling | Tailwind v4 + Spartan preset | Tailwind v4 (`@tailwindcss/vite`) + the Spartan preset variants copied into `src/styles` | Same tokens, same custom variants (`data-open`, `data-checked`, …) |
| Unit tests | Karma/Jasmine (mostly unused) | **Vitest** for services/utils that had specs | |
| E2E | Playwright | Playwright (same specs/baselines, selectors adapted) | |

## 3. Folder layout

```
src/
  root.tsx, routes.ts          # React Router framework entry + route table
  styles/                      # tailwind entry, theme tokens, spartan-preset variants
  components/ui/*              # ported Helm primitives (shadcn-style API)
  components/sim/*             # color-picker, event-calendar, file, slider, image-cropper
  lib/utils.ts                 # cn()
  core/                        # services (hooks/stores), shell (header, footer, dialogs), guards
  shared/                      # constants, types, utils, formatters (ex-pipes)
  features/
    component-showcase/        # layout, shared grid/card/full view, catalogs
      categories/{category}/   # {category}.page.tsx, .registry.ts, .thumbnail.tsx, examples/, previews/
    theme-editor/ home/ pricing/ ...
  routes/                      # thin route modules (meta + component)
  tools/generators.ts          # registry publisher (shadcn registry items)
```

Aliases `@/`, `@core`, `@shared`, `@features` are kept.

## 4. Mapping rules for examples

* `@Component` class → function component `export function Button01() {}` with the same
  registry id (`button-01`) and file name (`button-01.tsx`).
* `signal()` → `useState`, `computed()` → derived values / `useMemo`, `effect()` → `useEffect`,
  `input()`/`output()` → props/callbacks, `@if/@for/@switch` → JSX.
* `hlmBtn` & co. → `<Button>`; `*Portal`/`ng-template` → Radix `Content` children.
* `ng-icon name="lucideX"` → `<X />` from `lucide-react` (classes copied verbatim).
* `[ngClass]` → `cn()`.
* `Clipboard` → `navigator.clipboard.writeText`.

## 5. Registry and install flow

The Angular registry was versioned by SpartanUI release and installed through
`@dofu-lab/simui-cli`. React users install through the shadcn CLI, so the generator now
publishes **shadcn registry items**:

* `public/r/{id}.json` — `registry-item` with the example source, npm `dependencies`
  (lucide-react, date-fns, …) and `registryDependencies` (shadcn components used).
* `public/registry/manifest.json` + `releases/{version}.json` + content-addressed blobs are
  kept (versioned by SimUI release instead of SpartanUI), so the version menu,
  code sheet and changelog keep working.
* Install command shown in the code sheet: `npx shadcn@latest add https://simui.dev/r/{id}.json`.

## 6. Execution order

1. Scaffold Vite + React Router + Tailwind; port tokens and Spartan preset CSS.
2. Port `src/libs/ui` → `src/components/ui` (class strings verbatim) and `src/libs/sim`.
3. Port core/shared (stores, services, SEO, header/footer, dialogs) and simple pages.
4. Port showcase shell (grid, card, code sheet, full view, catalogs, thumbnails).
5. Port categories one by one (examples, registry, page, thumbnail, previews).
6. Port the theme editor.
7. Port generator/sitemap/env scripts, Netlify config, Playwright helpers, Vitest specs.
8. Verify: `pnpm typecheck`, `pnpm lint`, `pnpm build` (prerender), visual comparison
   against the Angular baselines in `e2e/snapshots`.

## 7. Known deviations

Recorded in `docs/react-migration/NOTES.md` as they are found.
