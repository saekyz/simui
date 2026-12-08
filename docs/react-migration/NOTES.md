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

| Area                        | What changed                                                                                                                                                                                                                                                                                                              | Why                                                                                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Registry versioning         | `registryVersion` is the exact `radix-ui` version (1.8.4) instead of the Spartan version. The changelog restarts with one "breaking" entry for the React release.                                                                                                                                                         | The copied code depends on Radix, not Spartan.                                                                                                   |
| shadcn registry             | Every example, primitive (`ui-*`), Sim component (`sim-*`), hook (`hook-*`), lib (`lib-*`) and icon set (`icons-*`) is published as a shadcn registry item at `public/r/{name}.json` (latest) and `public/r/{version}/{name}.json`. Each UI item depends on `simui-preset`, a CSS file with the shared `data-*` variants. | Lets users run `npx shadcn add https://simui.dev/r/button-01.json`.                                                                              |
| `cn()`                      | Drops repeated class tokens before `tailwind-merge`.                                                                                                                                                                                                                                                                      | Spartan's `classes()` ignored a user class that equals a base class; plain `twMerge` would drop the base class's neighbor (e.g. `leading-none`). |
| Inline icons                | `svg.lucide`, `.remixicon` and `.tabler-icon` render `inline-block` on the baseline (`simui-preset.css`).                                                                                                                                                                                                                 | Matches `<ng-icon>` and keeps label heights equal to Angular.                                                                                    |
| Live demos                  | Showcase demos render with `ClientOnly`; the card frame, title and id are prerendered.                                                                                                                                                                                                                                    | Avoids hydration mismatches from random ids, dates and measured layouts.                                                                         |
| Calendar                    | New `renderDay` and `dayClassName` props, and `data-calendar-*` attributes on nav, header, select and day cells.                                                                                                                                                                                                          | Replaces Angular templates and `hlm-*` selectors used by examples (calendar-19 uses `renderDay`; its price labels sit slightly differently).     |
| Popover                     | `PopoverContent` accepts `unstyled`.                                                                                                                                                                                                                                                                                      | Angular used `*hlmPopoverPortal` on plain elements (color pickers, inputs 38 to 40).                                                             |
| Pagination                  | `usePageQuery` (`src/hooks/use-page-query.ts`) replaces `routerLink` + `queryParams`.                                                                                                                                                                                                                                     | Keeps `?page=` links and other query params.                                                                                                     |
| Async data                  | `useResource` and `useDebouncedCallback` (`src/hooks`) replace Angular `resource()` and RxJS `debounceTime`.                                                                                                                                                                                                              | No RxJS in the React app.                                                                                                                        |
| Component hosts             | Angular host elements are inline boxes. Converted components use a fragment when the parent is a block (so `h-full` chains keep working) and a plain `<div>` when the parent is a flex or grid container.                                                                                                                 | Matches the Angular layout.                                                                                                                      |
| Unsaved theme changes       | `useBlocker` plus a `beforeunload` listener replace the `unsavedChangesGuard`.                                                                                                                                                                                                                                            | Same confirmation text.                                                                                                                          |
| 404                         | Unmatched URLs get the SPA shell with HTTP 404 (`build/client/404.html`), which renders the not-found page.                                                                                                                                                                                                               | Static hosting has no server to render a 404 page.                                                                                               |
| SSR server                  | The Angular Express/Netlify SSR handler is gone; the site is static. `scripts/build-output.spec.mjs` checks the build output instead of the old `ssr.spec.mjs`.                                                                                                                                                           | `ssr: false` + prerender gives the same HTML for public pages.                                                                                   |
| Dropdown menu               | `DropdownMenuContent` focuses the first item on open; sub-triggers no longer add an automatic chevron. Checkbox items in dropdown-06/09 keep the menu open.                                                                                                                                                               | Matches CDK menu focus and Spartan's sub-trigger markup.                                                                                         |
| Radio group                 | `RadioGroupItem` takes `indicator={false}` for custom indicators.                                                                                                                                                                                                                                                         | Angular examples with an empty `<hlm-radio>` showed no default dot.                                                                              |
| Tabs                        | `TabsTrigger` focuses without a `:focus-visible` ring on pointer press.                                                                                                                                                                                                                                                   | Radix focuses the trigger from script on mousedown, which Chromium treats as keyboard focus.                                                     |
| Dialog and preview sheet    | Opening focuses the first tabbable element without selecting its text (`src/lib/focus.ts`).                                                                                                                                                                                                                               | Radix selects input text on auto focus; CDK did not.                                                                                             |
| Theme editor color picker   | The popover scrolls inside the available height.                                                                                                                                                                                                                                                                          | Radix does not push a bottom popover up into the viewport the way CDK's flexible overlay did.                                                    |
| Sidebar fullscreen previews | The preview container uses `z-50` instead of `z-60`.                                                                                                                                                                                                                                                                      | Radix portals use `z-50`; CDK's overlay container sat above the page at `z-1000`.                                                                |
| Event calendar              | The "New Event" button shows next to the view menu, and slots carry `day-*` ids.                                                                                                                                                                                                                                          | The Angular dialog ignored `shouldShowButton`; ids match the drop lists.                                                                         |

### Visual baselines updated on purpose

The Angular baselines in `e2e/snapshots` were kept except where React is intentionally different or
the Angular capture was broken. Those images were regenerated from React:

- Sub-pixel position of floating content (dropdown, popover, breadcrumb menus: 1 px crop differences).
- `checkbox-04` (indeterminate icon now shown), `checkbox-05` (disabled label dimmed), `select-06`
  (error state visible), `select-26` (trigger shows the item label), `slider-04`, `calendar-19`.
- Toasts `notification-27..33` (Angular captures were blank or caught the loading state), `tabs-16`
  (Radix closes a tooltip on press), `radio-05/16/17` checked states, `avatar-20`, `badge-07`,
  `button-16`, `popover-09` (stale or 1 px).
- `dropdown-16` open: Radix limits the menu to the available height and scrolls it.
- Dialogs 18 to 21, 29 and 34: images use `object-cover` (NgOptimizedImage `fill` stretched them),
  and labels keep `leading-none` (Angular merged label classes differently inside client-only overlays).
- Accordion 19, 20 and 22 expanded states: Radix unmounts closed content, so nested items open in a
  different order during the test.
- The color picker open/changed/invalid test runs at 1280x1100 so the 530 px picker fits below its trigger.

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
