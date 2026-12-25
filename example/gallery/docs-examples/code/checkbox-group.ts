/** Source for previews in checkbox-group.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const checkboxGroupCode: Partial<Record<string, string>> = {
  'checkbox-group-basic': `import { CheckboxGroup, Description, Label } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const interestOptions = [
  { value: 'coding', label: 'Coding', description: 'Love building software' },
  { value: 'design', label: 'Design', description: 'Enjoy creating beautiful interfaces' },
  { value: 'writing', label: 'Writing', description: 'Passionate about content creation' },
];

export function CheckboxGroupBasic() {
  return (
    <CheckboxGroup>
      <Label>Select your interests</Label>
      <Description>Choose all that apply</Description>
      {interestOptions.map((option) => (
        <CheckboxGroup.Item key={option.value} value={option.value}>
          <View className="gap-0.5">
            <Text className="text-sm font-medium text-foreground">{option.label}</Text>
            <Description>{option.description}</Description>
          </View>
        </CheckboxGroup.Item>
      ))}
    </CheckboxGroup>
  );
}`,
  'checkbox-group-on-surface': `import { CheckboxGroup, Description, Label, Surface } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const surfaceInterests = [
  { value: 'coding', label: 'Coding', description: 'Love building software' },
  { value: 'design', label: 'Design', description: 'Enjoy creating beautiful interfaces' },
  { value: 'writing', label: 'Writing', description: 'Passionate about content creation' },
];

export function CheckboxGroupOnSurface() {
  return (
    <Surface className="w-full rounded-3xl p-6">
      <CheckboxGroup variant="secondary">
        <Label>Select your interests</Label>
        <Description>Choose all that apply</Description>
        {surfaceInterests.map((option) => (
          <CheckboxGroup.Item key={option.value} value={option.value}>
            <View className="gap-0.5">
              <Text className="text-sm font-medium text-foreground">{option.label}</Text>
              <Description>{option.description}</Description>
            </View>
          </CheckboxGroup.Item>
        ))}
      </CheckboxGroup>
    </Surface>
  );
}`,
  'checkbox-group-disabled': `import { CheckboxGroup, Description, Label } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function CheckboxGroupDisabled() {
  return (
    <CheckboxGroup isDisabled>
      <Label>Features</Label>
      <Description>Feature selection is temporarily disabled</Description>
      {['feature1', 'feature2'].map((value, index) => (
        <CheckboxGroup.Item key={value} value={value}>
          <View className="gap-0.5">
            <Text className="text-sm font-medium text-foreground">{\`Feature \${index + 1}\`}</Text>
            <Description>This feature is coming soon</Description>
          </View>
        </CheckboxGroup.Item>
      ))}
    </CheckboxGroup>
  );
}`,
  'checkbox-group-indeterminate': `import { Checkbox, CheckboxGroup, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const allSkills = ['coding', 'design', 'writing'];

export function CheckboxGroupIndeterminate() {
  const [selected, setSelected] = useState(['coding']);
  return (
    <View className="gap-2">
      <View className="flex-row items-center gap-3">
        <Checkbox
          isSelected={selected.length === allSkills.length}
          onSelectedChange={(isSelected) => setSelected(isSelected ? allSkills : [])}
          webProps={{
            'aria-label': 'Select all',
            isIndeterminate: selected.length > 0 && selected.length < allSkills.length,
          }}
          nativeProps={{ accessibilityLabel: 'Select all' }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label>Select all</Label>
      </View>
      <View className="ms-6">
        <CheckboxGroup value={selected} onValueChange={setSelected} accessibilityLabel="Skills">
          <CheckboxGroup.Item value="coding">Coding</CheckboxGroup.Item>
          <CheckboxGroup.Item value="design">Design</CheckboxGroup.Item>
          <CheckboxGroup.Item value="writing">Writing</CheckboxGroup.Item>
        </CheckboxGroup>
      </View>
    </View>
  );
}`,
  'checkbox-group-controlled': `import { CheckboxGroup, Label, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CheckboxGroupControlled() {
  const [selected, setSelected] = useState(['coding', 'design']);
  return (
    <CheckboxGroup className="min-w-[320px]" value={selected} onValueChange={setSelected}>
      <Label>Your skills</Label>
      <CheckboxGroup.Item value="coding">Coding</CheckboxGroup.Item>
      <CheckboxGroup.Item value="design">Design</CheckboxGroup.Item>
      <CheckboxGroup.Item value="writing">Writing</CheckboxGroup.Item>
      <Typography.Paragraph type="body-sm" color="muted" className="my-4">
        {\`Selected: \${selected.join(', ') || 'None'}\`}
      </Typography.Paragraph>
    </CheckboxGroup>
  );
}`,
  'checkbox-group-validation': `import {
  Button,
  CheckboxGroup,
  FieldError,
  Form,
  Label,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CheckboxGroupValidation() {
  const [preferences, setPreferences] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const isInvalid = touched && preferences.length === 0;
  return (
    <Form
      accessibilityLabel="Preferences"
      className="flex flex-col gap-4 px-4"
      onSubmit={() => {
        setTouched(true);
        setSubmitted(preferences.length ? preferences.join(', ') : null);
      }}>
      <CheckboxGroup
        isRequired
        isInvalid={isInvalid}
        value={preferences}
        onValueChange={(value) => {
          setPreferences(value);
          setSubmitted(null);
        }}>
        <Label>Preferences</Label>
        <CheckboxGroup.Item value="email">Email notifications</CheckboxGroup.Item>
        <CheckboxGroup.Item value="sms">SMS notifications</CheckboxGroup.Item>
        <CheckboxGroup.Item value="push">Push notifications</CheckboxGroup.Item>
        {isInvalid && <FieldError>Please select at least one notification method.</FieldError>}
      </CheckboxGroup>
      <Form.Submit>
        <Button>Submit</Button>
      </Form.Submit>
      {submitted && (
        <Typography.Paragraph type="body-sm" color="muted">
          {\`Selected preferences: \${submitted}\`}
        </Typography.Paragraph>
      )}
    </Form>
  );
}`,
  'checkbox-group-features-and-addons': `import { CheckboxGroup, Description, Icon, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const addOns = [
  {
    description: 'Receive updates via email',
    icon: 'envelope',
    title: 'Email Notifications',
    value: 'email',
  },
  { description: 'Get instant SMS notifications', icon: 'comment', title: 'SMS Alerts', value: 'sms' },
  {
    description: 'Browser and mobile push alerts',
    icon: 'bell',
    title: 'Push Notifications',
    value: 'push',
  },
] as const;

export function CheckboxGroupFeaturesAndAddons() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <View className="w-full items-center gap-10 px-4 py-8">
      <View className="w-full min-w-[320px] gap-4">
        <CheckboxGroup variant="secondary" value={selected} onValueChange={setSelected}>
          <Label>Notification preferences</Label>
          <Description>Choose how you want to receive updates</Description>
          <View className="gap-2">
            {addOns.map((addon) => (
              <CheckboxGroup.Item
                key={addon.value}
                value={addon.value}
                className={\`w-full rounded-3xl px-5 py-4 \${
                  selected.includes(addon.value) ? 'bg-accent/10' : 'bg-surface'
                }\`}>
                <View className="flex-1 flex-row items-start gap-4">
                  <Icon name={addon.icon} size="lg" className="text-accent" />
                  <View className="flex-1 gap-1">
                    <Text className="text-sm font-medium text-foreground">{addon.title}</Text>
                    <Description>{addon.description}</Description>
                  </View>
                </View>
              </CheckboxGroup.Item>
            ))}
          </View>
        </CheckboxGroup>
      </View>
    </View>
  );
}`,
};
