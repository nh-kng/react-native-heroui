/** Source for previews in toolbar.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const toolbarCode: Partial<Record<string, string>> = {
  'toolbar-basic': `import {
  Button,
  ButtonGroup,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
} from '@nh-kng/react-native-heroui';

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
}`,
  'toolbar-vertical': `import {
  Button,
  ButtonGroup,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
} from '@nh-kng/react-native-heroui';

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
}`,
  'toolbar-attached': `import {
  Button,
  ButtonGroup,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
} from '@nh-kng/react-native-heroui';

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
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
} from '@nh-kng/react-native-heroui';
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
}`,
  'toolbar-custom-styles': `import { ToggleButton, ToggleButtonGroup, Toolbar } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const formats = [
  { id: 'bold', label: 'Bold', glyph: 'B', className: 'font-bold' },
  { id: 'italic', label: 'Italic', glyph: 'I', className: 'italic' },
  { id: 'underline', label: 'Underline', glyph: 'U', className: 'underline' },
];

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
                className={\`\${format.className} \${isSelected ? 'text-accent-foreground' : ''}\`}>
                {format.glyph}
              </ToggleButton.Label>
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    </Toolbar>
  );
}`,
};
