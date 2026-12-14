import {
  Calendar,
  ColorArea,
  DatePicker,
  ListGroup,
  Modal,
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
