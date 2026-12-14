import {
  BottomSheet,
  Calendar,
  ColorArea,
  DatePicker,
  ListGroup,
  Modal,
  Popover,
  Select,
  Table,
  Toolbar,
  type CalendarRootRef,
  type ColorAreaRootRef,
  type DatePickerRootRef,
  type ToolbarRootRef,
} from '@nh-kng/react-native-heroui';
import { createRef } from 'react';

export const calendarRef = createRef<CalendarRootRef>();
export const colorAreaRef = createRef<ColorAreaRootRef>();
export const datePickerRef = createRef<DatePickerRootRef>();
export const toolbarRef = createRef<ToolbarRootRef>();

export const refs = (
  <>
    <Calendar ref={calendarRef} nativeProps={{ testID: 'calendar' }} />
    <ColorArea ref={colorAreaRef} />
    <DatePicker ref={datePickerRef} />
    <Toolbar ref={toolbarRef} />
  </>
);
export const platformProps = (
  <>
    <Table nativeProps={{ testID: 'team' }} />
    <ListGroup nativeProps={{ testID: 'team' }} />
    <Modal.Header nativeProps={{ testID: 'team' }} />
  </>
);

export const nativeSheets = (
  <>
    <BottomSheet defaultOpen snapPoints={[160, '60%']}>
      <BottomSheet.Content>
        <BottomSheet.Body>Sheet content</BottomSheet.Body>
      </BottomSheet.Content>
    </BottomSheet>
    <Popover nativeProps={{ presentation: 'bottom-sheet' }}>
      <Popover.Content nativeProps={{ presentation: 'bottom-sheet', detents: ['auto', 1] }} />
    </Popover>
    <Select items={[]} nativeProps={{ presentation: 'bottom-sheet' }}>
      <Select.Content nativeProps={{ presentation: 'bottom-sheet', dismissible: false }} />
    </Select>
  </>
);
