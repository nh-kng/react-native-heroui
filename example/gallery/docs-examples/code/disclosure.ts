/** Source for previews in disclosure.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const disclosureCode: Partial<Record<string, string>> = {
  'disclosure-basic': `import { Button, Disclosure } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Image, Text, View } from 'react-native';

const qrCode = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/images/qr-code-native.png';

export function DisclosureBasic() {
  const [isExpanded, setIsExpanded] = useState(true);
  return (
    <View className="w-full max-w-md items-center">
      <Disclosure className="w-full" isExpanded={isExpanded} onExpandedChange={setIsExpanded}>
        <Disclosure.Heading className="flex flex-col items-center">
          <Disclosure.Trigger className="flex h-10 flex-row items-center gap-2 self-center rounded-full bg-default px-4">
            <Text className="text-sm text-foreground">▦</Text>
            <Text className="text-sm font-medium text-foreground">Preview HeroUI Native</Text>
            <Disclosure.Indicator />
          </Disclosure.Trigger>
        </Disclosure.Heading>
        <Disclosure.Content>
          <Disclosure.Body className="shadow-panel mt-2 flex flex-col items-center gap-2 rounded-3xl bg-surface p-4">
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
              Download on App Store
            </Button>
          </Disclosure.Body>
        </Disclosure.Content>
      </Disclosure>
    </View>
  );
}`,
  'disclosure-custom-styles': `import { Disclosure } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function DisclosureCustomStyles() {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <View className="w-full max-w-sm">
      <Disclosure isExpanded={isExpanded} onExpandedChange={setIsExpanded}>
        <Disclosure.Heading>
          <Disclosure.Trigger className="flex w-full flex-row items-center justify-between rounded-xl border border-border/70 bg-surface px-4 py-3 shadow-sm">
            <View className="flex-row items-center gap-2">
              <Text className="text-sm text-muted">🛍</Text>
              <Text className="text-sm font-medium text-foreground">Shipping details</Text>
            </View>
            <Disclosure.Indicator className="text-muted" />
          </Disclosure.Trigger>
        </Disclosure.Heading>
        <Disclosure.Content>
          <Disclosure.Body className="mt-2 rounded-xl border border-border/70 bg-surface/50 p-4">
            <Text className="text-sm leading-relaxed text-muted">
              Orders ship within 2 business days. Standard delivery takes 3–5 days; express is
              available at checkout.
            </Text>
          </Disclosure.Body>
        </Disclosure.Content>
      </Disclosure>
    </View>
  );
}`,
};
