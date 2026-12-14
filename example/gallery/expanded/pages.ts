/** Components without a HeroUI React docs page, whose gallery pages show package-authored previews. */
export const expandedPages = {
  BottomSheet: {
    slug: null,
    description:
      'A Sheet that always opens from the bottom edge. Specific to HeroUI Native upstream.',
  },
  ControlField: {
    slug: null,
    description:
      'Pairs a checkbox or switch with its label and description. Specific to HeroUI Native upstream.',
  },
  EmptyState: {
    slug: null,
    description: 'Centers a message shown in place of missing content.',
  },
  Header: {
    slug: null,
    description: 'A heading for a section of a list.',
  },
  ListGroup: {
    slug: null,
    description:
      'Stacks pressable rows with leading and trailing content. Specific to HeroUI Native upstream.',
  },
  SwitchGroup: {
    slug: null,
    description: 'Lays out related switches.',
  },
} as const satisfies Record<string, { slug: string | null; description: string }>;

export type ExpandedName = keyof typeof expandedPages;

const pages: Record<string, unknown> = expandedPages;

export function isExpandedName(name: string): name is ExpandedName {
  return Object.hasOwn(pages, name);
}
