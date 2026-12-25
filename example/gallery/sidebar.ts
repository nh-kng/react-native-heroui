import { expandedPages, isExpandedName, type ExpandedName } from './expanded/pages';
import type { ComponentName } from './component-names';

export type GuideId =
  | 'introduction'
  | 'quick-start'
  | 'all-components'
  | 'platform-support'
  | 'colors'
  | 'text-styles'
  | 'effect-styles'
  | 'radius'
  | 'theming'
  | 'dark-mode'
  | 'chats'
  | 'recording';

export const markdownPages = {
  'code-blocks': {
    title: 'Markdown Code Blocks',
    description: 'Explore fenced code, syntax highlighting, line numbering, wrapping, and copying.',
  },
  latex: {
    title: 'Markdown LaTeX',
    description: 'Typeset inline and display math, from simple equations to matrices.',
  },
  mermaid: {
    title: 'Markdown Mermaid',
    description: 'Render diagrams on web and view their fenced source on native.',
  },
  streaming: {
    title: 'Markdown Streaming',
    description: 'Preview partially received Markdown and try copying code from a stream.',
  },
  customization: {
    title: 'Markdown Customization',
    description: 'Style Markdown slots and supply custom math and diagram renderers.',
  },
};

export type MarkdownPageId = keyof typeof markdownPages;
const markdownPageOrder: readonly MarkdownPageId[] = [
  'code-blocks',
  'latex',
  'mermaid',
  'streaming',
  'customization',
];

export type PageId =
  | { kind: 'guide'; id: GuideId }
  | { kind: 'component'; id: ComponentName }
  | { kind: 'markdown'; id: MarkdownPageId };

export interface SidebarGroup {
  title: string;
  pages: readonly PageId[];
}

export interface SidebarSection {
  title: string;
  /** Where the section's breadcrumb leads. */
  page: PageId;
  groups: readonly SidebarGroup[];
}

const guide = (id: GuideId): PageId => ({ kind: 'guide', id });
const component = (id: ComponentName): PageId => ({ kind: 'component', id });

export const guideTitles: Record<GuideId, string> = {
  introduction: 'Introduction',
  'quick-start': 'Quick Start',
  'all-components': 'All Components',
  'platform-support': 'Platform Support',
  colors: 'Colors',
  'text-styles': 'Text Styles',
  'effect-styles': 'Effect Styles',
  radius: 'Radius',
  theming: 'Theming',
  'dark-mode': 'Dark Mode',
  chats: 'Chats Prototype',
  recording: 'Recording Prototype',
};

/** Component groups follow the HeroUI React documentation sidebar order; package-authored components join the closest category alphabetically. */
const componentGroups = {
  Buttons: [
    'Button',
    'ButtonGroup',
    'CloseButton',
    'LinkButton',
    'ToggleButton',
    'ToggleButtonGroup',
  ],
  Forms: [
    'Checkbox',
    'CheckboxGroup',
    'ControlField',
    'Description',
    'ErrorMessage',
    'FieldError',
    'Fieldset',
    'Form',
    'Input',
    'InputGroup',
    'InputOTP',
    'Label',
    'NumberField',
    'RadioGroup',
    'SearchField',
    'TextArea',
    'TextField',
  ],
  'Date and Time': [
    'Calendar',
    'DateField',
    'DatePicker',
    'DateRangePicker',
    'RangeCalendar',
    'TimeField',
  ],
  Colors: [
    'ColorArea',
    'ColorField',
    'ColorPicker',
    'ColorSlider',
    'ColorSwatch',
    'ColorSwatchPicker',
  ],
  Navigation: [
    'Accordion',
    'Breadcrumbs',
    'Disclosure',
    'DisclosureGroup',
    'Link',
    'Pagination',
    'Tabs',
  ],
  Overlays: [
    'AlertDialog',
    'BottomSheet',
    'Drawer',
    'Dropdown',
    'Modal',
    'Popover',
    'Sheet',
    'Toast',
    'Tooltip',
  ],
  Collections: ['EmptyState', 'Header', 'ListBox', 'TagGroup'],
  Controls: ['SegmentedControl', 'Slider', 'Switch', 'SwitchGroup'],
  Feedback: [
    'Alert',
    'LoadingText',
    'Meter',
    'ProgressBar',
    'ProgressCircle',
    'Skeleton',
    'Spinner',
  ],
  Layout: ['Card', 'ListGroup', 'Separator', 'Surface', 'Toolbar'],
  Media: ['Avatar', 'AvatarGroup', 'Icon'],
  Pickers: ['Autocomplete', 'ComboBox', 'Select'],
  Typography: ['Kbd', 'Markdown', 'Typography'],
  'Data Display': ['Badge', 'Chip', 'Table'],
  Utilities: ['PressableFeedback', 'ScrollShadow'],
} as const satisfies Record<string, readonly ComponentName[]>;

type GroupedComponent = (typeof componentGroups)[keyof typeof componentGroups][number];
// Fails to compile when a navigation component is missing from the sidebar groups.
const everyComponentIsGrouped: Record<Exclude<ComponentName, GroupedComponent>, never> = {};
void everyComponentIsGrouped;

export const introduction: PageId = guide('introduction');
export const allComponents: PageId = guide('all-components');

export const sidebar: readonly SidebarSection[] = [
  {
    title: 'Getting Started',
    page: introduction,
    groups: [
      { title: 'Overview', pages: (['introduction', 'quick-start', 'all-components', 'platform-support'] as const).map(guide) },
      { title: 'Foundations', pages: (['colors', 'text-styles', 'effect-styles', 'radius'] as const).map(guide) },
      { title: 'Handbook', pages: (['theming', 'dark-mode'] as const).map(guide) },
      { title: 'Examples', pages: (['chats', 'recording'] as const).map(guide) },
    ],
  },
  {
    title: 'Components',
    page: allComponents,
    groups: Object.entries(componentGroups).map(([title, names]) => ({
      title,
      pages: names.flatMap((name): PageId[] => [
        component(name),
        ...(name === 'Markdown'
          ? markdownPageOrder.map((id): PageId => ({ kind: 'markdown', id }))
          : []),
      ]),
    })),
  },
];

export const pageOrder: readonly PageId[] = sidebar.flatMap((section) =>
  section.groups.flatMap((group) => group.pages)
);

export const pageKey = (page: PageId) => `${page.kind}:${page.id}`;

export const isSamePage = (a: PageId, b: PageId) => a.kind === b.kind && a.id === b.id;

export function pageTitle(page: PageId) {
  if (page.kind === 'markdown') return markdownPages[page.id].title;
  return page.kind === 'guide' ? guideTitles[page.id] : page.id;
}

export function pageGroup(page: PageId) {
  for (const section of sidebar) {
    for (const group of section.groups) {
      if (group.pages.some((item) => isSamePage(item, page))) {
        return {
          section: section.title,
          sectionPage: section.page,
          group: group.title,
          // Groups have no page of their own, so their breadcrumb opens the first page.
          groupPage: group.pages[0] ?? section.page,
        };
      }
    }
  }
  return undefined;
}

const catalogDescriptions: Record<Exclude<ComponentName, ExpandedName>, string> = {
  Accordion: 'A collapsible content panel for organizing information in a compact space.',
  Alert: 'Display important messages and notifications to users with status indicators.',
  AlertDialog:
    'Modal dialog for critical confirmations requiring user attention and explicit action.',
  Autocomplete:
    'An autocomplete combines a select with filtering, allowing users to search and select from a list of options.',
  Avatar: 'Display user profile images with customizable fallback content.',
  AvatarGroup: 'Display a stacked or grid group of avatars with overflow counting.',
  Badge:
    'Displays a small indicator positioned relative to another element, commonly used for notification counts, status dots, and labels.',
  Breadcrumbs: "Navigation breadcrumbs showing the current page's location within a hierarchy",
  Button: 'A clickable button component with multiple variants and states.',
  ButtonGroup: 'Group related buttons together with consistent styling and spacing.',
  Calendar:
    'Composable date picker with month grid, navigation, and year picker support built on React Aria Calendar.',
  Card: 'Flexible container component for grouping related content and actions.',
  Checkbox:
    'Checkboxes allow users to select multiple items from a list of individual items, or to mark one individual item as selected.',
  CheckboxGroup: 'A checkbox group component for managing multiple checkbox selections.',
  Chip: 'Small informational badges for displaying labels, statuses, and categories.',
  CloseButton: 'Button component for closing dialogs, modals, or dismissing content.',
  ColorArea: 'A 2D color picker that allows users to select colors from a gradient area.',
  ColorField:
    'Color input field with labels, descriptions, and validation built on React Aria ColorField.',
  ColorPicker:
    'A composable color picker that synchronizes color value between multiple color components.',
  ColorSlider: 'A color slider allows users to adjust an individual channel of a color value.',
  ColorSwatch: 'A visual preview of a color value with accessibility support.',
  ColorSwatchPicker:
    'A list of color swatches that allows users to select a color from a predefined palette.',
  ComboBox:
    'A combo box combines a text input with a listbox, allowing users to filter a list of options to items matching a query.',
  DateField:
    'Date input field with labels, descriptions, and validation built on React Aria DateField.',
  DatePicker:
    'Composable date picker built on React Aria DatePicker with DateField and Calendar composition.',
  DateRangePicker:
    'Composable date range picker built on React Aria DateRangePicker with DateField and RangeCalendar composition.',
  Description: 'Provides supplementary text for form fields and other components.',
  Disclosure:
    'A disclosure is a collapsible section with a header containing a heading and a trigger button, and a panel that wraps the content.',
  DisclosureGroup:
    'Container that manages multiple Disclosure items with coordinated expanded states.',
  Drawer: 'Slide-out panel for supplementary content and actions.',
  Dropdown: 'A dropdown displays a list of actions or options that a user can choose.',
  ErrorMessage: 'A low-level error message component for displaying errors.',
  FieldError: 'Displays validation error messages for form fields.',
  Fieldset: 'Group related form controls with legends, descriptions, and actions.',
  Form: 'Wrapper component for form validation and submission handling.',
  Input: 'Primitive single-line text input component.',
  InputGroup: 'Group related input controls with prefix and suffix elements for enhanced form fields.',
  Icon: 'One icon anatomy for the default Gravity UI pack and any other icon package. Authored in this package.',
  InputOTP: 'A one-time password input component for verification codes and secure authentication.',
  Kbd: 'Display keyboard shortcuts and key combinations.',
  Label: 'Renders an accessible label associated with form controls.',
  Link: 'A styled anchor component for navigation with built-in icon support',
  LinkButton:
    'A destination link styled as a button, with the same parts as Link. Works with or without Expo Router. Authored in this package.',
  ListBox: 'A listbox displays a list of options and allows a user to select one or more of them.',
  LoadingText:
    'Animated text for pending states with directional glyph shimmer, pulse, and static modes. Authored in this package.',
  Markdown:
    'Preview basic Markdown syntax and GitHub-style extensions with HeroUI typography.',
  Meter: 'A meter represents a quantity within a known range, or a fractional value.',
  Modal: 'Dialog overlay for focused user interactions and important content.',
  NumberField:
    'Number input fields with increment/decrement buttons, validation, and internationalized formatting.',
  Pagination:
    'Page navigation with composable page links, previous/next buttons, and ellipsis indicators.',
  Popover: 'Displays rich content in an overlay triggered by a button or any custom element.',
  PressableFeedback:
    'Cross-platform press feedback with scale, highlight, and ripple parts. Specific to this adapter.',
  ProgressBar:
    'A progress bar shows either determinate or indeterminate progress of an operation over time.',
  ProgressCircle: 'A circular progress indicator that shows determinate or indeterminate progress.',
  RadioGroup: 'Radio group for selecting a single option from a list.',
  RangeCalendar:
    'Composable date range picker with month grid, navigation, and year picker support built on React Aria RangeCalendar.',
  ScrollShadow:
    'Apply visual shadows to indicate scrollable content overflow with automatic detection of scroll position.',
  SearchField: 'Search input field with clear button and search icon.',
  SegmentedControl:
    'A compact set of mutually exclusive options presented as segments. Authored in this package.',
  Select: 'A select displays a collapsible list of options and allows a user to select one of them.',
  Separator: 'Visually divide content sections.',
  Sheet: 'Swipeable overlay with native scroll snapping, partial positions, and nested sheets.',
  Skeleton:
    'Skeleton is a placeholder to show a loading state and the expected shape of a component.',
  Slider: 'A slider allows a user to select one or more values within a range.',
  Spinner: 'A loading indicator component to show pending states.',
  Surface:
    'Container component that provides surface-level styling and context for child components.',
  Switch: 'A toggle switch component for boolean states.',
  Table:
    'Tables display structured data in rows and columns with support for sorting, selection, column resizing, and infinite scrolling.',
  Tabs: 'Tabs organize content into multiple sections and allow users to navigate between them.',
  TagGroup:
    'A focusable list of tags with support for keyboard navigation, selection, and removal.',
  TextArea: 'Primitive multiline text input component.',
  TextField: 'Composition-friendly text fields with labels, descriptions, and inline validation.',
  TimeField:
    'Time input field with labels, descriptions, and validation built on React Aria TimeField.',
  Toast:
    'Display temporary notifications and messages to users with automatic dismissal and customizable placement.',
  ToggleButton: 'An interactive toggle control for on/off or selected/unselected states.',
  ToggleButtonGroup:
    'Groups multiple ToggleButtons into a unified control, allowing users to select one or multiple options.',
  Toolbar: 'A container for interactive controls with arrow key navigation.',
  Tooltip: 'Displays informative text when users hover over or focus on an element.',
  Typography: 'A semantic typography primitive for headings, body copy, and inline code.',
};

export function componentDescription(name: ComponentName) {
  return isExpandedName(name) ? expandedPages[name].description : catalogDescriptions[name];
}
