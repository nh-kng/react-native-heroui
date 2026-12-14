import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/disclosure-group/index.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export interface DisclosureGroupProps {
  children?: ReactNode;
  className?: string;
  expandedKeys?: ReadonlySet<string>;
  defaultExpandedKeys?: ReadonlySet<string>;
  onExpandedChange?: (keys: ReadonlySet<string>) => void;
  allowsMultipleExpanded?: boolean;
  isDisabled?: boolean;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.DisclosureGroup>,
    | 'expandedKeys'
    | 'defaultExpandedKeys'
    | 'onExpandedChange'
    | 'allowsMultipleExpanded'
    | 'isDisabled'
  >;
  nativeProps?: ViewOptions;
}
