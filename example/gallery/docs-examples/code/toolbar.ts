/** Source for previews in toolbar.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const toolbarCode: Partial<Record<string, string>> = {
  'toolbar-basic': `import {
  Button,
  ButtonGroup,
  Icon,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  type IconName,
} from '@nh-kng/react-native-heroui';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

const formats = [
  { id: 'bold', label: 'Bold', icon: 'bold' },
  { id: 'italic', label: 'Italic', icon: 'italic' },
  { id: 'underline', label: 'Underline', icon: 'underline' },
] as const;

function TextStyle({ separators = true }: { separators?: boolean }) {
  return (
    <ToggleButtonGroup accessibilityLabel="Text style" selectionMode="multiple">
      {formats.map((format, index) => (
        <ToggleButton key={format.id} isIconOnly accessibilityLabel={format.label} id={format.id}>
          {separators && index > 0 && <ToggleButtonGroup.Separator />}
          <Icon name={format.icon} />
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

function IconButtons({ items }: { items: readonly (readonly [string, IconName])[] }) {
  return (
    <ButtonGroup variant="tertiary">
      {items.map(([label, icon], index) => (
        <Button key={label} isIconOnly {...a11y(label)}>
          {index > 0 && <ButtonGroup.Separator />}
          <Icon name={icon} />
        </Button>
      ))}
    </ButtonGroup>
  );
}

const clipboard = [
  ['Copy', 'copy'],
  ['Cut', 'scissors'],
] as const;

export function ToolbarBasic() {
  return (
    <Toolbar accessibilityLabel="Text formatting">
      <TextStyle />
      <Separator />
      <IconButtons items={clipboard} />
    </Toolbar>
  );
}`,
  'toolbar-vertical': `import {
  Button,
  ButtonGroup,
  Icon,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  type IconName,
} from '@nh-kng/react-native-heroui';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

const formats = [
  { id: 'bold', label: 'Bold', icon: 'bold' },
  { id: 'italic', label: 'Italic', icon: 'italic' },
  { id: 'underline', label: 'Underline', icon: 'underline' },
] as const;

function TextStyle({ separators = true }: { separators?: boolean }) {
  return (
    <ToggleButtonGroup accessibilityLabel="Text style" selectionMode="multiple">
      {formats.map((format, index) => (
        <ToggleButton key={format.id} isIconOnly accessibilityLabel={format.label} id={format.id}>
          {separators && index > 0 && <ToggleButtonGroup.Separator />}
          <Icon name={format.icon} />
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

function IconButtons({ items }: { items: readonly (readonly [string, IconName])[] }) {
  return (
    <ButtonGroup variant="tertiary">
      {items.map(([label, icon], index) => (
        <Button key={label} isIconOnly {...a11y(label)}>
          {index > 0 && <ButtonGroup.Separator />}
          <Icon name={icon} />
        </Button>
      ))}
    </ButtonGroup>
  );
}

export function ToolbarVertical() {
  return (
    <Toolbar accessibilityLabel="Tools" orientation="vertical">
      <TextStyle />
      <Separator />
      <IconButtons
        items={[
          ['Undo', 'arrow-uturn-ccw-left'],
          ['Redo', 'arrow-uturn-cw-right'],
        ]}
      />
    </Toolbar>
  );
}`,
  'toolbar-attached': `import {
  Button,
  ButtonGroup,
  Icon,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  type IconName,
} from '@nh-kng/react-native-heroui';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

const formats = [
  { id: 'bold', label: 'Bold', icon: 'bold' },
  { id: 'italic', label: 'Italic', icon: 'italic' },
  { id: 'underline', label: 'Underline', icon: 'underline' },
] as const;

function TextStyle({ separators = true }: { separators?: boolean }) {
  return (
    <ToggleButtonGroup accessibilityLabel="Text style" selectionMode="multiple">
      {formats.map((format, index) => (
        <ToggleButton key={format.id} isIconOnly accessibilityLabel={format.label} id={format.id}>
          {separators && index > 0 && <ToggleButtonGroup.Separator />}
          <Icon name={format.icon} />
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

function IconButtons({ items }: { items: readonly (readonly [string, IconName])[] }) {
  return (
    <ButtonGroup variant="tertiary">
      {items.map(([label, icon], index) => (
        <Button key={label} isIconOnly {...a11y(label)}>
          {index > 0 && <ButtonGroup.Separator />}
          <Icon name={icon} />
        </Button>
      ))}
    </ButtonGroup>
  );
}

const clipboard = [
  ['Copy', 'copy'],
  ['Cut', 'scissors'],
] as const;

export function ToolbarAttached() {
  return (
    <Toolbar isAttached accessibilityLabel="Text formatting">
      <TextStyle />
      <Separator />
      <IconButtons items={clipboard} />
    </Toolbar>
  );
}`,
  'toolbar-with-button-group': `import {
  Button,
  ButtonGroup,
  Icon,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  type IconName,
} from '@nh-kng/react-native-heroui';
import { ScrollView } from 'react-native';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

const formats = [
  { id: 'bold', label: 'Bold', icon: 'bold' },
  { id: 'italic', label: 'Italic', icon: 'italic' },
  { id: 'underline', label: 'Underline', icon: 'underline' },
] as const;

function TextStyle({ separators = true }: { separators?: boolean }) {
  return (
    <ToggleButtonGroup accessibilityLabel="Text style" selectionMode="multiple">
      {formats.map((format, index) => (
        <ToggleButton key={format.id} isIconOnly accessibilityLabel={format.label} id={format.id}>
          {separators && index > 0 && <ToggleButtonGroup.Separator />}
          <Icon name={format.icon} />
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

function IconButtons({ items }: { items: readonly (readonly [string, IconName])[] }) {
  return (
    <ButtonGroup variant="tertiary">
      {items.map(([label, icon], index) => (
        <Button key={label} isIconOnly {...a11y(label)}>
          {index > 0 && <ButtonGroup.Separator />}
          <Icon name={icon} />
        </Button>
      ))}
    </ButtonGroup>
  );
}

export function ToolbarWithButtonGroup() {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="max-w-full grow-0">
      <Toolbar accessibilityLabel="Editor toolbar">
        <ButtonGroup variant="tertiary">
          <Button>
            <Icon name="arrow-uturn-ccw-left" />
            <Button.Label>Undo</Button.Label>
          </Button>
          <Button>
            <ButtonGroup.Separator />
            <Icon name="arrow-uturn-cw-right" />
            <Button.Label>Redo</Button.Label>
          </Button>
        </ButtonGroup>
        <Separator />
        <TextStyle />
        <Separator />
        <IconButtons
          items={[
            ['Align left', 'text-align-left'],
            ['Align center', 'text-align-center'],
            ['Align right', 'text-align-right'],
          ]}
        />
      </Toolbar>
    </ScrollView>
  );
}`,
  'toolbar-custom-styles': `import { Icon, ToggleButton, ToggleButtonGroup, Toolbar } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const formats = [
  { id: 'bold', label: 'Bold', icon: 'bold' },
  { id: 'italic', label: 'Italic', icon: 'italic' },
  { id: 'underline', label: 'Underline', icon: 'underline' },
] as const;

export function ToolbarCustomStyles() {
  const [selectedKeys, setSelectedKeys] = useState<ReadonlySet<string>>(new Set());
  return (
    <Toolbar
      accessibilityLabel="Formatting toolbar"
      className="gap-1 rounded-xl border border-border/80 bg-surface-secondary p-1.5">
      <ToggleButtonGroup
        isDetached
        accessibilityLabel="Text style"
        className="gap-0.5"
        selectedKeys={selectedKeys}
        selectionMode="multiple"
        onSelectionChange={setSelectedKeys}>
        {formats.map((format) => {
          const isSelected = selectedKeys.has(format.id);
          return (
            <ToggleButton
              key={format.id}
              isIconOnly
              accessibilityLabel={format.label}
              className={isSelected ? 'rounded-lg bg-accent' : 'rounded-lg'}
              id={format.id}>
              <Icon
                name={format.icon}
                className={isSelected ? 'text-accent-foreground' : undefined}
              />
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    </Toolbar>
  );
}`,
};
