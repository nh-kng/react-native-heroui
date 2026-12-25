import {
  Button,
  ButtonGroup,
  Icon,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  type IconName,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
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
}

export function ToolbarAttached() {
  return (
    <Toolbar isAttached accessibilityLabel="Text formatting">
      <TextStyle />
      <Separator />
      <IconButtons items={clipboard} />
    </Toolbar>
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
}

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
}

export const toolbarDemos = {
  'toolbar-basic': ToolbarBasic,
  'toolbar-vertical': ToolbarVertical,
  'toolbar-attached': ToolbarAttached,
  'toolbar-with-button-group': ToolbarWithButtonGroup,
  'toolbar-custom-styles': ToolbarCustomStyles,
};
