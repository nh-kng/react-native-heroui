import type { ComponentType, RefAttributes } from 'react';

import type {
  AlertDialogProps,
  AlertDialogBodyProps,
  AlertDialogCloseProps,
  AlertDialogCloseTriggerProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogHeaderProps,
  AlertDialogIconProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
} from './alert-dialog.types.js';
import {
  createNativeDialog,
  type NativeDialogBodyRef,
  type NativeDialogCloseRef,
  type NativeDialogContentRef,
  type NativeDialogTextRef,
  type NativeDialogViewRef,
} from '../shared/dialog.native.js';

export type * from './alert-dialog.types.js';
export type {
  NativeDialogContentRef as AlertDialogContentRef,
  NativeDialogTextRef as AlertDialogTitleRef,
  NativeDialogTextRef as AlertDialogDescriptionRef,
  NativeDialogViewRef as AlertDialogHeaderRef,
  NativeDialogViewRef as AlertDialogFooterRef,
  NativeDialogViewRef as AlertDialogIconRef,
  NativeDialogBodyRef as AlertDialogBodyRef,
  NativeDialogCloseRef as AlertDialogCloseTriggerRef,
} from '../shared/dialog.native.js';

const parts = createNativeDialog('AlertDialog', { isDismissable: false, isAlert: true });
const AlertDialogRoot: ComponentType<AlertDialogProps> = parts.Root;
const AlertDialogTrigger: ComponentType<AlertDialogTriggerProps> = parts.Trigger;
const AlertDialogContent: ComponentType<
  AlertDialogContentProps & RefAttributes<NativeDialogContentRef>
> = parts.Content;
const AlertDialogHeader: ComponentType<
  AlertDialogHeaderProps & RefAttributes<NativeDialogViewRef>
> = parts.Header;
const AlertDialogBody: ComponentType<AlertDialogBodyProps & RefAttributes<NativeDialogBodyRef>> =
  parts.Body;
const AlertDialogFooter: ComponentType<
  AlertDialogFooterProps & RefAttributes<NativeDialogViewRef>
> = parts.Footer;
const AlertDialogIcon: ComponentType<AlertDialogIconProps & RefAttributes<NativeDialogViewRef>> =
  parts.Icon;
const AlertDialogTitle: ComponentType<AlertDialogTitleProps & RefAttributes<NativeDialogTextRef>> =
  parts.Title;
const AlertDialogDescription: ComponentType<
  AlertDialogDescriptionProps & RefAttributes<NativeDialogTextRef>
> = parts.Description;
const AlertDialogClose: ComponentType<AlertDialogCloseProps> = parts.Close;
const AlertDialogCloseTrigger: ComponentType<
  AlertDialogCloseTriggerProps & RefAttributes<NativeDialogCloseRef>
> = parts.CloseTrigger;

export const AlertDialog = Object.assign(AlertDialogRoot, {
  Root: AlertDialogRoot,
  Trigger: AlertDialogTrigger,
  Content: AlertDialogContent,
  Header: AlertDialogHeader,
  Body: AlertDialogBody,
  Footer: AlertDialogFooter,
  Icon: AlertDialogIcon,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Close: AlertDialogClose,
  CloseTrigger: AlertDialogCloseTrigger,
});
