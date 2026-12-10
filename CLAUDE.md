## Project Overview

The **Fa Design System**: the component library for Finansavisen, Kapital and Motor, kept in sync
with the Figma file "Fa Design System". React 19 with TypeScript, Tailwind CSS v4.3, and React Aria
Components for accessibility and behavior.

## Two kinds of work

- **Changing the library** (a component's code, tokens, icons, Storybook setup): follow this file.
- **Building UI with the library** (demos, stories, patterns, pages, and any app that uses these
  components): load the **`fa-design-system` skill** in `skills/fa-design-system/`. It holds the
  usage rules, the token reference and a page per component. When you change a
  component's props, sizes or colors, update its page in `skills/fa-design-system/references/components/`
  in the same change, and its row in `references/figma-map.md` when the change affects Figma
  variants. A page with a `## Contract` section (the spec other stacks rebuild the component from,
  see `references/replicating.md`; so far only `button.md`) also needs that section updated when
  the component's measurements, tokens, states or keyboard behaviour change.

Rules for using components, tokens and icons live in the skill only; this file doesn't repeat them.

## Development Commands

A component library viewed through Storybook and installed in apps from the package each release attaches (see docs/releasing.md). There is no app
dev server. Use **npm** (`package-lock.json`).

```bash
npm install                      # first time only
npm run storybook                # Storybook at http://localhost:6006
npm test                         # type-check + lint + prettier + token parity + token formats + skill drift + unit tests (run before every commit)
npm run lint                     # eslint --fix on components/
npm run prettier                 # prettier --write on the repo
npm run tokens:check             # styles/theme.css vs tokens/figma-tokens.json (see TOKENS.md)
npm run tokens:build             # rewrite styles/tokens.css and styles/tokens.json from styles/theme.css (commit the result)
npm run tokens:formats           # fails when those two files are out of date with theme.css (part of npm test)
npm run skill:check              # the skill vs the source: import paths, links, index, props tables, no demo pointers
npm run unit                     # vitest on the *.test.ts files (pure functions and the guard scripts)
npm run layout:check             # every story at 375 and 1440 px: nothing wider than the viewport (needs Playwright, see the script)
npm run build-storybook          # static Storybook in ./storybook-static
npm run build                    # the installable package in ./dist (releases ship it built; see docs/releasing.md)
npm run sandbox                  # sandbox Storybook at http://localhost:6008 (pages and experiment runs)
npm run sandbox:check            # type-check + prettier + the fa-design-system eslint preset on sandbox/pages (not part of npm test)
```

**Restart Storybook after adding a new component file.** Tailwind doesn't pick up classes from
files created while Storybook is running, so a new component renders unstyled until restarted.

Releasing, what ships and why import paths are public API: [`docs/releasing.md`](docs/releasing.md).

**Guards.** `skill:check` fails `npm test` when a skill page names a prop, path or file that doesn't
exist, so a component change that forgets its page is caught. It also checks every `## Contract`
section: its four subsections, and that each token it names is in `styles/tokens.json`. It can't
tell whether a contract's values still match the component; that is a review step. `eslint/index.mjs` is the skill's
global rules as ESLint core rules, shipped as `fa-design-system/eslint` for apps and run on
`sandbox/pages` by `sandbox:check`; it isn't run on `components/`, where the library legitimately
uses raw elements and primitives. `layout:check` is the overflow probe (run it against a running
Storybook before a release).

**The sandbox** (`sandbox/`) is for building pages with the library and running experiments. Nothing
in the library imports it, it isn't shipped, and `npm test` skips it. Sandbox pages import by package
path (`fa-design-system/components/...`), so they follow the skill, not this file. How to build a page
there: [`sandbox/README.md`](sandbox/README.md). Never copy sandbox code into `components/`.

## Project Structure

There is no `src/` folder. The `@/` import alias maps to the repo root.

```
components/
├── base/              # Building blocks: buttons, inputs, select, checkbox, radio, toggle, badges, avatar, tags, tooltip…
├── application/       # Composed patterns: alerts, notifications, modals, pagination, table, tabs, date-picker, navigation…
├── foundations/       # Featured icon, payment and social icons, logo, rating stars, dot icon
├── shared-assets/     # Illustrations, background patterns, QR code, iPhone mockup, section divider
└── internal/          # Storybook-only helpers (decorators); not part of the library
hooks/                 # use-breakpoint, use-clipboard, use-resize-observer, use-active-item
styles/                # index.css (shipped), globals.css (Storybook), theme.css (tokens), typography.css,
                       # tokens.css + tokens.json (generated from theme.css for other stacks; never edit)
tokens/                # figma-tokens.json: the committed Figma variable extract
scripts/               # check-token-parity, build-tokens, build-package, setup
utils/                 # cx.ts (cx, sortCx), is-react-component.ts, countries, timezones
public/images/         # Storybook-only assets (placeholder avatars); not shipped
docs/                  # figma-parity, overrides, icons, releasing, storybook-docs
skills/                # the fa-design-system skill (ships with the package)
sandbox/               # pages built from prompts and experiment runs; own Storybook, not shipped
```

Each component lives in its own kebab-case folder:

```
components/<category>/<component-name>/
├── <component-name>.tsx         # The component (exported)
├── <component-name>.demo.tsx    # Example usages (optional; stories import from here)
└── <component-name>.story.tsx   # Storybook stories (Storybook loads components/**/*.story.tsx)
```

Stories link to their Figma frame through a `design` parameter holding Figma node ids:
`Table01DividerLine.parameters = { design: { desktop: "1227-110480", mobile: "1227-110588" } };`

Dark mode is the `.dark-mode` class (Storybook's theme switcher toggles it); semantic tokens switch
on their own.

## Code conventions

- **Kebab-case file names** for every file (`date-picker.tsx`, not `DatePicker.tsx`).
- **Unit tests** sit next to their source as `<name>.test.ts` and run with Vitest in a Node
  environment, so they suit pure functions (`utils/format-number.ts`, `components/internal/skill-doc.ts`)
  and scripts. Rendering is checked in Storybook, not in tests. Test files don't ship.
- **`Aria*` prefix** on every import from `react-aria-components`, so library components and the
  primitives they wrap stay apart: `import { Button as AriaButton } from "react-aria-components";`
- **Props** extend the React Aria props of the wrapped element and add `size`, `color` and icon
  props (`iconLeading`, `iconTrailing`). Add only the sizes and colors the Figma component has.
- **Styles** go in one `sortCx` object per component, with `common`, `sizes` and `colors` keys
  (see `components/base/buttons/button.tsx`). Combine classes with `cx()` (tailwind-merge).
- **Compound components** attach their parts as statics (`Select.Item`, `Select.ComboBox`); state
  shared between parts goes through a context (`SelectContext`).
- No app-level providers; theming is the `.dark-mode` class.

## Styling the library

The usage rules (semantic tokens only, no palette colors or hex, `fa-icons` only) are in the
skill's rules and `references/tokens.md`. What's specific to building components:

### Tokens

A component may use a primitive ramp step (`brand-700`) only when its Figma component is bound to
that primitive. Color, radius, spacing and type tokens are kept in sync
with Figma: `styles/theme.css` is what the system uses, `tokens/figma-tokens.json` is the Figma
snapshot it's checked against. Don't change a token on one side only: design the change in Figma
if it needs exploring, then land it in `theme.css` and the snapshot in one commit, run
`npm run tokens:build` (it rewrites `styles/tokens.css` and `styles/tokens.json`, the same tokens
for stacks without Tailwind v4) and `npm run tokens:check`. A mismatch is reported, never taken silently from either side. `TOKENS.md`
explains the layers and how to read values from Figma.

### Transitions

Hover and other state changes are instant. Use bare `transition`: `--default-transition-duration` /
`--default-transition-timing-function` in `theme.css` resolve it to `0ms linear`, so retiming
every hover is a one-line change there. Don't add `duration-*` / `ease-*` at a call site to "fix" a
hover. The `--transition-duration-*` / `--ease-*` scale is for movement and overlays only (a
sliding toggle knob, a modal or popover entering). Storybook **Foundations → Motion** has the
scale and the overlay presets; `TOKENS.md` §8 says where these tokens live. For complex animation
use `motion`; for utility animations `tailwindcss-animate`.

### Disabled states

Disabled is drawn with the neutral disabled tokens from `theme.css`, the way Figma draws it; nothing
fades with `opacity-50` (decided 2026-11-27, after an audit found Figma used the tokens in every
component and code in almost none). Take the tokens from the component's Figma `State=Disabled`
variant, layer by layer, and add `cursor-not-allowed`:

- **Fields** (`Input` and its variants, `TextArea`, `Select`, `Select.ComboBox`, `MultiSelect`,
  `TagSelect`, `NativeSelect`): `bg-disabled_subtle` fill, `ring-disabled` border, `text-disabled`
  value, `fg-disabled` leading icon, no shadow. Label, hint and trailing icon are unchanged.
  `InputNumber`'s steppers keep 50% opacity, as in Figma.
- **`Checkbox`, `RadioButton`, tag checkbox:** `bg-disabled_subtle` fill and `ring-disabled` border,
  checked or not, with the check or dot in `fg-disabled_subtle`. `RadioCard` and `PinInput` digit
  boxes use the same fill and border.
- **`Toggle`:** `bg-disabled` track (on or off) and a `toggle-button-fg_disabled` knob.
- **`Button`:** text and icon `fg-disabled`; primary, secondary and destructive get the
  `bg-disabled_subtle` fill, secondary also a `border-disabled_subtle`. No disabled shadows. Text
  and icon greying is in `common.root`, fill and border in each color variant. `ButtonUtility`:
  `fg-disabled` icon; secondary keeps its `bg-primary` fill with a `border-disabled_subtle` border.
- **`Tabs.Item`:** `fg-disabled` label and icon, like a disabled `Button`; the badge is unchanged.
- **`ButtonGroup`:** `bg-disabled_subtle` fill, `text-disabled` text, `fg-disabled_subtle` icons and
  dots, border unchanged.
- **Menu items** (`Dropdown.Item`, `Select.Item`): `text-disabled` label and supporting text,
  `fg-disabled` icon.
- **`Tag` and `Slider`** have no token design in Figma yet. `Tag` follows `ButtonGroup`
  (`bg-disabled_subtle`, `text-disabled`); `Slider` greys its filled range (`fg-disabled_subtle`),
  thumb border and value. Logged in `docs/figma-parity.md`.

`text-disabled` and `text-quaternary` are the same grey, so a label that is `text-quaternary` when
enabled needs `fg-disabled` instead (as tabs do).

### Icons

Icons, flags and logos come from the `fa-icons` package; file type icons from
`@untitledui/file-icons`. Never add an SVG or icon component here. To add or change one, follow
[`docs/icons.md`](docs/icons.md) (Figma → `fa-icons` → bump the tag here).

## Source of truth and Figma parity

**Code is the source of truth.** The library, its tokens and the skill are the system for everyone
who uses it: designers, engineers and agents. Figma is where designers explore, and where a
component or a change is designed before it's built; once built, the code version is the one that
counts. When Figma and code disagree, code stands until the design owner decides otherwise, and the
difference is logged in [`docs/figma-parity.md`](docs/figma-parity.md), the ledger of every known
gap, with an owner.

- **Before working on a component**, check it there. If it's listed, point out the gap and the
  suggested action to the user before starting.
- **When Figma and code disagree** on which sizes, variants, states or components exist, report it
  and let the user decide. Don't map, delete or add variants on your own.
- **When a gap is closed or a new one is found**, update `docs/figma-parity.md` in the same change,
  including the "Last verified" date.
- **Style overrides** (restyling a library component for one context) are tracked in
  [`docs/overrides.md`](docs/overrides.md). Keep each one in a single place on each side: a `_`
  sub-component in Figma, one config or wrapper in code. When a
  second place needs the same restyle, propose a real variant instead.
- **Design and build, in either order:** a new component or variant MAY be designed in Figma first
  and built from its frame, or built in code first when that's the faster way to explore (`Num`
  was: its live highlight is behaviour only code has). Whichever side comes first, the other
  follows: a code-first component gets its Figma component, a Figma-first one gets built, or the
  gap is logged in the parity doc's §2 with an owner until it's decided. Don't leave one on either
  side unlogged.

## Adding a new component

1. Use React Aria Components as the foundation and follow the conventions above.
2. Add only the sizes and colors the Figma component has.
3. Put it in the right folder (`base/`, `application/`, …).
4. Add a `.story.tsx` (and `.demo.tsx` if useful); restart Storybook so Tailwind sees the new file.
5. Check `docs/figma-parity.md`, and update it if the component closes or opens a gap.
6. Add its page to `skills/fa-design-system/references/components/` (copy the structure of
   `button.md`), list it in the component index of `skills/fa-design-system/SKILL.md`, and add its
   Figma variants to `skills/fa-design-system/references/figma-map.md`. Attach that page to the story
   file with `parameters.skillDoc`, so Storybook's Docs page shows it, and document props with JSDoc
   rather than `argTypes` ([`docs/storybook-docs.md`](docs/storybook-docs.md)).
7. Run `npm test` and check the stories in Storybook (light, dark, mobile width) before committing.
