# Remaining components: API and implementation proposal

## Scope and status

This is a design report, not a description of released APIs. It compares the atoms in `../ai-voice-clone/ui/components/atoms` with [components-comparison.md](components-comparison.md) and proposes how to complete this package's remaining coverage. Repository sources were inspected and the linked official component pages were checked on 2026-11-05. Live documentation can describe behavior newer than the pinned sources; implementation decisions must use the pinned public APIs.

The comparison document's original ten-component export inventory is stale. Both [web exports](../../src/index.web.ts) and [native exports](../../src/index.native.ts) now expose all 31 same-name families listed there. `PressableFeedback`, `LoadingText`, `Markdown`, and `SegmentedControl` are also exported. `HeroUIProvider` is infrastructure rather than another catalog component. “Remaining” here means the five differently named pairs and the two additional native helpers, rather than reimplementing the shipped components or expanding into every React-only catalog family.

| Comparison scope | Current package status | Proposed work |
| --- | --- | --- |
| Button, CloseButton, TagGroup, Slider, Switch | Public on both platforms | Preserve existing contracts |
| Checkbox, Description, FieldError, Input, InputGroup, InputOTP, Label, RadioGroup, SearchField, Select, TextArea, TextField | Public on both platforms | Reuse field and selection conventions |
| Accordion, Tabs, Popover, Toast | Public on both platforms | Reuse state, trigger, and overlay conventions |
| Alert, Skeleton, Spinner, Card, Separator, Surface, Avatar, Chip, Typography, ScrollShadow | Public on both platforms | Reuse styles, slots, and primitives |
| Modal / Dialog | No public adapter | Add canonical `Modal` |
| Dropdown / Menu | No public adapter | Add canonical `Dropdown` |
| Link / LinkButton | No public adapter | Add navigation `Link`; keep action semantics explicit |
| Drawer / BottomSheet | No public adapter | Add bottom-only `BottomSheet` first; defer a general `Drawer` |
| ListBox / ListGroup | No public adapter | Add separate `ListBox` and `ListGroup` contracts |
| ControlField | No public adapter | Add a boolean control-field composition |
| SkeletonGroup | No public adapter | Add grouped loading composition |
| PressableFeedback | Already public | No remaining implementation work |

The proposed names intentionally follow React for Modal, Dropdown, Link, and ListBox, and Native for BottomSheet, ListGroup, ControlField, and SkeletonGroup. These names identify the behavior actually shared. Do not publish `Dialog`, `Menu`, `Drawer`, or `LinkButton` as automatic aliases: aliases would imply interchangeable behavior that the comparison explicitly does not promise. A general Drawer, router-specific Link, or action-only LinkButton can be a separately reviewed addition.

## Evidence from the sibling atoms

Paths in this section point outside this repository and require the sibling checkout. They are research references, not package dependencies. The sibling uses installed HeroUI libraries directly; this package uses [locally owned implementations](../architecture/overview.md). Reuse contract and composition ideas after review, rather than adding runtime imports from that app or from HeroUI private source.

| Sibling evidence | Verified implementation pattern | What to carry into this package |
| --- | --- | --- |
| [Modal contract](../../../ai-voice-clone/ui/components/atoms/Modal/modal.types.ts), [native](../../../ai-voice-clone/ui/components/atoms/Modal/Modal.tsx), [web](../../../ai-voice-clone/ui/components/atoms/Modal/Modal.web.tsx) | Wraps Native Dialog and React Modal; owns portal/backdrop/content layers; includes optional trigger, header/title, sizing, placement, scroll behavior, and dismissal options | Hide platform overlay plumbing; expose semantic parts and consistent open state |
| [Menu contract](../../../ai-voice-clone/ui/components/atoms/Menu/menu.types.ts), [native](../../../ai-voice-clone/ui/components/atoms/Menu/Menu.tsx), [web](../../../ai-voice-clone/ui/components/atoms/Menu/Menu.web.tsx) | Compound root, groups, items, and submenus; Native Trigger/Portal/Overlay/Content; React Dropdown adaptation; item identity/title/action and danger treatment | Keep stable item IDs, typed action callbacks, grouping, and a deliberate submenu boundary |
| [Link contract](../../../ai-voice-clone/ui/components/atoms/Link/link.types.ts), [native](../../../ai-voice-clone/ui/components/atoms/Link/Link.tsx), [web](../../../ai-voice-clone/ui/components/atoms/Link/Link.web.tsx) | Native LinkButton and React Link, with Expo Router integration; destination and press-driven modes share a wrapper | Separate destination navigation from actions; keep Expo Router out of the core package |
| [BottomSheet contract](../../../ai-voice-clone/ui/components/atoms/BottomSheet/bottom-sheet.types.ts), [native](../../../ai-voice-clone/ui/components/atoms/BottomSheet/BottomSheet.tsx), [web](../../../ai-voice-clone/ui/components/atoms/BottomSheet/BottomSheet.web.tsx) | Native BottomSheet and React Drawer constrained to bottom placement; title, description, header/footer, trigger, and scrolling conveniences | Make bottom placement the cross-platform promise; isolate native snap and gesture configuration |

The sibling's [atom instructions](../../../ai-voice-clone/ui/components/atoms/AGENTS.md) favor library-independent shared contracts, paired platform files, and explicit prop handling. Some existing atoms do not fully satisfy that direction: Modal's animation fields use `any`, and native BottomSheet forwards a broad rest object to its content implementation. Those are migration issues, not patterns to copy. This package should continue its own stricter [type conventions](../api/types.md), including typed platform options and real platform ref targets.

The strongest sibling precedents are the four wrappers above. ListBox/ListGroup, ControlField, and SkeletonGroup require their own semantic design; the presence of other sibling atoms is not evidence that those missing families already have a portable implementation.

The sibling has no dedicated ListBox, ListGroup, ControlField, or SkeletonGroup atom. Its native Checkbox/Switch use ControlField internally, and its web Select uses ListBox.Item internally. Those uses support reuse of lower-level behavior, but do not supply a ready public API for these families.

### Pinned implementation evidence

The local pins are React v3.2.6 at `e385ac202b2cdb94b1bf6fa76d32c31c8259cc5e` and Native v1.0.11 at `1980fbbbd6e8112cf9363614abec683379e89da3`; see [React baseline](../upstream/react.md) and [Native baseline](../upstream/native.md). The source files below establish the available public parts and behavior at those pins. Inspect the accompanying public types when promoting a primitive; current live docs are supplementary evidence.

| Family | Pinned public source | Current owned implementation implication |
| --- | --- | --- |
| Modal / Dialog | [React modal entry](../../upstream/heroui-react/packages/react/src/components/modal/index.ts), [Native dialog](../../upstream/heroui-native/src/components/dialog/dialog.tsx), [Native dialog types](../../upstream/heroui-native/src/components/dialog/dialog.types.ts) | Native Dialog must be promoted; preserve its linked Title/Description IDs and inspect swipe dismissal options |
| Dropdown / Menu | [React dropdown entry](../../upstream/heroui-react/packages/react/src/components/dropdown/index.ts), [Native menu types](../../upstream/heroui-native/src/components/menu/menu.types.ts) | Native Menu must be promoted; content presentation is a discriminated union, not an arbitrary bag of popover and sheet options |
| Link / LinkButton | [React link](../../upstream/heroui-react/packages/react/src/components/link/link.tsx), [Native link-button](../../upstream/heroui-native/src/components/link-button/link-button.tsx) | Native LinkButton must be promoted or its supported behavior deliberately authored using existing Button; href navigation is new adapter behavior |
| BottomSheet | [React drawer entry](../../upstream/heroui-react/packages/react/src/components/drawer/index.ts), [Native bottom-sheet](../../upstream/heroui-native/src/components/bottom-sheet/bottom-sheet.tsx) | Owned native sheet styles/types/helpers exist, but not the complete public component/index; promoting a complete sheet is still work |
| ListBox / ListGroup | [React list-box entry](../../upstream/heroui-react/packages/react/src/components/list-box/index.ts), [Native list-group types](../../upstream/heroui-native/src/components/list-group/list-group.types.ts) | Owned web ListBox already exists for Select; Native ListGroup must be promoted, and native selection must be authored |
| ControlField | [Native control-field](../../upstream/heroui-native/src/components/control-field/control-field.tsx) | Owned context/types already support Checkbox/Switch; assess whether a new public facade adds enough value before promoting the remaining component |
| SkeletonGroup | [Native skeleton-group](../../upstream/heroui-native/src/components/skeleton-group/skeleton-group.tsx) | Native group must be promoted or deliberately authored; web group is authored composition over existing Skeleton |

Existing owned Popover/Select already depend on native bottom-sheet support modules. Their presence does not mean a complete public BottomSheet exists, and optional-dependency testing must distinguish pre-existing import behavior from regressions introduced by a new adapter.

## Common contract rules

### State, children, and ownership

All signatures below are proposed shared contracts. They omit `webProps`, `nativeProps`, and platform-specific ref declarations for readability; those must be added to every rendered root and part using the existing component conventions. Names such as `Modal.Content` describe proposed adapter parts, not identical upstream part names. No example below is claimed to compile against today's exports.

Use `children?: ReactNode` and `className?: string` for rendered parts. A trigger takes exactly one `ReactElement`, as [Popover.Trigger](../../src/components/popover/popover.types.ts) does. Use `isOpen`, `defaultOpen`, and `onOpenChange` for overlays. Map Native's `isDefaultOpen` internally. A component is controlled when its controlled prop is not `undefined`; `false`, an empty selection, and an empty string are valid controlled values. Defaults initialize uncontrolled state once. User actions request changes through the callback once; changing a controlled prop does not itself emit another callback.

Where the underlying primitive already owns the appropriate state, use it rather than shadowing it. Add adapter state only where translating between non-equivalent primitive models requires it, and isolate that translation in a small typed helper. Disabled actions emit neither state nor action callbacks. Keep event payloads semantic where host events add no value: boolean for open/selection changes, string IDs for actions, and explicit value arrays for multi-selection.

Spread the active platform options before explicitly mapped adapter props. Exclude children, classes, refs, state, callbacks, identifiers, primitive aliases of mapped props, `asChild`/render overrides, and accessibility state fields that could contradict the shared contract. Follow the existing distributive omission pattern where upstream props are unions. Inspect each underlying public type; a generic omission of only shared spelling is insufficient when Native calls the same behavior `disabled` or React calls it `selectedKeys`.

Do not invent a ref shared by DOM elements, React Native views, and sheet controllers. Context-only roots have no ref. Export platform-specific refs for rendered parts using the actual target's type, and document roots whose implementations differ in ref support. Keep asynchronous navigation or imperative sheet controls separate from root refs unless the actual supported target exposes them.

### Compound structure and accessibility

Keep the upstream context owner mounted around its trigger and content. A common Content facade can assemble a web backdrop/container/dialog and a native portal/overlay/content without exposing those platform layers directly. Give each layer typed options through Content, for example `webProps.backdrop` or `nativeProps.overlay`, when needed; exclude adapter-owned dismissal and association fields from those nested options too. Do not put all layer configuration into a single upstream content-props object.

Preserve headings, descriptions, field associations, menu collections, and selection contexts. Do not place a bare div or View around React Aria collection items if that wrapper invalidates collection parsing. Avoid nested native press targets or HTML buttons. Keep web Escape, focus containment, restoration, keyboard activation, and native back/gesture behavior in supported primitives wherever available. Desired behavior must be distinguished from behavior verified through static checks.

Use the existing semantic token vocabulary and component stylesheet entry points. Share state and naming, while retaining platform-specific metrics, focus selectors, gestures, and animation configuration. Do not add a global animation API merely because the sibling exposes animation objects. Accessibility names are justified shared props where a component needs a portable name, not a reason to forward every host accessibility attribute directly.

## Modal: React Modal and Native Dialog

Upstream evidence: [React Modal](https://heroui.com/en/docs/react/components/modal) uses Backdrop, Container, and Dialog layers; [Native Dialog](https://heroui.com/en/docs/native/components/dialog) uses Trigger, Portal, Overlay, and Content with Title and Description. The sibling demonstrates how to hide this layer mismatch.

Proposed shared surface:

```ts
interface ModalProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean; // false
  onOpenChange?: (isOpen: boolean) => void;
}

interface ModalContentProps {
  children?: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg'; // md; adapter-owned width tokens
  isDismissable?: boolean; // true; backdrop, Escape/back, and gestures
  accessibilityLabel?: string; // use when no Title is rendered
}
```

Parts: `Modal.Root` (same as Modal), `Trigger`, `Content`, `Header`, `Title`, `Description`, `Body`, `Footer`, and `Close`. Trigger and Close accept one actionable element; offer the package CloseButton as the documented Close child instead of assuming every primitive has the same default icon. Header, Body, and Footer provide layout rather than another focus scope. Title and Description use the primitive's association mechanism; they are not aliases of the general field Label/Description components.

On web, Content assembles owned Modal.Backdrop → Modal.Container → Modal.Dialog. Title maps to Heading. On native, Content assembles Dialog.Portal, Overlay, and Content; Title and Description map to their Dialog counterparts. Resolve exactly which layer receives `className` and the forwarded ref: the visible dialog, not the portal or full-screen backdrop. Keep overlay and container classes in named platform options.

The shared size vocabulary is an authored visual contract, implemented through package tokens; it must not be assumed to be the upstream size intersection. Native keyboard avoidance belongs inside the native composition only after checking interaction with the owned dialog's layout. Keep web scroll placement, arbitrary placement, native gesture tuning, animation objects, and portal-host choices in typed platform options.

`isDismissable=false` must guard every passive dismissal route while allowing explicit Close and programmatic closure. Verify whether each pinned primitive can enforce that through its public props. If a route cannot be guarded, add a documented owned implementation change and tests before exposing the shared prop; do not silently ignore it on one platform. Pending that work, ship only the enforceable subset. Closing a controlled modal calls `onOpenChange(false)` and waits for the parent value.

Acceptance evidence: mapping tests for `defaultOpen`, size classes, and dismissal option ownership; fixtures for parts, refs, and nested layer options; provenance coverage for imported dialog/modal support files. Focus restoration, keyboard avoidance, screen-reader announcements, and gesture behavior remain runtime verification gaps under the repository's current boundary.

## Dropdown: React Dropdown and Native Menu

Upstream evidence: [React Dropdown](https://heroui.com/en/docs/react/components/dropdown) provides menu items, sections, indicators, and submenu triggers; [Native Menu](https://heroui.com/en/docs/native/components/menu) provides groups, pressable items, and multiple presentations. The sibling's Menu supplies an action-oriented wrapper, but its name need not determine this package's export name.

Start with action menus; add selectable menu groups and submenus as separately scoped increments. Initial parts: `Root`, `Trigger`, `Content`, `Group`, `GroupLabel`, `Item`, `ItemTitle`, `ItemDescription`, and `Separator`.

```ts
interface DropdownProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean; // false
  onOpenChange?: (isOpen: boolean) => void;
}

interface DropdownItemProps {
  id: string;
  textValue: string; // keyboard/typeahead label, including rich children
  children?: ReactNode;
  className?: string;
  isDisabled?: boolean; // false
  variant?: 'default' | 'danger'; // default
  onAction?: (id: string) => void;
  closeOnAction?: boolean; // true
}
```

Content owns the web Popover/Menu composition and the native Portal/Overlay/Content composition. Use native popover presentation by default, with bottom-sheet presentation explicitly native-only. Item ID and textValue map to React collection identity and typeahead text. Native uses ID for identity and ItemTitle/children for visible and accessibility content; its pinned Item has no explicit textValue prop, so native typeahead parity is not promised. Translate primitive callbacks to one `onAction(id)` and use a single close path; do not call both a root action callback and an item action callback by default. Destructive styling does not imply confirmation or a destructive operation.

Group provides grouping and an optional label association; it has no selection state in the first increment. ItemTitle and ItemDescription map into the proper web item slots and native text contexts. Icons remain explicit children so the package does not introduce an icon-library dependency. Group headings and separators must remain non-actionable collection nodes.

For later selectable groups, use an explicit discriminated `selectionMode: 'single' | 'multiple'` with string IDs and separate selection callbacks. A selection toggle must not accidentally dispatch the same command as an action item. For submenus, normalize root/trigger/content as dedicated compounds, and preserve the Native SubMenu context and React SubmenuTrigger collection relationship. Do not fake a submenu by nesting the current public Popover adapter, whose web Content inserts a Dialog; that can change menu semantics.

Acceptance evidence: pure ID/action mapping, disabled suppression, exactly one close request, collection grouping fixtures, and escape-hatch rejection cases. Record section-level selection and submenus as deferred until implemented. Desktop keyboard navigation, typeahead, collision handling, and touch submenu behavior require later explicitly authorized runtime checks.

## Link: navigation with an explicit destination

Upstream evidence: [React Link](https://heroui.com/en/docs/react/components/link) is an anchor-oriented navigation component; [Native LinkButton](https://heroui.com/en/docs/native/components/link-button) is a ghost-style press action. The sibling bridges this using Expo Router, but the core adapter should not acquire an Expo Router dependency or accept router-specific destination objects.

```ts
interface LinkProps {
  href: string;
  children?: ReactNode;
  className?: string;
  isDisabled?: boolean; // false
  accessibilityLabel?: string;
  onNavigate?: (href: string) => void;
  onNavigationError?: (error: unknown) => void;
}
```

Define `onNavigate` as an optional replacement navigation handler for app routing. Without it, web retains ordinary anchor navigation and native explicitly invokes React Native Linking.openURL on activation. With it, web intercepts only an ordinary unmodified same-context activation, and native calls the handler; modified clicks, new-tab targets, downloads, and browser context-menu behavior retain native browser navigation. Callback ordering and modifier detection need a focused mapping helper based on the supported web event API. Catch failed native URL opening and deliver the original failure through `onNavigationError`; if absent, use a documented development diagnostic rather than an unhandled promise rejection. Do not probe or open URLs during rendering.

Map href to the actual web anchor. On native, use the owned LinkButton's visual/press behavior and set link accessibility semantics through its supported props. Explicitly document that native has no browser context menu or tab model. Disabled state must suppress both the replacement handler and default navigation, with matching accessibility state. Do not turn disabled links into buttons on web. Verify that the pinned React implementation can enforce the required disabled semantics before exposing the prop.

Keep `target`, `rel`, `download`, and browser router integration in typed `webProps`; keep native press feedback and size in typed `nativeProps` until a shared size contract is deliberately authored. Any normalization of rel for `_blank` must preserve consumer rel tokens. Exclude href and competing navigation/press callbacks from escape hatches. Expose refs to the actual web link/native press target, without promising a common `click` or `focus` method.

Action-only “links” continue to use Button with appropriate styling. If a future LinkButton is necessary, give it a separate required `onPress` contract and button semantics. An optional href plus optional onPress on one universal component creates ambiguous navigation and action behavior and should not be copied from the sibling.

Acceptance evidence: fixtures reject missing href and prevent platform props overriding it; mapping tests cover disabled navigation, handler precedence, modified activation, and rejected native URL promises. Expo Router remains an app-level integration example using the navigation callback; it is not bundled into the adapter.

## BottomSheet: bottom placement on both platforms

Upstream evidence: [React Drawer](https://heroui.com/en/docs/react/components/drawer) offers a slide-out dialog structure; [Native BottomSheet](https://heroui.com/en/docs/native/components/bottom-sheet) uses a sheet presentation backed by `@gorhom/bottom-sheet`. The sibling's fixed-bottom mapping is a sound initial boundary. It does not establish side-drawer parity.

Use Modal's semantic parts and open-state names, with a distinct `BottomSheet.Content` and an optional `BottomSheet.Handle`. Start with `Root`, `Trigger`, `Content`, `Title`, `Description`, `Header`, `Body`, `Footer`, and `Close`. No shared `placement` prop: bottom is invariant. Proposed Content adds `isDismissable?: boolean` (default true, subject to enforcing all dismissal paths) and `accessibilityLabel?: string`. Leave height and scroll-controller details in typed platform options initially.

On web, Content assembles owned Drawer.Backdrop → Drawer.Content → Drawer.Dialog and owns bottom placement. Title maps to Heading; Handle maps to the supported drawer handle. After promoting the missing native component, Content assembles BottomSheet.Portal, Overlay, and Content. Verify the promoted component's actual ref/controller types and imperative integration before declaring adapter refs. Determine whether the native handle is controlled by a content prop or a public part; if it is not a supported standalone part, make Handle an adapter-owned decoration with a documented semantic boundary, or defer that part. Do not claim a draggable common Handle until it is implemented on both platforms.

Native snap points, dynamic sizing, pan-down dismissal, keyboard behavior, container insets, and scrollable render integration belong in `nativeProps` typed from the actual content target. Web drawer sizing, scrolling, and backdrop behavior belong in `webProps`. Omit placement, open state, dismissal overrides, and adapter-owned handle configuration. A future shared `scrollable` boolean is insufficient until the implementation defines which supported native scroll component owns gesture coordination; copying the sibling's boolean alone would hide this requirement.

Keep the optional `@gorhom/bottom-sheet` dependency boundary isolated. A basic Button import must not eagerly require sheet integrations. Review both static imports and any optional loader transitively reached by the new root export. Reuse the existing optional-peer setup rather than adding native build helpers. Programmatic controlled close, explicit Close, overlay close, and pan-down requests must converge on one state transition.

Acceptance evidence: bottom placement cannot be overridden, open-state normalization is consistent, layer options and native content refs typecheck, and non-sheet exports remain usable without optional sheet modules. Static JavaScript export checks can establish module resolution; they cannot establish dragging, scrolling, keyboard behavior, or native presentation.

## ListBox and ListGroup: separate behavior contracts

Upstream evidence: [React ListBox](https://heroui.com/en/docs/react/components/list-box) owns option selection, sections, and collection semantics; [Native ListGroup](https://heroui.com/en/docs/native/components/list-group) provides a Surface and structured pressable rows. Their visual similarity does not supply a shared selection engine.

### ListBox

Propose a data-driven root first, following this package's [SelectOption convention](../../src/components/select/select.types.ts). This avoids inventing collection extraction from arbitrary React children and gives native a well-defined selection model.

```ts
interface ListBoxItem {
  value: string;
  label: string;
  description?: string;
  isDisabled?: boolean;
}

type ListBoxSelection =
  | {
      selectionMode: 'single';
      value?: string | null;
      defaultValue?: string | null;
      onValueChange?: (value: string | null) => void;
    }
  | {
      selectionMode: 'multiple';
      value?: readonly string[];
      defaultValue?: readonly string[];
      onValueChange?: (value: readonly string[]) => void;
    };

type ListBoxProps = ListBoxSelection & {
  items: readonly ListBoxItem[];
  className?: string;
  accessibilityLabel: string;
  isDisabled?: boolean;
  allowsEmptySelection?: boolean; // true
};
```

Single mode defaults to no selection; `null` represents an explicitly controlled empty selection, while `undefined` selects uncontrolled behavior. This intentionally improves on existing Select's undefined-based empty callback without changing Select. Activating the selected row clears it only when empty selection is allowed. Multiple mode toggles membership, emits a new array, and never mutates consumer arrays. Require unique values. Document stable output order as item order; duplicates in incoming arrays normalize to one value. Keep controlled unknown IDs in parent state but render only matching items, without emitting corrective callbacks during render. Disabled rows retain any controlled selected appearance but cannot change selection. Removing items must not silently rewrite controlled values.

Web uses the owned ListBox collection with stable IDs and textValue, adapting arrays to its key/selection model and normalizing callbacks back to strings. Do not leak a platform-specific `'all'` sentinel into the shared contract. Native requires an authored selection provider/reducer around ListGroup visuals or lower pressable rows, including option state and naming. This is substantive new behavior, not a rename of ListGroup. Assess platform-supported accessibility roles before claiming identical listbox semantics; document any native representation explicitly.

Defer custom item renderers, sections, compound item registration, range selection, select-all, and virtualization. These are visible coverage limitations, not silently completed upstream examples. For large native collections, use a future FlatList-based implementation; a View-based ListGroup does not become virtualized by wrapping it in ScrollShadow. Do not retrofit the new selection engine into existing Select as part of this addition without a separate compatibility review.

Acceptance evidence: reducer tests cover single/multiple toggles, empty-selection rules, disabled items, stable array output, duplicates, and item removal; fixtures enforce the discriminated union and block raw selectedKeys/disabledKeys overrides. Collection keyboard and assistive-technology behavior remain unverified at runtime.

### ListGroup

Expose `Root`, `Item`, `ItemPrefix`, `ItemContent`, `ItemTitle`, `ItemDescription`, and `ItemSuffix`. Root takes children, className, and the current [shared Surface](../../src/components/surface/surface.types.ts) variants: `default` (default), `secondary`, `tertiary`, and `transparent`. Item takes `onPress?: () => void`, `isDisabled?: boolean`, className, and children. It has no selected state, selection mode, or value callback. Prefix/Content/Suffix are layout parts; Title and Description are text parts. Prefer an explicit suffix child to an implicit navigation chevron, since rows can perform actions other than navigation.

Native needs the missing ListGroup implementation promoted from the pinned source, reusing existing styles where present. The pinned implementation is Surface/pressable/text composition rather than a selection context. Web needs an authored semantic list and rows, using existing Surface/text styles and a supported press primitive for actionable rows. Render a static row without an unnecessary button when onPress is absent. If the whole row is a button, prohibit nested interactive children; a row containing a separate Switch must use non-pressable layout and the control's own association. Navigation rows should compose Link deliberately rather than fabricating href through a press callback.

Acceptance evidence: fixtures distinguish static and actionable rows, refs target the actual row implementation, and platform options cannot reintroduce selection. Document that this component has no selection or virtualization guarantee.

## ControlField: one boolean state owner

Upstream evidence: [Native ControlField](https://heroui.com/en/docs/native/components/control-field) combines a label, supporting content, and a control in a pressable area. There is no same-name React component in the comparison. The web implementation therefore needs authored composition with existing Checkbox/Switch behavior.

Treat this as a conditional public addition: the existing internal ControlField context already supports Checkbox/Switch. First demonstrate a reusable whole-row composition that cannot be expressed cleanly with their current public parts. If that need is absent, document composition recipes and keep ControlField internal; it should not be exported solely to make the catalog inventory look complete. The following contract applies if the public addition proceeds.

```ts
interface ControlFieldProps {
  children?: ReactNode;
  className?: string;
  control?: 'checkbox' | 'switch'; // checkbox
  isSelected?: boolean;
  defaultSelected?: boolean; // false
  onSelectedChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
}
```

Parts: `ControlField.Indicator` plus the existing `Label`, `Description`, and `FieldError` exports. The root owns boolean state and association context. Indicator renders the selected control type and consumes that state; it does not accept independent selected/default values or callbacks. Do not offer a Radio indicator in the first version: radio state belongs to a RadioGroup and cannot be modeled correctly as an isolated toggle.

On native, reuse the owned ControlField context/types, promote the missing root/indicator implementation from the pinned baseline, and map control choice through supported public composition. On web, make a single React Aria-backed checkbox or switch interaction own label activation and focus. Layout wrappers must be non-interactive; do not wrap a real input/control in an additional button. Preserve Label, Description, and FieldError through supported contexts, not visual placement alone. If existing public parts do not connect to the authored root context, add an explicit supported association bridge before shipping.

Guard against double toggles from a row press bubbling from its indicator. Disabled root state controls indicator interaction and all association styling. Required and invalid state do not imply form submission or a validation engine. Browser name/value and form integration stay in web options, with fields owned by the adapter omitted. Whole-row activation is an acceptance requirement, not something inferred from the native layout.

Acceptance evidence: pure boolean mapping and callback-once tests, fixtures for Checkbox/Switch indicator choices and rejected independent state, and source-level association review. Label activation and screen-reader behavior still need later authorized runtime verification.

## SkeletonGroup: shared loading policy

Upstream evidence: [Native SkeletonGroup](https://heroui.com/en/docs/native/components/skeleton-group) coordinates placeholders. This package already exposes [Skeleton](../../src/components/skeleton/skeleton.types.ts), so the web side can be an authored provider over the existing Skeleton implementation.

Proposed root props: children, className, `isLoading?: boolean` (default true), and `isSkeletonOnly?: boolean` (default false). `SkeletonGroup.Item` accepts children and className, consumes root loading state, and does not accept an independent `isLoading`. Keep animation configuration in typed native options; a shared animation clock is not an initial promise.

On native, promote the missing group/item implementation and its context from the pinned baseline, explicitly mapping shared loading and placeholder-only behavior, or author that composition deliberately over the existing Skeleton facade. On web, a small provider supplies loading state to the public Skeleton behavior; placeholder-only roots return null when loaded, while ordinary roots preserve child content and container layout. Avoid cloning arbitrary children or depending on private Skeleton state. Keep nested providers scoped to the nearest group.

Loading placeholders are decorative and must not expose duplicate content to assistive technology. The containing application can own its loading announcement and busy region. Shared loading policy does not prove synchronized pulse or shimmer timing on web. If synchronization becomes necessary, define a separate package animation contract rather than claiming native animation options work cross-platform.

Acceptance evidence: non-rendering state-policy tests for root/item inheritance and placeholder-only visibility, fixtures rejecting item loading overrides, and nested-context source review. Animation timing and content accessibility remain runtime verification gaps.

## Implementation structure and provenance

For each approved family, add `src/components/<kebab-case>/` with `<name>.types.ts`, platform implementations, paired `index.web.ts`/`index.native.ts` entries, and `UPSTREAM.md`. Follow the existing Object.assign compound pattern and expose matching named prop types from both platform entries. Use a shared mapping module only when it contains meaningful state translation that can be tested without a renderer.

Promote any missing runtime graph from the pinned baselines into `src/primitives/web/` or `src/primitives/native/` through the repository's controlled ownership workflow. Reuse already owned primitives and narrow support imports. Do not import private modules from installed HeroUI packages, mutate `upstream/` or immutable baselines, rerun an initial-import script to overwrite transformed files, or hand-edit `build/`. Authored ListBox selection, ListGroup web layout, ControlField web associations, Link navigation, and SkeletonGroup web context need explicit authored/transformation records.

Update [owned-source-map.json](../upstream/owned-source-map.json), license/provenance records, root exports, package conditional subpath exports, stylesheet imports, and declaration fixtures together. Each new subpath must resolve both implementation and types for browser and react-native conditions. Verify source existence before copying styles: current CSS inclusion does not by itself establish that a public adapter exists or that its expected slot classes are connected.

Keep docs authoritative: add released contracts to [the API documentation](../api/README.md), update platform differences and the changelog only when behavior actually ships, and keep this report labeled as a proposal. This research document lives in `docs/references`; it is not included by the package's current files allowlist. The sibling checkout must never become a build, stylesheet, runtime, or type dependency.

## Delivery order and completion criteria

| Increment | Deliverable | Main dependency or risk |
| --- | --- | --- |
| 1 | Link and SkeletonGroup | Explicit navigation policy; authored web loading context |
| 2 | Modal | Owned overlay layers, dismissal policy, title/description association |
| 3 | Dropdown action menus | Collection-safe parts, ID/action normalization, controlled closing |
| 4 | BottomSheet | Reuse overlay conventions; isolate optional sheet integration |
| 5 | ListGroup | Authored semantic web rows without nested press targets |
| 6 | ControlField | One boolean owner and verified field-context bridge |
| 7 | ListBox | Authored native selection semantics, then optional rich collections |
| Follow-up | Selectable menu groups, submenus, general Drawer, rich ListBox/virtualization | Separate contracts and public coverage accounting |

For each increment, run meaningful mapping tests and positive/negative public typing fixtures, then the repository's required static checks: `pnpm run verify:upstream`, `pnpm run verify:owned`, `pnpm run typecheck`, `pnpm run lint`, `pnpm run build`, `pnpm run typecheck:fixtures`, and `pnpm test`. Run baseline checks if baseline tooling or dependency declarations change. Inspect package contents and noninteractive exports when adding entry points or optional dependency paths. Building before fixture checks ensures fixtures see fresh declarations.

If adding gallery examples, first inspect the applicable official Usage, Examples, and Customization previews and pinned MDX/demo code. Account for every relevant upstream preview in the catalog; record unsupported submenus, selectable groups, placement, and virtualization explicitly. Keep authored ListGroup/ControlField/SkeletonGroup examples separate from React catalog coverage where no counterpart exists. Run both example platform TypeScript checks and the non-rendering gallery coverage test after gallery changes.

This report itself changes documentation only. No component is implemented by this proposal. Repository checks are static/non-rendering evidence; they cannot establish visual parity, focus behavior, screen-reader correctness, gesture handling, keyboard avoidance, or native compilation. No browser test, preview server, automation, screenshot, simulator, emulator, or device verification is authorized by this research request.
