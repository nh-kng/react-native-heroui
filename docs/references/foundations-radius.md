# Foundations: Radius

The corner radius scale. Radius is a system-level setting rather than a per-component choice: changing the base radius makes the whole interface proportionally sharper or softer.

Values are the same in light and dark. Related: [Color Palette](foundations-color-palette.md), [Typography](foundations-typography.md), [Effect Styles](foundations-effect-styles.md).

## Tokens

| Step | Value | Package token |
| --- | --- | --- |
| None | 0 px | Tailwind's `rounded-none` |
| xs | 2 px | `--radius-xs` |
| sm | 4 px | `--radius-sm` |
| md | 6 px | `--radius-md` |
| lg | 8 px | `--radius-lg` |
| xl | 12 px | `--radius-xl` |
| 2xl | 16 px | `--radius-2xl` |
| 2.5xl | 20 px | None |
| 3xl | 24 px | `--radius-3xl` |
| 4xl | 32 px | `--radius-4xl` |
| Full | 9999 px | Tailwind's `rounded-full` |

## Package support

- **`xs` to `4xl` match, except for the missing 2.5xl.** The [native theme](../../styles/shared/theme.css) and [web theme](../../styles/react/themes/shared/theme.css) derive them from `--radius: 0.5rem`, which is 8 px at a 16 px root font size.
- **2.5xl has no token.** The equivalent definition is `calc(var(--radius) * 2.5)`.
- **Form fields have their own token.** `--field-radius` is 12 px on [web](../../styles/react/themes/default/variables.css) and 14 px on [native](../../styles/shared/variables.css).

## Open questions

- **What radius should form fields use?** The scale does not specify one, and the package differs between web and native.
