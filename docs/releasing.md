# Releasing the package

Apps don't install the library from GitHub. Every release attaches the built package to its GitHub Release
(`fa-design-system-X.Y.Z.tgz`, no scripts, nothing to build), and apps keep that file in their own repo (`vendor/`),
depending on it as `"fa-design-system": "file:vendor/fa-design-system-X.Y.Z.tgz"`. Building an app therefore never needs
access to this repo, which can be private. The app templates pick up new releases by themselves. `fa-icons` is a peer
dependency of the released package: apps keep its released `.tgz` in `vendor/` too. `dist/` is built by
`scripts/build-package.mjs` (`tsc` with `tsconfig.build.json`, one file per source file so every `"use client"`
survives, then `tsc-alias` turns `@/` imports into relative ones) and is not committed.

- **What ships** is set by `files` and `exports` in `package.json`: the built components, their
  source (for ejecting), `styles/` (apps import `fa-design-system/styles/index.css`), the skill and
  the docs it refers to. Stories, demos and `components/internal` don't ship.
- **Tokens for other stacks** ship as `styles/tokens.css` (plain custom properties, `:root` and
  `.dark-mode`) and `styles/tokens.json`, through the same `styles` entry in `files` and the
  `./styles/*` export. They are generated from `styles/theme.css` by `npm run tokens:build` and
  committed, so a frontend that can't install the package can copy them from a tag; `npm test`
  fails when they are out of date. Their token names are public API like import paths are.
- **Import paths are public API.** An app imports `fa-design-system/components/<path>`, the same
  path as `@/components/<path>` here. A folder with an `index.tsx` needs its own `exports` entry.
- **Release: every merge to `main` is a release.** `.github/workflows/release.yml` runs the checks, takes the next
  minor version after the latest tag (below 1.0 a minor may break; from 1.0 on this changes), builds the package, tags
  the merged commit `vX.Y.Z` and creates a GitHub Release with the package attached and notes from the pull requests
  merged since the previous tag. Nothing to run by hand, and no version to bump in `package.json` (the version on `main`
  isn't used). Merge several changes in one pull request when they belong in one release.
- **Breaking changes:** write in the pull request what apps must change (a removed component, a renamed prop); it ends
  up in the Release notes, and edit them on GitHub afterwards if needed.
- **Tagging:** the "Protect release tags" ruleset lets only admins and deploy keys create `v*` tags; the workflow pushes
  the tag with the `RELEASE_DEPLOY_KEY` deploy key (a repo secret). A tag made by hand makes no Release and no package,
  so apps never see it.
- `styles/index.css` holds everything the components need except `@import "tailwindcss"`;
  `styles/globals.css` adds that for Storybook. Put new global CSS in `index.css`.
- `npx fa-design-system setup` (`scripts/setup.mjs`) links the skill into an app's
  `.claude/skills/`, writes the `AGENTS.md` block (rules plus a component index built from the
  skill's index) and imports it from `CLAUDE.md`. Apps re-run it after updating.
