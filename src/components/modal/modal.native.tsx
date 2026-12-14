import type { ComponentType, RefAttributes } from 'react';

import type {
  ModalProps,
  ModalBodyProps,
  ModalCloseProps,
  ModalCloseTriggerProps,
  ModalContentProps,
  ModalDescriptionProps,
  ModalFooterProps,
  ModalHeaderProps,
  ModalIconProps,
  ModalTitleProps,
  ModalTriggerProps,
} from './modal.types.js';
import {
  createNativeDialog,
  type NativeDialogBodyRef,
  type NativeDialogCloseRef,
  type NativeDialogContentRef,
  type NativeDialogTextRef,
  type NativeDialogViewRef,
} from '../shared/dialog.native.js';

export type * from './modal.types.js';
export type {
  NativeDialogContentRef as ModalContentRef,
  NativeDialogTextRef as ModalTitleRef,
  NativeDialogTextRef as ModalDescriptionRef,
  NativeDialogViewRef as ModalHeaderRef,
  NativeDialogViewRef as ModalFooterRef,
  NativeDialogViewRef as ModalIconRef,
  NativeDialogBodyRef as ModalBodyRef,
  NativeDialogCloseRef as ModalCloseTriggerRef,
} from '../shared/dialog.native.js';

const parts = createNativeDialog('Modal', { isDismissable: true, isAlert: false });
const ModalRoot: ComponentType<ModalProps> = parts.Root;
const ModalTrigger: ComponentType<ModalTriggerProps> = parts.Trigger;
const ModalContent: ComponentType<ModalContentProps & RefAttributes<NativeDialogContentRef>> =
  parts.Content;
const ModalHeader: ComponentType<ModalHeaderProps & RefAttributes<NativeDialogViewRef>> =
  parts.Header;
const ModalBody: ComponentType<ModalBodyProps & RefAttributes<NativeDialogBodyRef>> = parts.Body;
const ModalFooter: ComponentType<ModalFooterProps & RefAttributes<NativeDialogViewRef>> =
  parts.Footer;
const ModalIcon: ComponentType<ModalIconProps & RefAttributes<NativeDialogViewRef>> = parts.Icon;
const ModalTitle: ComponentType<ModalTitleProps & RefAttributes<NativeDialogTextRef>> = parts.Title;
const ModalDescription: ComponentType<ModalDescriptionProps & RefAttributes<NativeDialogTextRef>> =
  parts.Description;
const ModalClose: ComponentType<ModalCloseProps> = parts.Close;
const ModalCloseTrigger: ComponentType<
  ModalCloseTriggerProps & RefAttributes<NativeDialogCloseRef>
> = parts.CloseTrigger;

export const Modal = Object.assign(ModalRoot, {
  Root: ModalRoot,
  Trigger: ModalTrigger,
  Content: ModalContent,
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
  Icon: ModalIcon,
  Title: ModalTitle,
  Description: ModalDescription,
  Close: ModalClose,
  CloseTrigger: ModalCloseTrigger,
});
