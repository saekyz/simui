---
name: new-component-list
description: Scaffold a complete SimUI component category with numbered React examples, barrels, registry data, a showcase page, routing, SEO metadata, a home thumbnail, and catalog registration. Use when asked to add a new component category or component list to this repository.
---

# Scaffold a SimUI component list

Collect or infer:

- `name`: a kebab-case component name, such as `tooltip`, `file-input`, or `date-picker`
- `count`: a positive integer indicating how many numbered examples to create

Ask for a missing value only when it cannot be inferred safely. Stop if the target category already exists unless the user explicitly asks to extend or replace it.

Derive:

| Form   | Rule                                             | Example for `file-input` |
| ------ | ------------------------------------------------ | ------------------------ |
| kebab  | Use as-is                                        | `file-input`             |
| Pascal | Capitalize each word and remove hyphens          | `FileInput`              |
| camel  | Lowercase the first character of Pascal          | `fileInput`              |
| Title  | Capitalize words and replace hyphens with spaces | `File Input`             |

## Inspect

Read one nearby category end to end before editing (for example `src/features/component-showcase/categories/badge/`): its examples, barrels, registry, page, thumbnail, route module, SEO entry, and catalog entries. Treat current repository code as authoritative when it differs from this skill.

## Create

Under `src/features/component-showcase/categories/{name}/`:

- `examples/{name}-01.tsx` … `examples/{name}-{count}.tsx` (two-digit numbering), each exporting a function component `{Pascal}01` … with an accessible placeholder consistent with nearby examples. Import UI primitives from `@/components/ui/*` and reusable SimUI parts from `@/components/sim/*`.
- `examples/index.ts` re-exporting every example.
- `{name}.registry.ts` exporting `{camel}Components: ComponentCardItem[]` with one entry per example (`id: '{name}-NN'`, `component`, `colNumber`, `itemStyle` as in nearby registries).
- `{name}.page.tsx` exporting `{Pascal}Page` that renders `ComponentHeader` and `PageGrid`.
- `{name}.thumbnail.tsx` exporting `{Pascal}Thumbnail` (use the `generate-thumbnail` skill).
- `index.ts` re-exporting the page, registry, and thumbnail.

## Register

Preserve the ordering scheme of each target file:

1. `src/routes/components/{name}.tsx`: route module with `meta` from `CATEGORY_SEO['{name}']` and the page as default export.
2. `src/routes.ts`: add `route('{name}', 'routes/components/{name}.tsx')` to the `components` children.
3. `src/routes/route-paths.ts`: add `{name}` to `CATEGORY_PATHS` (drives prerendering and the sitemap).
4. `src/routes/seo-data.ts`: add the `CATEGORY_SEO` entry.
5. `src/features/component-showcase/category-catalog.ts`: add the catalog entry (`path: 'components/{name}'`, `compNumber: {count}`); keep featured `isNew` entries grouped at the top.
6. `src/features/component-showcase/home-catalog.ts`: map `'components/{name}'` to `{Pascal}Thumbnail`.

## Verify

Format the touched files with Prettier, then run:

```bash
pnpm typecheck
pnpm test:structure
pnpm build
```

Confirm that every example renders at `/components/{name}`, the counts match, and no unrelated file was overwritten. Report all created and modified files, plus verification results.
