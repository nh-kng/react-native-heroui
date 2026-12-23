# Foundations: Effect Styles

The shadows, blur, and focus rings that express depth, separation, and focus. They are shared system styles and should not be changed for individual components.

Shadows are written as CSS `box-shadow` layers: x, y, blur, spread, color. Related: [Color Palette](foundations-color-palette.md), [Typography](foundations-typography.md), [Radius](foundations-radius.md).

## Tokens

### Shadows

Shadows show elevation and layering, and are deliberately subtle.

| Style | Light | Dark |
| --- | --- | --- |
| Inner | `inset 0 0 1px 0 rgba(0, 0, 0, 0.3)` | `inset 0 0 1px 0 rgba(255, 255, 255, 0.3)` |
| Surface | `0 0 0 1px rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.04)` | `0 0 0 1px rgba(255, 255, 255, 0.14), 0 1px 2px 0 rgba(0, 0, 0, 0.4)` |
| Field | Same as Surface | Same as Surface |
| Tab | Same as Surface | Same as Surface |
| Switch | `0 0 5px 0 rgba(0, 0, 0, 0.02), 0 2px 10px 0 rgba(0, 0, 0, 0.06), 0 0 1px 0 rgba(0, 0, 0, 0.3)` | Same as light; colors are fixed |
| Overlay | `0 2px 8px 0 rgba(0, 0, 0, 0.06), 0 -6px 12px 0 rgba(0, 0, 0, 0.03), 0 14px 28px 0 rgba(0, 0, 0, 0.08)` | Same drop shadows, plus `inset 0 0 1px 0 rgba(255, 255, 255, 0.3)` |

### Blur

Blur is used selectively, for overlays, backgrounds, and temporary states.

| Style | Value |
| --- | --- |
| Blur | None |
| Backdrop | `backdrop-filter: blur(6px)` over the `backdrop` color, black at 50% opacity |

### Focus rings

Focus rings mark the focused element for keyboard navigation. They use [Accent](foundations-color-palette.md#accent).

| Style | Light | Dark | Use |
| --- | --- | --- | --- |
| Focus Ring | `0 0 0 2px #F5F5F5, 0 0 0 4px #6242FC` | `0 0 0 2px #060607, 0 0 0 4px #6242FC` | A 2 px gap in the background color, then a 2 px ring |
| Focus Ring Field | `0 0 0 2px #6242FC` | `0 0 0 2px #6242FC` | A 2 px ring directly against the element |

## Package support

Values come from the [web theme](../../styles/react/themes/default/variables.css) and the [native theme](../../styles/shared/variables.css).

| Effect | Web | Native |
| --- | --- | --- |
| Surface, Field | Match in light and dark | Match in light and dark |
| Overlay, light | Matches | Lighter: 2%, 1%, and 3% opacity instead of 6%, 3%, and 8% |
| Overlay, dark | Only the inset highlight at 30%; no drop shadows | Only the inset highlight, at 20%; no drop shadows |
| Inner, Switch, Tab | No dedicated token | No dedicated token |
| Backdrop blur | Stronger: the blur backdrops of Drawer, Modal, and AlertDialog use `backdrop-blur-md`, 12 px in Tailwind's default theme, against 6 px in the design | No shared blur token |
| Focus Ring | Matches: 2 px offset and 2 px ring | No shared ring style |
| Focus Ring Field | Matches: 2 px ring, no offset | No shared ring style |

On touch devices, the web Drawer, Modal, and AlertDialog turn the blur off while the backdrop animates in or out. Sheet's blur backdrop uses the smaller `backdrop-blur-sm`, 8 px in Tailwind's default theme.

Components apply shadows without dedicated tokens:

- **Web:** the [selected tab indicator](../../styles/react/components/tabs.css) uses the Surface shadow, matching Tab. The [selected switch thumb](../../styles/react/components/switch.css) hard-codes the design's Switch shadow; the unselected thumb uses the Field shadow.
- **Native:** the [switch thumb](../../styles/shared/components/switch.css) uses the Field shadow, and the [primary tab indicator](../../src/primitives/native/components/tabs/tabs.styles.ts) uses `shadow-sm shadow-surface/25`. Neither uses the design's Switch or Tab shadow definition.

## Open questions

- **Should Surface, Field, and Tab have shadows in dark mode?** The design notes say they should not, but the values define a white 14% ring and a black 40% drop shadow. The package uses those values.
