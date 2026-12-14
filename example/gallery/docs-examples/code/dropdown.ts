/** Source for previews in dropdown.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const dropdownCode: Partial<Record<string, string>> = {
  'dropdown-default': `import { Button, Dropdown } from '@nh-kng/react-native-heroui';

export function DropdownDefault() {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu">
        <Dropdown.Item id="new-file" textValue="New file">
          <Dropdown.ItemTitle>New file</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item id="copy-link" textValue="Copy link">
          <Dropdown.ItemTitle>Copy link</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item id="edit-file" textValue="Edit file">
          <Dropdown.ItemTitle>Edit file</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item id="delete-file" textValue="Delete file" variant="danger">
          <Dropdown.ItemTitle>Delete file</Dropdown.ItemTitle>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  'dropdown-with-icons': `import { Button, Dropdown, Kbd } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

const fileActions = [
  { id: 'new-file', title: 'New file', description: 'Create a new file', glyph: '⊞', key: 'N' },
  {
    id: 'open-file',
    title: 'Open file',
    description: 'Open an existing file',
    glyph: '📂',
    key: 'O',
  },
  {
    id: 'save-file',
    title: 'Save file',
    description: 'Save the current file',
    glyph: '💾',
    key: 'S',
  },
] as const;

export function DropdownWithIcons() {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu">
        {fileActions.map((action) => (
          <Dropdown.Item key={action.id} id={action.id} textValue={action.title}>
            <Text className="text-sm text-muted">{action.glyph}</Text>
            <Dropdown.ItemTitle>{action.title}</Dropdown.ItemTitle>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>{action.key}</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        ))}
        <Dropdown.Item id="delete-file" textValue="Delete file" variant="danger">
          <Text className="text-sm text-danger">🗑</Text>
          <Dropdown.ItemTitle>Delete file</Dropdown.ItemTitle>
          <Kbd className="ms-auto" variant="light">
            <Kbd.Abbr keyValue="command" />
            <Kbd.Abbr keyValue="shift" />
            <Kbd.Content>D</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  'dropdown-with-descriptions': `import { Button, Dropdown, Kbd } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const fileActions = [
  { id: 'new-file', title: 'New file', description: 'Create a new file', glyph: '⊞', key: 'N' },
  {
    id: 'open-file',
    title: 'Open file',
    description: 'Open an existing file',
    glyph: '📂',
    key: 'O',
  },
  {
    id: 'save-file',
    title: 'Save file',
    description: 'Save the current file',
    glyph: '💾',
    key: 'S',
  },
] as const;

export function DropdownWithDescriptions() {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu">
        {fileActions.map((action) => (
          <Dropdown.Item key={action.id} id={action.id} textValue={action.title}>
            <View className="h-8 items-center justify-start pt-px">
              <Text className="text-sm text-muted">{action.glyph}</Text>
            </View>
            <View>
              <Dropdown.ItemTitle>{action.title}</Dropdown.ItemTitle>
              <Dropdown.ItemDescription>{action.description}</Dropdown.ItemDescription>
            </View>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>{action.key}</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        ))}
        <Dropdown.Item id="delete-file" textValue="Delete file" variant="danger">
          <View className="h-8 items-center justify-start pt-px">
            <Text className="text-sm text-danger">🗑</Text>
          </View>
          <View>
            <Dropdown.ItemTitle>Delete file</Dropdown.ItemTitle>
            <Dropdown.ItemDescription>Move to trash</Dropdown.ItemDescription>
          </View>
          <Kbd className="ms-auto" variant="light">
            <Kbd.Abbr keyValue="command" />
            <Kbd.Abbr keyValue="shift" />
            <Kbd.Content>D</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  'dropdown-with-disabled-items': `import { Button, Dropdown, Kbd } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function SectionedFileMenu({
  trigger,
  label,
  isDeleteDisabled = false,
}: {
  trigger: string;
  label: string;
  isDeleteDisabled?: boolean;
}) {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          isIconOnly
          variant="secondary"
          webProps={{ 'aria-label': label }}
          nativeProps={{ accessibilityLabel: label }}>
          <Text className="text-base text-foreground">{trigger}</Text>
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel={label} className="min-w-[220px]">
        <Dropdown.Group>
          <Dropdown.GroupLabel>Actions</Dropdown.GroupLabel>
          <Dropdown.Item id="new-file" textValue="New file">
            <View className="h-8 items-center justify-start pt-px">
              <Text className="text-sm text-muted">⊞</Text>
            </View>
            <View>
              <Dropdown.ItemTitle>New file</Dropdown.ItemTitle>
              <Dropdown.ItemDescription>Create a new file</Dropdown.ItemDescription>
            </View>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>N</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="edit-file" textValue="Edit file">
            <View className="h-8 items-center justify-start pt-px">
              <Text className="text-sm text-muted">✎</Text>
            </View>
            <View>
              <Dropdown.ItemTitle>Edit file</Dropdown.ItemTitle>
              <Dropdown.ItemDescription>Make changes</Dropdown.ItemDescription>
            </View>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>E</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Group>
        <Dropdown.Separator />
        <Dropdown.Group>
          <Dropdown.GroupLabel>Danger zone</Dropdown.GroupLabel>
          <Dropdown.Item
            id="delete-file"
            isDisabled={isDeleteDisabled}
            textValue="Delete file"
            variant="danger">
            <View className="h-8 items-center justify-start pt-px">
              <Text className="text-sm text-danger">🗑</Text>
            </View>
            <View>
              <Dropdown.ItemTitle>Delete file</Dropdown.ItemTitle>
              <Dropdown.ItemDescription>Move to trash</Dropdown.ItemDescription>
            </View>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Abbr keyValue="shift" />
              <Kbd.Content>D</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Group>
      </Dropdown.Content>
    </Dropdown>
  );
}

export function DropdownWithDisabledItems() {
  return <SectionedFileMenu isDeleteDisabled label="Menu" trigger="☰" />;
}`,
  'dropdown-with-sections': `import { Button, Dropdown, Kbd } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function SectionedFileMenu({
  trigger,
  label,
  isDeleteDisabled = false,
}: {
  trigger: string;
  label: string;
  isDeleteDisabled?: boolean;
}) {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          isIconOnly
          variant="secondary"
          webProps={{ 'aria-label': label }}
          nativeProps={{ accessibilityLabel: label }}>
          <Text className="text-base text-foreground">{trigger}</Text>
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel={label} className="min-w-[220px]">
        <Dropdown.Group>
          <Dropdown.GroupLabel>Actions</Dropdown.GroupLabel>
          <Dropdown.Item id="new-file" textValue="New file">
            <View className="h-8 items-center justify-start pt-px">
              <Text className="text-sm text-muted">⊞</Text>
            </View>
            <View>
              <Dropdown.ItemTitle>New file</Dropdown.ItemTitle>
              <Dropdown.ItemDescription>Create a new file</Dropdown.ItemDescription>
            </View>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>N</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="edit-file" textValue="Edit file">
            <View className="h-8 items-center justify-start pt-px">
              <Text className="text-sm text-muted">✎</Text>
            </View>
            <View>
              <Dropdown.ItemTitle>Edit file</Dropdown.ItemTitle>
              <Dropdown.ItemDescription>Make changes</Dropdown.ItemDescription>
            </View>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>E</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Group>
        <Dropdown.Separator />
        <Dropdown.Group>
          <Dropdown.GroupLabel>Danger zone</Dropdown.GroupLabel>
          <Dropdown.Item
            id="delete-file"
            isDisabled={isDeleteDisabled}
            textValue="Delete file"
            variant="danger">
            <View className="h-8 items-center justify-start pt-px">
              <Text className="text-sm text-danger">🗑</Text>
            </View>
            <View>
              <Dropdown.ItemTitle>Delete file</Dropdown.ItemTitle>
              <Dropdown.ItemDescription>Move to trash</Dropdown.ItemDescription>
            </View>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Abbr keyValue="shift" />
              <Kbd.Content>D</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Group>
      </Dropdown.Content>
    </Dropdown>
  );
}

export function DropdownWithSections() {
  return <SectionedFileMenu label="Menu" trigger="⋮" />;
}`,
  'dropdown-with-multiple-selection': `import { Button, Dropdown } from '@nh-kng/react-native-heroui';
import { useState, type ReactNode } from 'react';

const fruits = [
  { id: 'apple', label: 'Apple' },
  { id: 'banana', label: 'Banana' },
  { id: 'cherry', label: 'Cherry' },
  { id: 'orange', label: 'Orange' },
  { id: 'pear', label: 'Pear' },
] as const;

function FruitMenu({
  trigger,
  selectionMode,
  indicator,
}: {
  trigger: string;
  selectionMode: 'single' | 'multiple';
  indicator?: ReactNode;
}) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(['apple']));
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">{trigger}</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu" className="min-w-[256px]">
        <Dropdown.Group
          selectedKeys={selected}
          selectionMode={selectionMode}
          onSelectionChange={setSelected}>
          <Dropdown.GroupLabel>Select a fruit</Dropdown.GroupLabel>
          {fruits.map((fruit) => (
            <Dropdown.Item key={fruit.id} id={fruit.id} textValue={fruit.label}>
              <Dropdown.ItemIndicator>{indicator}</Dropdown.ItemIndicator>
              <Dropdown.ItemTitle>{fruit.label}</Dropdown.ItemTitle>
            </Dropdown.Item>
          ))}
        </Dropdown.Group>
      </Dropdown.Content>
    </Dropdown>
  );
}

export function DropdownWithMultipleSelection() {
  return <FruitMenu selectionMode="multiple" trigger="Preferred Fruits" />;
}`,
  'dropdown-controlled': `import { Button, Dropdown } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function DropdownControlled() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(['bold']));
  const selectedItems = Array.from(selected);
  return (
    <View className="min-w-sm items-center justify-center gap-4">
      <Text className="text-sm text-muted">
        {\`Selected: \${selectedItems.length > 0 ? selectedItems.join(', ') : 'None'}\`}
      </Text>
      <Dropdown>
        <Dropdown.Trigger>
          <Button variant="secondary">Actions</Button>
        </Dropdown.Trigger>
        <Dropdown.Content accessibilityLabel="Menu">
          <Dropdown.Group
            selectedKeys={selected}
            selectionMode="multiple"
            onSelectionChange={setSelected}>
            {['Bold', 'Italic', 'Underline'].map((style) => (
              <Dropdown.Item key={style} id={style.toLowerCase()} textValue={style}>
                <Dropdown.ItemTitle>{style}</Dropdown.ItemTitle>
                <Dropdown.ItemIndicator />
              </Dropdown.Item>
            ))}
          </Dropdown.Group>
        </Dropdown.Content>
      </Dropdown>
    </View>
  );
}`,
  'dropdown-controlled-open-state': `import { Button, Dropdown } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function DropdownControlledOpenState() {
  const [open, setOpen] = useState(false);
  return (
    <View className="min-w-sm items-center justify-center gap-4">
      <Text className="text-sm text-muted">
        Dropdown is: <Text className="font-bold">{open ? 'open' : 'closed'}</Text>
      </Text>
      <Dropdown isOpen={open} onOpenChange={setOpen}>
        <Dropdown.Trigger>
          <Button variant="secondary">Actions</Button>
        </Dropdown.Trigger>
        <Dropdown.Content accessibilityLabel="Menu">
          <Dropdown.Item id="new-file" textValue="New file">
            <Dropdown.ItemTitle>New file</Dropdown.ItemTitle>
          </Dropdown.Item>
          <Dropdown.Item id="open-file" textValue="Open file">
            <Dropdown.ItemTitle>Open file</Dropdown.ItemTitle>
          </Dropdown.Item>
          <Dropdown.Item id="save-file" textValue="Save file">
            <Dropdown.ItemTitle>Save file</Dropdown.ItemTitle>
          </Dropdown.Item>
          <Dropdown.Item id="delete-file" textValue="Delete file" variant="danger">
            <Dropdown.ItemTitle>Delete file</Dropdown.ItemTitle>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </View>
  );
}`,
  'dropdown-with-single-selection': `import { Button, Dropdown } from '@nh-kng/react-native-heroui';
import { useState, type ReactNode } from 'react';

const fruits = [
  { id: 'apple', label: 'Apple' },
  { id: 'banana', label: 'Banana' },
  { id: 'cherry', label: 'Cherry' },
  { id: 'orange', label: 'Orange' },
  { id: 'pear', label: 'Pear' },
] as const;

function FruitMenu({
  trigger,
  selectionMode,
  indicator,
}: {
  trigger: string;
  selectionMode: 'single' | 'multiple';
  indicator?: ReactNode;
}) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(['apple']));
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">{trigger}</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu" className="min-w-[256px]">
        <Dropdown.Group
          selectedKeys={selected}
          selectionMode={selectionMode}
          onSelectionChange={setSelected}>
          <Dropdown.GroupLabel>Select a fruit</Dropdown.GroupLabel>
          {fruits.map((fruit) => (
            <Dropdown.Item key={fruit.id} id={fruit.id} textValue={fruit.label}>
              <Dropdown.ItemIndicator>{indicator}</Dropdown.ItemIndicator>
              <Dropdown.ItemTitle>{fruit.label}</Dropdown.ItemTitle>
            </Dropdown.Item>
          ))}
        </Dropdown.Group>
      </Dropdown.Content>
    </Dropdown>
  );
}

export function DropdownWithSingleSelection() {
  return <FruitMenu selectionMode="single" trigger="Fruit" />;
}`,
  'dropdown-single-with-custom-indicator': `import { Button, Dropdown } from '@nh-kng/react-native-heroui';
import { useState, type ReactNode } from 'react';
import { Text } from 'react-native';

const fruits = [
  { id: 'apple', label: 'Apple' },
  { id: 'banana', label: 'Banana' },
  { id: 'cherry', label: 'Cherry' },
  { id: 'orange', label: 'Orange' },
  { id: 'pear', label: 'Pear' },
] as const;

function FruitMenu({
  trigger,
  selectionMode,
  indicator,
}: {
  trigger: string;
  selectionMode: 'single' | 'multiple';
  indicator?: ReactNode;
}) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(['apple']));
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">{trigger}</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu" className="min-w-[256px]">
        <Dropdown.Group
          selectedKeys={selected}
          selectionMode={selectionMode}
          onSelectionChange={setSelected}>
          <Dropdown.GroupLabel>Select a fruit</Dropdown.GroupLabel>
          {fruits.map((fruit) => (
            <Dropdown.Item key={fruit.id} id={fruit.id} textValue={fruit.label}>
              <Dropdown.ItemIndicator>{indicator}</Dropdown.ItemIndicator>
              <Dropdown.ItemTitle>{fruit.label}</Dropdown.ItemTitle>
            </Dropdown.Item>
          ))}
        </Dropdown.Group>
      </Dropdown.Content>
    </Dropdown>
  );
}

export function DropdownSingleWithCustomIndicator() {
  return (
    <FruitMenu
      indicator={<Text className="text-sm text-accent-soft-foreground">✔︎</Text>}
      selectionMode="single"
      trigger="Fruits"
    />
  );
}`,
  'dropdown-with-section-level-selection': `import { Button, Dropdown, Kbd } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

function ShortcutItem({
  id,
  title,
  keyValue,
  shortcut,
}: {
  id: string;
  title: string;
  keyValue: 'command' | 'alt';
  shortcut: string;
}) {
  return (
    <Dropdown.Item id={id} textValue={title}>
      <Dropdown.ItemIndicator type={keyValue === 'alt' ? 'dot' : 'checkmark'} />
      <Dropdown.ItemTitle>{title}</Dropdown.ItemTitle>
      <Kbd className="ms-auto" variant="light">
        <Kbd.Abbr keyValue={keyValue} />
        <Kbd.Content>{shortcut}</Kbd.Content>
      </Kbd>
    </Dropdown.Item>
  );
}

export function DropdownWithSectionLevelSelection() {
  const [textStyles, setTextStyles] = useState<ReadonlySet<string>>(new Set(['bold', 'italic']));
  const [textAlignment, setTextAlignment] = useState<ReadonlySet<string>>(new Set(['left']));
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">Styles</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu" className="min-w-[256px]">
        <Dropdown.Group>
          <Dropdown.GroupLabel>Actions</Dropdown.GroupLabel>
          {[
            { id: 'cut', title: 'Cut', shortcut: 'X' },
            { id: 'copy', title: 'Copy', shortcut: 'C' },
            { id: 'paste', title: 'Paste', shortcut: 'U' },
          ].map((action) => (
            <Dropdown.Item key={action.id} id={action.id} textValue={action.title}>
              <Dropdown.ItemTitle>{action.title}</Dropdown.ItemTitle>
              <Kbd className="ms-auto" variant="light">
                <Kbd.Abbr keyValue="command" />
                <Kbd.Content>{action.shortcut}</Kbd.Content>
              </Kbd>
            </Dropdown.Item>
          ))}
        </Dropdown.Group>
        <Dropdown.Separator />
        <Dropdown.Group
          selectedKeys={textStyles}
          selectionMode="multiple"
          onSelectionChange={setTextStyles}>
          <Dropdown.GroupLabel>Text Style</Dropdown.GroupLabel>
          <ShortcutItem id="bold" keyValue="command" shortcut="B" title="Bold" />
          <ShortcutItem id="italic" keyValue="command" shortcut="I" title="Italic" />
          <ShortcutItem id="underline" keyValue="command" shortcut="U" title="Underline" />
        </Dropdown.Group>
        <Dropdown.Separator />
        <Dropdown.Group
          selectedKeys={textAlignment}
          selectionMode="single"
          onSelectionChange={setTextAlignment}>
          <Dropdown.GroupLabel>Text Alignment</Dropdown.GroupLabel>
          <ShortcutItem id="left" keyValue="alt" shortcut="A" title="Left" />
          <ShortcutItem id="center" keyValue="alt" shortcut="H" title="Center" />
          <ShortcutItem id="right" keyValue="alt" shortcut="D" title="Right" />
        </Dropdown.Group>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  'dropdown-with-keyboard-shortcuts': `import { Button, Dropdown, Kbd } from '@nh-kng/react-native-heroui';

export function DropdownWithKeyboardShortcuts() {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu">
        {[
          { id: 'new', title: 'New', shortcut: 'N' },
          { id: 'open', title: 'Open', shortcut: 'O' },
          { id: 'save', title: 'Save', shortcut: 'S' },
        ].map((action) => (
          <Dropdown.Item key={action.id} id={action.id} textValue={action.title}>
            <Dropdown.ItemTitle>{action.title}</Dropdown.ItemTitle>
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>{action.shortcut}</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        ))}
        <Dropdown.Item id="delete" textValue="Delete" variant="danger">
          <Dropdown.ItemTitle>Delete</Dropdown.ItemTitle>
          <Kbd className="ms-auto" variant="light">
            <Kbd.Abbr keyValue="command" />
            <Kbd.Abbr keyValue="shift" />
            <Kbd.Content>D</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  'dropdown-with-submenus': `import { Button, Dropdown } from '@nh-kng/react-native-heroui';

export function DropdownWithSubmenus() {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">Share</Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Menu">
        <Dropdown.Item id="copy-link" textValue="Copy Link">
          <Dropdown.ItemTitle>Copy Link</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item id="facebook" textValue="Facebook">
          <Dropdown.ItemTitle>Facebook</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item id="twitter" textValue="Twitter">
          <Dropdown.ItemTitle>X / Twitter</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Submenu>
          <Dropdown.SubmenuTrigger id="share" textValue="Share">
            Other
          </Dropdown.SubmenuTrigger>
          <Dropdown.SubmenuContent accessibilityLabel="Other">
            <Dropdown.Item id="whatsapp" textValue="WhatsApp">
              <Dropdown.ItemTitle>WhatsApp</Dropdown.ItemTitle>
            </Dropdown.Item>
            <Dropdown.Item id="telegram" textValue="Telegram">
              <Dropdown.ItemTitle>Telegram</Dropdown.ItemTitle>
            </Dropdown.Item>
            <Dropdown.Item id="discord" textValue="Discord">
              <Dropdown.ItemTitle>Discord</Dropdown.ItemTitle>
            </Dropdown.Item>
            <Dropdown.Submenu>
              <Dropdown.SubmenuTrigger id="email" textValue="Email">
                Email
              </Dropdown.SubmenuTrigger>
              <Dropdown.SubmenuContent accessibilityLabel="Email">
                <Dropdown.Item id="work" textValue="Work email">
                  <Dropdown.ItemTitle>Work email</Dropdown.ItemTitle>
                </Dropdown.Item>
                <Dropdown.Item id="personal" textValue="Personal email">
                  <Dropdown.ItemTitle>Personal email</Dropdown.ItemTitle>
                </Dropdown.Item>
              </Dropdown.SubmenuContent>
            </Dropdown.Submenu>
          </Dropdown.SubmenuContent>
        </Dropdown.Submenu>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  'dropdown-custom-trigger': `import { Avatar, Button, Description, Dropdown } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const avatarUrl = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg';

export function DropdownCustomTrigger() {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          isIconOnly
          className="size-auto rounded-full p-0"
          variant="ghost"
          webProps={{ 'aria-label': 'Account menu' }}
          nativeProps={{ accessibilityLabel: 'Account menu' }}>
          <Avatar>
            <Avatar.Image alt="Junior Garcia" src={avatarUrl} />
            <Avatar.Fallback>JD</Avatar.Fallback>
          </Avatar>
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel="Account">
        <Dropdown.Item isDisabled id="profile-summary" textValue="Jane Doe">
          <View className="flex-row items-center gap-2">
            <Avatar size="sm">
              <Avatar.Image alt="Jane" src={avatarUrl} />
              <Avatar.Fallback>JD</Avatar.Fallback>
            </Avatar>
            <View>
              <Text className="text-sm leading-5 font-medium text-foreground">Jane Doe</Text>
              <Description>jane@example.com</Description>
            </View>
          </View>
        </Dropdown.Item>
        <Dropdown.Item id="dashboard" textValue="Dashboard">
          <Dropdown.ItemTitle>Dashboard</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item id="profile" textValue="Profile">
          <Dropdown.ItemTitle>Profile</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item id="settings" textValue="Settings">
          <Dropdown.ItemTitle>Settings</Dropdown.ItemTitle>
          <Text className="ms-auto text-sm text-muted">⚙</Text>
        </Dropdown.Item>
        <Dropdown.Item id="new-project" textValue="New project">
          <Dropdown.ItemTitle>Create Team</Dropdown.ItemTitle>
          <Text className="ms-auto text-sm text-muted">👥</Text>
        </Dropdown.Item>
        <Dropdown.Item id="logout" textValue="Logout" variant="danger">
          <Dropdown.ItemTitle>Log Out</Dropdown.ItemTitle>
          <Text className="ms-auto text-sm text-danger">⇥</Text>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  'dropdown-custom-styles': `import { Button, Dropdown } from '@nh-kng/react-native-heroui';

export function DropdownCustomStyles() {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Content
        accessibilityLabel="Menu"
        className="rounded-xl border border-border/80 bg-surface p-1 shadow-sm">
        <Dropdown.Item className="rounded-lg" id="rename" textValue="Rename">
          <Dropdown.ItemTitle>Rename</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item className="rounded-lg" id="duplicate" textValue="Duplicate">
          <Dropdown.ItemTitle>Duplicate</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item className="rounded-lg" id="delete" textValue="Delete" variant="danger">
          <Dropdown.ItemTitle>Delete</Dropdown.ItemTitle>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
};
