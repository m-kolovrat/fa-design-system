# Replicating a component in another stack

For a frontend that can't install the package (anything that isn't React 19 with Tailwind CSS 4:
Tailwind 3, Sass, MUI, Astro, plain CSS). It takes the system's tokens as they are and rebuilds a
component from its **contract**. A frontend that can install the package uses the components and
doesn't need this page.

So far only [Button](components/button.md#contract) has a contract. For any other component, ask
the design system owner before rebuilding it.

## 1. Take the tokens

Two generated files hold every token of `styles/theme.css`. Take them from a release tag of
`startsiden/fa-design-system` and never edit them or copy single values out of them by hand.

| File                 | Use it when                                                                                                                                                                              |
| :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `styles/tokens.css`  | The stack can read CSS custom properties. Load it once, before the frontend's own styles. Light values are on `:root`; dark values apply inside any element with the `.dark-mode` class. |
| `styles/tokens.json` | It can't, or values are needed at build time (Sass variables, a MUI theme, a Tailwind 3 config). Each token has a literal `light` and `dark` value; colors are hex.                      |

- **Names** are the custom properties: `--color-bg-brand-solid`, `--radius-md`, `--text-sm`. Keep
  them when you turn them into another format (`$color-bg-brand-solid`), so a name found in a
  contract can be searched for in the frontend.
- **From a Tailwind class to a token.** The rest of this skill names tokens by their Tailwind class.
  The custom property is `--color-` plus the name, where a border, ring or outline color is a
  `border` token and `fg` tokens keep their name behind any prefix:

    | Class in the skill                                  | Custom property                       |
    | :-------------------------------------------------- | :------------------------------------ |
    | `bg-primary`                                        | `--color-bg-primary`                  |
    | `text-primary`                                      | `--color-text-primary`                |
    | `border-primary`, `ring-primary`, `outline-primary` | `--color-border-primary`              |
    | `text-fg-quaternary`, `bg-fg-quaternary`            | `--color-fg-quaternary`               |
    | `outline-focus-ring`                                | `--color-focus-ring`                  |
    | `rounded-md`                                        | `--radius-md`                         |
    | `text-sm` (a size, not a color)                     | `--text-sm`, `--text-sm--line-height` |

- **Use semantic tokens** (`--color-text-primary`), not ramp steps (`--color-gray-900`): a semantic
  token is bound to the right step in each mode. A contract names the right one for every part.
- **Spacing** has no named steps: it is multiples of `--spacing` (4px). Contracts give pixels.
- **Font:** `--font-body` expects Inter. Load the font in the frontend under the family name
  `Inter`.
- **Updating:** replace both files with the ones from the new tag. Nothing else in the frontend
  should hold a token value.

## 2. Read a contract

A component's page has a `## Contract` section with four parts, always in this order:

- **Parts:** the elements the component is made of and their order.
- **Sizes:** per size, the measurements in pixels, with the token or the multiple of `--spacing`
  behind each.
- **States:** for each color, the token of every part in every state. "none" means the part isn't
  drawn; "–" that it doesn't occur in that state.
- **Behaviour:** the element and role, keyboard use, and what a screen reader is told.

Rules for a replica:

- Build what the contract says, in the frontend's own way (a class, a mixin, a styled component).
  Every color, size and radius comes from a token; a value the contract gives only in pixels (a
  padding, an underline offset) is written as that value.
- The page's **Use when**, **Use something else when** and **Rules** sections apply to a replica as
  they do to the component.
- Build only the sizes and colors the frontend uses, and never one the contract doesn't have. A
  missing variant is reported to the design system owner, not invented.
- Behaviour is part of the contract: a replica that looks right but can't be reached by keyboard,
  or has no focus ring, isn't done.
- Where the frontend can't follow the contract (its framework decides the markup, a state is
  missing), build the closest thing and write the difference down as a deviation.

## 3. Keep a record

Each frontend keeps one file that lists its replicas (suggested: `fa-replicas.md` among that
repo's own docs), so an update of the design system can be checked against them. One entry per
component:

```md
## Button

- **Component:** Button (`skills/fa-design-system/references/components/button.md`, Contract)
- **Source version:** fa-design-system v0.5.0
- **Tokens:** `styles/tokens.css` from the same tag, at `src/styles/fa-tokens.css`
- **Replica:** `src/components/Button.astro`
- **Built:** colors `primary`, `secondary`, `link-color`; sizes `sm`, `md`
- **Deviations:**
    - No loading state: no form here submits in the page.
    - Hover uses `:hover`, also on touch devices (no pressed state).
- **Last checked:** 2026-12-09
```

- **Source version** is the tag the contract was read at. When the frontend moves to a newer tag,
  compare the component's Contract section between the two tags, update the replica, and change the
  version and the date.
- **Deviations** lists every place the replica differs from the contract, with the reason. "None"
  when there are none. A deviation that several frontends share is a sign the component needs a
  variant: tell the design system owner.
