/** Source for previews in disclosure-group.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const disclosureGroupCode: Partial<Record<string, string>> = {
  'disclosure-group-basic': `import { Button, Disclosure, DisclosureGroup, Icon, Separator } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Image, Text, View } from 'react-native';

const qrCode = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/images/qr-code-native.png';

function triggerClass(isExpanded: boolean) {
  return \`flex h-10 w-full flex-row items-center gap-2 rounded-full px-4 \${isExpanded ? 'bg-default' : 'bg-transparent'}\`;
}

function NativeDisclosures({
  expandedKeys,
  downloadTitle,
  downloadText,
  downloadNote,
}: {
  expandedKeys: ReadonlySet<string>;
  downloadTitle: string;
  downloadText: string;
  downloadNote: string;
}) {
  return (
    <>
      <Disclosure id="preview">
        <Disclosure.Heading>
          <Disclosure.Trigger
            accessibilityLabel="Preview HeroUI Native"
            className={triggerClass(expandedKeys.has('preview'))}>
            <View className="flex-1 flex-row items-center gap-2">
              <Icon name="qr-code" />
              <Text className="text-sm font-medium text-foreground">Preview HeroUI Native</Text>
            </View>
            <Disclosure.Indicator className="text-muted" />
          </Disclosure.Trigger>
        </Disclosure.Heading>
        <Disclosure.Content>
          <Disclosure.Body className="mx-2 flex flex-col items-center gap-2 p-4">
            <Text className="text-center text-sm text-muted">
              Scan this QR code with your camera app to preview the HeroUI native components.
            </Text>
            <Image
              accessibilityLabel="Expo Go QR Code"
              className="aspect-square w-full max-w-54"
              resizeMode="cover"
              source={{ uri: qrCode }}
            />
            <Text className="text-center text-sm text-muted">
              Expo must be installed on your device.
            </Text>
            <Button className="mt-4" variant="primary">
              Preview on Expo Go
            </Button>
          </Disclosure.Body>
        </Disclosure.Content>
      </Disclosure>
      <Separator className="my-2" />
      <Disclosure id="download">
        <Disclosure.Heading>
          <Disclosure.Trigger
            accessibilityLabel="Download HeroUI Native"
            className={triggerClass(expandedKeys.has('download'))}>
            <View className="flex-1 flex-row items-center gap-2">
              <Text className="text-sm text-foreground"></Text>
              <Text className="text-sm font-medium text-foreground">{downloadTitle}</Text>
            </View>
            <Disclosure.Indicator className="text-muted" />
          </Disclosure.Trigger>
        </Disclosure.Heading>
        <Disclosure.Content>
          <Disclosure.Body className="mx-2 flex flex-col items-center gap-2 p-4">
            <Text className="text-center text-sm text-muted">{downloadText}</Text>
            <Image
              accessibilityLabel="App Store QR Code"
              className="aspect-square w-full max-w-54"
              resizeMode="cover"
              source={{ uri: qrCode }}
            />
            <Text className="text-center text-sm text-muted">{downloadNote}</Text>
            <Button className="mt-4" variant="primary">
              Download on App Store
            </Button>
          </Disclosure.Body>
        </Disclosure.Content>
      </Disclosure>
    </>
  );
}

export function DisclosureGroupBasic() {
  const [expandedKeys, setExpandedKeys] = useState<ReadonlySet<string>>(new Set(['preview']));
  return (
    <View className="w-full max-w-md p-4">
      <DisclosureGroup expandedKeys={expandedKeys} onExpandedChange={setExpandedKeys}>
        <NativeDisclosures
          downloadNote="Available on iOS and Android devices."
          downloadText="Download the HeroUI native app to explore our mobile components directly on your device."
          downloadTitle="Download App"
          expandedKeys={expandedKeys}
        />
      </DisclosureGroup>
    </View>
  );
}`,
  'disclosure-group-controlled': `import { Button, Disclosure, DisclosureGroup, Icon, Separator } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Image, Text, View } from 'react-native';

const qrCode = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/images/qr-code-native.png';

function triggerClass(isExpanded: boolean) {
  return \`flex h-10 w-full flex-row items-center gap-2 rounded-full px-4 \${isExpanded ? 'bg-default' : 'bg-transparent'}\`;
}

function NativeDisclosures({
  expandedKeys,
  downloadTitle,
  downloadText,
  downloadNote,
}: {
  expandedKeys: ReadonlySet<string>;
  downloadTitle: string;
  downloadText: string;
  downloadNote: string;
}) {
  return (
    <>
      <Disclosure id="preview">
        <Disclosure.Heading>
          <Disclosure.Trigger
            accessibilityLabel="Preview HeroUI Native"
            className={triggerClass(expandedKeys.has('preview'))}>
            <View className="flex-1 flex-row items-center gap-2">
              <Icon name="qr-code" />
              <Text className="text-sm font-medium text-foreground">Preview HeroUI Native</Text>
            </View>
            <Disclosure.Indicator className="text-muted" />
          </Disclosure.Trigger>
        </Disclosure.Heading>
        <Disclosure.Content>
          <Disclosure.Body className="mx-2 flex flex-col items-center gap-2 p-4">
            <Text className="text-center text-sm text-muted">
              Scan this QR code with your camera app to preview the HeroUI native components.
            </Text>
            <Image
              accessibilityLabel="Expo Go QR Code"
              className="aspect-square w-full max-w-54"
              resizeMode="cover"
              source={{ uri: qrCode }}
            />
            <Text className="text-center text-sm text-muted">
              Expo must be installed on your device.
            </Text>
            <Button className="mt-4" variant="primary">
              Preview on Expo Go
            </Button>
          </Disclosure.Body>
        </Disclosure.Content>
      </Disclosure>
      <Separator className="my-2" />
      <Disclosure id="download">
        <Disclosure.Heading>
          <Disclosure.Trigger
            accessibilityLabel="Download HeroUI Native"
            className={triggerClass(expandedKeys.has('download'))}>
            <View className="flex-1 flex-row items-center gap-2">
              <Text className="text-sm text-foreground"></Text>
              <Text className="text-sm font-medium text-foreground">{downloadTitle}</Text>
            </View>
            <Disclosure.Indicator className="text-muted" />
          </Disclosure.Trigger>
        </Disclosure.Heading>
        <Disclosure.Content>
          <Disclosure.Body className="mx-2 flex flex-col items-center gap-2 p-4">
            <Text className="text-center text-sm text-muted">{downloadText}</Text>
            <Image
              accessibilityLabel="App Store QR Code"
              className="aspect-square w-full max-w-54"
              resizeMode="cover"
              source={{ uri: qrCode }}
            />
            <Text className="text-center text-sm text-muted">{downloadNote}</Text>
            <Button className="mt-4" variant="primary">
              Download on App Store
            </Button>
          </Disclosure.Body>
        </Disclosure.Content>
      </Disclosure>
    </>
  );
}

const itemIds = ['preview', 'download'];

export function DisclosureGroupControlled() {
  const [expandedKeys, setExpandedKeys] = useState<ReadonlySet<string>>(new Set(['preview']));
  const index = itemIds.findIndex((id) => expandedKeys.has(id));
  const isPrevDisabled = index <= 0;
  const isNextDisabled = index === -1 || index >= itemIds.length - 1;
  const open = (next: number) => setExpandedKeys(new Set([itemIds[next] ?? 'preview']));
  return (
    <View className="w-full max-w-md gap-4 rounded-3xl p-4">
      <View className="mb-2 flex-row items-center justify-between">
        <Text className="text-lg font-semibold text-foreground">HeroUI Native</Text>
        <View className="flex-row gap-2">
          <Button
            isIconOnly
            nativeProps={{ accessibilityLabel: 'Previous disclosure' }}
            webProps={{ 'aria-label': 'Previous disclosure' }}
            isDisabled={isPrevDisabled}
            size="sm"
            variant="secondary"
            onPress={() => open(index - 1)}>
            <Icon name="chevron-up" />
          </Button>
          <Button
            isIconOnly
            nativeProps={{ accessibilityLabel: 'Next disclosure' }}
            webProps={{ 'aria-label': 'Next disclosure' }}
            isDisabled={isNextDisabled}
            size="sm"
            variant="secondary"
            onPress={() => open(index + 1)}>
            <Icon name="chevron-down" />
          </Button>
        </View>
      </View>
      <DisclosureGroup expandedKeys={expandedKeys} onExpandedChange={setExpandedKeys}>
        <NativeDisclosures
          downloadNote="Expo must be installed on your device."
          downloadText="Scan this QR code with your camera app to preview the HeroUI native components."
          downloadTitle="Download HeroUI Native"
          expandedKeys={expandedKeys}
        />
      </DisclosureGroup>
    </View>
  );
}`,
  'disclosure-group-custom-styles': `import { Disclosure, DisclosureGroup, Separator } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const sections = [
  { id: 'billing', title: 'Billing', body: 'Invoices are issued on the first of each month.' },
  {
    id: 'support',
    title: 'Support',
    body: 'Reach us at help@heroui.com. Typical response time is under one business day.',
  },
];

export function DisclosureGroupCustomStyles() {
  return (
    <DisclosureGroup className="w-full max-w-sm rounded-xl bg-default-soft p-2">
      {sections.map((section, index) => (
        <View key={section.id}>
          {index > 0 && <Separator className="my-1" />}
          <Disclosure id={section.id}>
            <Disclosure.Heading>
              <Disclosure.Trigger className="flex h-10 w-full flex-row items-center justify-between rounded-full px-4">
                {section.title}
                <Disclosure.Indicator className="text-muted" />
              </Disclosure.Trigger>
            </Disclosure.Heading>
            <Disclosure.Content>
              <Disclosure.Body>
                <Text className="text-sm text-muted">{section.body}</Text>
              </Disclosure.Body>
            </Disclosure.Content>
          </Disclosure>
        </View>
      ))}
    </DisclosureGroup>
  );
}`,
};
