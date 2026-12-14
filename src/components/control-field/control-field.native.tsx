import { createContext, forwardRef, useContext, type ComponentRef } from 'react';

import type { ControlFieldIndicatorProps, ControlFieldProps } from './control-field.types.js';
import { ControlField as N } from '../../primitives/native/components/control-field/index.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './control-field.types.js';

const ControlContext = createContext<'checkbox' | 'switch'>('switch');

export type ControlFieldRootRef = ComponentRef<typeof N>;
const ControlFieldRoot = forwardRef<ControlFieldRootRef, ControlFieldProps>(function ControlField(
  {
    children,
    className,
    control = 'switch',
    isSelected,
    defaultSelected = false,
    onSelectedChange,
    isDisabled = false,
    isInvalid,
    isRequired,
    nativeProps,
  },
  ref
) {
  const [selected, setSelected] = useControllableValue(
    isSelected,
    defaultSelected,
    onSelectedChange
  );
  return (
    <ControlContext value={control}>
      <N
        {...nativeProps}
        ref={ref}
        className={className}
        accessibilityRole={control}
        accessibilityState={{ checked: selected, disabled: isDisabled }}
        isSelected={selected}
        onSelectedChange={setSelected}
        isDisabled={isDisabled}
        isInvalid={isInvalid}
        isRequired={isRequired}>
        {children}
      </N>
    </ControlContext>
  );
});

export type ControlFieldIndicatorRef = ComponentRef<typeof N.Indicator>;
const ControlFieldIndicator = forwardRef<ControlFieldIndicatorRef, ControlFieldIndicatorProps>(
  function ControlFieldIndicator({ className, nativeProps }, ref) {
    return (
      <N.Indicator
        {...nativeProps}
        ref={ref}
        variant={useContext(ControlContext)}
        className={className}
      />
    );
  }
);

export const ControlField = Object.assign(ControlFieldRoot, {
  Root: ControlFieldRoot,
  Indicator: ControlFieldIndicator,
});
