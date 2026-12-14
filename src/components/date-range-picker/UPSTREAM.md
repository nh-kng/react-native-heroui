# date-range-picker

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Root, Group, Input with part, RangeSeparator, Trigger, and Content are shared. Content defaults to a RangeCalendar.

## Behavior

- The native side combines two authored segment inputs and RangeCalendar in the owned Popover. A change is reported once both ends are filled.
- Native partial input belongs to the current value and is discarded when that value changes externally. Calendar selections remain controlled by `value` when supplied.
- The native locale is the one the JavaScript engine reports. Web reads it from the React Aria I18nProvider.
- Era segments and a hidden native form input are web only.

## Styling

- Web uses the pinned React component CSS and slot classes.
- The native field matches Input height; the popover uses the React padding and radius.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
