import { CalendarDate } from '@internationalized/date';
import {
  Autocomplete,
  Calendar,
  ColorPicker,
  ColorSlider,
  ComboBox,
  DateRangePicker,
  Dropdown,
  ListBox,
  Modal,
  NumberField,
  Sheet,
  Table,
  ToggleButton,
  type DateRange,
  type HsbaColor,
  type TableSelection,
} from '@nh-kng/react-native-heroui';
import { Calendar as CalendarSubpath } from '@nh-kng/react-native-heroui/calendar';
import { ColorPicker as ColorPickerSubpath } from '@nh-kng/react-native-heroui/color-picker';
import { Table as TableSubpath } from '@nh-kng/react-native-heroui/table';

export const sameCalendar: typeof Calendar = CalendarSubpath;
export const sameColorPicker: typeof ColorPicker = ColorPickerSubpath;
export const sameTable: typeof Table = TableSubpath;

const items = [{ value: 'cat', label: 'Cat' }];
const keys: ReadonlySet<string> = new Set(['cat']);
const range: DateRange = { start: new CalendarDate(2026, 1, 1), end: new CalendarDate(2026, 1, 2) };

export const single = (
  <ComboBox items={items} value="cat" onValueChange={(value) => value?.toUpperCase()} />
);
export const multiple = (
  <Autocomplete
    items={items}
    selectionMode="multiple"
    value={['cat']}
    onValueChange={(value) => value.join()}
  />
);
export const list = (
  <ListBox selectionMode="single" selectedKeys={keys} onSelectionChange={(next) => next.has('cat')}>
    <ListBox.Item id="cat">Cat</ListBox.Item>
  </ListBox>
);
export const table = (
  <Table>
    <Table.Content
      selectedKeys="all"
      onSelectionChange={(next: TableSelection) => next === 'all'}
      onSortChange={({ column, direction }) => `${column} ${direction}`}
    />
  </Table>
);
export const dates = (
  <DateRangePicker
    value={range}
    onValueChange={(next) => next?.start.toString()}
    isDateUnavailable={(date, anchor) => anchor !== null && date.compare(anchor) > 7}>
    <DateRangePicker.Input part="start" />
  </DateRangePicker>
);
export const colors = (
  <ColorPicker value="#0485F7" onValueChange={(color: HsbaColor) => color.hue}>
    <ColorSlider channel="hue" />
  </ColorPicker>
);
export const toggle = (
  <ToggleButton onSelectedChange={(isSelected) => !isSelected}>
    {({ isSelected }) => (isSelected ? 'On' : 'Off')}
  </ToggleButton>
);
export const amount = <NumberField onValueChange={(value) => value.toFixed(2)} />;

// @ts-expect-error A range needs to know which end each input edits.
export const missingPart = <DateRangePicker.Input />;
// @ts-expect-error A color slider needs a channel.
export const missingChannel = <ColorSlider />;
// @ts-expect-error Single selection takes one value.
export const wrongValue = <ComboBox items={items} value={['cat']} />;
// @ts-expect-error Menu items need an id for selection.
export const missingId = <Dropdown.Item>Copy</Dropdown.Item>;
// @ts-expect-error A trigger wraps one pressable element.
export const textTrigger = <Modal.Trigger>Open</Modal.Trigger>;
// @ts-expect-error The adapter owns open state on the web component.
export const ownedWebProp = <Sheet.Content webProps={{ isOpen: true }} />;
