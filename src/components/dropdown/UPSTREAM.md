# dropdown

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Content assembles the web Popover and Menu or the native Menu Portal, Overlay, and popover Content. Selection lives on Group with string key sets. Submenu takes SubmenuTrigger and SubmenuContent.

## Behavior

- Menu in both upstream libraries is represented by Dropdown; no Menu alias is exported. Native keeps the HeroUI Native 1.0.11 popover presentation.
- Native submenus expand in place over the menu; web submenus open a nested popover. Select-all is ignored on web so key sets stay explicit.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native overrides menu spacing, row height, text sizes, and indicator size with the React values.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
