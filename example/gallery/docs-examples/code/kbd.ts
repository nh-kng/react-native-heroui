/** Source for previews in kbd.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const kbdCode: Partial<Record<string, string>> = {
  'kbd-basic': `import { Kbd } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function KbdBasic() {
  return (
    <View className="flex-row items-center gap-4">
      {(
        [
          ['command', 'K'],
          ['shift', 'P'],
          ['ctrl', 'C'],
          ['option', 'D'],
        ] as const
      ).map(([key, letter]) => (
        <Kbd key={key}>
          <Kbd.Abbr keyValue={key} />
          <Kbd.Content>{letter}</Kbd.Content>
        </Kbd>
      ))}
    </View>
  );
}`,
  'kbd-variants': `import { Kbd } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const shortcuts = [
  ['Copy:', 'C', false],
  ['Paste:', 'V', false],
  ['Cut:', 'X', false],
  ['Undo:', 'Z', false],
  ['Redo:', 'Z', true],
] as const;

export function KbdVariants() {
  return (
    <View className="gap-4">
      {shortcuts.map(([label, letter, withShift]) => (
        <View key={label} className="flex-row items-center gap-2">
          <Text className="text-foreground">{label}</Text>
          {(['default', 'light'] as const).map((variant) => (
            <Kbd key={variant} variant={variant}>
              <Kbd.Abbr keyValue="command" />
              {withShift && <Kbd.Abbr keyValue="shift" />}
              <Kbd.Content>{letter}</Kbd.Content>
            </Kbd>
          ))}
        </View>
      ))}
    </View>
  );
}`,
  'kbd-navigation-keys': `import { Kbd } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function KbdNavigationKeys() {
  return (
    <View className="gap-4">
      <View className="flex-row items-center gap-2">
        <Text className="text-sm text-muted">Arrow Keys:</Text>
        {(['up', 'down', 'left', 'right'] as const).map((key) => (
          <Kbd key={key}>
            <Kbd.Abbr keyValue={key} />
          </Kbd>
        ))}
      </View>
      <View className="flex-row items-center gap-2">
        <Text className="text-sm text-muted">Page Navigation:</Text>
        {(['pageup', 'pagedown', 'home', 'end'] as const).map((key) => (
          <Kbd key={key}>
            <Kbd.Abbr keyValue={key} />
          </Kbd>
        ))}
      </View>
    </View>
  );
}`,
  'kbd-inline-usage': `import { Kbd } from '@nh-kng/react-native-heroui';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

function Sentence({ children }: { children: ReactNode }) {
  return <View className="flex-row flex-wrap items-center gap-1">{children}</View>;
}

function Words({ children }: { children: string }) {
  return <Text className="text-sm text-foreground">{children}</Text>;
}

export function KbdInlineUsage() {
  return (
    <View className="gap-4">
      <Sentence>
        <Words>Press</Words>
        <Kbd>
          <Kbd.Content>Esc</Kbd.Content>
        </Kbd>
        <Words>to close the dialog.</Words>
      </Sentence>
      <Sentence>
        <Words>Use</Words>
        <Kbd>
          <Kbd.Abbr keyValue="command" />
          <Kbd.Content>K</Kbd.Content>
        </Kbd>
        <Words>to open the command palette.</Words>
      </Sentence>
      <Sentence>
        <Words>Navigate with</Words>
        <Kbd>
          <Kbd.Abbr keyValue="up" />
        </Kbd>
        <Words>and</Words>
        <Kbd>
          <Kbd.Abbr keyValue="down" />
        </Kbd>
        <Words>arrow keys.</Words>
      </Sentence>
      <Sentence>
        <Words>Save your work with</Words>
        <Kbd>
          <Kbd.Abbr keyValue="command" />
          <Kbd.Content>S</Kbd.Content>
        </Kbd>
        <Words>regularly.</Words>
      </Sentence>
    </View>
  );
}`,
  'kbd-instructional-text': `import { Kbd } from '@nh-kng/react-native-heroui';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

function Sentence({ children }: { children: ReactNode }) {
  return <View className="flex-row flex-wrap items-center gap-1">{children}</View>;
}

function Words({ children }: { children: string }) {
  return <Text className="text-sm text-foreground">{children}</Text>;
}

const quickActions = [
  ['Open search:', 'K'],
  ['Toggle sidebar:', 'B'],
  ['New file:', 'N'],
  ['Quick save:', 'S'],
] as const;

export function KbdInstructionalText() {
  return (
    <View className="rounded-lg bg-surface p-4">
      <Text className="mb-2 text-sm font-semibold text-foreground">Quick Actions</Text>
      <View className="gap-2">
        {quickActions.map(([label, letter]) => (
          <Sentence key={label}>
            <Words>{\`• \${label}\`}</Words>
            <Kbd>
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>{letter}</Kbd.Content>
            </Kbd>
          </Sentence>
        ))}
      </View>
    </View>
  );
}`,
  'kbd-special-keys': `import { Kbd } from '@nh-kng/react-native-heroui';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

function Sentence({ children }: { children: ReactNode }) {
  return <View className="flex-row flex-wrap items-center gap-1">{children}</View>;
}

function Words({ children }: { children: string }) {
  return <Text className="text-sm text-foreground">{children}</Text>;
}

export function KbdSpecialKeys() {
  return (
    <View className="gap-3">
      <Sentence>
        <Words>Press</Words>
        <Kbd>
          <Kbd.Abbr keyValue="enter" />
        </Kbd>
        <Words>to confirm or</Words>
        <Kbd>
          <Kbd.Abbr keyValue="escape" />
        </Kbd>
        <Words>to cancel.</Words>
      </Sentence>
      <Sentence>
        <Words>Use</Words>
        <Kbd>
          <Kbd.Abbr keyValue="tab" />
        </Kbd>
        <Words>to navigate between form fields and</Words>
        <Kbd>
          <Kbd.Abbr keyValue="shift" />
          <Kbd.Abbr keyValue="tab" />
        </Kbd>
        <Words>to go back.</Words>
      </Sentence>
      <Sentence>
        <Words>Hold</Words>
        <Kbd>
          <Kbd.Abbr keyValue="space" />
        </Kbd>
        <Words>to temporarily enable panning mode.</Words>
      </Sentence>
    </View>
  );
}`,
  'kbd-custom-styles': `import { Kbd } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function KbdCustomStyles() {
  return (
    <View className="flex-row items-center gap-3">
      <Kbd className="rounded-lg bg-accent-soft px-2.5 text-accent-soft-foreground">
        <Kbd.Abbr className="text-accent-soft-foreground" keyValue="command" />
        <Kbd.Content className="text-accent-soft-foreground">K</Kbd.Content>
      </Kbd>
      <Kbd className="rounded-lg bg-default px-2.5 text-muted">
        <Kbd.Abbr className="text-muted" keyValue="shift" />
        <Kbd.Content className="text-muted">P</Kbd.Content>
      </Kbd>
    </View>
  );
}`,
};
