/** Source for Accordion, Popover, ScrollShadow, Select, Tabs, TagGroup, and Toast previews, keyed by upstream preview ID. */
export const collectionsCode: Partial<Record<string, string>> = {
  'accordion-basic': `import { Accordion, Typography } from '@nh-kng/react-native-heroui';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function Basic() {
  return (
    <Accordion defaultExpandedKeys={new Set(['item-1'])}>
      {questions.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Trigger>
            <Typography.Paragraph className="shrink" weight="medium">{item.title}</Typography.Paragraph>
            <Accordion.Indicator />
          </Accordion.Trigger>
          <Accordion.Content>
            <Typography.Paragraph>{item.body}</Typography.Paragraph>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}`,
  'accordion-surface': `import { Accordion, Surface, Typography } from '@nh-kng/react-native-heroui';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function OnSurface() {
  return (
    <Surface className="rounded-xl p-4">
      <Accordion defaultExpandedKeys={new Set(['item-1'])}>
        {questions.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.Trigger>
              <Typography.Paragraph className="shrink" weight="medium">{item.title}</Typography.Paragraph>
              <Accordion.Indicator />
            </Accordion.Trigger>
            <Accordion.Content>
              <Typography.Paragraph>{item.body}</Typography.Paragraph>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion>
    </Surface>
  );
}`,
  'accordion-without-separator': `import { Accordion, Typography } from '@nh-kng/react-native-heroui';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function WithoutSeparator() {
  return (
    <Accordion defaultExpandedKeys={new Set(['item-1'])}>
      {questions.map((item) => (
        <Accordion.Item key={item.value} value={item.value} className="border-0">
          <Accordion.Trigger>
            <Typography.Paragraph className="shrink" weight="medium">{item.title}</Typography.Paragraph>
            <Accordion.Indicator />
          </Accordion.Trigger>
          <Accordion.Content>
            <Typography.Paragraph>{item.body}</Typography.Paragraph>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}`,
  'accordion-multiple': `import { Accordion, Typography } from '@nh-kng/react-native-heroui';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function Multiple() {
  return (
    <Accordion defaultExpandedKeys={new Set(['item-1'])} selectionMode="multiple">
      {questions.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Trigger>
            <Typography.Paragraph className="shrink" weight="medium">{item.title}</Typography.Paragraph>
            <Accordion.Indicator />
          </Accordion.Trigger>
          <Accordion.Content>
            <Typography.Paragraph>{item.body}</Typography.Paragraph>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}`,
  'accordion-disabled': `import { Accordion, Typography } from '@nh-kng/react-native-heroui';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function Disabled() {
  return (
    <Accordion defaultExpandedKeys={new Set(['item-1'])}>
      {questions.map((item, index) => (
        <Accordion.Item key={item.value} value={item.value} isDisabled={index === 1}>
          <Accordion.Trigger>
            <Typography.Paragraph className="shrink" weight="medium">{item.title}</Typography.Paragraph>
            <Accordion.Indicator />
          </Accordion.Trigger>
          <Accordion.Content>
            <Typography.Paragraph>{item.body}</Typography.Paragraph>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}`,
  'accordion-controlled': `import { Accordion, Description, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function Controlled() {
  const [keys, setKeys] = useState<Set<string>>(new Set(['item-1']));

  return (
    <>
      <Accordion expandedKeys={keys} onExpandedChange={setKeys}>
        {questions.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.Trigger>
              <Typography.Paragraph className="shrink" weight="medium">{item.title}</Typography.Paragraph>
              <Accordion.Indicator />
            </Accordion.Trigger>
            <Accordion.Content>
              <Typography.Paragraph>{item.body}</Typography.Paragraph>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion>
      <Description>Expanded: {[...keys].join(', ') || 'none'}</Description>
    </>
  );
}`,
  'accordion-custom-indicator': `import { Accordion, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function CustomIndicator() {
  const [keys, setKeys] = useState<Set<string>>(new Set(['item-1']));

  return (
    <Accordion defaultExpandedKeys={new Set(['item-1'])} onExpandedChange={setKeys}>
      {questions.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Trigger>
            <Typography.Paragraph className="shrink" weight="medium">{item.title}</Typography.Paragraph>
            <Text className="text-base text-foreground">{keys.has(item.value) ? '−' : '+'}</Text>
          </Accordion.Trigger>
          <Accordion.Content>
            <Typography.Paragraph>{item.body}</Typography.Paragraph>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}`,
  'accordion-faq': `import { Accordion, Typography } from '@nh-kng/react-native-heroui';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function FAQ() {
  return (
    <Accordion defaultExpandedKeys={new Set(['item-1'])}>
      {questions.map((item, index) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Trigger>
            <Typography.Paragraph className="shrink" weight="medium">{\`\${index + 1}. \${item.title}\`}</Typography.Paragraph>
            <Accordion.Indicator />
          </Accordion.Trigger>
          <Accordion.Content>
            <Typography.Paragraph>{item.body}</Typography.Paragraph>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}`,
  'accordion-custom-styles': `import { Accordion, Typography } from '@nh-kng/react-native-heroui';

const questions = [
  {
    value: 'item-1',
    title: 'How do I place an order?',
    body: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    value: 'item-2',
    title: 'Can I modify or cancel my order?',
    body: "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    value: 'item-3',
    title: 'What payment methods do you accept?',
    body: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    value: 'item-4',
    title: 'How much does shipping cost?',
    body: 'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    value: 'item-5',
    title: 'Do you ship internationally?',
    body: 'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    value: 'item-6',
    title: 'How do I request a refund?',
    body: "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

export function CustomStyles() {
  return (
    <Accordion
      defaultExpandedKeys={new Set(['item-1'])}
      className="rounded-xl border border-purple-500 p-4">
      {questions.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Trigger>
            <Typography.Paragraph className="shrink" weight="medium">{item.title}</Typography.Paragraph>
            <Accordion.Indicator />
          </Accordion.Trigger>
          <Accordion.Content>
            <Typography.Paragraph>{item.body}</Typography.Paragraph>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}`,
  'popover-basic': `import { Button, Popover, Typography } from '@nh-kng/react-native-heroui';

export function Basic() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button variant="secondary">
          <Button.Label>Open popover</Button.Label>
        </Button>
      </Popover.Trigger>
      <Popover.Content
        className="max-w-72 p-4"
        webProps={{ placement: 'bottom' }}
        nativeProps={{ presentation: 'popover', placement: 'bottom' }}>
        <Typography.Heading type="h3">Popover content</Typography.Heading>
        <Typography.Paragraph>This is the content of the popover.</Typography.Paragraph>
      </Popover.Content>
    </Popover>
  );
}`,
  'popover-with-arrow': `import { Button, Popover, Typography } from '@nh-kng/react-native-heroui';

export function WithArrow() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button variant="secondary">
          <Button.Label>Open popover</Button.Label>
        </Button>
      </Popover.Trigger>
      <Popover.Content
        className="max-w-72 p-4"
        webProps={{ placement: 'bottom' }}
        nativeProps={{ presentation: 'popover', placement: 'bottom' }}>
        <Popover.Arrow />
        <Typography.Heading type="h3">Popover content</Typography.Heading>
        <Typography.Paragraph>This is the content of the popover.</Typography.Paragraph>
      </Popover.Content>
    </Popover>
  );
}`,
  'popover-interactive': `import {
  Button,
  Description,
  Input,
  Label,
  Popover,
  TextField,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function Interactive() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [saved, setSaved] = useState('');

  return (
    <>
      <Popover isOpen={open} onOpenChange={setOpen}>
        <Popover.Trigger>
          <Button variant="secondary">
            <Button.Label>Open popover</Button.Label>
          </Button>
        </Popover.Trigger>
        <Popover.Content
          className="max-w-72 p-4"
          webProps={{ placement: 'bottom' }}
          nativeProps={{ presentation: 'popover', placement: 'bottom' }}>
          <Typography.Heading type="h3">Popover content</Typography.Heading>
          <View className="mt-2 gap-3">
            <TextField>
              <Label>Name</Label>
              <Input value={name} onChangeText={setName} placeholder="Jane Doe" />
            </TextField>
            <Button
              className="self-start"
              isDisabled={!name.trim()}
              onPress={() => {
                setSaved(name.trim());
                setOpen(false);
              }}>
              <Button.Label>Save</Button.Label>
            </Button>
          </View>
        </Popover.Content>
      </Popover>
      {saved && <Description>Saved name: {saved}</Description>}
    </>
  );
}`,
  'popover-placement': `import { Button, Popover, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Placement() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['top', 'right', 'bottom', 'left'] as const).map((placement) => (
        <Popover key={placement}>
          <Popover.Trigger>
            <Button variant="secondary">
              <Button.Label>{placement}</Button.Label>
            </Button>
          </Popover.Trigger>
          <Popover.Content
            className="max-w-72 p-4"
            webProps={{ placement }}
            nativeProps={{ presentation: 'popover', placement }}>
            <Popover.Arrow />
            <Typography.Heading type="h3">Popover content</Typography.Heading>
            <Typography.Paragraph>This is the content of the popover.</Typography.Paragraph>
          </Popover.Content>
        </Popover>
      ))}
    </View>
  );
}`,
  'popover-custom-styles': `import { Button, Popover, Typography } from '@nh-kng/react-native-heroui';

export function CustomStyles() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button variant="secondary">
          <Button.Label>Open popover</Button.Label>
        </Button>
      </Popover.Trigger>
      <Popover.Content
        className="max-w-72 rounded-2xl border border-purple-500 p-5"
        webProps={{ placement: 'bottom' }}
        nativeProps={{ presentation: 'popover', placement: 'bottom' }}>
        <Typography.Heading type="h3">Popover content</Typography.Heading>
        <Typography.Paragraph>This is the content of the popover.</Typography.Paragraph>
      </Popover.Content>
    </Popover>
  );
}`,
  'scroll-shadow-default': `import { ScrollShadow, Typography } from '@nh-kng/react-native-heroui';
import { Platform, ScrollView, View } from 'react-native';

export function Default() {
  const content = (
    <View className="gap-4 p-4">
      {Array.from({ length: 15 }, (_, index) => (
        <Typography.Paragraph key={index}>Item {index + 1}</Typography.Paragraph>
      ))}
    </View>
  );

  return (
    <ScrollShadow className="h-48 w-full">
      {Platform.OS === 'web' ? content : <ScrollView style={{ height: 192 }}>{content}</ScrollView>}
    </ScrollShadow>
  );
}`,
  'scroll-shadow-orientation': `import { ScrollShadow, Typography } from '@nh-kng/react-native-heroui';
import { Platform, ScrollView, View } from 'react-native';

const scrollOrientations = [
  { orientation: 'vertical', label: 'Vertical' },
  { orientation: 'horizontal', label: 'Horizontal' },
] as const;

export function Orientation() {
  return (
    <View className="w-full gap-6">
      {scrollOrientations.map(({ orientation, label }) => {
        const horizontal = orientation === 'horizontal';
        const content = (
          <View
            className={horizontal ? 'flex-row gap-6 p-4' : 'gap-4 p-4'}
            style={horizontal ? { minWidth: 1200 } : undefined}>
            {Array.from({ length: 15 }, (_, index) => (
              <Typography.Paragraph key={index}>Item {index + 1}</Typography.Paragraph>
            ))}
          </View>
        );

        return (
          <View key={orientation} className="gap-2">
            <Typography.Paragraph weight="semibold">{label}</Typography.Paragraph>
            <ScrollShadow orientation={orientation} className="h-48 w-full">
              {Platform.OS === 'web' ? (
                content
              ) : (
                <ScrollView horizontal={horizontal} style={{ height: 192 }}>
                  {content}
                </ScrollView>
              )}
            </ScrollShadow>
          </View>
        );
      })}
    </View>
  );
}`,
  'scroll-shadow-size': `import { ScrollShadow, Typography } from '@nh-kng/react-native-heroui';
import { Platform, ScrollView, View } from 'react-native';

export function Size() {
  const content = (
    <View className="gap-4 p-4">
      {Array.from({ length: 15 }, (_, index) => (
        <Typography.Paragraph key={index}>Item {index + 1}</Typography.Paragraph>
      ))}
    </View>
  );

  return (
    <ScrollShadow size={80} className="h-48 w-full">
      {Platform.OS === 'web' ? content : <ScrollView style={{ height: 192 }}>{content}</ScrollView>}
    </ScrollShadow>
  );
}`,
  'scroll-shadow-with-card': `import { Card, ScrollShadow, Typography } from '@nh-kng/react-native-heroui';
import { Platform, ScrollView, View } from 'react-native';
import { useCSSVariable } from 'uniwind';

export function WithCard() {
  const surface = useCSSVariable('--color-surface');
  const content = (
    <View className="gap-4 p-4">
      {Array.from({ length: 15 }, (_, index) => (
        <Typography.Paragraph key={index}>Item {index + 1}</Typography.Paragraph>
      ))}
    </View>
  );

  return (
    <Card>
      <Card.Header>
        <Card.Title>Scrollable card</Card.Title>
      </Card.Header>
      <Card.Body>
        <ScrollShadow
          className="h-48 w-full"
          nativeProps={typeof surface === 'string' ? { color: surface } : undefined}>
          {Platform.OS === 'web' ? (
            content
          ) : (
            <ScrollView style={{ height: 192 }}>{content}</ScrollView>
          )}
        </ScrollShadow>
      </Card.Body>
    </Card>
  );
}`,
  'scroll-shadow-hide-scroll-bar': `import { ScrollShadow, Typography } from '@nh-kng/react-native-heroui';
import { Platform, ScrollView, View } from 'react-native';

export function HideScrollBar() {
  const content = (
    <View className="gap-4 p-4">
      {Array.from({ length: 15 }, (_, index) => (
        <Typography.Paragraph key={index}>Item {index + 1}</Typography.Paragraph>
      ))}
    </View>
  );

  return (
    <ScrollShadow className="h-48 w-full" webProps={{ hideScrollBar: true }}>
      {Platform.OS === 'web' ? (
        content
      ) : (
        <ScrollView
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          style={{ height: 192 }}>
          {content}
        </ScrollView>
      )}
    </ScrollShadow>
  );
}`,
  'scroll-shadow-visibility-change': `import { Description, ScrollShadow, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Platform, ScrollView, View } from 'react-native';

export function VisibilityChange() {
  const [visible, setVisible] = useState(true);

  const content = (
    <View className="gap-4 p-4">
      {Array.from({ length: 15 }, (_, index) => (
        <Typography.Paragraph key={index}>Item {index + 1}</Typography.Paragraph>
      ))}
    </View>
  );

  return (
    <>
      <ScrollShadow
        className="h-48 w-full"
        webProps={{ onVisibilityChange: (value) => setVisible(value !== 'none') }}>
        {Platform.OS === 'web' ? (
          content
        ) : (
          <ScrollView style={{ height: 192 }}>{content}</ScrollView>
        )}
      </ScrollShadow>
      <Description>Shadows: {visible ? 'visible' : 'hidden'} (web visibility callback)</Description>
    </>
  );
}`,
  'scroll-shadow-custom-styles': `import { ScrollShadow, Typography } from '@nh-kng/react-native-heroui';
import { Platform, ScrollView, View } from 'react-native';

export function CustomStyles() {
  const content = (
    <View className="gap-4 p-4">
      {Array.from({ length: 15 }, (_, index) => (
        <Typography.Paragraph key={index}>Item {index + 1}</Typography.Paragraph>
      ))}
    </View>
  );

  return (
    <ScrollShadow className="h-48 w-full overflow-hidden rounded-xl border border-purple-500">
      {Platform.OS === 'web' ? content : <ScrollView style={{ height: 192 }}>{content}</ScrollView>}
    </ScrollShadow>
  );
}`,
  'select-default': `import { Label, Select } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function Default() {
  return (
    <Select
      items={states}
      className="w-full"
      webProps={{ 'aria-label': 'State' }}
      nativeProps={{ accessibilityLabel: 'State' }}>
      <Label>State</Label>
      <Select.Trigger>
        <Select.Value placeholder="Select one" />
      </Select.Trigger>
      <Select.Content>
        {states.map((item) => (
          <Select.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Select.Content>
    </Select>
  );
}`,
  'select-variants': `import { Label, Select } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

function StateSelect({ variant }: { variant: 'primary' | 'secondary' }) {
  return (
    <Select
      items={states}
      className="w-full"
      webProps={{ 'aria-label': 'State', variant }}
      nativeProps={{ accessibilityLabel: 'State' }}>
      <Label>State</Label>
      <Select.Trigger>
        <Select.Value placeholder="Select one" />
      </Select.Trigger>
      <Select.Content>
        {states.map((item) => (
          <Select.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Select.Content>
    </Select>
  );
}

export function Variants() {
  return (
    <>
      <StateSelect variant="primary" />
      <StateSelect variant="secondary" />
    </>
  );
}`,
  'select-full-width': `import { Label, Select } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function FullWidth() {
  return (
    <Select
      items={states}
      className="w-full"
      webProps={{ 'aria-label': 'State' }}
      nativeProps={{ accessibilityLabel: 'State' }}>
      <Label>State</Label>
      <Select.Trigger>
        <Select.Value placeholder="Select one" />
      </Select.Trigger>
      <Select.Content>
        {states.map((item) => (
          <Select.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Select.Content>
    </Select>
  );
}`,
  'select-with-description': `import { Description, Label, Select } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function WithDescription() {
  return (
    <Select
      items={states}
      className="w-full"
      webProps={{ 'aria-label': 'State' }}
      nativeProps={{ accessibilityLabel: 'State' }}>
      <Label>State</Label>
      <Select.Trigger>
        <Select.Value placeholder="Select one" />
      </Select.Trigger>
      <Select.Content>
        {states.map((item) => (
          <Select.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Select.Content>
      <Description>Choose your state of residence.</Description>
    </Select>
  );
}`,
  'select-required': `import { Label, Select } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function Required() {
  return (
    <Select
      items={states}
      className="w-full"
      webProps={{ 'aria-label': 'State', isRequired: true }}
      nativeProps={{ accessibilityLabel: 'State' }}>
      <Label>State</Label>
      <Select.Trigger>
        <Select.Value placeholder="Select one" />
      </Select.Trigger>
      <Select.Content>
        {states.map((item) => (
          <Select.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Select.Content>
    </Select>
  );
}`,
  'select-disabled': `import { Label, Select } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function Disabled() {
  return (
    <Select
      items={states}
      isDisabled
      className="w-full"
      webProps={{ 'aria-label': 'State' }}
      nativeProps={{ accessibilityLabel: 'State' }}>
      <Label>State</Label>
      <Select.Trigger>
        <Select.Value placeholder="Select one" />
      </Select.Trigger>
      <Select.Content>
        {states.map((item) => (
          <Select.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Select.Content>
    </Select>
  );
}`,
  'select-with-disabled-options': `import { Label, Select } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function WithDisabledOptions() {
  return (
    <Select
      items={states}
      className="w-full"
      webProps={{ 'aria-label': 'State' }}
      nativeProps={{ accessibilityLabel: 'State' }}>
      <Label>State</Label>
      <Select.Trigger>
        <Select.Value placeholder="Select one" />
      </Select.Trigger>
      <Select.Content>
        {states.map((item, index) => (
          <Select.Item
            key={item.value}
            value={item.value}
            label={item.label}
            isDisabled={index === 1}
          />
        ))}
      </Select.Content>
    </Select>
  );
}`,
  'select-controlled': `import { Description, Label, Select } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function Controlled() {
  const [value, setValue] = useState<string>();

  return (
    <>
      <Select
        items={states}
        value={value}
        onValueChange={setValue}
        className="w-full"
        webProps={{ 'aria-label': 'State' }}
        nativeProps={{ accessibilityLabel: 'State' }}>
        <Label>State</Label>
        <Select.Trigger>
          <Select.Value placeholder="Select one" />
        </Select.Trigger>
        <Select.Content>
          {states.map((item) => (
            <Select.Item key={item.value} value={item.value} label={item.label} />
          ))}
        </Select.Content>
      </Select>
      <Description>Selected: {value || 'none'}</Description>
    </>
  );
}`,
  'select-controlled-open-state': `import { Button, Description, Label, Select } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function ControlledOpenState() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Select
        items={states}
        isOpen={open}
        onOpenChange={setOpen}
        className="w-full"
        webProps={{ 'aria-label': 'State' }}
        nativeProps={{ accessibilityLabel: 'State' }}>
        <Label>State</Label>
        <Select.Trigger>
          <Select.Value placeholder="Select one" />
        </Select.Trigger>
        <Select.Content>
          {states.map((item) => (
            <Select.Item key={item.value} value={item.value} label={item.label} />
          ))}
        </Select.Content>
      </Select>
      <Button onPress={() => setOpen(!open)}>
        <Button.Label>{open ? 'Close select' : 'Open select'}</Button.Label>
      </Button>
      <Description>{open ? 'Open' : 'Closed'}</Description>
    </>
  );
}`,
  'select-asynchronous-loading': `import { Button, Description, Label, Select } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function AsynchronousLoading() {
  const [items, setItems] = useState<typeof states>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  return (
    <>
      <Select
        items={items}
        className="w-full"
        webProps={{ 'aria-label': 'State' }}
        nativeProps={{ accessibilityLabel: 'State' }}>
        <Label>State</Label>
        <Select.Trigger>
          <Select.Value placeholder={loading ? 'Loading…' : 'Select one'} />
        </Select.Trigger>
        <Select.Content>
          {items.map((item) => (
            <Select.Item key={item.value} value={item.value} label={item.label} />
          ))}
        </Select.Content>
      </Select>
      <Button
        isDisabled={loading}
        onPress={async () => {
          setLoading(true);
          setError(false);
          await new Promise<void>((resolve) => setTimeout(resolve, 600));
          setItems(states);
          setLoading(false);
        }}>
        <Button.Label>
          {loading ? 'Loading states…' : items.length ? 'Reload states' : 'Load states'}
        </Button.Label>
      </Button>
      <Button
        variant="secondary"
        isDisabled={loading}
        onPress={() => {
          setItems([]);
          setError(true);
        }}>
        <Button.Label>Simulate loading failure</Button.Label>
      </Button>
      {error && <Description>Couldn't load states. Choose Load states to retry.</Description>}
      {!loading && !error && !items.length && <Description>No states loaded yet.</Description>}
      <Description>Uses a local simulated request.</Description>
    </>
  );
}`,
  'select-with-clear-button': `import { Button, Label, Select } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function WithClearButton() {
  const [value, setValue] = useState<string>();

  return (
    <>
      <Select
        items={states}
        value={value}
        onValueChange={setValue}
        className="w-full"
        webProps={{ 'aria-label': 'State' }}
        nativeProps={{ accessibilityLabel: 'State' }}>
        <Label>State</Label>
        <Select.Trigger>
          <Select.Value placeholder="Select one" />
        </Select.Trigger>
        <Select.Content>
          {states.map((item) => (
            <Select.Item key={item.value} value={item.value} label={item.label} />
          ))}
        </Select.Content>
      </Select>
      <Button isDisabled={!value} variant="secondary" onPress={() => setValue(undefined)}>
        <Button.Label>Clear selection</Button.Label>
      </Button>
    </>
  );
}`,
  'select-on-surface': `import { Label, Select, Surface } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function OnSurface() {
  return (
    <Surface className="rounded-xl p-6">
      <Select
        items={states}
        className="w-full"
        webProps={{ 'aria-label': 'State' }}
        nativeProps={{ accessibilityLabel: 'State' }}>
        <Label>State</Label>
        <Select.Trigger>
          <Select.Value placeholder="Select one" />
        </Select.Trigger>
        <Select.Content>
          {states.map((item) => (
            <Select.Item key={item.value} value={item.value} label={item.label} />
          ))}
        </Select.Content>
      </Select>
    </Surface>
  );
}`,
  'select-custom-styles': `import { Label, Select } from '@nh-kng/react-native-heroui';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

export function CustomStyles() {
  return (
    <Select
      items={states}
      className="w-full"
      webProps={{ 'aria-label': 'State' }}
      nativeProps={{ accessibilityLabel: 'State' }}>
      <Label>State</Label>
      <Select.Trigger className="rounded-full border border-purple-500">
        <Select.Value placeholder="Select one" />
      </Select.Trigger>
      <Select.Content>
        {states.map((item) => (
          <Select.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Select.Content>
    </Select>
  );
}`,
  'tabs-basic': `import { Tabs, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const labels = ['Overview', 'Analytics', 'Settings'];

export function Basic() {
  const [value, setValue] = useState('overview');

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      nativeProps={{ variant: 'primary' }}
      webProps={{ variant: 'primary' }}>
      <Tabs.List webProps={{ 'aria-label': 'Dashboard sections' }}>
        <Tabs.Indicator />
        {labels.map((label) => (
          <Tabs.Tab key={label} value={label.toLowerCase()}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {labels.map((label) => (
        <Tabs.Panel key={label} value={label.toLowerCase()}>
          <Typography.Heading type="h3">{label}</Typography.Heading>
          <Typography.Paragraph>Your {label.toLowerCase()} content goes here.</Typography.Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}`,
  'tabs-vertical': `import { Tabs, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Platform } from 'react-native';

const labels = ['Overview', 'Analytics', 'Settings'];

export function Vertical() {
  const [value, setValue] = useState('overview');
  const vertical = Platform.OS === 'web';

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      className={vertical ? 'flex-row gap-4' : undefined}
      nativeProps={{ variant: 'primary' }}
      webProps={{ orientation: vertical ? 'vertical' : 'horizontal', variant: 'primary' }}>
      <Tabs.List
        className={vertical ? 'flex-col' : undefined}
        webProps={{ 'aria-label': 'Dashboard sections' }}>
        <Tabs.Indicator />
        {labels.map((label) => (
          <Tabs.Tab key={label} value={label.toLowerCase()}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {labels.map((label) => (
        <Tabs.Panel key={label} value={label.toLowerCase()}>
          <Typography.Heading type="h3">{label}</Typography.Heading>
          <Typography.Paragraph>Your {label.toLowerCase()} content goes here.</Typography.Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}`,
  'tabs-overflow': `import { Tabs, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Platform, ScrollView } from 'react-native';

const labels = [
  'Overview',
  'Analytics',
  'Reports',
  'Notifications',
  'Integrations',
  'Team',
  'Billing',
  'Settings',
];

export function Overflow() {
  const [value, setValue] = useState('overview');
  const list = (
    <Tabs.List webProps={{ 'aria-label': 'Dashboard sections' }}>
      <Tabs.Indicator />
      {labels.map((label) => (
        <Tabs.Tab key={label} value={label.toLowerCase()}>
          {label}
        </Tabs.Tab>
      ))}
    </Tabs.List>
  );

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      nativeProps={{ variant: 'primary' }}
      webProps={{ variant: 'primary' }}>
      {Platform.OS === 'web' ? (
        list
      ) : (
        <ScrollView horizontal style={{ flexGrow: 0 }}>
          {list}
        </ScrollView>
      )}
      {labels.map((label) => (
        <Tabs.Panel key={label} value={label.toLowerCase()}>
          <Typography.Heading type="h3">{label}</Typography.Heading>
          <Typography.Paragraph>Your {label.toLowerCase()} content goes here.</Typography.Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}`,
  'tabs-disabled': `import { Tabs, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const labels = ['Overview', 'Analytics', 'Settings'];

export function Disabled() {
  const [value, setValue] = useState('overview');

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      nativeProps={{ variant: 'primary' }}
      webProps={{ variant: 'primary' }}>
      <Tabs.List webProps={{ 'aria-label': 'Dashboard sections' }}>
        <Tabs.Indicator />
        {labels.map((label) => (
          <Tabs.Tab key={label} value={label.toLowerCase()} isDisabled={label === 'Settings'}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {labels.map((label) => (
        <Tabs.Panel key={label} value={label.toLowerCase()}>
          <Typography.Heading type="h3">{label}</Typography.Heading>
          <Typography.Paragraph>Your {label.toLowerCase()} content goes here.</Typography.Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}`,
  'tabs-secondary': `import { Tabs, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const labels = ['Overview', 'Analytics', 'Settings'];

export function Secondary() {
  const [value, setValue] = useState('overview');

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      nativeProps={{ variant: 'secondary' }}
      webProps={{ variant: 'secondary' }}>
      <Tabs.List webProps={{ 'aria-label': 'Dashboard sections' }}>
        <Tabs.Indicator />
        {labels.map((label) => (
          <Tabs.Tab key={label} value={label.toLowerCase()}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {labels.map((label) => (
        <Tabs.Panel key={label} value={label.toLowerCase()}>
          <Typography.Heading type="h3">{label}</Typography.Heading>
          <Typography.Paragraph>Your {label.toLowerCase()} content goes here.</Typography.Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}`,
  'tabs-secondary-vertical': `import { Tabs, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Platform } from 'react-native';

const labels = ['Overview', 'Analytics', 'Settings'];

export function SecondaryVertical() {
  const [value, setValue] = useState('overview');
  const vertical = Platform.OS === 'web';

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      className={vertical ? 'flex-row gap-4' : undefined}
      nativeProps={{ variant: 'secondary' }}
      webProps={{ orientation: vertical ? 'vertical' : 'horizontal', variant: 'secondary' }}>
      <Tabs.List
        className={vertical ? 'flex-col' : undefined}
        webProps={{ 'aria-label': 'Dashboard sections' }}>
        <Tabs.Indicator />
        {labels.map((label) => (
          <Tabs.Tab key={label} value={label.toLowerCase()}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {labels.map((label) => (
        <Tabs.Panel key={label} value={label.toLowerCase()}>
          <Typography.Heading type="h3">{label}</Typography.Heading>
          <Typography.Paragraph>Your {label.toLowerCase()} content goes here.</Typography.Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}`,
  'tabs-vertical-alignment': `import { Tabs, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Platform } from 'react-native';

const labels = ['Overview', 'Analytics', 'Settings'];

export function VerticalAlignment() {
  const [value, setValue] = useState('overview');
  const vertical = Platform.OS === 'web';

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      className={vertical ? 'flex-row gap-4' : undefined}
      nativeProps={{ variant: 'primary' }}
      webProps={{
        orientation: vertical ? 'vertical' : 'horizontal',
        variant: 'primary',
        align: 'start',
      }}>
      <Tabs.List
        className={vertical ? 'flex-col' : undefined}
        webProps={{ 'aria-label': 'Dashboard sections' }}>
        <Tabs.Indicator />
        {labels.map((label) => (
          <Tabs.Tab key={label} value={label.toLowerCase()}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {labels.map((label) => (
        <Tabs.Panel key={label} value={label.toLowerCase()}>
          <Typography.Heading type="h3">{label}</Typography.Heading>
          <Typography.Paragraph>Your {label.toLowerCase()} content goes here.</Typography.Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}`,
  'tabs-custom-styles': `import { Tabs, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const labels = ['Overview', 'Analytics', 'Settings'];

export function CustomStyles() {
  const [value, setValue] = useState('overview');

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      nativeProps={{ variant: 'primary' }}
      webProps={{ variant: 'primary' }}>
      <Tabs.List
        className="rounded-xl border border-purple-500"
        webProps={{ 'aria-label': 'Dashboard sections' }}>
        <Tabs.Indicator />
        {labels.map((label) => (
          <Tabs.Tab key={label} value={label.toLowerCase()}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {labels.map((label) => (
        <Tabs.Panel key={label} value={label.toLowerCase()}>
          <Typography.Heading type="h3">{label}</Typography.Heading>
          <Typography.Paragraph>Your {label.toLowerCase()} content goes here.</Typography.Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}`,
  'tag-group-basic': `import { TagGroup } from '@nh-kng/react-native-heroui';

const teams = ['Design', 'Engineering', 'Marketing'];

export function Basic() {
  return (
    <TagGroup webProps={{ 'aria-label': 'Teams' }}>
      <TagGroup.List>
        {teams.map((tag) => (
          <TagGroup.Item key={tag} id={tag} textValue={tag}>
            <TagGroup.Label>{tag}</TagGroup.Label>
          </TagGroup.Item>
        ))}
      </TagGroup.List>
    </TagGroup>
  );
}`,
  'tag-group-disabled': `import { TagGroup } from '@nh-kng/react-native-heroui';

const teams = ['Design', 'Engineering', 'Marketing'];

export function Disabled() {
  return (
    <TagGroup disabledKeys={new Set(['Engineering'])} webProps={{ 'aria-label': 'Teams' }}>
      <TagGroup.List>
        {teams.map((tag) => (
          <TagGroup.Item key={tag} id={tag} textValue={tag}>
            <TagGroup.Label>{tag}</TagGroup.Label>
          </TagGroup.Item>
        ))}
      </TagGroup.List>
    </TagGroup>
  );
}`,
  'tag-group-selection-modes': `import { Description, Label, TagGroup } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const tagSelectionModes = [
  { mode: 'none', label: 'No selection', description: 'Browse categories', selected: [] },
  { mode: 'single', label: 'Single selection', description: 'Choose one category', selected: ['news'] },
  {
    mode: 'multiple',
    label: 'Multiple selection',
    description: 'Choose multiple categories',
    selected: ['news', 'travel'],
  },
] as const;

export function SelectionModes() {
  return (
    <View className="w-full gap-6">
      {tagSelectionModes.map(({ mode, label, description, selected }) => (
        <TagGroup key={mode} selectionMode={mode} defaultSelectedKeys={new Set(selected)}>
          <Label>{label}</Label>
          <TagGroup.List>
            {['News', 'Travel', 'Gaming', 'Shopping'].map((tag) => (
              <TagGroup.Item key={tag} id={tag.toLowerCase()} textValue={tag}>
                <TagGroup.Label>{tag}</TagGroup.Label>
              </TagGroup.Item>
            ))}
          </TagGroup.List>
          <Description>{description}</Description>
        </TagGroup>
      ))}
    </View>
  );
}`,
  'tag-group-with-error-message': `import { Description, ErrorMessage, Label, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function TagGroupErrorMessageDemo() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const isInvalid = selected.size === 0;
  const amenities = [
    ['laundry', 'Laundry'],
    ['fitness', 'Fitness center'],
    ['parking', 'Parking'],
    ['pool', 'Swimming pool'],
    ['breakfast', 'Breakfast'],
  ] as const;
  return (
    <TagGroup selectedKeys={selected} selectionMode="multiple" onSelectionChange={setSelected}>
      <Label>Amenities</Label>
      <TagGroup.List>
        {amenities.map(([value, label]) => (
          <TagGroup.Item key={value} id={value} textValue={label}>
            <TagGroup.Label>{label}</TagGroup.Label>
          </TagGroup.Item>
        ))}
      </TagGroup.List>
      <Description>
        {isInvalid ? 'Select at least one category' : 'Selected: ' + [...selected].join(', ')}
      </Description>
      <ErrorMessage>{isInvalid && 'Please select at least one category'}</ErrorMessage>
    </TagGroup>
  );
}`,
  'tag-group-controlled': `import { Description, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const teams = ['Design', 'Engineering', 'Marketing'];

export function Controlled() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  return (
    <>
      <TagGroup
        selectionMode="multiple"
        selectedKeys={selected}
        onSelectionChange={setSelected}
        webProps={{ 'aria-label': 'Teams' }}>
        <TagGroup.List>
          {teams.map((tag) => (
            <TagGroup.Item key={tag} id={tag} textValue={tag}>
              <TagGroup.Label>{tag}</TagGroup.Label>
            </TagGroup.Item>
          ))}
        </TagGroup.List>
      </TagGroup>
      <Description>Selected: {[...selected].join(', ') || 'none'}</Description>
    </>
  );
}`,
  'tag-group-with-list-data': `import { Button, Description, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const teams = ['Design', 'Engineering', 'Marketing'];

export function WithListData() {
  const [tags, setTags] = useState(teams);

  return (
    <>
      <TagGroup
        onRemove={(keys) => setTags((current) => current.filter((tag) => !keys.has(tag)))}
        webProps={{ 'aria-label': 'Teams' }}>
        <TagGroup.List>
          {tags.map((tag) => (
            <TagGroup.Item key={tag} id={tag} textValue={tag}>
              <TagGroup.Label>{tag}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          ))}
        </TagGroup.List>
      </TagGroup>
      {!tags.length && <Description>No teams remain.</Description>}
      <Button variant="secondary" onPress={() => setTags(teams)}>
        <Button.Label>Reset teams</Button.Label>
      </Button>
    </>
  );
}`,
  'tag-group-with-prefix': `import { TagGroup } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

const teams = ['Design', 'Engineering', 'Marketing'];

export function WithPrefix() {
  return (
    <TagGroup webProps={{ 'aria-label': 'Teams' }}>
      <TagGroup.List>
        {teams.map((tag) => (
          <TagGroup.Item key={tag} id={tag} textValue={tag}>
            <Text className="text-base text-foreground">♯</Text>
            <TagGroup.Label>{tag}</TagGroup.Label>
          </TagGroup.Item>
        ))}
      </TagGroup.List>
    </TagGroup>
  );
}`,
  'tag-group-with-remove-button': `import { Button, Description, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const teams = ['Design', 'Engineering', 'Marketing'];

export function WithRemoveButton() {
  const [tags, setTags] = useState(teams);

  return (
    <>
      <TagGroup
        onRemove={(keys) => setTags((current) => current.filter((tag) => !keys.has(tag)))}
        webProps={{ 'aria-label': 'Teams' }}>
        <TagGroup.List>
          {tags.map((tag) => (
            <TagGroup.Item key={tag} id={tag} textValue={tag}>
              <TagGroup.Label>{tag}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          ))}
        </TagGroup.List>
      </TagGroup>
      {!tags.length && <Description>No teams remain.</Description>}
      <Button variant="secondary" onPress={() => setTags(teams)}>
        <Button.Label>Reset teams</Button.Label>
      </Button>
    </>
  );
}`,
  'tag-group-custom-styles': `import { TagGroup } from '@nh-kng/react-native-heroui';

const teams = ['Design', 'Engineering', 'Marketing'];

export function CustomStyles() {
  return (
    <TagGroup webProps={{ 'aria-label': 'Teams' }}>
      <TagGroup.List>
        {teams.map((tag) => (
          <TagGroup.Item
            key={tag}
            id={tag}
            textValue={tag}
            className="rounded-md border border-purple-500">
            <TagGroup.Label>{tag}</TagGroup.Label>
          </TagGroup.Item>
        ))}
      </TagGroup.List>
    </TagGroup>
  );
}`,
  'toast-default': `import { Button, useToast } from '@nh-kng/react-native-heroui';

export function Default() {
  const toast = useToast();

  return (
    <Button
      onPress={() =>
        toast.show({
          title: 'Your changes have been saved',
          description: 'Your changes have been successfully saved.',
          variant: 'default',
        })
      }>
      <Button.Label>Show toast</Button.Label>
    </Button>
  );
}`,
  'toast-variants': `import { Button, useToast } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const variants = ['default', 'accent', 'success', 'warning', 'danger'] as const;

export function Variants() {
  const toast = useToast();

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {variants.map((variant) => (
        <Button
          key={variant}
          onPress={() =>
            toast.show({
              title: 'Your changes have been saved',
              description: 'Your changes have been successfully saved.',
              variant,
            })
          }>
          <Button.Label>Show {variant}</Button.Label>
        </Button>
      ))}
    </View>
  );
}`,
  'toast-simple': `import { Button, useToast } from '@nh-kng/react-native-heroui';

export function Simple() {
  const toast = useToast();

  return (
    <Button onPress={() => toast.show({ title: 'Event created', variant: 'default' })}>
      <Button.Label>Show toast</Button.Label>
    </Button>
  );
}`,
};
