// Entries track upstream examples that require APIs outside the public adapter.
export const limitations: Readonly<Record<string, string>> = {
  'accordion-render-function':
    'The adapter accepts ReactNode children and omits the upstream render callback.',
  'avatar-custom-image-component':
    'The upstream demo composes Next.js Image with asChild. Avatar.Image owns its image element and accepts src and alt.',
  'button-render-function':
    'The DOM render override is web-specific; there is no shared custom-element rendering contract.',
  'button-ripple-effect':
    'The upstream demo uses the external DOM-only m3-ripple custom element. See PressableFeedback for the adapter ripple API.',
  'checkbox-render-props':
    'The public Checkbox children type is ReactNode, without upstream render-state callbacks.',
  'checkbox-render-function': 'The adapter omits the upstream render callback.',
  'checkbox-indeterminate':
    'Indeterminate state is available through webProps.isIndeterminate; the native adapter has no equivalent state.',
  'input-group-with-keyboard-shortcut':
    'The upstream keyboard shortcut requires DOM refs and document keyboard events.',
  'input-group-with-textarea':
    'InputGroup exposes Input, Prefix, and Suffix; the upstream TextArea compound part is not exported by the adapter.',
  'popover-render-function': 'The adapter omits the upstream render callback.',
  'radio-group-custom-indicator':
    'The adapter owns the item control and indicator; a custom indicator compound part is not exported.',
  'radio-group-render-function': 'The adapter omits the upstream render callback.',
  'search-field-with-keyboard-shortcut':
    'The upstream shortcut uses a DOM input ref and window keyboard events.',
  'search-field-render-function': 'The adapter omits the upstream render callback.',
  'select-multiple-select':
    'The public Select contract supports one string value and single selection only.',
  'select-controlled-multiple':
    'The public Select contract supports one string value and single selection only.',
  'select-with-sections':
    'Select has no shared section/group compound API. ListBox.Section and SectionLabel are exported, but native ListBox.Section collects ListBox.Item children and cannot group the distinct Select.Item collection.',
  'select-custom-indicator':
    'Select.Trigger owns the upstream indicator; the adapter does not export an indicator override.',
  'select-custom-value':
    'Select.Value accepts a placeholder, without children or a custom value renderer.',
  'select-render-function': 'The adapter omits the upstream render callback.',
  'separator-render-function': 'The adapter omits the upstream render callback.',
  'skeleton-single-shimmer':
    'The upstream Skeleton compound grouping API is not exported; independent placeholders do not reproduce one shared shimmer.',
  'slider-render-function': 'The adapter omits the upstream render callback.',
  'slider-with-steps':
    'The adapter supports step increments but does not export Slider.Steps for visible step indicators.',
  'slider-with-marks':
    'The adapter does not export Slider.Marks or Slider.Mark for value-positioned labels.',
  'slider-with-steps-and-marks':
    'The adapter does not export Slider.Steps, Slider.Marks, or Slider.Mark for step indicators and value-positioned labels.',
  'slider-range-with-steps-and-marks':
    'The adapter supports range values but does not export Slider.Steps, Slider.Marks, or Slider.Mark for indicators and labels within the selected interval.',
  'slider-vertical-with-steps-and-marks':
    'The adapter supports vertical orientation but does not export Slider.Steps, Slider.Marks, or Slider.Mark for vertical indicators and labels.',
  'switch-sizes':
    'The upstream React size prop has no native equivalent in the current Switch contract.',
  'switch-render-props':
    'The public Switch children type is ReactNode, without upstream render-state callbacks.',
  'switch-render-function': 'The adapter omits the upstream render callback.',
  'tabs-with-separator': 'The adapter does not export Tabs.Separator.',
  'tabs-render-function': 'The adapter omits the upstream render callback.',
  'tag-group-sizes':
    'The native tag group has no size prop corresponding to the upstream React sizes.',
  'tag-group-variants':
    'The native tag group has no variant prop corresponding to the upstream React variants.',
  'tag-group-render-function': 'The adapter omits the upstream render callback.',
  'textfield-render-function':
    'The DOM render override is web-specific; there is no shared custom-element rendering contract.',
  'toast-placements':
    'useToast exposes show, dismiss, and dismissAll; placement belongs to the provider-owned hosts.',
  'toast-expanded': 'The public notification manager does not expose expanded-stack configuration.',
  'toast-custom-indicator': 'ToastOptions does not accept a custom indicator.',
  'toast-custom-toast':
    'ToastOptions does not accept a custom renderer. Direct Toast roots require platform lifecycle props.',
  'toast-promise': 'The public manager has no promise or update API.',
  'toast-callbacks': 'ToastOptions does not expose onClose or other lifecycle callbacks.',
  'toast-custom-queue': 'The public manager does not expose custom queues.',
  'toast-custom-styles':
    'The provider owns managed toast rendering; ToastOptions has no className option.',
  'typography-render-props':
    'The public Typography children type is ReactNode; the upstream polymorphic DOM render override is web-specific.',
  'alert-dialog-custom-animations':
    'Entering and exiting animation classes go on the upstream Backdrop and Container. The adapter owns their className on web, and the native dialog animates through its own Reanimated configuration without a class or timing option.',
  'alert-dialog-custom-portal':
    'The upstream demo passes a DOM element as UNSTABLE_portalContainer. The shared Content has no portal container option, and the native dialog renders through its own portal host.',
  'modal-custom-animations':
    'Entering and exiting animation classes go on the upstream Backdrop and Container. The adapter owns their className on web, and the native dialog animates through its own Reanimated configuration without a class or timing option.',
  'modal-custom-portal':
    'The upstream demo passes a DOM element as UNSTABLE_portalContainer. The shared Content has no portal container option, and the native dialog renders through its own portal host.',
  'sheet-nested':
    'The adapter does not export Sheet.NestedRoot, so there is no shared contract for stacking a child sheet over its parent and scaling the parent down.',
  'tooltip-render-function':
    'The adapter omits the upstream render callback, so Tooltip.Content cannot replace its DOM element.',
  'checkbox-group-with-custom-indicator':
    'CheckboxGroup.Item owns its checkbox control and indicator, and the adapter does not export an indicator part or its render-state callback.',
  'checkbox-group-render-function':
    'The adapter omits the upstream render callback, so CheckboxGroup cannot replace its DOM element.',
  'checkbox-group-custom-styles':
    'The demo restyles the Checkbox.Control and Checkbox.Indicator slots. CheckboxGroup.Item owns those parts and exposes no class for them on either platform.',
  'form-render-function':
    'The adapter omits the upstream render callback, so Form cannot replace its DOM form element.',
  'number-field-render-function':
    'The adapter omits the upstream render callback, so NumberField cannot replace its DOM element.',
  'calendar-week-view':
    'The demo sets visibleDuration to weeks. The shared Calendar shows whole months through visibleMonths; week views are web-only and not part of the adapter contract.',
  'calendar-day-view':
    'The demo sets visibleDuration to days. The shared Calendar shows whole months through visibleMonths; day views are web-only and not part of the adapter contract.',
  'calendar-multiple-selection':
    'The demo uses selectionMode="multiple". The shared Calendar value is one DateValue, and selecting several separate days is not part of the adapter contract.',
  'calendar-international-calendar':
    'The demo wraps the calendar in a React Aria I18nProvider with an Indian calendar locale. The native calendar is Gregorian and uses the engine locale, so non-Gregorian display calendars have no shared contract.',
  'range-calendar-week-view':
    'The demo sets visibleDuration to weeks. The shared RangeCalendar shows whole months through visibleMonths; week views are web-only and not part of the adapter contract.',
  'range-calendar-day-view':
    'The demo sets visibleDuration to a chosen number of days. The shared RangeCalendar shows whole months through visibleMonths; day views are web-only and not part of the adapter contract.',
  'range-calendar-international-calendar':
    'The demo wraps the calendar in a React Aria I18nProvider with an Indian calendar locale. The native calendar is Gregorian and uses the engine locale, so non-Gregorian display calendars have no shared contract.',
  'date-field-render-function':
    "The adapter's DateField and its Group and Input parts accept no render prop, so the custom element substitution cannot be shown.",
  'time-field-render-function':
    "The adapter's TimeField and its Group and Input parts accept no render prop, so the custom element substitution cannot be shown.",
  'date-picker-render-function':
    "The adapter's DatePicker parts accept no render prop, so the custom element substitution cannot be shown.",
  'date-picker-international-calendar':
    'The adapter exposes no I18nProvider or locale prop, and native reads the engine locale, so the Indian calendar locale cannot be applied.',
  'date-range-picker-render-function':
    "The adapter's DateRangePicker parts accept no render prop, so the custom element substitution cannot be shown.",
  'date-range-picker-international-calendar':
    'The adapter exposes no I18nProvider or locale prop, and native reads the engine locale, so the Indian calendar locale cannot be applied.',
  'color-area-render-function':
    "The adapter's ColorArea and ColorArea.Thumb accept no render prop, so the custom element substitution cannot be shown.",
  'color-field-render-function':
    "The adapter's ColorField and ColorField.Group accept no render prop, so the custom element substitution cannot be shown.",
  'color-slider-render-function':
    "The adapter's ColorSlider accepts no render prop, so the custom element substitution cannot be shown.",
  'color-swatch-render-function':
    "The adapter's ColorSwatch accepts no render prop, so the custom element substitution cannot be shown.",
  'color-swatch-picker-render-function':
    "The adapter's ColorSwatchPicker accepts no render prop, so the custom element substitution cannot be shown.",
  'list-box-virtualization':
    'The adapter exports no Virtualizer or ListLayout, and native ListBox renders every item, so the 1000-item virtualized list cannot be shown as designed.',
  'list-box-render-function':
    "The adapter's ListBox and ListBox.Item accept no render prop, so the custom element substitution cannot be shown.",
  'table-async-loading':
    'The adapter has no Table.Collection, Table.LoadMore or LoadMoreContent, because load-more rows are a web-only React Aria feature without a shared API.',
  'table-expandable-rows':
    'The adapter has no tree rows, treeColumn or expandedKeys support, because expandable rows are a web-only React Aria feature without a shared API.',
  'table-column-resizing':
    'The adapter has no ResizableTableContainer or ColumnResizer, and native columns have fixed or shared widths, so column resizing cannot be shown.',
  'table-virtualization':
    'The adapter exports no Virtualizer or TableLayout, and native rows are plain flexbox rows, so the virtualized table cannot be shown as designed.',
  'table-tanstack-table':
    "The demo depends on @tanstack/react-table header groups and its column sizing state, which the example app does not include and the adapter's static columns cannot render.",
  'dropdown-with-custom-submenu-indicator':
    'Dropdown.SubmenuTrigger always renders the default submenu indicator, and the adapter exports no SubmenuIndicator part to replace it.',
  'dropdown-long-press-trigger':
    "The adapter's Dropdown root has no trigger prop or web escape hatch, so the menu cannot be set to open on long press.",
  'combo-box-asynchronous-loading':
    'The adapter exports no Collection or ListBoxLoadMoreItem and takes a static items list, so the paginated Star Wars search cannot load more results as the list scrolls.',
  'combo-box-render-function':
    "The adapter's ComboBox and its parts accept no render prop, so the custom element substitution cannot be shown.",
  'autocomplete-asynchronous-filtering':
    'The adapter takes a static items list and exports no useAsyncList, Spinner slot or async loading state, and the demo fetches a public network API, so server-side filtering cannot be shown.',
  'autocomplete-virtualization':
    'The adapter exports no Virtualizer or ListLayout and Content renders every item, so the 5,000-user virtualized list is not reproduced.',
  'autocomplete-custom-indicator':
    "Autocomplete.Trigger always appends the adapter's chevron and the adapter exports no Autocomplete.Indicator part, so the chevron cannot be replaced with a custom icon.",
  'breadcrumbs-render-function':
    "The adapter's Breadcrumbs and Breadcrumbs.Item accept no render prop, so replacing the rendered ol and li elements cannot be shown.",
  'disclosure-render-function':
    "The adapter's Disclosure and Disclosure.Content accept no render prop, so replacing their rendered elements cannot be shown.",
  'link-render-function':
    "The adapter's Link accepts no render prop, because native has no DOM element to replace. Wrap Link in a router link with asChild to change how it navigates.",
};
