# Releasing the package

Apps install the library like `fa-icons`: `"fa-design-system": "github:startsiden/fa-design-system#vX.Y.Z"`.
Installing runs `prepare`, which builds `dist/` with `scripts/build-package.mjs` (`tsc` with
`tsconfig.build.json`, one file per source file so every `"use client"` survives, then `tsc-alias`
turns `@/` imports into relative ones). `dist/` is not committed.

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
- **Release:** run `npm test` and `npm run build`, then `npm version minor` (`patch` for fixes only), then `git push --follow-tags`. While the
  library is below 1.0, a minor version may break: a renamed or removed component, prop or export
  goes out as a minor and is called out in the Release notes. From 1.0 on, those need a `major`.
- **GitHub Release:** pushing the tag runs `.github/workflows/release.yml`, which re-runs the
  checks on the tagged commit, confirms the tag matches `package.json`'s version, and creates a
  GitHub Release with notes generated from the pull requests merged since the previous tag. Apps
  still install from the tag; the Release is the changelog. Edit its notes on GitHub afterwards to
  call out anything breaking (a removed component, a renamed prop) and what apps must change. If
  the workflow fails, the tag stays but has no Release: fix the cause and re-run the job.
- `styles/index.css` holds everything the components need except `@import "tailwindcss"`;
  `styles/globals.css` adds that for Storybook. Put new global CSS in `index.css`.
- `npx fa-design-system setup` (`scripts/setup.mjs`) links the skill into an app's
  `.claude/skills/`, writes the `AGENTS.md` block (rules plus a component index built from the
  skill's index) and imports it from `CLAUDE.md`. Apps re-run it after updating.
