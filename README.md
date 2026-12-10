# Fa Design System

React components for the Fa Design System, built with React 19, Tailwind CSS v4.3, TypeScript and React Aria.
The code is kept in sync with the [Fa Design System Figma file](https://www.figma.com/design/ycDcr4jjOWyIneuxyL1xAd/Fa-Design-System).

[Figma](https://www.figma.com/design/ycDcr4jjOWyIneuxyL1xAd/Fa-Design-System) • [Icons, flags and logos (`fa-icons`)](https://github.com/startsiden/fa-icons)

## Using it in an app

Every release attaches the built package to its [GitHub Release](https://github.com/startsiden/fa-design-system/releases).
Apps keep it, and the matching `fa-icons` package, in their own repo and install from the file, so building an app
never needs access to this repo (React 19 and Tailwind CSS v4.3 are peer dependencies):

```bash
mkdir -p vendor
gh release download vX.Y.Z -R startsiden/fa-design-system -p '*.tgz' -D vendor
gh release download vA.B.C -R startsiden/fa-icons -p '*.tgz' -D vendor
npm install ./vendor/fa-design-system-X.Y.Z.tgz ./vendor/fa-icons-A.B.C.tgz
```

The FA app templates already include both and pick up new releases by themselves.

Import the styles in the app's main stylesheet, right after Tailwind. They bring the tokens,
typography, plugins and the `dark` variant, and point Tailwind at the components:

```css
@import "tailwindcss";
@import "fa-design-system/styles/index.css";
```

Import components by their path in this repo, with `fa-design-system/` instead of `@/`:

```tsx
import { Button } from "fa-design-system/components/base/buttons/button";
```

Dark mode is the `.dark-mode` class on `<html>`.

### Coding agents

```bash
npx fa-design-system setup
```

This links the `fa-design-system` skill (usage rules, tokens, layout, a page per component) into
`.claude/skills/`, writes the core rules and a component index into the app's `AGENTS.md`, and adds
`@AGENTS.md` to `CLAUDE.md` so Claude Code reads it. The skill comes from the installed version, so
it always matches the components. Run setup again after updating the package to refresh the index. When a component doesn't fit, the skill's
"Changing a component" section lists the options, from props to ejecting a single component.

## Working on the library

```bash
npm install
npm run storybook   # http://localhost:6006
npm test            # type-check, lint, prettier, token parity, skill drift and unit tests
npm run build       # the package in dist/ (also runs on install)
```

## Documentation

- [`CLAUDE.md`](CLAUDE.md): project structure and conventions for changing the library
- [`skills/fa-design-system`](skills/fa-design-system/SKILL.md): rules for building UI with the library
- [`TOKENS.md`](TOKENS.md): how design tokens map to Figma and how to change them
- [`docs/figma-parity.md`](docs/figma-parity.md): where Figma and code differ

## License

MIT. The Fa Design System started from [Untitled UI React](https://www.untitledui.com/react), which is MIT-licensed; its copyright notice is kept in [`LICENSE`](LICENSE).
