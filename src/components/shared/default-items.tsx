import type { ChoiceOption } from './choice-selection.js';

interface ItemComponents {
  Item: React.ComponentType<{ id: string; textValue?: string; children?: React.ReactNode }>;
  ItemTitle: React.ComponentType<{ children?: React.ReactNode }>;
  ItemIndicator: React.ComponentType<object>;
}

/** Items for a list whose caller passed no children. */
export function defaultItems(
  items: readonly ChoiceOption[],
  { Item, ItemTitle, ItemIndicator }: ItemComponents
) {
  return items.map(({ value, label }) => (
    <Item key={value} id={value} textValue={label}>
      <ItemTitle>{label}</ItemTitle>
      <ItemIndicator />
    </Item>
  ));
}
