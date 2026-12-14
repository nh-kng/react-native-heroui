import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/fieldset/index.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';

export interface FieldsetProps {
  children?: ReactNode;
  className?: string;
  isDisabled?: boolean;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Fieldset<'fieldset'>>,
    'isDisabled' | 'disabled'
  >;
  nativeProps?: ViewOptions;
}

export interface FieldsetLegendProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Fieldset.Legend<'legend'>>>;
  nativeProps?: TextOptions;
}

export interface FieldsetGroupProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Fieldset.Group<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface FieldsetActionsProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Fieldset.Actions<'div'>>>;
  nativeProps?: ViewOptions;
}
