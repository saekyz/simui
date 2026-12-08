# SimUI repository guidance

## Project

- Use `pnpm`; do not create npm or Yarn lockfiles.
- This is a React 19 application built with Vite 7 and React Router 7 in framework mode (`ssr: false` with build-time prerendering), strict TypeScript, Tailwind CSS v4, and Radix UI.
- The app was ported from Angular; read `docs/react-migration/NOTES.md` for the decisions and known deviations.
- Inspect nearby code before editing and preserve local naming, import, formatting, and registration patterns.

## React

- Write function components and hooks. Keep state local with `useState`/`useReducer`; use the zustand stores in `src/core/services/*.store.ts` for app-wide state.
- Use `react-hook-form` for forms with validation.
- Style with Tailwind utilities in `className`; compose classes with `cn()` from `@/lib/utils`.
- Use semantic theme utilities such as `bg-background`, `text-foreground`, and `border-border` instead of hardcoded theme colors.
- Keep browser-only APIs out of render. Public routes are prerendered, so guard `window`/`localStorage` access (effects, `useIsClient`, or `ClientOnly` from `@shared/components/client-only`).
- Preserve accessibility semantics, labels, keyboard behavior, and visible focus states.

## UI primitives

- `src/components/ui/` holds the Radix UI + Tailwind primitives (shadcn-style). Each primitive sets a `data-slot` attribute that examples and tests rely on; keep it.
- `src/components/sim/` holds SimUI-specific reusable components (color picker, image cropper, slider, etc.).
- Before using a primitive, check its props and exports in its source file. Do not infer APIs from memory.
- Fix application and showcase bugs in the consuming code; change a primitive only when the task is about that primitive.
- `src/styles/simui-preset.css` defines the `data-*` state variants shared by all primitives.

## SimUI structure

- Put app-wide singleton concerns, services, stores, and shell UI in `src/core/`.
- Put reusable, feature-independent constants, components, types, and utilities in `src/shared/`.
- Put route-level and domain-specific code in `src/features/{feature}/`.
- Route modules live in `src/routes/` and are registered in `src/routes.ts`; prerendered paths come from `src/prerender-paths.ts`.
- Use `@core`, `@shared`, `@features` and `@/` aliases.

### Component showcase categories

- Keep each showcase category self-contained at `src/features/component-showcase/categories/{category}/`.
- A complete category contains `{category}.page.tsx`, `{category}.registry.ts`, `{category}.thumbnail.tsx`, an `examples/` folder with its barrel, and a category `index.ts` barrel.
- Put demo-only route components, including fullscreen preview pages, in the category's local `previews/` folder; keep reusable, copyable components in `examples/`.
- Keep example component names, registry IDs, and generated `public/registry` and `public/r` output names compatible when moving or extending a category.
- Register a new category in `src/routes.ts`, `src/routes/components/`, `src/routes/route-paths.ts`, `src/routes/seo-data.ts`, `category-catalog.ts`, and `home-catalog.ts`.
- Use the `new-component-list` skill when scaffolding an entire component category, and follow a nearby category as the source of truth.

## Verification

- Format touched files with the configured Prettier setup.
- Run `pnpm typecheck` and `pnpm build` after source changes.
- Run `pnpm lint` when changes affect application code broadly or when requested.
- Visual regression tests compare against the Angular baselines in `e2e/snapshots`; run them with `pnpm e2e`.
- Do not overwrite or discard unrelated working-tree changes.

## Changelog and registry

- Do not automatically add or update changelog entries while implementing features, improvements, fixes, compatibility changes, or workflow changes.
- Only update `src/tools/registry-changelog.json` when the user explicitly runs or requests `/review-changelog`.
- Do not automatically run `pnpm codes` or otherwise regenerate registry artifacts during ordinary implementation work.
- Do not manually edit generated files under `public/registry/` or `public/r/`; `pnpm codes` owns those updates and should only run as part of an explicitly requested changelog or registry workflow.
- The registry version is the exact `radix-ui` version in `package.json`.
- When explicitly writing a changelog entry, give it a unique date-prefixed ID, its calendar date, the registry version, and one of `feature`, `improvement`, `fix`, or `breaking`.
- Write requested entries for SimUI users: explain what changed and why it matters. Do not include routine refactors, tests, formatting, or other internal-only work.
- Keep requested entries ordered newest date first. Multiple entries may share a date and registry version.
