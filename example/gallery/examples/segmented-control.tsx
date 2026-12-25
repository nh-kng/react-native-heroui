import { Button, Icon, SegmentedControl, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

import { PreviewSection } from '../preview-section';

const reports = ['Overview', 'Analytics', 'Reports'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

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
  icons: `import { Icon, SegmentedControl } from '@nh-kng/react-native-heroui';

const topics = [
  { value: 'news', label: 'News', icon: 'square-article' },
  { value: 'travel', label: 'Travel', icon: 'planet-earth' },
  { value: 'gaming', label: 'Gaming', icon: 'puzzle' },
] as const;

export function UncontrolledWithIcons() {
  return (
    <SegmentedControl
      defaultValue="news"
      className="w-full"
      webProps={{ 'aria-label': 'Topic' }}
      nativeProps={{ accessibilityLabel: 'Topic' }}>
      <SegmentedControl.List>
        {topics.map((item) => (
          <SegmentedControl.Item
            key={item.value}
            value={item.value}
            textValue={item.label}
            className="grow px-2">
            <Icon name={item.icon} />
            <SegmentedControl.Label>{item.label}</SegmentedControl.Label>
          </SegmentedControl.Item>
        ))}
      </SegmentedControl.List>
    </SegmentedControl>
  );
}`,
  sizes: `import { Button, SegmentedControl } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const sizes = ['sm', 'md', 'lg'] as const;

export function Sizes() {
  return (
    <View className="gap-4">
      {sizes.map((size) => (
        <View key={size} className="flex-row items-center gap-3">
          <SegmentedControl
            defaultValue="Day"
            size={size}
            webProps={{ 'aria-label': \`Range, \${size}\` }}
            nativeProps={{ accessibilityLabel: \`Range, \${size}\` }}>
            <SegmentedControl.List>
              {['Day', 'Week'].map((name) => (
                <SegmentedControl.Item key={name} value={name} textValue={name}>
                  <SegmentedControl.Label>{name}</SegmentedControl.Label>
                </SegmentedControl.Item>
              ))}
            </SegmentedControl.List>
          </SegmentedControl>
          <Button size={size}>Apply</Button>
        </View>
      ))}
    </View>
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
        <SegmentedControl defaultValue="news" className="w-full"
          webProps={{ 'aria-label': 'Topic' }} nativeProps={{ accessibilityLabel: 'Topic' }}>
          <SegmentedControl.List>
            {([
              { value: 'news', label: 'News', icon: 'square-article' },
              { value: 'travel', label: 'Travel', icon: 'planet-earth' },
              { value: 'gaming', label: 'Gaming', icon: 'puzzle' },
            ] as const).map((item) => (
              <SegmentedControl.Item key={item.value} value={item.value} textValue={item.label} className="grow px-2">
                <Icon name={item.icon} />
                <SegmentedControl.Label>{item.label}</SegmentedControl.Label>
              </SegmentedControl.Item>
            ))}
          </SegmentedControl.List>
        </SegmentedControl>
      </PreviewSection>
      <PreviewSection title="Sizes" code={code.sizes}>
        <View className="gap-4">
          {sizes.map((size) => (
            <View key={size} className="flex-row items-center gap-3">
              <SegmentedControl defaultValue="Day" size={size}
                webProps={{ 'aria-label': `Range, ${size}` }} nativeProps={{ accessibilityLabel: `Range, ${size}` }}>
                <SegmentedControl.List>
                  {['Day', 'Week'].map((name) => (
                    <SegmentedControl.Item key={name} value={name} textValue={name}>
                      <SegmentedControl.Label>{name}</SegmentedControl.Label>
                    </SegmentedControl.Item>
                  ))}
                </SegmentedControl.List>
              </SegmentedControl>
              <Button size={size}>Apply</Button>
            </View>
          ))}
        </View>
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
