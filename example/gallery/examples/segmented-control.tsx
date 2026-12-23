import { SegmentedControl, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

import { PreviewSection } from '../preview-section';
import { Text } from '../text';

const reports = ['Overview', 'Analytics', 'Reports'] as const;

const code = {
  controlled: `import { SegmentedControl, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const reports = ['Overview', 'Analytics', 'Reports'];

export function ControlledSelection() {
  const [value, setValue] = useState('Analytics');

  return (
    <>
      <SegmentedControl
        value={value}
        onValueChange={setValue}
        className="w-full"
        webProps={{ 'aria-label': 'Report view' }}
        nativeProps={{ accessibilityLabel: 'Report view' }}>
        <SegmentedControl.List>
          {reports.map((name) => (
            <SegmentedControl.Item key={name} value={name} textValue={name} className="flex-1">
              <SegmentedControl.Label>{name}</SegmentedControl.Label>
            </SegmentedControl.Item>
          ))}
        </SegmentedControl.List>
      </SegmentedControl>
      <Typography.Paragraph color="muted">Selected: {value}</Typography.Paragraph>
    </>
  );
}`,
  icons: `import { SegmentedControl } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

const topics = [
  { value: 'news', label: 'News', icon: '▤' },
  { value: 'travel', label: 'Travel', icon: '◎' },
  { value: 'gaming', label: 'Gaming', icon: '♧' },
];

export function UncontrolledWithIcons() {
  return (
    <SegmentedControl
      defaultValue="news"
      webProps={{ 'aria-label': 'Topic' }}
      nativeProps={{ accessibilityLabel: 'Topic' }}>
      <SegmentedControl.List>
        {topics.map((item) => (
          <SegmentedControl.Item key={item.value} value={item.value} textValue={item.label}>
            <Text
              className="text-foreground"
              accessibilityElementsHidden
              importantForAccessibility="no"
              aria-hidden>
              {item.icon}
            </Text>
            <SegmentedControl.Label>{item.label}</SegmentedControl.Label>
          </SegmentedControl.Item>
        ))}
      </SegmentedControl.List>
    </SegmentedControl>
  );
}`,
  disabledItem: `import { SegmentedControl } from '@nh-kng/react-native-heroui';

const reports = ['Overview', 'Analytics', 'Reports'];

export function DisabledItem() {
  return (
    <SegmentedControl
      defaultValue="Overview"
      webProps={{ 'aria-label': 'Available reports' }}
      nativeProps={{ accessibilityLabel: 'Available reports' }}>
      <SegmentedControl.List>
        {reports.map((name) => (
          <SegmentedControl.Item
            key={name}
            value={name}
            textValue={name}
            isDisabled={name === 'Reports'}>
            <SegmentedControl.Label>{name}</SegmentedControl.Label>
          </SegmentedControl.Item>
        ))}
      </SegmentedControl.List>
    </SegmentedControl>
  );
}`,
  disabledControl: `import { SegmentedControl } from '@nh-kng/react-native-heroui';

export function DisabledControl() {
  return (
    <SegmentedControl
      defaultValue="light"
      isDisabled
      webProps={{ 'aria-label': 'Disabled appearance' }}
      nativeProps={{ accessibilityLabel: 'Disabled appearance' }}>
      <SegmentedControl.List>
        {['system', 'light', 'dark'].map((scheme) => (
          <SegmentedControl.Item key={scheme} value={scheme} textValue={scheme}>
            <SegmentedControl.Label>{scheme}</SegmentedControl.Label>
          </SegmentedControl.Item>
        ))}
      </SegmentedControl.List>
    </SegmentedControl>
  );
}`,
};

export function SegmentedControlExamples() {
  const [value, setValue] = useState('Analytics');
  return (
    <>
      <Typography.Paragraph color="muted">
        Package-authored examples: Tabs styling with single TagGroup selection. One option stays selected.
      </Typography.Paragraph>
      <PreviewSection title="Controlled selection" code={code.controlled}>
        <SegmentedControl value={value} onValueChange={setValue} className="w-full"
          webProps={{ 'aria-label': 'Report view' }} nativeProps={{ accessibilityLabel: 'Report view' }}>
          <SegmentedControl.List>
            {reports.map((name) => (
              <SegmentedControl.Item key={name} value={name} textValue={name} className="flex-1">
                <SegmentedControl.Label>{name}</SegmentedControl.Label>
              </SegmentedControl.Item>
            ))}
          </SegmentedControl.List>
        </SegmentedControl>
        <Typography.Paragraph color="muted">Selected: {value}</Typography.Paragraph>
      </PreviewSection>
      <PreviewSection title="Uncontrolled selection with icons" code={code.icons}>
        <SegmentedControl defaultValue="news"
          webProps={{ 'aria-label': 'Topic' }} nativeProps={{ accessibilityLabel: 'Topic' }}>
          <SegmentedControl.List>
            {[
              { value: 'news', label: 'News', icon: '▤' },
              { value: 'travel', label: 'Travel', icon: '◎' },
              { value: 'gaming', label: 'Gaming', icon: '♧' },
            ].map((item) => (
              <SegmentedControl.Item key={item.value} value={item.value} textValue={item.label}>
                <Text className="text-foreground" accessibilityElementsHidden importantForAccessibility="no" aria-hidden>{item.icon}</Text>
                <SegmentedControl.Label>{item.label}</SegmentedControl.Label>
              </SegmentedControl.Item>
            ))}
          </SegmentedControl.List>
        </SegmentedControl>
      </PreviewSection>
      <PreviewSection title="Disabled item" code={code.disabledItem}>
        <SegmentedControl defaultValue="Overview"
          webProps={{ 'aria-label': 'Available reports' }} nativeProps={{ accessibilityLabel: 'Available reports' }}>
          <SegmentedControl.List>
            {reports.map((name) => (
              <SegmentedControl.Item key={name} value={name} textValue={name} isDisabled={name === 'Reports'}>
                <SegmentedControl.Label>{name}</SegmentedControl.Label>
              </SegmentedControl.Item>
            ))}
          </SegmentedControl.List>
        </SegmentedControl>
      </PreviewSection>
      <PreviewSection title="Disabled control" code={code.disabledControl}>
        <SegmentedControl defaultValue="light" isDisabled
          webProps={{ 'aria-label': 'Disabled appearance' }} nativeProps={{ accessibilityLabel: 'Disabled appearance' }}>
          <SegmentedControl.List>
            {['system', 'light', 'dark'].map((scheme) => (
              <SegmentedControl.Item key={scheme} value={scheme} textValue={scheme}>
                <SegmentedControl.Label>{scheme}</SegmentedControl.Label>
              </SegmentedControl.Item>
            ))}
          </SegmentedControl.List>
        </SegmentedControl>
      </PreviewSection>
    </>
  );
}
