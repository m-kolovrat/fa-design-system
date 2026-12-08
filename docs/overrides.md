# Style overrides

Every place where a library component is restyled for one context instead of using its own
variants. Content overrides (text, icon swaps, hiding a layer) are normal component use and
are not listed here.

**Last verified:** 2026-12-08 (site header overrides removed with the header).

## Rules

- **Contain it.** An override lives in one place on each side: a `_` sub-component in Figma
  that wraps the library component, and one config or wrapper in code. Never repeat it on
  instances.
- **Use tokens.** Bind Figma overrides to variables and use token classes in code. No raw hex.
- **Cover the states.** If the component has hover, focus or filled states, the override covers
  them too (in Figma as variants of the `_` sub-component, in code with state variants such as
  `hover:` or `data-focus-within:`).
- **Promote on the second use.** When a second, unrelated place needs the same restyle, it stops
  being an override: design a variant of the library component in Figma, add it as a prop in
  code, and remove the row here.
- **Record it.** Add a row below in the same change that introduces the override, and point the
  Figma component description and the code comment at this file.

`docs/figma-parity.md` is for places where Figma and code disagree. An override that exists the
same way on both sides is not a parity gap, so it goes here instead.

## Register

No overrides at the moment. The last two (the header search field and the brand "Logg inn"
button) left with the site header on 2026-12-08, when it moved to the frontend app repo.
