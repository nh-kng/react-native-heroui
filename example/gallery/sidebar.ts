import type { ComponentName } from './navigation';

export type GuideId =
  | 'introduction'
  | 'quick-start'
  | 'platform-support'
  | 'colors'
  | 'theming'
  | 'dark-mode';

export type PageId = { kind: 'guide'; id: GuideId } | { kind: 'component'; id: ComponentName };

export interface SidebarGroup {
  title: string;
  pages: readonly PageId[];
}

export interface SidebarSection {
  title: string;
  groups: readonly SidebarGroup[];
}

const guide = (id: GuideId): PageId => ({ kind: 'guide', id });
const component = (id: ComponentName): PageId => ({ kind: 'component', id });

export const guideTitles: Record<GuideId, string> = {
  introduction: 'Introduction',
  'quick-start': 'Quick Start',
  'platform-support': 'Platform Support',
  colors: 'Colors',
  theming: 'Theming',
  'dark-mode': 'Dark Mode',
};

/** Component groups follow the HeroUI React documentation sidebar order; package-authored components join the closest category alphabetically. */
const componentGroups = {
  Buttons: ['Button', 'CloseButton'],
  Forms: [
    'Checkbox',
    'Description',
    'FieldError',
    'Input',
    'InputGroup',
    'InputOTP',
    'Label',
    'RadioGroup',
    'SearchField',
    'TextArea',
    'TextField',
  ],
  Navigation: ['Accordion', 'Tabs'],
  Overlays: ['Popover', 'Toast'],
  Collections: ['TagGroup'],
  Controls: ['SegmentedControl', 'Slider', 'Switch'],
  Feedback: ['Alert', 'LoadingText', 'Skeleton', 'Spinner'],
  Layout: ['Card', 'Separator', 'Surface'],
  Media: ['Avatar'],
  Pickers: ['Select'],
  Typography: ['Markdown', 'Typography'],
  'Data Display': ['Chip'],
  Utilities: ['PressableFeedback', 'ScrollShadow'],
} as const satisfies Record<string, readonly ComponentName[]>;

type GroupedComponent = (typeof componentGroups)[keyof typeof componentGroups][number];
// Fails to compile when a navigation component is missing from the sidebar groups.
const everyComponentIsGrouped: Record<Exclude<ComponentName, GroupedComponent>, never> = {};
void everyComponentIsGrouped;

export const sidebar: readonly SidebarSection[] = [
  {
    title: 'Getting Started',
    groups: [
      { title: 'Overview', pages: (['introduction', 'quick-start', 'platform-support'] as const).map(guide) },
      { title: 'Handbook', pages: (['colors', 'theming', 'dark-mode'] as const).map(guide) },
    ],
  },
  {
    title: 'Components',
    groups: Object.entries(componentGroups).map(([title, names]) => ({
      title,
      pages: names.map(component),
    })),
  },
];

export const pageOrder: readonly PageId[] = sidebar.flatMap((section) =>
  section.groups.flatMap((group) => group.pages)
);

export const pageKey = (page: PageId) => `${page.kind}:${page.id}`;

export const isSamePage = (a: PageId, b: PageId) => a.kind === b.kind && a.id === b.id;

export function pageTitle(page: PageId) {
  return page.kind === 'guide' ? guideTitles[page.id] : page.id;
}

export function pageGroup(page: PageId) {
  for (const section of sidebar) {
    for (const group of section.groups) {
      if (group.pages.some((item) => isSamePage(item, page))) {
        return { section: section.title, group: group.title };
      }
    }
  }
  return undefined;
}

export const componentDescriptions: Record<ComponentName, string> = {
  Accordion: 'A collapsible content panel for organizing information in a compact space.',
  Alert: 'Display important messages and notifications to users with status indicators.',
  Avatar: 'Display user profile images with customizable fallback content.',
  Button: 'A clickable button component with multiple variants and states.',
  Card: 'Flexible container component for grouping related content and actions.',
  Checkbox:
    'Checkboxes allow users to select multiple items from a list of individual items, or to mark one individual item as selected.',
  Chip: 'Small informational badges for displaying labels, statuses, and categories.',
  CloseButton: 'Button component for closing dialogs, modals, or dismissing content.',
  Description: 'Provides supplementary text for form fields and other components.',
  FieldError: 'Displays validation error messages for form fields.',
  Input: 'Primitive single-line text input component.',
  InputGroup: 'Group related input controls with prefix and suffix elements for enhanced form fields.',
  InputOTP: 'A one-time password input component for verification codes and secure authentication.',
  Label: 'Renders an accessible label associated with form controls.',
  LoadingText:
    'Animated text for pending states with directional glyph shimmer, pulse, and static modes. Authored in this package.',
  Markdown:
    'Source-owned Markdown renderer with HeroUI typography, code blocks, tables, math, and streaming support. Authored in this package.',
  Popover: 'Displays rich content in an overlay triggered by a button or any custom element.',
  PressableFeedback:
    'Cross-platform press feedback with scale, highlight, and ripple parts. Specific to this adapter.',
  RadioGroup: 'Radio group for selecting a single option from a list.',
  ScrollShadow:
    'Apply visual shadows to indicate scrollable content overflow with automatic detection of scroll position.',
  SearchField: 'Search input field with clear button and search icon.',
  SegmentedControl:
    'A compact set of mutually exclusive options presented as segments. Authored in this package.',
  Select: 'A select displays a collapsible list of options and allows a user to select one of them.',
  Separator: 'Visually divide content sections.',
  Skeleton:
    'Skeleton is a placeholder to show a loading state and the expected shape of a component.',
  Slider: 'A slider allows a user to select one or more values within a range.',
  Spinner: 'A loading indicator component to show pending states.',
  Surface:
    'Container component that provides surface-level styling and context for child components.',
  Switch: 'A toggle switch component for boolean states.',
  Tabs: 'Tabs organize content into multiple sections and allow users to navigate between them.',
  TagGroup:
    'A focusable list of tags with support for keyboard navigation, selection, and removal.',
  TextArea: 'Primitive multiline text input component.',
  TextField: 'Composition-friendly text fields with labels, descriptions, and inline validation.',
  Toast:
    'Display temporary notifications and messages to users with automatic dismissal and customizable placement.',
  Typography: 'A semantic typography primitive for headings, body copy, and inline code.',
};
