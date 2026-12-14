# calendar

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- PreviousButton and NextButton replace NavButton slots. Grid assembles the weekday row and day cells; YearPickerTrigger and YearPickerGrid assemble the CalendarYearPicker parts.

## Behavior

- Native year navigation clamps the displayed month to the allowed dates, and disabled calendars disable year selection as well as day selection.
- The native side is authored in this package over @internationalized/date with the same limits (1900 to 2099), week layout, paging, and year picker.
- The native locale is the one the JavaScript engine reports. Web reads it from the React Aria I18nProvider.
- Arrow-key navigation, hover, week and day views, and non-Gregorian display calendars are web only.
- Selecting several separate days is not part of the shared API.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React widths, spacing, radii, and state colors.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
