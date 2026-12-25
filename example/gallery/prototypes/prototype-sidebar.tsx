import {
  Button,
  Dropdown,
  Icon,
  Input,
  Label,
  Modal,
  PressableFeedback,
  TextField,
  Typography,
  type IconName,
  type IconProps,
} from '@nh-kng/react-native-heroui';
import { useState, type ComponentType } from 'react';
import { View } from 'react-native';

import { navigationRow } from '../navigation-row';

export const sidebarBreakpoint = 720;

export function SidebarRow({
  icon,
  label,
  trailing,
  isActive = false,
  hasMenu = false,
  expanded,
  onPress,
}: {
  icon?: IconName | ComponentType<{ size?: IconProps['size']; className?: string }>;
  label: string;
  trailing?: IconName;
  isActive?: boolean;
  /** Keeps the label clear of a menu button laid over the end of the row. */
  hasMenu?: boolean;
  expanded?: boolean;
  onPress: () => void;
}) {
  const Glyph = typeof icon === 'string' ? undefined : icon;
  return (
    <PressableFeedback
      className={`${navigationRow.root(isActive)} ${hasMenu ? 'ps-2 pe-10' : 'px-2'}`}
      onPress={onPress}
      webProps={{ 'aria-current': isActive || undefined, 'aria-expanded': expanded }}
      nativeProps={{
        accessibilityRole: 'button',
        'aria-selected': isActive,
        'aria-expanded': expanded,
      }}>
      <PressableFeedback.Highlight />
      {typeof icon === 'string' && (
        <Icon name={icon} size="sm" className={navigationRow.icon(isActive)} />
      )}
      {Glyph && <Glyph size="sm" className={navigationRow.icon(isActive)} />}
      <View className="min-w-0 flex-1">
        <Typography.Paragraph
          type="body-sm"
          weight={isActive ? 'medium' : 'normal'}
          className={navigationRow.label(isActive)}
          truncate>
          {label}
        </Typography.Paragraph>
      </View>
      {trailing && <Icon name={trailing} size="xs" className="text-muted" />}
    </PressableFeedback>
  );
}

export function SidebarItemMenu({
  title,
  onRename,
  onDelete,
}: {
  title: string;
  onRename: () => void;
  onDelete: () => void;
}) {
  const label = `Options for ${title}`;
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          isIconOnly
          size="sm"
          variant="ghost"
          webProps={{ 'aria-label': label }}
          nativeProps={{ accessibilityLabel: label }}>
          <Icon name="ellipsis" />
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel={label} align="end">
        <Dropdown.Item id="rename" textValue="Rename" onAction={onRename}>
          <Icon name="pencil" className="text-muted" />
          <Dropdown.ItemTitle>Rename</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item id="delete" textValue="Delete" variant="danger" onAction={onDelete}>
          <Icon name="trash-bin" className="text-danger" />
          <Dropdown.ItemTitle>Delete</Dropdown.ItemTitle>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}

export function RenameDialog({
  heading,
  title: initialTitle,
  onClose,
  onRename,
}: {
  heading: string;
  title: string;
  onClose: () => void;
  onRename: (title: string) => void;
}) {
  const [title, setTitle] = useState(initialTitle);
  return (
    <Modal
      isOpen
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}>
      <Modal.Content size="sm" placement="center">
        <Modal.Header>
          <Modal.Title>{heading}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <TextField className="w-full">
            <Label>Title</Label>
            <Input variant="secondary" value={title} onChangeText={setTitle} />
          </TextField>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>
            <Button variant="tertiary">Cancel</Button>
          </Modal.Close>
          <Modal.Close>
            <Button isDisabled={!title.trim()} onPress={() => onRename(title.trim())}>
              Save
            </Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}
