# Button

Starts an action ("Lagre", "Abonner"), or links somewhere styled as an action ("Se alle").
Figma: Buttons/Button, Buttons/Button destructive (a `color` here), Buttons/Button utility,
Buttons/Button close X, Social button, Mobile app store badge.

```ts
import { Button } from "fa-design-system/components/base/buttons/button";
import { ButtonUtility } from "fa-design-system/components/base/buttons/button-utility";
import { CloseButton } from "fa-design-system/components/base/buttons/close-button";
```

## Use when

- The person triggers an action, submits a form, or opens an overlay.
- A standalone link should look like an action: `href` + `color="link-color"` or `"link-gray"`.

## Use something else when

- Icon-only action in a toolbar or row (edit, more, copy): `ButtonUtility` with a `tooltip`.
- Closing a modal, alert or panel: `CloseButton`.
- Choosing one of a few views or filters (Liste / Kort): `ButtonGroup`; chart periods: [period selector](period-selector.md).
- A command list behind a button: `Dropdown`.
- A setting that applies at once: `Toggle`.
- A link inside running text: a plain `<a>` in `prose`.

## Rules

- **button-one-primary** SHOULD One `primary` per view or section; the rest `secondary`,
  `tertiary` or a link color. Because one filled button tells the reader where to go next.
- **button-destructive** MUST Use `primary-destructive` only for the confirming action of a
  destructive flow (usually in a `PromptModal`); use `secondary-destructive` / `tertiary-destructive`
  / `link-destructive` to start one. Because a red fill on the first click makes deleting look like
  the expected path.
- **button-states-by-prop** MUST Use `isDisabled` and `isLoading`, never classes. `isLoading` makes
  the button non-interactive; add `showTextWhileLoading` when the label should stay. Because the
  disabled look uses Figma's `bg-disabled_subtle` / `fg-disabled` tokens, not `opacity-50`.
- **button-on-press** MUST Use `onPress`, not `onClick`. `Button` takes React Aria `Button` props
  (`onPress`, `type`, `form`, …), or `Link` props when `href` is set. Because `onPress` handles
  touch, keyboard and pointer alike.
- **button-close-label** SHOULD Pass `label` to `CloseButton` only when "Lukk" (the default) isn't
  specific enough ("Lukk varsel"). Because the label is its only name.
- **button-verb-label** SHOULD Say what pressing it does ("Last ned rapport", "Start abonnement"),
  capitalizing only the first word as Norwegian does. Avoid vague labels like "OK" or "Klikk her".

## Props

| Prop                   | Values                                                                                                                                                            | Default   |
| :--------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------- |
| `size`                 | `sm` (36px) · `md` · `lg`                                                                                                                                         | `sm`      |
| `color`                | `primary` · `secondary` · `tertiary` · `link-color` · `link-gray` · `primary-destructive` · `secondary-destructive` · `tertiary-destructive` · `link-destructive` | `primary` |
| `iconLeading`          | icon component or element                                                                                                                                         |           |
| `iconTrailing`         | icon component or element                                                                                                                                         |           |
| `className`            | layout only (width, margins, placement)                                                                                                                           |           |
| `isDisabled`           | boolean                                                                                                                                                           |           |
| `isLoading`            | boolean (spinner, non-interactive)                                                                                                                                |           |
| `showTextWhileLoading` | boolean                                                                                                                                                           |           |
| `href`                 | string: renders a link (React Aria `Link`)                                                                                                                        |           |
| `noTextPadding`        | boolean (drops the label's `px-0.5`; always on for link colors, `false` has no effect there)                                                                      |           |

`ButtonUtility`:

| Prop               | Values                                                              | Default     |
| :----------------- | :------------------------------------------------------------------ | :---------- |
| `size`             | `xs` (16px icon) · `sm` (20px icon)                                 | `sm`        |
| `color`            | `secondary` (bordered) · `tertiary` (no border)                     | `secondary` |
| `icon`             | icon component or element                                           |             |
| `tooltip`          | string: the tooltip, and the accessible name                        |             |
| `className`        | layout only                                                         |             |
| `tooltipPlacement` | React Aria `Placement`                                              | `top`       |
| `isDisabled`       | boolean (`fg-disabled` icon, `border-disabled_subtle` on secondary) |             |
| `href`             | string: renders a link                                              |             |

`CloseButton` (plus React Aria `Button` props such as `onPress`):

| Prop    | Values                                                                                             | Default   |
| :------ | :------------------------------------------------------------------------------------------------- | :-------- |
| `size`  | `sm` (36px) · `md` (40px) · `lg` (44px)                                                            | `sm`      |
| `theme` | `light` · `dark` (on dark or image backgrounds)                                                    | `light`   |
| `label` | string: the accessible name                                                                        | `"Lukk"`  |
| `slot`  | string or `null` (`"close"` closes a parent `Dialog` / `Modal` without a handler; `null` opts out) | `"close"` |

`SocialButton`:

| Prop        | Values                                                          | Default |
| :---------- | :-------------------------------------------------------------- | :------ |
| `social`    | `google` · `facebook` · `apple` · `twitter` (required)          |         |
| `theme`     | `brand` (service fill) · `color` (white, colored logo) · `gray` | `brand` |
| `className` | layout only                                                     |         |
| `size`      | `md` · `lg`                                                     | `lg`    |
| `children`  | the label; leave out for icon-only                              |         |
| `disabled`  | boolean (not `isDisabled`)                                      |         |
| `href`      | string: renders a link                                          |         |

App store badges (`GooglePlayButton`, `AppStoreButton`, `GalaxyStoreButton`, `AppGalleryButton`;
`GooglePlayWhiteButton` in the black set only):

| Prop         | Values                      | Default |
| :----------- | :-------------------------- | :------ |
| `size`       | `md` (40px) · `lg` (44px)   | `md`    |
| `href`       | string                      | `"#"`   |
| `aria-label` | string (default is English) |         |

## Social buttons

The "Logg inn med …" button of a login form (Google, Facebook, Apple, X).

```ts
import { SocialButton } from "fa-design-system/components/base/buttons/social-button";
```

- Stack them `w-full` in a column, or use icon-only ones in a row with an `aria-label` each.
- Disable it with `disabled`.

## App store buttons

Badges that link to the app's page in App Store, Google Play, Galaxy Store or AppGallery.

```ts
import { AppStoreButton, GooglePlayButton } from "fa-design-system/components/base/buttons/app-store-buttons";
```

Outline badges (no fill, drawn in the text color, `text-fg-primary`) come from their own file:

```ts
import { AppStoreButton as AppStoreButtonOutline } from "fa-design-system/components/base/buttons/app-store-buttons-outline";
```

- Always pass `href`, and an `aria-label` in Norwegian ("Last ned i App Store").
- Their artwork is the stores' English badge.

## Accessibility

- Focus ring is built in; don't remove it.
- Loading puts the button in React Aria's pending state (`isPending`: non-interactive, still
  focusable); announce the result elsewhere (a `notify()` toast or inline
  text) when the action finishes.
- `type="submit"` on the submit button of a form.

## Example

```tsx
<div className="flex gap-3">
    <Button color="secondary" onPress={close}>
        Avbryt
    </Button>
    <Button iconLeading={Check} isLoading={saving} showTextWhileLoading type="submit">
        Lagre endringer
    </Button>
</div>

<Button href="/bors" color="link-color" iconTrailing={ArrowRight}>
    Se alle aksjer
</Button>
```

## Contract

Everything needed to rebuild `Button` in a stack that can't install the package, without reading
the React source. It covers `Button` only (not `ButtonUtility`, `CloseButton`, `SocialButton` or
the app store badges). Token names are the custom properties in `styles/tokens.css` and
`styles/tokens.json`; how to take them, and the record a frontend keeps of its replica:
[replicating.md](../replicating.md). The rules above still apply to a replica.

Last checked against `components/base/buttons/button.tsx`: 2026-12-09 (0.5.0).

### Parts

A row of these parts, in this order, centered on the cross axis. The text never wraps.

| Part          | Element                           | Notes                                                                                                                          |
| :------------ | :-------------------------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| Root          | `<button type="button">` or `<a>` | `<a>` when it has an `href`. Inline flex row, as tall as its content, `cursor: pointer`. Font family `--font-body`, weight 500 |
| Leading icon  | an icon from `fa-icons`, optional | Before the label. Square, never shrinks, takes no pointer events, hidden from screen readers                                   |
| Spinner       | `<svg>`, only while loading       | See [Spinner](#spinner)                                                                                                        |
| Label         | `<span>`, optional                | The text. Left out in an icon-only button, which then needs an `aria-label`                                                    |
| Trailing icon | an icon from `fa-icons`, optional | After the label. Same as the leading icon                                                                                      |

An **icon-only button** is one icon and no label: it is square, with equal padding on all sides.

### Sizes

Lengths are pixels, with the multiple of `--spacing` (4px) behind each. The height isn't set: it is
the block padding plus the line height (or the icon, when that is taller).

`primary`, `secondary`, `tertiary` and their `-destructive` versions:

| Property                       | `sm` (default)                                 | `md`                                           | `lg`                                           |
| :----------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- |
| Height                         | 36                                             | 40                                             | 44                                             |
| Padding, inline                | 12 (`--spacing` × 3)                           | 14 (× 3.5)                                     | 16 (× 4)                                       |
| Padding, block                 | 8 (× 2)                                        | 10 (× 2.5)                                     | 10 (× 2.5)                                     |
| Padding, icon-only (all sides) | 8 (× 2): 36 × 36                               | 10 (× 2.5): 40 × 40                            | 12 (× 3): 44 × 44                              |
| Gap between icon and label     | 4 (× 1)                                        | 4 (× 1)                                        | 6 (× 1.5)                                      |
| Label's own inline padding     | 2 each side (× 0.5)                            | 2 each side                                    | 2 each side                                    |
| Radius                         | full (pill)                                    | full                                           | full                                           |
| Type                           | 14 / 20, `--text-sm`, `--text-sm--line-height` | 14 / 20, `--text-sm`, `--text-sm--line-height` | 16 / 24, `--text-md`, `--text-md--line-height` |
| Icon and spinner               | 20 × 20                                        | 20 × 20                                        | 20 × 20                                        |
| Content alignment              | centered                                       | centered                                       | centered                                       |

So the distance from the edge to the text is the inline padding plus 2 (14, 16, 18), and from the
edge to an icon the inline padding alone. The radius is Figma's `radius-full`; `tokens.css` has no
custom property for it, so use `9999px` or half the height.

`link-color`, `link-gray` and `link-destructive` (text with no box):

| Property                       | `sm` (default)                                 | `md`                                           | `lg`                                           |
| :----------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- |
| Height                         | 16                                             | 20                                             | 24                                             |
| Padding                        | 0                                              | 0                                              | 0                                              |
| Gap between icon and label     | 4 (× 1)                                        | 4 (× 1)                                        | 6 (× 1.5)                                      |
| Label's own inline padding     | 0                                              | 0                                              | 0                                              |
| Radius (shapes the focus ring) | 4, the value of `--radius-xs`                  | 4                                              | 4                                              |
| Type                           | 12 / 16, `--text-xs`, `--text-xs--line-height` | 14 / 20, `--text-sm`, `--text-sm--line-height` | 16 / 24, `--text-md`, `--text-md--line-height` |
| Icon and spinner               | 16 × 16                                        | 20 × 20                                        | 20 × 20                                        |
| Underline offset               | 3                                              | 4                                              | 4                                              |
| Content alignment              | start                                          | start                                          | start                                          |

A button with `noTextPadding` drops the label's own 2px inline padding and changes nothing else.

### States

How the states work, for every color:

- **Hover** applies only where the device can hover, and never while disabled or loading.
- **Focus** adds the focus ring and changes nothing else: a 2px solid outline in the color's focus
  ring token, 2px outside the edge, following the radius. It shows on keyboard focus only
  (`:focus-visible`), never after a click or tap.
- **Pressed** has a look of its own only on devices that can't hover (touch), while the finger is
  down. With a mouse, a pressed button looks hovered.
- **Disabled** uses the neutral disabled tokens. Nothing fades: no opacity. The cursor is
  `not-allowed`.
- **Loading** shows the spinner and takes no pointer events. The fill is the hover fill. The label
  is hidden unless `showTextWhileLoading` is set; the Loading column gives its color for that case.
- Every change is instant: no transition duration (`--default-transition-duration`).
- "none" means the part isn't drawn (no fill, no border, no underline); "–" that the part or state
  doesn't occur. The border is 1px and drawn inside the box, so it never changes the size.

#### `primary`

| Part       | Default                       | Hover                               | Pressed (touch)                | Disabled                     | Loading                        |
| :--------- | :---------------------------- | :---------------------------------- | :----------------------------- | :--------------------------- | :----------------------------- |
| Fill       | `--color-bg-brand-solid`      | `--color-bg-brand-solid_hover`      | `--color-bg-brand-solid_hover` | `--color-bg-disabled_subtle` | `--color-bg-brand-solid_hover` |
| Border     | none                          | none                                | none                           | none                         | none                           |
| Label      | `--color-white`               | `--color-white`                     | `--color-white`                | `--color-fg-disabled`        | `--color-white`                |
| Icon       | `--color-button-primary-icon` | `--color-button-primary-icon_hover` | `--color-button-primary-icon`  | `--color-fg-disabled`        | hidden                         |
| Spinner    | –                             | –                                   | –                              | –                            | `--color-button-primary-icon`  |
| Focus ring | `--color-focus-ring`          | `--color-focus-ring`                | `--color-focus-ring`           | –                            | `--color-focus-ring`           |

#### `secondary`

| Part                   | Default                  | Hover                         | Pressed (touch)            | Disabled                         | Loading                                                     |
| :--------------------- | :----------------------- | :---------------------------- | :------------------------- | :------------------------------- | :---------------------------------------------------------- |
| Fill                   | `--color-bg-primary`     | `--color-bg-primary_hover`    | `--color-bg-primary_hover` | `--color-bg-disabled_subtle`     | `--color-bg-primary_hover`                                  |
| Border                 | `--color-border-primary` | `--color-border-primary`      | `--color-border-primary`   | `--color-border-disabled_subtle` | `--color-border-primary`                                    |
| Label                  | `--color-text-secondary` | `--color-text-secondary`      | `--color-text-secondary`   | `--color-fg-disabled`            | `--color-text-secondary`                                    |
| Icon                   | `--color-fg-quaternary`  | `--color-fg-quaternary_hover` | `--color-fg-quaternary`    | `--color-fg-disabled`            | hidden                                                      |
| Icon, icon-only button | `--color-fg-secondary`   | `--color-fg-secondary`        | `--color-fg-secondary`     | `--color-fg-disabled`            | hidden                                                      |
| Spinner                | –                        | –                             | –                          | –                                | `--color-fg-quaternary` (icon-only: `--color-fg-secondary`) |
| Focus ring             | `--color-focus-ring`     | `--color-focus-ring`          | `--color-focus-ring`       | –                                | `--color-focus-ring`                                        |

#### `tertiary`

| Part                   | Default                  | Hover                         | Pressed (touch)            | Disabled              | Loading                                                     |
| :--------------------- | :----------------------- | :---------------------------- | :------------------------- | :-------------------- | :---------------------------------------------------------- |
| Fill                   | none                     | `--color-bg-primary_hover`    | `--color-bg-primary_hover` | none                  | `--color-bg-primary_hover`                                  |
| Border                 | none                     | none                          | none                       | none                  | none                                                        |
| Label                  | `--color-text-secondary` | `--color-text-secondary`      | `--color-text-secondary`   | `--color-fg-disabled` | `--color-text-secondary`                                    |
| Icon                   | `--color-fg-quaternary`  | `--color-fg-quaternary_hover` | `--color-fg-quaternary`    | `--color-fg-disabled` | hidden                                                      |
| Icon, icon-only button | `--color-fg-secondary`   | `--color-fg-secondary`        | `--color-fg-secondary`     | `--color-fg-disabled` | hidden                                                      |
| Spinner                | –                        | –                             | –                          | –                     | `--color-fg-quaternary` (icon-only: `--color-fg-secondary`) |
| Focus ring             | `--color-focus-ring`     | `--color-focus-ring`          | `--color-focus-ring`       | –                     | `--color-focus-ring`                                        |

#### `link-color`

| Part       | Default                        | Hover                                | Pressed (touch)                      | Disabled              | Loading                          |
| :--------- | :----------------------------- | :----------------------------------- | :----------------------------------- | :-------------------- | :------------------------------- |
| Fill       | none                           | none                                 | none                                 | none                  | none                             |
| Border     | none                           | none                                 | none                                 | none                  | none                             |
| Label      | `--color-text-brand-secondary` | `--color-text-brand-secondary_hover` | `--color-text-brand-secondary_hover` | `--color-fg-disabled` | `--color-text-brand-secondary`   |
| Underline  | none                           | the label's color                    | none                                 | none                  | none                             |
| Icon       | `--color-fg-brand-secondary`   | `--color-fg-brand-secondary_hover`   | `--color-fg-brand-secondary`         | `--color-fg-disabled` | hidden                           |
| Spinner    | –                              | –                                    | –                                    | –                     | `--color-fg-brand-secondary_alt` |
| Focus ring | `--color-focus-ring`           | `--color-focus-ring`                 | `--color-focus-ring`                 | –                     | `--color-focus-ring`             |

#### `link-gray`

| Part       | Default                 | Hover                         | Pressed (touch)               | Disabled              | Loading                 |
| :--------- | :---------------------- | :---------------------------- | :---------------------------- | :-------------------- | :---------------------- |
| Fill       | none                    | none                          | none                          | none                  | none                    |
| Border     | none                    | none                          | none                          | none                  | none                    |
| Label      | `--color-text-tertiary` | `--color-text-tertiary_hover` | `--color-text-tertiary_hover` | `--color-fg-disabled` | `--color-text-tertiary` |
| Underline  | none                    | `--color-fg-quaternary`       | none                          | none                  | none                    |
| Icon       | `--color-fg-quaternary` | `--color-fg-quaternary_hover` | `--color-fg-quaternary`       | `--color-fg-disabled` | hidden                  |
| Spinner    | –                       | –                             | –                             | –                     | `--color-fg-quaternary` |
| Focus ring | `--color-focus-ring`    | `--color-focus-ring`          | `--color-focus-ring`          | –                     | `--color-focus-ring`    |

#### `primary-destructive`

| Part       | Default                                   | Hover                                           | Pressed (touch)                           | Disabled                     | Loading                                   |
| :--------- | :---------------------------------------- | :---------------------------------------------- | :---------------------------------------- | :--------------------------- | :---------------------------------------- |
| Fill       | `--color-bg-error-solid`                  | `--color-bg-error-solid_hover`                  | `--color-bg-error-solid_hover`            | `--color-bg-disabled_subtle` | `--color-bg-error-solid_hover`            |
| Border     | none                                      | none                                            | none                                      | none                         | none                                      |
| Label      | `--color-white`                           | `--color-white`                                 | `--color-white`                           | `--color-fg-disabled`        | `--color-white`                           |
| Icon       | `--color-button-destructive-primary-icon` | `--color-button-destructive-primary-icon_hover` | `--color-button-destructive-primary-icon` | `--color-fg-disabled`        | hidden                                    |
| Spinner    | –                                         | –                                               | –                                         | –                            | `--color-button-destructive-primary-icon` |
| Focus ring | `--color-focus-ring-error`                | `--color-focus-ring-error`                      | `--color-focus-ring-error`                | –                            | `--color-focus-ring-error`                |

#### `secondary-destructive`

| Part       | Default                       | Hover                              | Pressed (touch)               | Disabled                         | Loading                       |
| :--------- | :---------------------------- | :--------------------------------- | :---------------------------- | :------------------------------- | :---------------------------- |
| Fill       | `--color-bg-primary`          | `--color-bg-error-primary`         | `--color-bg-error-primary`    | `--color-bg-disabled_subtle`     | `--color-bg-error-primary`    |
| Border     | `--color-border-error_subtle` | `--color-border-error_subtle`      | `--color-border-error_subtle` | `--color-border-disabled_subtle` | `--color-border-error_subtle` |
| Label      | `--color-text-error-primary`  | `--color-text-error-primary_hover` | `--color-text-error-primary`  | `--color-fg-disabled`            | `--color-text-error-primary`  |
| Icon       | `--color-fg-error-secondary`  | `--color-fg-error-primary`         | `--color-fg-error-secondary`  | `--color-fg-disabled`            | hidden                        |
| Spinner    | –                             | –                                  | –                             | –                                | `--color-fg-error-secondary`  |
| Focus ring | `--color-focus-ring-error`    | `--color-focus-ring-error`         | `--color-focus-ring-error`    | –                                | `--color-focus-ring-error`    |

#### `tertiary-destructive`

| Part       | Default                      | Hover                              | Pressed (touch)              | Disabled              | Loading                      |
| :--------- | :--------------------------- | :--------------------------------- | :--------------------------- | :-------------------- | :--------------------------- |
| Fill       | none                         | `--color-bg-error-primary`         | `--color-bg-error-primary`   | none                  | `--color-bg-error-primary`   |
| Border     | none                         | none                               | none                         | none                  | none                         |
| Label      | `--color-text-error-primary` | `--color-text-error-primary_hover` | `--color-text-error-primary` | `--color-fg-disabled` | `--color-text-error-primary` |
| Icon       | `--color-fg-error-secondary` | `--color-fg-error-primary`         | `--color-fg-error-secondary` | `--color-fg-disabled` | hidden                       |
| Spinner    | –                            | –                                  | –                            | –                     | `--color-fg-error-secondary` |
| Focus ring | `--color-focus-ring-error`   | `--color-focus-ring-error`         | `--color-focus-ring-error`   | –                     | `--color-focus-ring-error`   |

#### `link-destructive`

| Part       | Default                      | Hover                              | Pressed (touch)                    | Disabled              | Loading                      |
| :--------- | :--------------------------- | :--------------------------------- | :--------------------------------- | :-------------------- | :--------------------------- |
| Fill       | none                         | none                               | none                               | none                  | none                         |
| Border     | none                         | none                               | none                               | none                  | none                         |
| Label      | `--color-text-error-primary` | `--color-text-error-primary_hover` | `--color-text-error-primary_hover` | `--color-fg-disabled` | `--color-text-error-primary` |
| Underline  | none                         | the label's color                  | none                               | none                  | none                         |
| Icon       | `--color-fg-error-secondary` | `--color-fg-error-primary`         | `--color-fg-error-secondary`       | `--color-fg-disabled` | hidden                       |
| Spinner    | –                            | –                                  | –                                  | –                     | `--color-fg-error-secondary` |
| Focus ring | `--color-focus-ring-error`   | `--color-focus-ring-error`         | `--color-focus-ring-error`         | –                     | `--color-focus-ring-error`   |

#### Spinner

- Replaces the content while loading. By default every other child keeps its space but is hidden
  (`visibility: hidden`), so the button keeps its width, and the spinner sits in the center of the
  button. With `showTextWhileLoading`, the icons are removed, the label stays, and the spinner takes
  the leading icon's place in the row.
- 20 × 20 (16 × 16 in an `sm` link color), drawn in a 20 × 20 box in the color from the table: a
  track circle (center 10, 10; radius 8; 2px stroke; 30% opacity) and, on the same circle, an arc
  with round ends (dash 12.5, gap 50) that turns clockwise once a second, linear, without end. It
  keeps turning under `prefers-reduced-motion`.

### Behaviour

| Topic            | A button (no `href`)                                                                                                                                                                                               | A link (`href`)                                                                                 |
| :--------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| Element and role | `<button>`, `type="button"` unless `submit` or `reset` is asked for                                                                                                                                                | `<a href>`                                                                                      |
| Activation       | Click, tap, Enter and Space                                                                                                                                                                                        | Click, tap and Enter                                                                            |
| Tab order        | In it                                                                                                                                                                                                              | In it                                                                                           |
| Accessible name  | The label. An icon-only button needs an `aria-label` on the root; the icons and the spinner carry no name                                                                                                          | The same                                                                                        |
| Disabled         | The native `disabled` attribute: out of the tab order, no activation, no hover                                                                                                                                     | No `href`: a `<span role="link" aria-disabled="true">`, out of the tab order, no pointer events |
| Loading          | Stays in the tab order with `aria-disabled="true"`; activation does nothing and a submit button doesn't submit; no hover, no pointer events. When loading starts or ends while it has focus, its name is announced | No pointer events. It stays in the tab order and Enter still follows it                         |

- Announce the result of the action somewhere else (a toast, inline text): the button only says
  that it is busy.
- A submit button in a form is `type="submit"`.

## See also

Storybook: Base components / Buttons / Button. Related: [button-group](button-group.md),
[dropdown](dropdown.md), [toggle](toggle.md).
