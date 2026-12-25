# API overview

The package supports both a root import and component-specific subpaths. Each path uses conditional exports so Metro resolves the native adapter on iOS and Android and the browser adapter on web.

| Export | Root import | Component subpath |
| --- | --- | --- |
| `Button` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/button` |
| `PressableFeedback` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/pressable-feedback` |
| `Chip` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/chip` |
| `Card` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/card` |
| [AI Chat](chat.md) | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/chat` |
| [Voice (web)](chat.md#voice-on-web) | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/voice` |
| `Markdown` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/markdown` |
| `Typography` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/typography` |
| `Input` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/input` |
| `TextField` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/text-field` |
| `Label` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/label` |
| `Description` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/description` |
| `FieldError` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/field-error` |
| `HeroUIProvider` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/hero-ui-provider` |
| `Accordion` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/accordion` |
| `Alert` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/alert` |
| `Avatar` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/avatar` |
| `Checkbox` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/checkbox` |
| `CloseButton` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/close-button` |
| `InputGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/input-group` |
| `InputOTP` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/input-otp` |
| `Icon` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/icon` |
| `Link` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/link` |
| `LinkButton` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/link-button` |
| `Popover` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/popover` |
| `RadioGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/radio-group` |
| `ScrollShadow` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/scroll-shadow` |
| `SearchField` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/search-field` |
| `Select` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/select` |
| `Separator` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/separator` |
| `LoadingText` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/loading-text` |
| `Skeleton` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/skeleton` |
| `SkeletonGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/skeleton-group` |
| `Slider` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/slider` |
| `Spinner` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/spinner` |
| `Surface` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/surface` |
| `Switch` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/switch` |
| `SegmentedControl` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/segmented-control` |
| `Tabs` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/tabs` |
| `TagGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/tag-group` |
| `TextArea` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/text-area` |
| `Toast` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/toast` |
| `AlertDialog` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/alert-dialog` |
| `Autocomplete` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/autocomplete` |
| `AvatarGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/avatar-group` |
| `Badge` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/badge` |
| `BottomSheet` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/bottom-sheet` |
| `Breadcrumbs` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/breadcrumbs` |
| `ButtonGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/button-group` |
| `Calendar` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/calendar` |
| `CheckboxGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/checkbox-group` |
| `ColorArea` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/color-area` |
| `ColorField` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/color-field` |
| `ColorPicker` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/color-picker` |
| `ColorSlider` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/color-slider` |
| `ColorSwatch` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/color-swatch` |
| `ColorSwatchPicker` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/color-swatch-picker` |
| `ComboBox` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/combo-box` |
| `ControlField` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/control-field` |
| `DateField` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/date-field` |
| `DatePicker` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/date-picker` |
| `DateRangePicker` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/date-range-picker` |
| `Disclosure` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/disclosure` |
| `DisclosureGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/disclosure-group` |
| `Drawer` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/drawer` |
| `Dropdown` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/dropdown` |
| `EmptyState` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/empty-state` |
| `ErrorMessage` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/error-message` |
| `Fieldset` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/fieldset` |
| `Form` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/form` |
| `Header` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/header` |
| `Kbd` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/kbd` |
| `ListBox` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/list-box` |
| `ListGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/list-group` |
| `Meter` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/meter` |
| `Modal` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/modal` |
| `NumberField` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/number-field` |
| `Pagination` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/pagination` |
| `ProgressBar` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/progress-bar` |
| `ProgressCircle` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/progress-circle` |
| `RangeCalendar` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/range-calendar` |
| `Sheet` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/sheet` |
| `SwitchGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/switch-group` |
| `Table` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/table` |
| `TimeField` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/time-field` |
| `ToggleButton` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/toggle-button` |
| `ToggleButtonGroup` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/toggle-button-group` |
| `Toolbar` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/toolbar` |
| `Tooltip` | `@nh-kng/react-native-heroui` | `@nh-kng/react-native-heroui/tooltip` |

The shared Uniwind style entry is `@nh-kng/react-native-heroui/styles/index.css`; see [quick start](../getting-started/quick-start.md). The existing platform entries remain available as `@nh-kng/react-native-heroui/styles/native.css` and `@nh-kng/react-native-heroui/styles/web.css`.

`useToast` is exported from the root and `/toast`. `parseColor` and `formatColor` are exported from the root and every color subpath.

Cross-platform adapters expose platform-specific `nativeProps` and `webProps` options typed from the corresponding locally owned component. These options are ignored on the inactive platform. Adapter-owned values such as `isLoading`, `isPending`, `isInvalid`, mapped input props, children, class names, and refs cannot be overridden through an escape hatch.

- [Component API](components.md)
- [Expanded components](expanded-components.md) — overlays, collections, forms, dates, colors, and feedback.
- [Markdown](markdown.md) — themed typography, rich content, slots, copying, and extension hooks.
- [Type conventions](types.md)
- [Platform support](../guides/platform-support.md)

See [SegmentedControl](segmented-control.md) for its single-selection API, compound parts, and automatic indicator.
