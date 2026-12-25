export const exampleNotes: Readonly<Record<string, string>> = {
  'tag-group-with-error-message':
    'TagGroup.Item and TagGroup.Label replace the upstream Tag while preserving controlled Amenities selection, its description, and the standalone ErrorMessage.',
  'slider-custom-output':
    'Controlled app state supplies the range output and two indexed thumbs. The adapter accepts ReactNode children rather than the upstream output and track render callbacks.',
  'select-required':
    'Required-field semantics are available through webProps. Native Select has no required-field option.',
  'input-types':
    'The shared numeric keyboard maps to inputMode on web; it does not expose the browser number input spinner.',
  'checkbox-with-description':
    'The adapter owns the inner control composition. Helper text is explicitly associated with aria-describedby on web and an accessibilityHint on native.',
  'checkbox-invalid':
    'The adapter owns the inner control composition. Error text is explicitly associated with aria-describedby on web and an accessibilityHint on native.',
  'spinner-speed':
    'Speed customization uses the documented web animation classes. Native retains the default speed because the public adapter does not export Spinner.Indicator.',
  'select-variants':
    'Web forwards primary and secondary variants. Native uses its default trigger; the native trigger variants are default and unstyled.',
  'select-with-clear-button':
    'A separate clear action resets the shared controlled value; Select.ClearButton is not exported by the adapter.',
  'avatar-variants':
    'Web uses the upstream soft/default variant. Native demonstrates equivalent color treatments with utility classes.',
  'button-loading-state': 'The upload is simulated locally and finishes after two seconds.',
  'button-social': 'Visual composition only. Authentication is not connected.',
  'button-custom-variants':
    'The custom treatment uses className while retaining the public Button variant contract.',
  'checkbox-form': 'Submission uses local React state in place of HTML FormData.',
  'input-group-with-copy-suffix':
    'Copies the current field value. Web uses the browser clipboard and native uses expo-clipboard; the icon and accessible name report the result for two seconds.',
  'input-group-with-icon-prefix-and-copy-suffix':
    'Copies the current field value. Web uses the browser clipboard and native uses expo-clipboard; the icon and accessible name report the result for two seconds.',
  'input-group-password-with-toggle':
    'Input type is set through webProps; native uses secureTextEntry.',
  'radio-group-horizontal': 'Web sets semantic orientation; native uses a horizontal layout.',
  'scroll-shadow-visibility-change':
    'The visibility callback is available on web. Native still demonstrates scrolling and shadows.',
  'select-asynchronous-loading':
    'Data loading is simulated locally, including an empty state and a failure with retry.',
  'separator-variants':
    'Web exposes default, secondary, and tertiary variants. Native exposes thin/thick and thickness; this preview demonstrates three native thicknesses.',
  'switch-form': 'Preferences are saved in local React state for this demo.',
  'tabs-vertical':
    'Vertical orientation is supported by webProps. Native uses the existing horizontal tabs behavior.',
  'tabs-secondary-vertical':
    'Web demonstrates a vertical secondary variant. Native demonstrates the horizontal secondary variant.',
  'tabs-vertical-alignment':
    'Web supports vertical orientation and start alignment. Native uses its horizontal tabs behavior.',
  'tabs-overflow':
    'Web supplies the upstream overflow controls. Native uses a horizontal ScrollView around the public tab list.',
  'tag-group-with-list-data':
    'The list is managed with React state instead of the upstream useListData utility.',
  'textarea-rows':
    'Web demonstrates rows and vertical resizing. Native sets numberOfLines; browser-style drag resizing is unavailable.',
  'typography-prose':
    'Rich text is composed with the public typography primitives; the adapter does not expose the web prose wrapper.',
  'alert-dialog-controlled':
    'The adapter has no useOverlayState hook, so this preview shows the useState half of the upstream demo; isOpen and onOpenChange cover the same open, close, and toggle operations.',
  'alert-dialog-custom-backdrop':
    'The backdrop gradient is a web style option. Native tints its overlay with a solid red, because the overlay draws no CSS gradients.',
  'alert-dialog-dismiss-behavior':
    'The adapter ties Escape, backdrop presses, and the Android back button to one isDismissable prop, so the second dialog opts in to dismissal instead of toggling isKeyboardDismissDisabled on its own.',
  'alert-dialog-close-methods':
    'AlertDialog.Close replaces slot="close", and controlled state replaces the Dialog render-prop close function, which the adapter does not expose.',
  'alert-dialog-custom-styles':
    'Content className styles the dialog surface. The adapter owns backdrop classes, so this preview uses the blur variant without the upstream overlay tint, and the decorative glow is a translucent band rather than a gradient.',
  'modal-scroll-comparison':
    'Outside scrolling is a web container option. Native Body always scrolls inside the dialog, so both choices scroll inside on native.',
  'modal-controlled':
    'The adapter has no useOverlayState hook, so this preview shows the useState half of the upstream demo; isOpen and onOpenChange cover the same open, close, and toggle operations.',
  'modal-with-form':
    'Form.Submit replaces the form attribute on the submit button, and controlled state closes the modal after submission. Submission is local; nothing is sent.',
  'modal-custom-backdrop':
    'The backdrop gradient is a web style option. Native darkens its overlay with a solid color, because the overlay draws no CSS gradients.',
  'modal-dismiss-behavior':
    'The adapter ties Escape, backdrop presses, and the Android back button to one isDismissable prop, so the second modal shows the default dismissal instead of disabling Escape alone with isKeyboardDismissDisabled.',
  'modal-close-methods':
    'Modal.Close replaces slot="close", and controlled state replaces the Dialog render-prop close function, which the adapter does not expose.',
  'modal-custom-styles':
    'Content className styles the dialog surface. The adapter owns backdrop classes, so this preview uses the blur variant without the upstream overlay tint, and the decorative glow is a translucent band rather than a gradient.',
  'drawer-controlled':
    'The adapter has no useOverlayState hook, so this preview shows the useState half of the upstream demo; isOpen and onOpenChange cover the same open, close, and toggle operations.',
  'drawer-with-form':
    'Form.Submit replaces the form attribute on the submit button, and controlled state closes the drawer after submission. Submission is local; nothing is sent.',
  'drawer-navigation':
    'Navigation rows close the drawer; they do not route anywhere in the gallery.',
  'sheet-snap-points':
    'Numeric snap points are given in pixels. Native converts them to TrueSheet detents and uses the system backdrop.',
  'sheet-snap-points-custom-fade':
    'Web uses all three partial snap points and the configured fade. Native uses the first two partial points and reserves the third detent for full height.',
  'sheet-placements':
    'Native left, right, and top sheets use edge panels. Native bottom sheets use TrueSheet and request a form presentation on supported iPads.',
  'sheet-with-form':
    'Form.Submit replaces the form attribute on the submit button, and controlled state closes the sheet after submission. Submission is local; nothing is sent.',
  'sheet-professions-picker':
    'The occupation list is shortened and renders without virtualization, because the adapter does not export Virtualizer. SearchField variant is a web option.',
  'tooltip-basic': 'Tooltips open on hover and keyboard focus on web and on long press on native.',
  'tooltip-custom-trigger':
    'Tooltip.Trigger takes one focusable element, so the avatar, chip, and icon are wrapped in PressableFeedback with an accessible name. The upstream ping animation on the status dot is omitted.',
  'checkbox-group-indeterminate':
    'Select all is a standalone Checkbox. Its indeterminate state is set through webProps on web; native has no indeterminate state and shows the box unchecked until every option is selected.',
  'checkbox-group-validation':
    'Submission uses local React state in place of HTML FormData, and the error appears after submitting with nothing selected.',
  'checkbox-group-features-and-addons':
    'CheckboxGroup.Item owns the checkbox control, so it keeps its default position; the card background follows the controlled selection.',
  'error-message-basic': 'TagGroup selection is controlled with a ReadonlySet of keys.',
  'fieldset-basic':
    'Validation runs in local React state on submit, in place of TextField validate callbacks and HTML FormData. Cancel clears the fields because there is no form reset on native.',
  'fieldset-on-surface':
    'Validation runs in local React state on submit, in place of TextField validate callbacks and HTML FormData. Cancel clears the fields because there is no form reset on native.',
  'fieldset-custom-styles':
    'Validation runs in local React state on submit. The shell uses a solid neutral background instead of the upstream gradient and ring, which native views do not draw.',
  'form-basic':
    'Validation runs in local React state on submit, in place of TextField validate callbacks and HTML FormData. Reset clears the fields because there is no form reset on native, and the result is shown instead of an alert.',
  'form-custom-styles':
    'Native has no browser required-field check, so the demo shows its own error when the email is empty.',
  'number-field-validation':
    'The invalid values are held in local state so you can step or type them back into range, which clears the error.',
  'number-field-form-example':
    'Ordering is simulated with a timer in local state; nothing is sent. An empty field is NaN in the adapter rather than undefined.',
  'number-field-with-format-options':
    "Native formats with the JavaScript engine's Intl support, so the unit and accounting styles depend on the device's locale data.",
  'number-field-custom-icons':
    'The custom icons are text glyphs instead of the upstream inline SVGs.',
  'number-field-with-chevrons': 'The chevrons are text glyphs instead of the upstream inline SVGs.',
  'number-field-custom-styles': 'The hover color applies on web; native has no hover state.',
  'calendar-year-picker':
    'YearPickerTrigger and YearPickerGrid render their heading, indicator, and year cells themselves, in place of the upstream trigger heading, indicator, and cell render function.',
  'calendar-controlled':
    'The week start comes from the locale the JavaScript engine reports, in place of the React Aria useLocale hook, which is web-only.',
  'calendar-unavailable-dates':
    'Weekends follow the locale the JavaScript engine reports, in place of the React Aria useLocale hook, which is web-only.',
  'calendar-weeks-in-month':
    'weeksInMonth is a web option. Native shows only the weeks the month needs.',
  'calendar-with-indicators':
    'Cell children replace the day number, so the demo renders date.day itself; the upstream render props are not exposed.',
  'calendar-custom-icons': 'The custom navigation icons are text chevrons instead of inline SVGs.',
  'calendar-multiple-months':
    'Both months share one header whose heading names the visible range, because the adapter Heading has no month offset. Grid monthOffset places the second month.',
  'calendar-booking-calendar':
    'Weekends follow the locale the JavaScript engine reports. Cell children render the day number and indicator, since the upstream isUnavailable render prop is not exposed.',
  'calendar-custom-styles':
    'The upstream cell classes target web data attributes for hover, selection, today, and outside-month states. The adapter Cell has no state render props, so the preview keeps the default state colors and applies the shape and container styles.',
  'range-calendar-year-picker':
    'YearPickerTrigger and YearPickerGrid render their heading, indicator, and year cells themselves, in place of the upstream trigger heading, indicator, and cell render function.',
  'range-calendar-controlled':
    'The week start comes from the locale the JavaScript engine reports, in place of the React Aria useLocale hook, which is web-only.',
  'range-calendar-weeks-in-month':
    'weeksInMonth is a web option. Native shows only the weeks the month needs.',
  'range-calendar-with-indicators':
    'Cell children replace the day number, so the demo renders date.day itself; the upstream render props are not exposed.',
  'range-calendar-booking-calendar':
    'Weekends follow the locale the JavaScript engine reports. Cell children render the day number and indicator, since the upstream isUnavailable render prop is not exposed.',
  'range-calendar-multiple-months':
    'Both months share one header whose heading names the visible range, because the adapter Heading has no month offset. Grid monthOffset places the second month.',
  'range-calendar-custom-styles':
    'The upstream cell classes target web data attributes for hover, today, and selection start and end. The adapter Cell has no state render props, so the preview keeps the default range colors and applies the shape and container styles.',
  'date-field-variants':
    'The adapter sets variant on the DateField root instead of DateField.Group.',
  'date-field-on-surface':
    'The secondary variant is set on the DateField root instead of DateField.Group.',
  'date-field-granularity':
    "The granularity picker uses the adapter's items-based Select, and the info icon is an icon-only Button trigger whose tooltip uses bottom placement because the adapter has no start or end alignment. The field remounts on change so the matching default value applies.",
  'date-field-form-example':
    'Form.Submit wraps the Button, the loading state uses isLoading, and the submitted value is shown under the form instead of logged to the console.',
  'date-field-custom-styles':
    'The secondary variant is set on the DateField root, and Input renders its own segments instead of a segment render function.',
  'time-field-on-surface':
    'The secondary variant is set on the TimeField root instead of TimeField.Group.',
  'time-field-form-example':
    'Form.Submit wraps the Button, the loading state uses isLoading, and the submitted value is shown under the form instead of logged to the console.',
  'time-field-custom-styles':
    'TimeField.Input renders its own segments, so the segment class is applied to the Input instead of a segment render function, and focus-within ring classes are omitted.',
  'date-picker-basic':
    'DatePicker.Group, Input and Trigger replace DateField.Group, Segment and the Suffix-wrapped TriggerIndicator, and DatePicker.Content holds the composed Calendar.',
  'date-picker-format-options':
    "The adapter has no render-function state, so the time is edited in the field's segments instead of a TimeField in the popover. Hide timezone applies through webProps on web only.",
  'date-picker-form-example': 'Form.Submit wraps the Button, and the loading state uses isLoading.',
  'date-picker-with-custom-indicator':
    'DatePicker.Trigger children replace the default calendar icon instead of TriggerIndicator children.',
  'date-picker-custom-styles':
    'The secondary variant is set on the DatePicker root, and the selected-cell data attribute classes are left to the default Calendar styles.',
  'date-range-picker-basic':
    'DateRangePicker.Group, the start and end Inputs and Trigger replace DateField.Group, Segment and the Suffix-wrapped TriggerIndicator, and DateRangePicker.Content holds the composed RangeCalendar.',
  'date-range-picker-format-options':
    "The adapter has no render-function state, so start and end times are edited in the field's segments instead of TimeFields in the popover, and the formatted summary is omitted. Hide timezone applies through webProps on web only.",
  'date-range-picker-form-example':
    'Form.Submit wraps the Button, and the loading state uses isLoading.',
  'date-range-picker-with-custom-indicator':
    'DateRangePicker.Trigger children replace the default calendar icon instead of TriggerIndicator children.',
  'date-range-picker-custom-styles':
    'The secondary variant is set on the DateRangePicker root, and the selected-cell data attribute classes are left to the default RangeCalendar styles.',
  'color-area-space-and-channels':
    "The selects use the adapter's items-based Select, and the value preview uses Typography.Code with formatColor instead of Color.toString.",
  'color-area-controlled':
    "The adapter's onValueChange returns an HsbaColor, so the hex text comes from formatColor.",
  'color-area-custom-styles':
    'React-only border and ring utility variants on the thumb are reduced to classes that both platforms support.',
  'color-field-variants':
    'The adapter sets variant on the ColorField root instead of ColorField.Group.',
  'color-field-on-surface':
    'The secondary variant is set on the ColorField root instead of ColorField.Group.',
  'color-field-invalid':
    'ColorField.Input owns its text, so the second field shows not-a-color as a placeholder instead of a typed default value.',
  'color-field-form-example':
    'Form.Submit wraps the Button, the loading state uses isLoading, and the saved hex value is shown under the form instead of logged to the console.',
  'color-field-custom-styles':
    'The secondary variant is set on the ColorField root, and focus-within and placeholder variants are omitted.',
  'color-picker-controlled':
    'The shuffle icon is a text glyph, and the ColorField variant is set on its root.',
  'color-picker-with-fields':
    "The color space picker uses the adapter's items-based Select, and the channel fields sit in a row instead of a CSS grid.",
  'color-picker-with-sliders': "The color space picker uses the adapter's items-based Select.",
  'color-slider-basic':
    'The preview passes channel hue, so the Label shows Hue instead of the label React Aria derives from the channel.',
  'color-slider-vertical':
    "The saturation slider sets colorSpace hsl because the adapter's saturation defaults to hsb.",
  'color-slider-channels':
    "The saturation slider sets colorSpace hsl because the adapter's saturation defaults to hsb, and formatColor replaces Color.toString.",
  'color-slider-custom-styles':
    'React-only important modifiers, pseudo-element radii and ring utilities on the track and thumb are reduced to classes that both platforms support.',
  'color-swatch-accessibility':
    'colorName is passed through webProps because the native swatch has no color name description.',
  'color-swatch-custom-styles':
    'The style render function becomes static styles: boxShadow on both platforms, a CSS gradient on web and experimental_backgroundImage on native.',
  'color-swatch-picker-controlled':
    'formatColor replaces Color.toString for the selected hex text.',
  'color-swatch-picker-custom-indicator': 'The heart icon is a text glyph.',
  'color-swatch-picker-custom-styles':
    'The ring utility is omitted because native has no ring support.',
  'list-box-default':
    'Each item composes Avatar, Label and Description in a flex View instead of a div.',
  'list-box-with-disabled-items':
    'ListBox.SectionLabel replaces Header, icons are text glyphs, and the pressed key is shown under the list instead of in a browser alert.',
  'list-box-with-sections':
    'ListBox.SectionLabel replaces Header, icons are text glyphs, and the pressed key is shown under the list instead of in a browser alert.',
  'list-box-controlled':
    'ListBox.ItemIndicator renders its children only while the item is selected, so the check glyph replaces the isSelected render function.',
  'list-box-custom-check-icon':
    'ListBox.ItemIndicator renders its children only while the item is selected, so the check glyph replaces the isSelected render function.',
  'list-box-custom-styles':
    'The focused and selected data attribute background classes are left to the default ListBox styles.',
  'table-basic':
    'Every Column and Row takes an id because the adapter builds the native table from them.',
  'table-sorting':
    "Sortable columns render the adapter's sort indicator, so the SortableColumnHeader render function is not needed.",
  'table-selection':
    'Table.SelectionCheckbox replaces the Checkbox with slot selection in the header and in each row.',
  'table-pagination':
    'Rows and cells are mapped directly instead of using the Header columns and Table.Collection render functions.',
  'table-empty-state':
    'Table.Body emptyState replaces renderEmptyState, and the tray icon is a text glyph.',
  'table-custom-cells':
    "Table.SelectionCheckbox replaces the Checkbox with slot selection, the adapter's sort indicator replaces SortableColumnHeader, minWidth replaces min-w classes, and icons are text glyphs.",
  'table-custom-styles':
    'Alternate rows receive their background class directly instead of the even variant, and the ring utility is omitted because native has no ring support.',
  'dropdown-default':
    'Dropdown.Trigger wraps the Button, Dropdown.Content replaces Popover and Menu, Dropdown.ItemTitle replaces Label, and the console logging from onAction is omitted.',
  'dropdown-with-icons':
    'Icons are text glyphs, and Kbd sits in the item without the keyboard slot.',
  'dropdown-with-descriptions':
    'Icons are text glyphs, Dropdown.ItemTitle and ItemDescription replace Label and Description, and Kbd sits in the item without the keyboard slot.',
  'dropdown-with-disabled-items':
    'Dropdown.Group and GroupLabel replace Section and Header, and the delete item uses isDisabled instead of disabledKeys on the menu.',
  'dropdown-with-sections':
    'Dropdown.Group and GroupLabel replace Section and Header, and Dropdown.Separator replaces Separator.',
  'dropdown-with-multiple-selection':
    'Selection lives on Dropdown.Group, so Orange and Pear sit in the same labelled group as the first three fruits.',
  'dropdown-controlled':
    'Selection lives on a Dropdown.Group around the items instead of the menu.',
  'dropdown-with-single-selection':
    'Selection lives on Dropdown.Group, so Orange and Pear sit in the same labelled group as the first three fruits.',
  'dropdown-single-with-custom-indicator':
    'Dropdown.ItemIndicator renders its children only while selected, so a check glyph replaces the SVG render function, and all fruits share one selection group.',
  'dropdown-with-section-level-selection':
    "Dropdown.Group carries each section's selection, and Kbd sits in the item without the keyboard slot.",
  'dropdown-with-submenus':
    'Dropdown.Submenu with SubmenuTrigger and SubmenuContent replaces nested SubmenuTrigger, Popover and Menu. Native submenus expand in place.',
  'dropdown-custom-trigger':
    'The Avatar sits in a ghost Button because Dropdown.Trigger takes one pressable element, and the profile header is a disabled first item because Content accepts only menu parts.',
  'dropdown-custom-styles':
    'The focused data attribute background classes are left to the default item styles.',
  'combo-box-default':
    'The items prop supplies the options, and ComboBox.Content renders them with a checkmark instead of hand-written ListBox items.',
  'combo-box-required':
    'Web blocks submission through native validation. On native, the FieldError appears after a submit without a choice, and the success message replaces the browser alert.',
  'combo-box-disabled': 'defaultValue replaces defaultSelectedKey.',
  'combo-box-with-disabled-options':
    'Disabled options are marked with isDisabled in items instead of disabledKeys.',
  'combo-box-with-sections':
    'ComboBox.Section and SectionLabel replace ListBox.Section and Header inside ComboBox.Content.',
  'combo-box-controlled': 'value and onValueChange replace selectedKey and onSelectionChange.',
  'combo-box-default-selected-key': 'defaultValue replaces defaultSelectedKey.',
  'combo-box-custom-indicator': 'ComboBox.Trigger children replace the chevron with a text glyph.',
  'combo-box-custom-filtering':
    'defaultFilter is passed through webProps. Native always filters by a case- and accent-insensitive contains match, which this filter reproduces.',
  'combo-box-form-value':
    "formValue and name are passed through webProps. The message is built from controlled values because the adapter's onSubmit receives no FormData.",
  'combo-box-validation-behavior':
    'validationBehavior and name are passed through webProps; native has no browser constraint validation, so both forms submit there.',
  'combo-box-custom-validation':
    'The validate function becomes controlled isInvalid and FieldError text shown after the first submit, so it works on both platforms.',
  'combo-box-read-only': 'defaultValue replaces defaultSelectedKey.',
  'combo-box-on-surface':
    'Web blocks submission through native validation. On native, the FieldError appears after a submit without a choice, and the success message replaces the browser alert.',
  'combo-box-custom-styles':
    'Focus-within ring, transition and focused or selected data attribute classes are omitted because native has no matching states.',
  'autocomplete-default':
    'Autocomplete.Value has no render function, so selected states appear as removable tags in a TagGroup below the field instead of inside the trigger. Content supplies the search field and empty state.',
  'autocomplete-variants':
    'Multiple-selection tags are shown below each field because Autocomplete.Value has no render function.',
  'autocomplete-required':
    'Web blocks submission through native validation. On native, each FieldError appears after a submit with a missing choice, and the success message replaces the browser alert.',
  'autocomplete-with-disabled-options':
    'Disabled options are marked with isDisabled in items instead of disabledKeys.',
  'autocomplete-allows-empty-collection':
    'allowsEmptyCollection is passed through webProps; native always opens the empty popover and shows the empty state.',
  'autocomplete-with-sections':
    'Autocomplete.Section and SectionLabel replace ListBox.Section and Header inside Autocomplete.Content.',
  'autocomplete-multiple-select':
    'Selected states appear as removable tags below the field because Autocomplete.Value has no render function.',
  'autocomplete-user-selection':
    "The trigger shows the selected user's name; the avatar-in-trigger layout needs Autocomplete.Value's render function, which the adapter does not expose.",
  'autocomplete-user-selection-multiple':
    'Selected users appear as removable text tags below the field because Autocomplete.Value has no render function; the tags omit avatars.',
  'autocomplete-location-search':
    'The simulated loading state is omitted because the adapter has no custom filter callback; the empty state reads No cities found.',
  'autocomplete-tag-group-selection':
    'Selected tags appear below the field because Autocomplete.Value has no render function.',
  'autocomplete-email-recipients':
    'Selected recipients appear as removable tags below the field because Autocomplete.Value has no render function.',
  'autocomplete-custom-styles':
    'Focus-within rings and focused or selected data attribute classes are omitted, and the selected tags appear below the field because Autocomplete.Value has no render function.',
  'autocomplete-custom-value':
    'Autocomplete.Value has no render function, so the trigger shows the item label, which combines the symbol, code and name, as plain text instead of styled spans.',
  'breadcrumbs-basic':
    'onNavigate keeps the # links inside the gallery instead of navigating the page or opening a URL on native.',
  'breadcrumbs-custom-separator':
    'A text triangle replaces the inline SVG separator because the separator prop takes any node and the gallery has no SVG renderer on native.',
  'breadcrumbs-custom-styles':
    'Hover classes apply on web only; native links underline while pressed.',
  'disclosure-basic':
    'Disclosure.Trigger is styled as a secondary pill instead of a Button with slot trigger, and text glyphs replace the QR code and Apple icons.',
  'disclosure-custom-styles':
    'Disclosure.Trigger takes the bordered styles directly; the gradient and dark-mode classes are omitted.',
  'disclosure-group-basic':
    'Each Disclosure.Trigger switches between a filled and a transparent pill from expandedKeys, replacing the Button variant swap.',
  'disclosure-group-controlled':
    'The previous and next buttons compute the open item from expandedKeys because the adapter does not export useDisclosureGroupNavigation.',
  'disclosure-group-custom-styles':
    'Disclosure.Trigger replaces the ghost Button with slot trigger.',
  'pagination-custom-icons':
    'Text arrows replace the Iconify arrow icons inside PreviousIcon and NextIcon.',
  'pagination-custom-styles':
    'Hover classes apply on web only; the active link uses the accent classes on both platforms.',
  'button-group-basic':
    'Text glyphs replace the Gravity UI icons. The merge menu uses Dropdown.Trigger and Dropdown.Content with ItemTitle and ItemDescription.',
  'button-group-orientation':
    'Text alignment glyphs replace the Gravity UI vector icons in both orientations.',
  'button-group-with-icons':
    'Text glyphs and emoji replace the Gravity UI vector icons in the labeled and icon-only groups.',
  'button-group-full-width':
    'Text alignment glyphs replace the Gravity UI vector icons in the full-width icon group.',
  'button-group-custom-styles': 'The data-hovered class applies on web only.',
  'toggle-button-basic':
    'Text hearts replace the Gravity UI icons; ToggleButton.Label picks up the selected and variant colors.',
  'toggle-button-controlled':
    'onSelectedChange replaces onChange, and the render function child switches the heart and label.',
  'toggle-button-custom-styles':
    'Selected classes come from controlled state because native has no data-selected attribute variants.',
  'toggle-button-group-basic':
    'Letters styled bold, italic, underline and strikethrough replace the Gravity UI formatting icons.',
  'toggle-button-group-custom-styles':
    'isDetached removes the segment corners, and selected classes come from controlled state instead of data-selected variants.',
  'toolbar-basic': 'Text glyphs replace the Gravity UI icons.',
  'toolbar-custom-styles':
    'isDetached removes the segment corners, and selected classes come from controlled state instead of data-selected variants.',
  'meter-basic':
    'Like the upstream preview, no value is passed, so the meter starts at its minimum.',
  'progress-bar-basic':
    'Like the upstream preview, no value is passed, so the bar starts at its minimum.',
  'progress-bar-custom-value':
    'NumberField onValueChange replaces onChange and ignores cleared input. Select takes items with the variant passed through webProps, and the vertical separator for wide layouts is omitted.',
  'progress-circle-custom-svg':
    'Web passes viewBox, cx, cy, r and strokeWidth through webProps. Native keeps its fixed 36-unit geometry and radius and only changes the stroke width through nativeProps.',
  'progress-circle-custom-styles':
    'Stroke classes and the round line cap apply on web; native circles take their colors from the theme tokens and already use a round cap on the fill.',
  'avatar-group-overlap':
    'A tinted border box replaces the animated striped CSS backdrop. Native draws a background-colored seam for both overlap modes; the transparent clip mask is web only.',
  'avatar-group-custom-styles':
    'The overlap and seam CSS variables apply on web only, and an emoji replaces the Gravity UI person icon.',
  'badge-with-content': 'A bell emoji inside Badge.Label replaces the Gravity UI bell icon.',
  'kbd-inline-usage':
    'Native text cannot contain views, so each sentence is a wrapping row of text and Kbd elements.',
  'kbd-instructional-text':
    'Each list item is a wrapping row of text and Kbd elements instead of an li with inline Kbd.',
  'kbd-special-keys':
    'Native text cannot contain views, so each sentence is a wrapping row of text and Kbd elements.',
  'kbd-custom-styles':
    'The text color classes are repeated on Kbd.Abbr and Kbd.Content because native text does not inherit color from the Kbd view.',
  'link-basic':
    'Link.Label holds the text on both platforms. Bare text also works, and native wraps it in a label.',
  'link-underline-and-offset':
    'The classes repeat on Link.Label because native text does not inherit from its pressable. Native has no hover underline and ignores the offset utilities.',
  'link-custom-icon':
    'Icons come from the Icon component, which follows the link color on both platforms.',
  'link-custom-styles':
    'Text classes sit on Link.Label, and hover, decoration color, and offset classes are left out because native has no equivalent.',
};
