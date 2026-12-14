# date-picker

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Root, Group, Input, Trigger, and Content are shared. Content defaults to a Calendar.

## Behavior

- The native side combines the authored DateField and Calendar in the owned Popover, positioned against the whole field.
- Adding time precision to a picked day preserves its calendar and era. This does not add non-Gregorian calendar navigation or era editing to the native UI.
- The native locale is the one the JavaScript engine reports. Web reads it from the React Aria I18nProvider.
- Era segments and a hidden native form input are web only.

## Styling

- Web uses the pinned React component CSS and slot classes.
- The native field matches Input height; the popover uses the React padding and radius.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
