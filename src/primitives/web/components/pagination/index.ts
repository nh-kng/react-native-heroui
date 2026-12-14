/*
 * Derived from heroui-react/packages/react/src/components/pagination/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationNextIcon,
  PaginationPrevious,
  PaginationPreviousIcon,
  PaginationRoot,
  PaginationSummary,
} from "./pagination.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Pagination = Object.assign(PaginationRoot, {
  Content: PaginationContent,
  Ellipsis: PaginationEllipsis,
  Item: PaginationItem,
  Link: PaginationLink,
  Next: PaginationNext,
  NextIcon: PaginationNextIcon,
  Previous: PaginationPrevious,
  PreviousIcon: PaginationPreviousIcon,
  Root: PaginationRoot,
  Summary: PaginationSummary,
});

export type Pagination = {
  ContentProps: ComponentProps<typeof PaginationContent>;
  EllipsisProps: ComponentProps<typeof PaginationEllipsis>;
  ItemProps: ComponentProps<typeof PaginationItem>;
  LinkProps: ComponentProps<typeof PaginationLink>;
  NextIconProps: ComponentProps<typeof PaginationNextIcon>;
  NextProps: ComponentProps<typeof PaginationNext>;
  PreviousIconProps: ComponentProps<typeof PaginationPreviousIcon>;
  PreviousProps: ComponentProps<typeof PaginationPrevious>;
  Props: ComponentProps<typeof PaginationRoot>;
  RootProps: ComponentProps<typeof PaginationRoot>;
  SummaryProps: ComponentProps<typeof PaginationSummary>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {
  PaginationRoot,
  PaginationSummary,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationPreviousIcon,
  PaginationNext,
  PaginationNextIcon,
  PaginationEllipsis,
};

export type {
  PaginationRootProps,
  PaginationRootProps as PaginationProps,
  PaginationSummaryProps,
  PaginationContentProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationPreviousProps,
  PaginationPreviousIconProps,
  PaginationNextProps,
  PaginationNextIconProps,
  PaginationEllipsisProps,
} from "./pagination.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {paginationVariants} from "../../../../styles/web/components/pagination/pagination.styles.js";

export type {PaginationVariants} from "../../../../styles/web/components/pagination/pagination.styles.js";
