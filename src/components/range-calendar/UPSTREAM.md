# range-calendar

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- The same parts as Calendar with a start and end value.

## Behavior

- Native contiguous selection checks every intervening day up to each candidate, caches those checks while the anchor and availability callback stay the same, and rejects unavailable days even beyond two years. External value changes and bounds that exclude the anchor reset a pending selection.
- Very long native ranges require synchronous availability checks for intervening days. Keep `isDateUnavailable` stable to retain cached checks; a long jump can still pause the JavaScript thread.
- The native side is authored in this package over @internationalized/date with the same limits (1900 to 2099), week layout, paging, and year picker.
- The native locale is the one the JavaScript engine reports. Web reads it from the React Aria I18nProvider.
- Arrow-key navigation, hover, week and day views, and non-Gregorian display calendars are web only.
- The first press starts a range and the second completes it. Days beyond the nearest unavailable day are blocked while selecting unless allowsNonContiguousRanges is set.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React band, corner, and end-cap values.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
