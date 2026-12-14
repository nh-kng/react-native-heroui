import { forwardRef } from 'react';
import { View, type Text } from 'react-native';

import type {
  FieldsetActionsProps,
  FieldsetGroupProps,
  FieldsetLegendProps,
  FieldsetProps,
} from './fieldset.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { nativeTextPart, nativeViewPart } from '../shared/native-parts.js';

export type * from './fieldset.types.js';
export type FieldsetRootRef = View;
export type FieldsetLegendRef = Text;
export type FieldsetGroupRef = View;
export type FieldsetActionsRef = View;

const FieldsetRoot = forwardRef<FieldsetRootRef, FieldsetProps>(function Fieldset(
  { children, className, isDisabled = false, nativeProps },
  ref
) {
  return (
    <View
      {...nativeProps}
      ref={ref}
      role="group"
      pointerEvents={isDisabled ? 'none' : nativeProps?.pointerEvents}
      accessibilityState={{ disabled: isDisabled }}
      className={cn('gap-6', isDisabled && 'opacity-disabled', className)}>
      {children}
    </View>
  );
});
const FieldsetLegend = nativeTextPart<FieldsetLegendProps>(
  'Fieldset.Legend',
  'text-base font-medium text-foreground'
);
const FieldsetGroup = nativeViewPart<FieldsetGroupProps>('Fieldset.Group', 'w-full gap-4');
const FieldsetActions = nativeViewPart<FieldsetActionsProps>(
  'Fieldset.Actions',
  'flex-row items-center gap-2 pt-1'
);

export const Fieldset = Object.assign(FieldsetRoot, {
  Root: FieldsetRoot,
  Legend: FieldsetLegend,
  Group: FieldsetGroup,
  Actions: FieldsetActions,
});
