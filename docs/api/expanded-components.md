# Expanded components

These 47 components complete the HeroUI React 3.2.9 and HeroUI Native 1.1.2 inventories. When only one library has a component, this package authors the other platform so both share one API, sizes, colors, and behavior. They follow the same conventions as the [other components](components.md): roots and parts accept `className` and typed `webProps` and `nativeProps`, `Root` aliases the component, and components that render an element of their own forward a platform ref. Ref types are exported as `CalendarRootRef`, `TableCellRef`, and so on; a part without a `*Ref` type on a platform does not accept one there. Overlay roots and `ColorPicker` are context providers without a ref, and `ColorPicker` has no `webProps` on its root.

All of them are checked statically only. Rendering, animation, gestures, and screen-reader output have not been verified in a browser, simulator, or device.

## Shared conventions

- Overlays use `isOpen`, `defaultOpen`, and `onOpenChange`. Their `Trigger` and `Close` parts wrap one pressable element such as `Button`.
- Selection in lists, menus, and tables uses `ReadonlySet<string>` keys with `selectedKeys`, `defaultSelectedKeys`, and `onSelectionChange`. Table also accepts `'all'`.
- Form controls use `value`, `defaultValue`, and `onValueChange` with `isDisabled`, `isInvalid`, `isRequired`, `isReadOnly`, `variant`, and `fullWidth` where they apply. `Label`, `Description`, and `FieldError` work inside them.
- `accessibilityLabel` names a component on both platforms and becomes `aria-label` on web.

## Buttons and navigation

| Component | Parts | Notes |
| --- | --- | --- |
| `ButtonGroup` | Separator | Passes `variant`, `size`, and other Button props to its buttons and joins their corners. Place `ButtonGroup.Separator` inside each button that needs a divider centered along its leading edge. On native, the divider color follows the button variant. |
| `ToggleButton` | Label | `isSelected`, `defaultSelected`, `onSelectedChange`. Children can be a function of the state. |
| `ToggleButtonGroup` | Separator | Items are `ToggleButton`s with an `id`. Place `ToggleButtonGroup.Separator` inside each button that needs a divider. On native, the divider color follows the button's selection state. `isDetached` adds spacing and hides dividers. |
| `Toolbar` | — | `orientation` and `isAttached`. Arrow-key movement is web only. |
| `Breadcrumbs` | Item | The last item is the current page, shown in the foreground color. Native opens links with `Linking` unless `onNavigate` or the provider's `navigate` handles them. |
| `Pagination` | Summary, Content, Item, Link, Previous, PreviousIcon, Next, NextIcon, Ellipsis | The application owns the page state. |
| `Disclosure` | Heading, Trigger, Indicator, Content, Body | `isExpanded`, `defaultExpanded`, `onExpandedChange`. |
| `DisclosureGroup` | — | `expandedKeys` refers to each Disclosure's `id`. |

## Overlays

| Component | Parts | Notes |
| --- | --- | --- |
| `Modal` | Trigger, Content, Header, Icon, Title, Description, Body, Footer, Close, CloseTrigger | Native uses the HeroUI Native Dialog. `isDismissable={false}` also covers the Android back button. |
| `AlertDialog` | The Modal parts | `Icon` takes a `status`. It is not dismissable by default. |
| `Drawer` | Trigger, Content, Handle, Header, Title, Description, Body, Footer, Close, CloseTrigger | Opens from any edge with `placement` on Content. Native top and bottom panels drag from Handle. |
| `Sheet` | The Drawer parts | `placement`, `snapPoints`, and `isDetached` on the root. |
| `BottomSheet` | The Drawer parts | A Sheet fixed to the bottom edge. |
| `Dropdown` | Trigger, Content, Group, GroupLabel, Item, ItemIndicator, ItemTitle, ItemDescription, Separator, Submenu, SubmenuTrigger, SubmenuContent | Native submenus expand in place; web submenus open beside the menu. |
| `Tooltip` | Trigger, Content | Opens on hover and keyboard focus on web, and on long press on native. |

Native `BottomSheet` and bottom `Sheet` require the optional [TrueSheet](https://sheet.lodev09.com/) peer. Their shared controlled props and compound parts still apply. TrueSheet allows three detents, so native uses the first two distinct, ascending partial snap points and reserves the last detent for full height. With no snap points, the sheet sizes to its content. `isDetached` requests a form sheet on supported iPads. Native sheets on the other edges ignore `snapPoints`.

For native Popover and Select, set `nativeProps={{ presentation: 'bottom-sheet' }}` on the root. To customize the sheet, pass native props such as `{ presentation: 'bottom-sheet', detents: [0.5, 1], dismissible: true }` to Content. For custom scrollable content, use a regular scroll view with `scrollableRef`. TrueSheet handles backdrop and swipe dismissal. Existing native hosts must include TrueSheet in a new native build.

## Collections and pickers

| Component | Parts | Notes |
| --- | --- | --- |
| `ListBox` | Item, ItemIndicator, ItemTitle, ItemDescription, Section, SectionLabel | `selectionMode`, `disabledKeys`, `onAction`, and `emptyState`. |
| `ListGroup` | Item, ItemPrefix, ItemContent, ItemTitle, ItemDescription, ItemSuffix | `ItemSuffix` shows a chevron when empty. |
| `ComboBox` | InputGroup, Input, Trigger, Value, Content, and the ListBox item parts | Filters `items` while typing. |
| `Autocomplete` | Trigger, Value, ClearButton, Content, and the ListBox item parts | The search field is inside the panel. |
| `Table` | ScrollContainer, Content, Header, Column, Body, Row, Cell, SelectionCheckbox, Footer | `sortDescriptor` and `onSortChange` report sorting; the application orders the rows. |
| `Header`, `EmptyState` | — | Section heading and empty message for lists. |

`ComboBox` and `Autocomplete` take `items: readonly { value: string; label: string; isDisabled?: boolean }[]`. The value is one string, or an array with `selectionMode="multiple"`. Content builds its items from `items` when it has no children.

Native table columns have a fixed `width` or share the remaining space; they do not size to their content. Columns must be direct children of Header, and cells of Row. Column resizing, tree rows, incremental loading, drag and drop, and virtualization are web-only.

The primary Table card keeps its corners at the scroll viewport edges, with an inner radius equal to the outer radius minus the inset. Its top corners follow the measured start of Body, including when the header wraps. Web masks the scroll container; native uses noninteractive corner covers in the surrounding surface color over the ScrollView, whose rounded clipping handles the bottom corners. Keep Header and Body inside the same Content and ScrollContainer so column alignment and scrolling stay shared. Native corner treatments have been checked statically; native runtime appearance has not been verified.

The secondary Table header paints its rounded background behind the scroll viewport on both platforms. Its height follows Header layout, and both visible ends stay rounded while the columns scroll; the body remains transparent. Its corners and horizontal scrolling were visually checked in desktop and phone-sized web viewports. The example consumes compiled package exports, so rebuild the package after adapter changes and restart Metro with `--clear` if its running preview still serves older markup.

## Forms

| Component | Parts | Notes |
| --- | --- | --- |
| `Form` | Submit | `onSubmit` runs after native browser validation on web. Native has no form element, so it dismisses the keyboard and calls `onSubmit`. |
| `Fieldset` | Legend, Group, Actions | Native dims and blocks a disabled group; also disable its controls for screen readers. |
| `CheckboxGroup` | Item | `value` is a string array. |
| `SwitchGroup` | — | `orientation` for related switches. |
| `ControlField` | Indicator | The whole row toggles a `checkbox` or `switch`. |
| `NumberField` | Group, Input, DecrementButton, IncrementButton | `minValue`, `maxValue`, `step`, and `formatOptions`. |
| `ErrorMessage` | — | Error text that does not belong to one field. |

## Dates and times

Values are [`@internationalized/date`](https://react-spectrum.adobe.com/internationalized/date/index.html) objects, which is an existing peer. `DateValue` is a `CalendarDate`, `CalendarDateTime`, or `ZonedDateTime`; `TimeValue` also accepts `Time`; `DateRange` has a `start` and an `end`.

| Component | Parts | Notes |
| --- | --- | --- |
| `Calendar` | Header, Heading, PreviousButton, NextButton, Grid, Cell, CellIndicator, YearPickerTrigger, YearPickerGrid | Renders a complete calendar when it has no children. |
| `RangeCalendar` | The Calendar parts | The first press starts a range and the second completes it. |
| `DateField`, `TimeField` | Group, Input, Prefix, Suffix | Input renders one editable segment per unit in locale order. |
| `DatePicker` | Group, Input, Trigger, Content | Content defaults to a Calendar. |
| `DateRangePicker` | Group, Input with `part`, RangeSeparator, Trigger, Content | Content defaults to a RangeCalendar. |

```tsx
<DatePicker value={date} onValueChange={setDate}>
  <Label>Date</Label>
  <DatePicker.Group>
    <DatePicker.Input />
    <DatePicker.Trigger />
  </DatePicker.Group>
  <DatePicker.Content />
</DatePicker>
```

Dates from 1900 to 2099 are offered unless `minValue` and `maxValue` say otherwise. A partly filled field does not report a value, an impossible date such as February 30 is corrected on blur, and `null` is reported once every segment is cleared. Native formats with the locale of the JavaScript engine; web uses the React Aria `I18nProvider`. Week and day views, several separate dates, and non-Gregorian calendars are not part of the shared API.

## Colors

Colors are passed as hex, `rgb()`, `hsl()`, or `hsb()` strings, or as `HsbaColor` objects, and are reported as `HsbaColor` so a hue survives black and gray. `parseColor` and `formatColor` convert between them and preserve hex alpha precision through the web adapter's functional color conversion. Named CSS colors are not accepted.

| Component | Parts | Notes |
| --- | --- | --- |
| `ColorPicker` | Trigger, Content | Color controls inside it share its value. |
| `ColorArea` | Thumb | `xChannel` and `yChannel` default to HSB saturation and brightness. |
| `ColorSlider` | Output, Track, Thumb | `channel` is required. |
| `ColorField` | Group, Input, Prefix, Suffix | Edits a hex color, or one `channel` as a number. |
| `ColorSwatch` | — | Shows a transparency pattern behind translucent colors. |
| `ColorSwatchPicker` | Item, Swatch, Indicator | One swatch is selected. |

```tsx
<ColorPicker defaultValue="#0485F7" onValueChange={(color) => save(formatColor(color))}>
  <ColorPicker.Trigger>
    <ColorSwatch />
    <Label>Accent</Label>
  </ColorPicker.Trigger>
  <ColorPicker.Content>
    <ColorArea accessibilityLabel="Accent" />
    <ColorSlider channel="hue" accessibilityLabel="Hue" />
  </ColorPicker.Content>
</ColorPicker>
```

Native areas and sliders use Gesture Handler and draw their gradients with `react-native-svg`. Their thumbs are adjustable elements for screen readers.

## Display and feedback

| Component | Parts | Notes |
| --- | --- | --- |
| `AvatarGroup` | Count | `max` hides extra avatars behind a count. Native always draws a seam between avatars; web can clip them. |
| `Badge` | Anchor, Label | `placement` picks a corner of the Anchor. An empty badge is a dot. |
| `Kbd` | Abbr, Content | `keyValue` names a modifier or special key. |
| `Meter`, `ProgressBar` | Output, Track, Fill | `value`, `minValue`, `maxValue`, `formatOptions`, and `valueLabel`. ProgressBar also has `isIndeterminate`. |
| `ProgressCircle` | Track, TrackCircle, FillCircle | The same values around a circle. |

## Platform differences

Each component directory has an `UPSTREAM.md` with its sources and every known difference, for example [Sheet](../../src/components/sheet/UPSTREAM.md), [Table](../../src/components/table/UPSTREAM.md), and [Calendar](../../src/components/calendar/UPSTREAM.md). Hover, arrow-key navigation, and browser form submission exist only on web.

## Related documentation

- [Component API](components.md)
- [Platform support](../guides/platform-support.md)
- [Component examples](../development/component-examples.md)
