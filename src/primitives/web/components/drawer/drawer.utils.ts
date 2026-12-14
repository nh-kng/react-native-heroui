/*
 * Derived from heroui-react/packages/react/src/components/drawer/drawer.utils.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
export const isDrawerDragTargetOwnedBy = (target: HTMLElement, dialog: HTMLElement) =>
  target.closest('[data-slot="drawer-dialog"]') === dialog;
