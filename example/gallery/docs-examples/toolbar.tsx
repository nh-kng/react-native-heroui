import {
  Button,
  ButtonGroup,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { ScrollView } from 'react-native';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

const formats = [
  { id: 'bold', label: 'Bold', glyph: 'B', className: 'font-bold' },
  { id: 'italic', label: 'Italic', glyph: 'I', className: 'italic' },
  { id: 'underline', label: 'Underline', glyph: 'U', className: 'underline' },
];

function TextStyle({ separators = true }: { separators?: boolean }) {
  return (
    <ToggleButtonGroup accessibilityLabel="Text style" selectionMode="multiple">
      {formats.map((format, index) => (
        <ToggleButton key={format.id} isIconOnly accessibilityLabel={format.label} id={format.id}>
          {separators && index > 0 && <ToggleButtonGroup.Separator />}
          <ToggleButton.Label className={format.className}>{format.glyph}</ToggleButton.Label>
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

function IconButtons({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ButtonGroup variant="tertiary">
      {items.map(([label, glyph], index) => (
        <Button key={label} isIconOnly {...a11y(label)}>
          {index > 0 && <ButtonGroup.Separator />}
          <Button.Label>{glyph}</Button.Label>
        </Button>
      ))}
    </ButtonGroup>
  );
}

const clipboard = [
  ['Copy', '⧉'],
  ['Cut', '✂'],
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
          ['Undo', '↶'],
          ['Redo', '↷'],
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
            <Button.Label>↶</Button.Label>
            <Button.Label>Undo</Button.Label>
          </Button>
          <Button>
            <ButtonGroup.Separator />
            <Button.Label>↷</Button.Label>
            <Button.Label>Redo</Button.Label>
          </Button>
        </ButtonGroup>
        <Separator />
        <TextStyle />
        <Separator />
        <IconButtons
          items={[
            ['Align left', '⇤'],
            ['Align center', '↔'],
            ['Align right', '⇥'],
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
              <ToggleButton.Label
                className={`${format.className} ${isSelected ? 'text-accent-foreground' : ''}`}>
                {format.glyph}
              </ToggleButton.Label>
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
