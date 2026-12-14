import { useState } from 'react';

interface SingleChoice {
  selectionMode?: 'single';
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string | undefined) => void;
}
interface MultipleChoice {
  selectionMode: 'multiple';
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
}
/** One optional value, or a list of values when selectionMode is multiple. */
export type ChoiceSelection = SingleChoice | MultipleChoice;

export interface ChoiceOption {
  value: string;
  label: string;
  isDisabled?: boolean;
}

export function choiceKeys(value: string | readonly string[] | undefined): ReadonlySet<string> {
  if (value === undefined) return new Set();
  return new Set(typeof value === 'string' ? [value] : value);
}

/** Labels of the selected options, in selection order. */
export function choiceLabels(items: readonly ChoiceOption[], keys: ReadonlySet<string>) {
  return Array.from(keys, (key) => items.find((item) => item.value === key)?.label ?? key);
}

export function useChoiceSelection(selection: ChoiceSelection) {
  const [internal, setInternal] = useState(() => choiceKeys(selection.defaultValue));
  // An explicit undefined value is a controlled, empty choice.
  const isControlled = Object.hasOwn(selection, 'value');
  const setKeys = (keys: ReadonlySet<string>) => {
    if (!isControlled) setInternal(keys);
    const values = [...keys];
    if (selection.selectionMode === 'multiple') selection.onValueChange?.(values);
    else selection.onValueChange?.(values[0]);
  };
  return {
    keys: isControlled ? choiceKeys(selection.value) : internal,
    setKeys,
    isMultiple: selection.selectionMode === 'multiple',
  };
}
