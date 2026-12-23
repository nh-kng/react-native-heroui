# Foundations: Typography

The YourAI text styles, set in **Mulish**. Web uses HeroUI's original scale; iOS and Android each have their own sizes under the same style names.

Values are size/line height, in px on web, pt on iOS, and sp on Android. Values marked \* are provisional; see [How provisional values are derived](#how-provisional-values-are-derived). Related: [Color Palette](foundations-color-palette.md), [Radius](foundations-radius.md), [Effect Styles](foundations-effect-styles.md).

## Tokens

### Headings

All headings are SemiBold. Mobile letter spacing is 0.

| Style | `type` | Web | iOS | Android | Use |
| --- | --- | --- | --- | --- | --- |
| Heading 1 | `h1` | 36/40 | 28/34 | 28/36 | Main screen title, once per screen |
| Heading 2 | `h2` | 30/36 | 22/28 | 22/28 | Main section titles; use sparingly |
| Heading 3 | `h3` | 24/32 | 20/25\* | 19/26\* | Subsection titles and important blocks |
| Heading 4 | `h4` | 20/28 | 19/24\* | 18/25\* | Titles nested below Heading 3 |
| Heading 5 | `h5` | 18/28 | 18/23\* | 17/25\* | Titles nested below Heading 4 |
| Heading 6 | `h6` | 16/24 | 17/22\* | 16/24\* | Smallest heading; same size as Body base |

### Body

| Style | `type` | Web | iOS | Android | Use |
| --- | --- | --- | --- | --- | --- |
| Body base | `body` | 16/28 Regular | 17/22 Regular | 16/24 Regular | Default paragraph text |
| Body base medium | `body` | 16/28 Medium | 17/22 Medium\* | 16/24 Medium\* | Key points, labels, and short blocks |
| Body sm | `body-sm` | 14/24 Regular | 15/20 Regular | 14/20 Regular | Secondary text, captions, and metadata |
| Body sm medium | `body-sm` | 14/24 Medium | 15/20 Medium\* | 14/20 Medium\* | Inline labels and status indicators |
| Body xs | `body-xs` | 12/20 Regular | 12/16 Regular | 11/16 Regular | Fine print and dense UI; do not overuse |
| Body xs medium | `body-xs` | 12/20 Medium | 12/16 Medium\* | 11/16 Medium\* | Tables and input helper text |

On web, Body base and Body sm have 8 px of paragraph spacing. The medium styles use the same `type` with a heavier `weight`.

### Controls

Control styles have no Typography `type`.

| Style | Web | iOS | Android | Use |
| --- | --- | --- | --- | --- |
| Link base | 16/24 Medium | 17/22 Medium\* | 16/24 Medium\* | Links in body content, menus, and lists; underlined |
| Link sm | 14/20 Medium | 15/20 Medium\* | 14/20 Medium\* | Links in captions and footnotes; underlined |
| Text field base | 16/24 Regular | 17/22 Regular\* | 16/24 Regular\* | Input text in standard fields |
| Text field sm | 14/20 Regular | 15/20 Regular\* | 14/20 Regular\* | Input text in compact fields |
| Button base | 16/24 Medium | 17/22 SemiBold | 14/20 SemiBold | Medium and large buttons; keep wording short |
| Button sm | 14/20 Medium | 15/20 SemiBold\* | 12/16 SemiBold\* | Compact buttons |

## Usage

- Use the semantic styles rather than one-off sizes.
- Pair Heading 1 and Heading 2 with Body base, and smaller headings with Body base or Body sm.
- On iOS, support Dynamic Type and Bold Text.
- On Android, support system font scaling up to 200%.
- Let text containers wrap and grow; do not fix their height.

## How provisional values are derived

The mobile design defines Heading 1, Heading 2, Body base, Body sm, Body xs, and Button base. The other twelve styles are calculated from those.

**Headings 3 to 6** sit on a straight line between Heading 2 and Body base. Each keeps its relative position from the web scale, rounded to whole units.

| Style | Web size | iOS exact | iOS used | Android exact | Android used |
| --- | --- | --- | --- | --- | --- |
| Heading 2 (anchor) | 30 | 22/28 | 22/28 | 22/28 | 22/28 |
| Heading 3 | 24 | 19.86/25.43 | 20/25 | 19.43/26.29 | 19/26 |
| Heading 4 | 20 | 18.43/23.71 | 19/24 | 17.71/25.14 | 18/25 |
| Heading 5 | 18 | 17.71/22.86 | 18/23 | 16.86/24.57 | 17/25 |
| Heading 6 | 16 | 17/22 | 17/22 | 16/24 | 16/24 |
| Body base (anchor) | 16 | 17/22 | 17/22 | 16/24 | 16/24 |

iOS Heading 4 is raised from 18.43 to 19, because 18 would match Heading 5. The levels end up only one unit apart, so if they are hard to tell apart on screen, use fewer of them.

**The other styles** reuse the size and line height of the mobile style that shares their web size:

- **Medium body styles** use Medium, one weight heavier than their Regular base style. The mobile design sets Body sm and Body xs to Medium on Android; this scale uses Regular instead, so the medium styles work the same on every platform.
- **Link and Text field** follow Body base, and their `sm` versions follow Body sm.
- **Button sm on iOS** follows Body sm.
- **Button sm on Android** is scaled from Button base by 14/16, because Button base is already 14/20. The result, 12.25, is rounded to 12, with the line height of Body xs.

## Package support

The [`Typography` component](../api/components.md#typography) implements the heading and body styles, in the [native styles](../../styles/shared/components/text.css) and [web styles](../../styles/react/components/typography.css). Web sizes assume a 16 px root font size.

- **The native sizes are theme variables.** The [native theme](../../styles/shared/variables.css) sets `--text-4xl` to `--text-xs` for iOS and Android: Heading 1 to 5 use `4xl`, `3xl`, `2xl`, `xl`, and `lg`; Heading 6 and Body base use `base`; Body sm and Body xs use `sm` and `xs`. Other native components use the same variables.
- **Headings and body match** in size, line height, and weight on web, iOS, and Android.
- **Medium body styles use `weight="medium"`** on every platform.
- **Mulish is the default font.** Web loads it from the package stylesheet; native apps [add the font files to their build](../getting-started/installation.md#mulish-on-ios-and-android).
- **Paragraph spacing is not built in.** The body types do not add the 8 px spacing.
- **Web headings use tight letter spacing** (`--tracking-tight`).
- **Inline code is package-only.** `type="code"` has no style in this scale; on native it uses the size of Body sm.

Button, Link, and Input compare with the control styles as follows:

- **Medium web buttons are smaller.** The scale uses 16/24 for medium and large buttons; the [web Button](../../styles/react/components/button.css) uses 14/20 for medium and 16/24 for large.
- **Native buttons match only in part.** The [native Button](../../styles/shared/components/button.css) is Medium instead of SemiBold. Its small and medium sizes match on iOS, at 15/20 and 17/22, but are larger on Android, at 14/20 and 16/24. Large buttons use 18/23 on iOS and 17/25 on Android.
- **Web links are underlined only on hover or press.** The scale specifies underlined links; the [web Link](../../styles/react/components/link.css) starts without an underline.
- **Web inputs follow both field sizes.** The [web Input](../../styles/react/components/input.css) uses 16/24 on narrow screens and 14/20 from Tailwind's `sm` breakpoint.
- **Native link sizes match.** The native LinkButton takes its label from Button, so its default and small sizes equal Link base and Link sm on both platforms.
- **Native Input sets no text size**, so it implements neither text field size.

## Open questions

- **Are the provisional values approved?** Review Button sm on Android first; at 12/16 it is the least certain.
- **Is Button base the right match for the mobile button style?** The other defined styles share their purpose with a web style; this one was matched by purpose alone, and its Android size is smaller than Body base.
