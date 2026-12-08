# Angular → React port: notes and deviations

This file records what changed in the port, why, and where the React app intentionally
differs from the Angular one. The plan that drove the work is in [PLAN.md](./PLAN.md).

## Stack

- Vite 7, React 19, TypeScript (strict), React Router 7.18 in framework mode with
  `ssr: false` and `prerender` (`src/prerender-paths.ts`). Every public route is prerendered;
  `/profile`, `/auth/google/callback` and `/payment/success` are client-only and are served by
  the SPA shell (`build/client/__spa-fallback.html`, see `netlify.toml`).
- Radix UI (`radix-ui`, pinned to an exact version) with the Spartan Helm class strings copied
  into `src/components/ui/*`, so the components look the same as the Angular ones.
- zustand stores replace the Angular singleton services (`src/core/services/*.store.ts`).
- react-hook-form replaces Angular reactive forms in the dialog and form examples.
- Icons come from `lucide-react`, `@remixicon/react` and `@tabler/icons-react`.

## Behavior kept on purpose

- Environment variables keep their `NG_APP_` names so existing Netlify settings keep working.
- Example ids, registry ids, URLs (`?full`, `?full=preview#id`) and analytics events are unchanged.
- Visual regression tests still compare against the Angular baselines in `e2e/snapshots`.
- The theme editor splits its panels 20:50 like the Angular build did (the second Angular panel
  had no size and defaulted to 50), which is about 28.6% for the config panel.
- Theme storage is created lazily: it starts when the theme editor or the profile themes tab
  first renders, like the Angular `ThemeStorageService`.

## Deviations and helpers

| Area | What changed | Why |
| --- | --- | --- |
| Registry versioning | `registryVersion` is the exact `radix-ui` version (1.8.4) instead of the Spartan version. The changelog restarts with one "breaking" entry for the React release. | The copied code depends on Radix, not Spartan. |
| shadcn registry | Every example, primitive (`ui-*`), Sim component (`sim-*`), hook (`hook-*`), lib (`lib-*`) and icon set (`icons-*`) is published as a shadcn registry item at `public/r/{name}.json` (latest) and `public/r/{version}/{name}.json`. Each UI item depends on `simui-preset`, a CSS file with the shared `data-*` variants. | Lets users run `npx shadcn add https://simui.dev/r/button-01.json`. |
| `cn()` | Drops repeated class tokens before `tailwind-merge`. | Spartan's `classes()` ignored a user class that equals a base class; plain `twMerge` would drop the base class's neighbor (e.g. `leading-none`). |
| Inline icons | `svg.lucide`, `.remixicon` and `.tabler-icon` render `inline-block` on the baseline (`simui-preset.css`). | Matches `<ng-icon>` and keeps label heights equal to Angular. |
| Live demos | Showcase demos render with `ClientOnly`; the card frame, title and id are prerendered. | Avoids hydration mismatches from random ids, dates and measured layouts. |
| Calendar | New `renderDay` and `dayClassName` props, and `data-calendar-*` attributes on nav, header, select and day cells. | Replaces Angular templates and `hlm-*` selectors used by examples (calendar-19 uses `renderDay`; its price labels sit slightly differently). |
| Popover | `PopoverContent` accepts `unstyled`. | Angular used `*hlmPopoverPortal` on plain elements (color pickers, inputs 38 to 40). |
| Pagination | `usePageQuery` (`src/hooks/use-page-query.ts`) replaces `routerLink` + `queryParams`. | Keeps `?page=` links and other query params. |
| Async data | `useResource` and `useDebouncedCallback` (`src/hooks`) replace Angular `resource()` and RxJS `debounceTime`. | No RxJS in the React app. |
| Component hosts | Angular host elements are inline boxes. Converted components use a fragment when the parent is a block (so `h-full` chains keep working) and a plain `<div>` when the parent is a flex or grid container. | Matches the Angular layout. |
| Unsaved theme changes | `useBlocker` plus a `beforeunload` listener replace the `unsavedChangesGuard`. | Same confirmation text. |
| 404 | Unmatched URLs get the SPA shell with HTTP 404 (`build/client/404.html`), which renders the not-found page. | Static hosting has no server to render a 404 page. |
| SSR server | The Angular Express/Netlify SSR handler is gone; the site is static. `scripts/build-output.spec.mjs` checks the build output instead of the old `ssr.spec.mjs`. | `ssr: false` + prerender gives the same HTML for public pages. |

## Tests

- `pnpm test`: Vitest unit tests (utils, stores, color picker).
- `pnpm codes:test`: registry generator tests (Node test runner).
- `pnpm test:structure`: category catalog consistency.
- `pnpm test:build`: build output checks (run after `pnpm build`).
- `pnpm e2e`: Playwright, including visual regression against the Angular baselines. Set
  `PW_CHROMIUM_PATH` to use a preinstalled Chromium.

## Agent skills

The `angular-developer` and `spartan` skills were removed. `new-component-list`,
`generate-thumbnail`, `tailwindcss-styling` and the `.claude/commands` now describe the React layout.
