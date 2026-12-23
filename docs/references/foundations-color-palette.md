# Foundations: Color Palette

The YourAI colors, organized by role rather than by hue. Each role has a base color with hover, soft, and foreground variants. Choose a color for its purpose and state, not its appearance.

`#RRGGBB / 15%` means the color at 15% opacity. Related: [Typography](foundations-typography.md), [Radius](foundations-radius.md), [Effect Styles](foundations-effect-styles.md).

## Tokens

### Accent

The brand color, for primary actions, selected states, focus, and emphasis. Not for neutral informational feedback, which uses Information.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `accent` | `#6242FC` | `#6242FC` | Solid background |
| `accent-hover` | `#5334E6` | `#5334E6` | Solid hover |
| `accent-pressed` | `#4525C9` | `#4525C9` | Solid pressed |
| `accent-foreground` | `#FFFFFF` | `#FFFFFF` | Content on solid Accent |
| `accent-soft` | `#E2E0FF` | `#6242FC / 12%` | Soft background |
| `accent-soft-hover` | `#D3CFFF` | `#6242FC / 16%` | Soft hover |
| `accent-soft-foreground` | `#3D21B3` | `#837FFF` | Content on Accent Soft |

The dark soft colors follow the pattern of the status colors: a translucent tint of Accent, with a foreground mixed from Accent and the page foreground. The light soft colors are opaque.

### Default

The neutral base for most non-emphasized UI.

| Token | Light | Dark |
| --- | --- | --- |
| `default` | `#EBEBEC` | `#27272A` |
| `default-hover` | `#E1E1E2` | `#2E2E31` |
| `default-foreground` | `#18181B` | `#FCFCFC` |
| `default-soft` | `#EBEBEC / 50%` | `#27272A / 50%` |
| `default-soft-foreground` | `#18181B` | `#FCFCFC` |

### Information

Neutral, helpful feedback such as tips, notices, and guidance. Separate from the brand accent, and not for success, warning, or danger.

| Token | Light | Dark |
| --- | --- | --- |
| `information` | `#0485F7` | `#0485F7` |
| `information-hover` | `#3592F9` | `#3592F9` |
| `information-foreground` | `#FCFCFC` | `#FCFCFC` |
| `information-soft` | `#0485F7 / 15%` | `#0485F7 / 12%` |
| `information-soft-hover` | `#0485F7 / 20%` | `#0485F7 / 16%` |
| `information-soft-foreground` | `#1D63AE` | `#61A8FC` |

### Success

Positive outcomes, confirmations, and completed states.

| Token | Light | Dark |
| --- | --- | --- |
| `success` | `#17C964` | `#17C964` |
| `success-hover` | `#21B55D` | `#21B55D` |
| `success-foreground` | `#18181B` | `#18181B` |
| `success-soft` | `#17C964 / 15%` | `#17C964 / 12%` |
| `success-soft-hover` | `#17C964 / 20%` | `#17C964 / 16%` |
| `success-soft-foreground` | `#2B7744` | `#74D88F` |

### Warning

Caution or risk that needs attention but is not destructive.

| Token | Light | Dark |
| --- | --- | --- |
| `warning` | `#F5A524` | `#F7B750` |
| `warning-hover` | `#DC952A` | `#DEA54C` |
| `warning-foreground` | `#18181B` | `#18181B` |
| `warning-soft` | `#F5A524 / 15%` | `#F7B750 / 12%` |
| `warning-soft-hover` | `#DC952A / 20%` | `#DEA54C / 16%` |
| `warning-soft-foreground` | `#855F2C` | `#F9CB87` |

### Danger

Destructive, irreversible, or critical actions, and errors.

| Token | Light | Dark |
| --- | --- | --- |
| `danger` | `#FF383C` | `#DB3B3E` |
| `danger-hover` | `#FF5551` | `#E15451` |
| `danger-foreground` | `#FCFCFC` | `#FCFCFC` |
| `danger-soft` | `#FF383C / 15%` | `#DB3B3E / 15%` |
| `danger-soft-hover` | `#FF5551 / 20%` | `#E15451 / 20%` |
| `danger-soft-foreground` | `#A43532` | `#EB7872` |

### Foreground

Text and icon colors. Components should use these tokens rather than hard-coded values.

| Token | Light | Dark |
| --- | --- | --- |
| `foreground` | `#18181B` | `#FCFCFC` |
| `muted` | `#71717A` | `#A1A1AA` |
| `segment-foreground` | `#18181B` | `#FCFCFC` |
| `overlay-foreground` | `#18181B` | `#FCFCFC` |
| `link` | `#18181B` | `#FCFCFC` |

### Background

The base canvas behind all content.

| Token | Light | Dark |
| --- | --- | --- |
| `background` | `#F5F5F5` | `#060607` |
| `background-secondary` | `#EBEBEB` | `#0C0C0E` |
| `background-tertiary` | `#E1E1E1` | `#131316` |
| `background-inverse` | `#18181B` | `#FCFCFC` |

### Surface

Containers that sit on a background, such as cards and panels.

| Token | Light | Dark |
| --- | --- | --- |
| `surface` | `#FFFFFF` | `#18181B` |
| `surface-secondary` | `#EFEFF0` | `#232325` |
| `surface-tertiary` | `#EAEAEB` | `#262728` |
| `surface-transparent` | `#FFFFFF / 0%` | `#000000 / 0%` |

### Form field

Dedicated tokens for inputs and controls, kept separate from buttons.

| Token | Light | Dark |
| --- | --- | --- |
| `field-background` | `#FFFFFF` | `#18181B` |
| `field-background-hover` | `#F9F9F9 / 92%` | `#1C1C1F / 92%` |
| `field-background-focus` | `#FFFFFF` | `#18181B` |
| `field-foreground` | `#18181B` | `#FCFCFC` |
| `field-placeholder` | `#71717A` | `#A1A1AA` |
| `field-border` | `#DEDEE0 / 0%` | `#28282C / 0%` |
| `field-border-hover` | `#C1C1C1 / 0%` | `#464646 / 0%` |

Form borders are transparent by default.

### Separator

Low-contrast dividers and boundaries.

| Token | Light | Dark |
| --- | --- | --- |
| `separator` | `#E4E4E7` | `#1A1A1D` |
| `separator-secondary` | `#D7D7D7` | `#353538` |
| `separator-tertiary` | `#CDCDCE` | `#3C3C3F` |

### Other

Shared values for borders, modal backdrops, floating overlays, and segmented controls.

| Token | Light | Dark |
| --- | --- | --- |
| `border` | `#DEDEE0` | `#28282C` |
| `backdrop` | `#000000 / 50%` | `#000000 / 50%` |
| `overlay` | `#FFFFFF` | `#18181B` |
| `segment` | `#FFFFFF` | `#46464C` |

## Package support

The [web theme](../../styles/react/themes/default/variables.css) and [native theme](../../styles/shared/variables.css) use this palette's Accent and Information colors as they are. The table lists the other roles that differ, with package values converted to sRGB; differences of one or two steps per channel are treated as rounding.

| Role | Palette light / dark | Web light / dark | Native light / dark |
| --- | --- | --- | --- |
| Separator | `#E4E4E7` / `#1A1A1D` | `#E4E4E7` / `#212124` | `#AAAAAD` / `#47474B` |
| Backdrop | black at 50% / 50% | black at 50% / 60% | black at 20% / 20% |
| Success Soft | 15% / 12% | 15% / 12% | 15% / 15% |
| Success Soft hover | 20% / 16% | 20% / 16% | 20% / 20% |
| Success Soft foreground | `#2B7744` / `#74D88F` | matches | `#2A8F4E` / `#7ADA93` |
| Warning Soft | 15% / 12% | 15% / 12% | 15% / 15% |
| Warning Soft hover | `#DC952A` at 20% / `#DEA54C` at 16% | `#F5A524` at 20% / `#F7B750` at 16% | `#F5A524` at 20% / `#F7B750` at 20% |
| Warning Soft foreground | `#855F2C` / `#F9CB87` | matches | `#A0702E` / `#FAD094` |
| Danger Soft hover | `#FF5551` / `#E15451` at 20% | `#FF383C` / `#DB3B3E` at 20% | `#FF383C` / `#DB3B3E` at 20% |
| Danger Soft foreground | `#A43532` / `#EB7872` | matches | `#CC3738` / `#E76964` |
| Field border hover | fully transparent | foreground at 10% | foreground at 10% |

- **Focus follows Accent.** Both themes set `--focus: var(--accent)`, so the [focus rings](foundations-effect-styles.md#focus-rings) are purple.
- **Information is a package addition.** It has its own tokens and a [component color](../api/components.md#status-colors), because HeroUI has no such role.
- **`accent-pressed` has no package token.** No component has a separate pressed color.
- **Markdown note callouts keep their own token.** `--callout-note` has the same blue as Information.
