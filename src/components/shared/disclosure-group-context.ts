import { createContext } from 'react';

export interface DisclosureGroupState {
  expandedKeys: ReadonlySet<string>;
  toggle: (key: string) => void;
  isDisabled: boolean;
}

/** Native expansion state shared by the disclosures in a DisclosureGroup. */
export const DisclosureGroupStateContext = createContext<DisclosureGroupState | null>(null);
