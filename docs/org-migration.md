# Moving the design system into the `startsiden` organisation

Draft, last updated 2026-12-08. Not started; nothing here has been done yet.

The goal is to make the Fa Design System usable across the organisation's repositories. That takes three things: moving two repos (`fa-icons` and `fa-design-system`) into `startsiden`, setting up protection and hosting there, and pointing the organisation's documentation (`startsiden/hegnar-docs`) at the system. This document covers how to do it, what is required first, and where it conflicts with what the organisation has today.

Everything about the organisation was read with member access on 2026-12-02 and 2026-12-03. What could not be read is listed under [Not checked](#not-checked).

## 1. What moves, and how

Two repos move, `fa-icons` first and then `fa-design-system`, because the design system installs the icons from a git tag (`github:m-kolovrat/fa-icons#v0.2.0`). Both are public today. Organisation members are allowed to create repos, so no owner is needed for the move itself.

There are two ways to move a repo:

|                         | Transfer the existing repo                                      | Push to a fresh repo                                           |
| ----------------------- | --------------------------------------------------------------- | -------------------------------------------------------------- |
| How                     | Settings → Transfer ownership                                   | Create an empty repo in `startsiden`, push `main` and the tags |
| Pull requests, releases | Kept                                                            | Stay in the old repo only (45 merged pull requests)            |
| Old install URLs        | GitHub redirects them, so `github:m-kolovrat/...` keeps working | No redirect; the old repo must stay up for old tags to install |
| Old repo                | Gone from the personal account                                  | Archived, with a note pointing to the new one                  |
| Repo settings           | Carried over                                                    | Set up from scratch                                            |

Either works. Transfer is less work and keeps the pull request history; a fresh repo leaves the original untouched as a fallback.

## 2. Decisions needed before starting

| Decision          | Options                                                             | Note                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Transfer or fresh | See §1                                                              | Decide per repo; the two don't have to match.                                                                                          |
| Visibility        | Private (like every `startsiden` repo checked) or public (as today) | Private adds credentials to every install; see §3.                                                                                     |
| Repo names        | `startsiden/fa-design-system` and `startsiden/fa-icons`, or renamed | A rename also changes the package import path (`fa-design-system/components/...`), which is public API. Keeping the names avoids that. |
| Who gets access   | Which teams, at which level                                         | The creator becomes admin. Teams seen on the account: `hegnar`, `profico`.                                                             |
| Branch protection | Which checks and reviews `main` requires, and who may bypass        | See §5. A new repo starts with none.                                                                                                   |
| Storybook hosting | Vercel, or a `finansavisen.no` host on the organisation's AWS       | See §7. Both need someone outside this repo.                                                                                           |
| `hegnar-docs`     | Replace its design-system standard with a pointer to this system    | See §9. Needs the doc owner's agreement.                                                                                               |

## 3. Requirements

What has to be in place, grouped by who can do it.

**In this repo (no one else needed)**

- Open work is merged, so only `main` and the tags move (`chore/size-variant-cleanup` was in progress when this was written).
- Every reference to the old location is changed in one commit:
    - `package.json`: the `fa-icons` dependency, `repository.url`, `bugs.url`; then `npm install --legacy-peer-deps` to refresh `package-lock.json`
    - `components/internal/skill-doc.ts` and `skill-doc.test.ts`: the base URL of the Storybook Docs links
    - `README.md`, `docs/releasing.md`, `docs/icons.md`, `skills/fa-design-system/references/changing-a-component.md`
- `npm test`, `npm run build` and `npm run build-storybook` pass after that change.
- A new release is tagged from the new location, so there is a version whose own `package.json` points at the new icons path.

**As admin of the new repos (the person who creates or transfers them)**

- Team access is granted.
- Branch protection and the tag rule from §5 are set.
- The CI and Release workflows run (Actions enabled for the repo, runner allowed, workflows may write `contents` so Release can create releases; see §10).

**From an organisation owner**

- Confirmation of the settings that could not be read: Actions policy, security defaults, any organisation-wide rulesets.
- If Vercel is used: installing the Vercel GitHub app on `startsiden` with access to the new repo.

**From the infrastructure owners (only for a `finansavisen.no` Storybook)**

- A new service and hostname in `terraform-hegnar-fa-services`, and the AWS roles the deploy workflow uses.

**From the owner of `hegnar-docs`**

- Agreement to replace `design-system/DESIGN-SYSTEM.md`, and to the decisions in §9.

**If the repos go private**

- Every app's CI, and the Storybook build, needs GitHub credentials to install both packages from a git tag.
- The Storybook Docs links to the skill pages on GitHub only open for people with repo access.
- The alternative is publishing to GitHub Packages, which is what `hegnar-components` does. That changes how releases work (`docs/releasing.md`, the `prepare` build on install) and is a separate piece of work.

## 4. Steps

### 4.1 `fa-icons`

1. Transfer `m-kolovrat/fa-icons`, or create `startsiden/fa-icons` (empty, no README) and push `main` and the tags `v0.1.0`, `v0.2.0`.
2. If a fresh repo was used, archive the old one with a README line pointing to the new repo.

### 4.2 `fa-design-system`

1. Merge open work.
2. Make the reference changes from §3 and run the checks.
3. Transfer `m-kolovrat/fa-design-system`, or create `startsiden/fa-design-system` (empty) and push `main` and the tags.
4. Tag a new patch release.
5. Set up team access, branch protection and the tag rule (§5).
6. Set up Storybook hosting (§7).
7. If a fresh repo was used, archive the old one with a README line pointing to the new repo.

### 4.3 `fa_ds_playground`

The only app that installs the library. It is not a git repo, so this is a local change:

1. In `package.json`, change `"fa-design-system": "github:m-kolovrat/fa-design-system#v0.4.0"` to the new path and the new tag.
2. `npm install`, which also pulls `fa-icons` from its new location.
3. Re-run `npx fa-design-system setup` to refresh the skill link and the `AGENTS.md` block.

If the repos go private, the install uses the machine's SSH key (the lockfile resolves over `git+ssh`), which works as long as that key has access to `startsiden`.

### 4.4 `hegnar-docs`

After the move, as its own pull request: rewrite `design-system/DESIGN-SYSTEM.md` as described in §9.

## 5. Safety nets

### What the organisation has

| Area                                     | What was found                                                                                                                                                                             |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Organisation-wide branch rules           | None apply to the default branch of `hegnar-web`, `hegnar-components`, `hegnar-zephr-components` or `hegnar-docs`. Protection is set per repo.                                             |
| New repos                                | Start unprotected. `hegnar-docs` is an example: `main` is unprotected and its "Protect main" ruleset is disabled.                                                                          |
| Per-repo protection on the product repos | Required status checks on the default branch (`hegnar-components`: `vitest`, `check`; `hegnar-web`: `biome`, `prettier`, `typecheck`, `vitest`), enforced for non-admins only.             |
| Reviews                                  | Recent merged pull requests on those repos show a review requirement, and several were merged without an approval, so admins can bypass it. Inferred from PR data, not read from settings. |
| CODEOWNERS                               | None in the four repos checked.                                                                                                                                                            |
| Tags and releases                        | No tag rules found. Anyone with write access can push a tag.                                                                                                                               |
| Repo creation, deletion, visibility      | Members can create, delete and change visibility of repos.                                                                                                                                 |

The organisation does not add safety nets on its own. Whatever protects the design system has to be set up on the new repo.

### What to set up on the new repo

The requirement is a mandatory review on every merge, with named people who may merge without one. GitHub supports that in two forms, and the repo admin can set up either without an organisation owner:

| Form                      | Who can be exempted                              | Note                                                                                                                                                       |
| ------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ruleset on `main`         | Teams and repository roles, not individual users | Naming individuals means a small team (for example `fa-design-system-maintainers`) on the bypass list. Bypass can be "always" or "for pull requests only". |
| Classic branch protection | Individual users, teams or apps                  | "Allow specified actors to bypass required pull requests".                                                                                                 |

Repo admins can change the rules themselves, so the real limit on who can skip review is who has admin on the repo.

Suggested setup:

- Require a pull request with one approving review on `main`, with the bypass list above.
- Require the `test` job from `.github/workflows/ci.yml` (it runs `npm test`, the package build and the Storybook build).
- Add a tag rule so only maintainers can create `v*` tags, since a tag is a release.

## 6. How releasing changes

Today a release is: `npm test`, `npm run build`, `npm version minor`, `git push --follow-tags`, straight to `main`. The pushed tag runs `.github/workflows/release.yml`, which creates a GitHub Release with generated notes (added 2026-12-08). `main` is unprotected and there are no rulesets.

After the move, nothing changes unless protection is added. With the setup from §5:

| Step             | Today                                    | With required checks and reviews on `main`                                           |
| ---------------- | ---------------------------------------- | ------------------------------------------------------------------------------------ |
| Landing a change | Pull request, self-merged                | Pull request, CI must pass, a second person approves (or a bypass)                   |
| Version bump     | `npm version` commits to `main` directly | The bump commit goes through a pull request, or someone on the bypass list pushes it |
| Tag              | Pushed with the bump                     | Pushed after the bump merges, by a maintainer                                        |
| Who can release  | Repo owner                               | Whoever the tag rule allows                                                          |

The Release workflow needs nothing from the organisation beyond Actions being allowed: it moves with the repo (a transfer also keeps the Releases already created; a fresh repo starts without them, see §1) and keeps working with protection on `main`, since it runs on the tag, not on a push to `main`.

Optional later step: move the version bump and tag into a workflow triggered by hand, the way `hegnar-components` publishes on a GitHub release, so a release never needs a direct push to `main`.

## 7. Storybook hosting

Storybook deploys today from a personal Vercel project connected to the personal repo; its URL is in `README.md`.

|                       | Vercel                                                   | `finansavisen.no` host on AWS                                     |
| --------------------- | -------------------------------------------------------- | ----------------------------------------------------------------- |
| Setup                 | An owner installs the Vercel app; reconnect the project  | Dockerfile, deploy workflow, Terraform change by the infra owners |
| Deploys               | Automatic on every push, with a preview per pull request | Manual workflow run, as `hegnar-components` does it               |
| Fits the organisation | A new, separate service                                  | Same pattern as the existing Storybook                            |

- **Vercel in the organisation.** No sign of it: no deployments or commits by the Vercel bot on any repo checked, including the two with Vercel traces (`hegnar-journalist-boost`, `vinify-website`). The list of installed apps is owner-only, so an owner should confirm.
- **The AWS precedent.** `hegnar-components` serves its Storybook at `dev-storybook-hc.finansavisen.no`. A manually triggered workflow (`storybook-update-dev.yaml`) builds a Docker image, pushes it to the organisation's registry and deploys it as an ECS service on the dev cluster, through shared workflows in `startsiden/hegnar-reusable-workflows`. The service and hostname are defined in `terraform-hegnar-fa-services` (`applications/svc-hc-storybook.tf`).
- **What the AWS route needs here.** A Dockerfile serving `storybook-static`, a copy of that workflow, and a new Terraform service with its own hostname.

## 8. Using the system in other Hegnar repositories

The package is built to be installed in apps, but the fit depends on each repo's stack:

| Repo                                              | Stack found                              | Fit                                                                  |
| ------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| `hegnar-zephr-components`                         | React 19.2, Tailwind 4.3                 | Fits; open points are Preact and its `zp:` class prefix (below)      |
| `hegnar-web`                                      | React 19.3, Tailwind 3.4                 | Blocked until it moves to Tailwind 4; the library requires `^4.3`    |
| `hegnar-forum-web`                                | Next 16, MUI, Emotion, Sass, no Tailwind | Needs Tailwind 4 added alongside MUI, or a migration                 |
| `hegnar-components`                               | React 19.3, shipped as web components    | Overlaps with this library; needs a decision on which owns shared UI |
| Nunjucks "lean" pages, PHP apps, Vimond's TV site | No React                                 | Can't use the components; at most the token CSS                      |

Two terms from the organisation's docs that matter here:

- **Podlet.** A piece of a page (header, footer, login modal, paywall) that one server renders and other sites fetch as ready-made HTML plus its CSS and JS. It comes from the Podium library. `hegnar-zephr-components` serves them and `hegnar-web` slots them into its pages (`patterns/PODLET-COMPOSITION.md`).
- **Preact.** A much smaller library with the same API as React. The podlets proposal (`proposals/HEGNAR-PODLETS.md`) keeps components written as React code and swaps in Preact at build time, to cut what readers download.

## 9. Conflicts with `hegnar-docs`

### Pointing `hegnar-docs` at this system

`hegnar-docs` has one design-system doc, `design-system/DESIGN-SYSTEM.md` ("Hegnar Design System"): a written, technology-agnostic spec that the `/doc-orient` skill sends agents to on every UI task. Pointing it at this system fits how that repo is organised: its rule is that detailed, code-specific docs live next to the code and the central doc is the overview. The change:

- **Keep the file path.** `/doc-orient` hardcodes `design-system/DESIGN-SYSTEM.md`.
- **Keep the required shape.** `/doc-validate` checks the frontmatter and the template sections (provenance, rules, tokens, foundations, components, checklist); each section stays but summarises and links.
- **Flip the source-of-truth line** from Figma "Fa Kit" to code, and name the "Fa Design System" Figma file.
- **Drop "technology-agnostic"** and add a section for repos that can't install the library (§8).
- **Check the inbound link** from `features/FOOTER.md`, which cites the doc for the brand axis; that still holds.

### The rest of `hegnar-docs`

Searched: features, patterns, building blocks and proposals. Three conflicts, one since resolved:

- **Number format.** `patterns/TRANSLATIONS.md` pins all number and date formatting to `nb-NO` and calls other locale tags a hack. `utils/format-number.ts` uses `de-DE` on purpose, to get a dot between thousands. One of the two has to change, or the pattern needs a stated exception.
- **UI copy.** The same pattern requires every user-facing string in one per-repo `NorwegianText` store, with no English shown to readers. This library's components have not been audited for built-in labels.
- **Header and footer ownership.** Resolved on 2026-12-08: `SiteHeader` and `SiteFooter` were removed from this library, so the header and footer are built only in the frontend app, as `features/HEADER.md` and `FOOTER.md` already say.

The rest (Zephr, Redis, Varnish, tracking, ads, the Sesamy migration) is backend or infrastructure and has no bearing on the design system.

## 10. Risks

**The move**

- **Old tags.** `v0.1.1` to `v0.4.0` reference `m-kolovrat/fa-icons` inside their `package.json`. With a transfer, GitHub's redirect keeps them installing. With a fresh repo, they install only while the old icons repo exists and stays public.
- **Private repos.** Installs that work today without credentials start failing in CI and in the Storybook build until credentials are added.
- **CI runners.** `hegnar-components` runs on `blacksmith-*` runners; `ci.yml` here uses `ubuntu-latest`. Whether the organisation allows GitHub-hosted runners is part of the Actions policy that could not be read.
- **Storybook URL.** The URL in `README.md` belongs to a personal Vercel project. It changes with either hosting option, and the Storybook is offline in between if the old project is disconnected first.
- **Release flow.** With protection on `main`, `npm version` followed by a direct push stops working for anyone not on the bypass list.

**Adoption**

- **Preact.** The podlets proposal notes that parts built on Radix already freeze the page on Preact. This library is built on React Aria Components, which has not been tested on Preact.
- **Tailwind prefix.** The podlets use `zp:`-prefixed utilities and scoped base styles to isolate their CSS. This library ships unprefixed classes.
- **Global CSS.** `styles/index.css` sets tokens and base styles globally. In a repo with its own styles (`hegnar-web`'s Tailwind 3 theme, `hegnar-forum-web`'s MUI theme) the two can collide; none of these combinations has been tested.
- **Two shared libraries.** `@startsiden/hegnar-components` and `hegnar-zephr-components` overlap with this library. Without a decision on ownership, the organisation ends up with three sources of shared UI.
- **Two agent rule sets.** `npx fa-design-system setup` writes this system's rules into an app's `AGENTS.md`, while `/doc-orient` hands the same agent the hegnar doc. Until §9 is done, agents get contradicting instructions.
- **Palette change.** Adopting this system changes greys, reds and greens against the hegnar doc's values. How much of that palette is in use in product code was not checked.

## Not checked

- Organisation-level settings: rulesets, Actions policy, installed GitHub apps, secret scanning and Dependabot defaults, the 2FA requirement. All need an owner.
- Whether reviews are required on the product repos; inferred from pull request data only.
- Whether `dev-storybook-hc.finansavisen.no` is reachable publicly or only inside a network.
- The product repos' code, beyond each `package.json`.
- The Sesamy migration project files in `hegnar-docs`, read only in part.
- This library on Preact, with a Tailwind prefix, or next to another repo's global styles.
- This library's components for built-in English or hard-coded labels.
