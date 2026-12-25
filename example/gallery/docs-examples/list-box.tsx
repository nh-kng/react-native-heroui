import {
  Avatar,
  Description,
  Icon,
  Kbd,
  Label,
  ListBox,
  Separator,
  Surface,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../text';

const users = [
  {
    id: '1',
    name: 'Bob',
    email: 'bob@heroui.com',
    src: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
  },
  {
    id: '2',
    name: 'Fred',
    email: 'fred@heroui.com',
    src: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
  },
  {
    id: '3',
    name: 'Martha',
    email: 'martha@heroui.com',
    src: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
  },
];

function UserDetails({ user }: { user: (typeof users)[number] }) {
  return (
    <>
      <Avatar size="sm">
        <Avatar.Image alt={user.name} src={user.src} />
        <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
      </Avatar>
      <View className="flex-1">
        <Label>{user.name}</Label>
        <Description>{user.email}</Description>
      </View>
    </>
  );
}

export function ListBoxDefault() {
  return (
    <ListBox accessibilityLabel="Users" className="w-[256px]" selectionMode="single">
      {users.map((user) => (
        <ListBox.Item key={user.id} id={user.id} textValue={user.name}>
          <UserDetails user={user} />
          <ListBox.ItemIndicator />
        </ListBox.Item>
      ))}
    </ListBox>
  );
}

function FileActions({ disabledKeys }: { disabledKeys?: ReadonlySet<string> }) {
  const [lastAction, setLastAction] = useState<string | null>(null);
  return (
    <View className="gap-3">
      <Surface className="w-[272px] rounded-3xl shadow-surface">
        <ListBox
          accessibilityLabel="File actions"
          className="w-full p-2"
          disabledKeys={disabledKeys}
          selectionMode="none"
          onAction={setLastAction}>
          <ListBox.Section>
            <ListBox.SectionLabel>Actions</ListBox.SectionLabel>
            <ListBox.Item id="new-file" textValue="New file">
              <View className="h-8 items-center justify-start pt-px">
                <Icon name="square-plus" className="text-muted" />
              </View>
              <View className="flex-1">
                <Label>New file</Label>
                <Description>Create a new file</Description>
              </View>
              <Kbd className="ms-auto" variant="light">
                <Kbd.Abbr keyValue="command" />
                <Kbd.Content>N</Kbd.Content>
              </Kbd>
            </ListBox.Item>
            <ListBox.Item id="edit-file" textValue="Edit file">
              <View className="h-8 items-center justify-start pt-px">
                <Icon name="pencil" className="text-muted" />
              </View>
              <View className="flex-1">
                <Label>Edit file</Label>
                <Description>Make changes</Description>
              </View>
              <Kbd className="ms-auto" variant="light">
                <Kbd.Abbr keyValue="command" />
                <Kbd.Content>E</Kbd.Content>
              </Kbd>
            </ListBox.Item>
          </ListBox.Section>
          <Separator />
          <ListBox.Section>
            <ListBox.SectionLabel>Danger zone</ListBox.SectionLabel>
            <ListBox.Item id="delete-file" textValue="Delete file" variant="danger">
              <View className="h-8 items-center justify-start pt-px">
                <Icon name="trash-bin" className="text-danger" />
              </View>
              <View className="flex-1">
                <Label>Delete file</Label>
                <Description>Move to trash</Description>
              </View>
              <Kbd className="ms-auto" variant="light">
                <Kbd.Abbr keyValue="command" />
                <Kbd.Abbr keyValue="shift" />
                <Kbd.Content>D</Kbd.Content>
              </Kbd>
            </ListBox.Item>
          </ListBox.Section>
        </ListBox>
      </Surface>
      {lastAction !== null && (
        <Text className="text-sm text-muted">{`Selected item: ${lastAction}`}</Text>
      )}
    </View>
  );
}

export function ListBoxWithDisabledItems() {
  return <FileActions disabledKeys={new Set(['delete-file'])} />;
}

export function ListBoxWithSections() {
  return <FileActions />;
}

export function ListBoxMultiSelect() {
  return (
    <Surface className="w-[272px] rounded-3xl shadow-surface">
      <ListBox accessibilityLabel="Users" selectionMode="multiple">
        {users.map((user) => (
          <ListBox.Item key={user.id} id={user.id} textValue={user.name}>
            <UserDetails user={user} />
            <ListBox.ItemIndicator />
          </ListBox.Item>
        ))}
      </ListBox>
    </Surface>
  );
}

export function ListBoxControlled() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(['1']));
  const selectedItems = Array.from(selected);
  return (
    <View className="gap-4">
      <Surface className="w-[272px] rounded-3xl shadow-surface">
        <ListBox
          accessibilityLabel="Users"
          selectedKeys={selected}
          selectionMode="multiple"
          onSelectionChange={setSelected}>
          {users.map((user) => (
            <ListBox.Item key={user.id} id={user.id} textValue={user.name}>
              <UserDetails user={user} />
              <ListBox.ItemIndicator>
                <Icon name="check" className="text-accent-soft-foreground" />
              </ListBox.ItemIndicator>
            </ListBox.Item>
          ))}
        </ListBox>
      </Surface>
      <Text className="text-sm text-muted">
        {`Selected: ${selectedItems.length > 0 ? selectedItems.join(', ') : 'None'}`}
      </Text>
    </View>
  );
}

export function ListBoxCustomCheckIcon() {
  return (
    <Surface className="w-[272px] rounded-3xl shadow-surface">
      <ListBox accessibilityLabel="Users" selectionMode="multiple">
        {users.map((user) => (
          <ListBox.Item key={user.id} id={user.id} textValue={user.name}>
            <UserDetails user={user} />
            <ListBox.ItemIndicator>
              <Icon name="check" className="text-accent-soft-foreground" />
            </ListBox.ItemIndicator>
          </ListBox.Item>
        ))}
      </ListBox>
    </Surface>
  );
}

export function ListBoxCustomStyles() {
  return (
    <ListBox
      accessibilityLabel="Assignee"
      className="w-56 rounded-xl border border-border/80 bg-surface p-1 shadow-sm"
      selectionMode="single">
      {users.slice(0, 2).map((user) => (
        <ListBox.Item key={user.id} className="rounded-lg" id={user.id} textValue={user.name}>
          <UserDetails user={user} />
          <ListBox.ItemIndicator />
        </ListBox.Item>
      ))}
    </ListBox>
  );
}

export const listBoxDemos = {
  'list-box-default': ListBoxDefault,
  'list-box-with-disabled-items': ListBoxWithDisabledItems,
  'list-box-with-sections': ListBoxWithSections,
  'list-box-multi-select': ListBoxMultiSelect,
  'list-box-controlled': ListBoxControlled,
  'list-box-custom-check-icon': ListBoxCustomCheckIcon,
  'list-box-custom-styles': ListBoxCustomStyles,
};
