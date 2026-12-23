/** Source for Button, Checkbox, CloseButton, RadioGroup, Slider, and Switch previews, keyed by upstream preview ID. */
export const actionsCode: Partial<Record<string, string>> = {
  'button-basic': `import { Button } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Basic() {
  const [count, setCount] = useState(0);

  return (
    <Button onPress={() => setCount(count + 1)}>
      <Button.Label>{count ? \`Pressed \${count} times\` : 'Click me'}</Button.Label>
    </Button>
  );
}`,
  'button-variants': `import { Button } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const variants = [
  'primary',
  'secondary',
  'tertiary',
  'outline',
  'ghost',
  'danger',
  'danger-soft',
] as const;

export function Variants() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          <Button.Label>{variant}</Button.Label>
        </Button>
      ))}
    </View>
  );
}`,
  'button-sizes': `import { Button } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Sizes() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Button key={size} size={size}>
          <Button.Label>{size}</Button.Label>
        </Button>
      ))}
    </View>
  );
}`,
  'button-with-icons': `import { Button } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function WithIcons() {
  return (
    <Button>
      <Text className="text-base text-accent-foreground">＋</Text>
      <Button.Label>Add item</Button.Label>
      <Text className="text-base text-accent-foreground">→</Text>
    </Button>
  );
}`,
  'button-icon-only': `import { Button, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function IconOnly() {
  const [count, setCount] = useState(0);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Button
          key={size}
          size={size}
          isIconOnly
          onPress={() => setCount(count + 1)}
          webProps={{ 'aria-label': 'Add item' }}
          nativeProps={{ accessibilityLabel: 'Add item' }}>
          <Text className="text-base text-accent-foreground">＋</Text>
        </Button>
      ))}
      <Typography.Paragraph>Items: {count}</Typography.Paragraph>
    </View>
  );
}`,
  'button-loading': `import { Button, Spinner } from '@nh-kng/react-native-heroui';

export function Loading() {
  return (
    <Button isLoading>
      <Spinner size="sm" className="text-accent-foreground" />
      <Button.Label>Uploading…</Button.Label>
    </Button>
  );
}`,
  'button-loading-state': `import { Button, Spinner } from '@nh-kng/react-native-heroui';
import { useEffect, useState } from 'react';
import { Text } from 'react-native';

export function LoadingState() {
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!pending) return;

    const timeout = setTimeout(() => setPending(false), 2000);
    return () => clearTimeout(timeout);
  }, [pending]);

  return (
    <Button isLoading={pending} onPress={() => setPending(true)}>
      {pending ? <Spinner size="sm" className="text-accent-foreground" /> : <Text className="text-base text-foreground">📎</Text>}
      <Button.Label>{pending ? 'Uploading…' : 'Upload file'}</Button.Label>
    </Button>
  );
}`,
  'button-full-width': `import { Button } from '@nh-kng/react-native-heroui';

export function FullWidth() {
  return (
    <Button fullWidth>
      <Button.Label>Click me</Button.Label>
    </Button>
  );
}`,
  'button-disabled': `import { Button } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Disabled() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Button isDisabled>
        <Button.Label>Disabled</Button.Label>
      </Button>
      <Button isDisabled variant="secondary">
        <Button.Label>Disabled</Button.Label>
      </Button>
    </View>
  );
}`,
  'button-social': `import { Button, Description } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function Social() {
  const [count, setCount] = useState(0);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {['Google', 'GitHub', 'Apple'].map((name) => (
        <Button key={name} variant="outline" onPress={() => setCount(count + 1)}>
          <Button.Label>Continue with {name}</Button.Label>
        </Button>
      ))}
      <Description>Demo presses: {count}. Authentication is not connected.</Description>
    </View>
  );
}`,
  'button-custom-variants': `import { Button } from '@nh-kng/react-native-heroui';

export function CustomVariants() {
  return (
    <Button className="rounded-full bg-success">
      <Button.Label>Click me</Button.Label>
    </Button>
  );
}`,
  'button-custom-styles': `import { Button } from '@nh-kng/react-native-heroui';

export function CustomStyles() {
  return (
    <Button className="rounded-full bg-purple-600">
      <Button.Label>Click me</Button.Label>
    </Button>
  );
}`,
  'checkbox-basic': `import { Checkbox, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function Basic() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          webProps={{ 'aria-label': 'Accept terms and conditions', id }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions' }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
    </>
  );
}`,
  'checkbox-variants': `import { Checkbox, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

function TermsCheckbox({ variant }: { variant: 'primary' | 'secondary' }) {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          webProps={{ 'aria-label': 'Accept terms and conditions', id, variant }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions', variant }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
    </>
  );
}

export function Variants() {
  return (
    <>
      <TermsCheckbox variant="primary" />
      <TermsCheckbox variant="secondary" />
    </>
  );
}`,
  'checkbox-full-rounded': `import { Checkbox, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function FullRounded() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          className="rounded-full [&_[data-slot=checkbox-control]]:rounded-full"
          webProps={{ 'aria-label': 'Accept terms and conditions', id }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions' }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
    </>
  );
}`,
  'checkbox-disabled': `import { Checkbox, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function Disabled() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          isDisabled
          webProps={{ 'aria-label': 'Accept terms and conditions', id }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions' }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label
          isDisabled
          webProps={{ htmlFor: id }}
          nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
    </>
  );
}`,
  'checkbox-external-label': `import { Checkbox, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function ExternalLabel() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          webProps={{ 'aria-label': 'Accept terms and conditions', id }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions' }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
    </>
  );
}`,
  'checkbox-with-description': `import { Checkbox, Description, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function WithDescription() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          webProps={{
            'aria-label': 'Accept terms and conditions',
            id,
            'aria-describedby': \`\${id}-description\`,
          }}
          nativeProps={{
            accessibilityLabel: 'Accept terms and conditions',
            accessibilityHint: 'You agree to our terms of service and privacy policy.',
          }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
      <Description webProps={{ id: \`\${id}-description\` }}>
        You agree to our terms of service and privacy policy.
      </Description>
    </>
  );
}`,
  'checkbox-default-selected': `import { Checkbox, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function DefaultSelected() {
  const id = useId();
  const [selected, setSelected] = useState(true);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          webProps={{ 'aria-label': 'Accept terms and conditions', id }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions' }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
    </>
  );
}`,
  'checkbox-invalid': `import { Checkbox, Label, Typography } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function Invalid() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          isInvalid
          webProps={{
            'aria-label': 'Accept terms and conditions',
            id,
            'aria-describedby': \`\${id}-error\`,
          }}
          nativeProps={{
            accessibilityLabel: 'Accept terms and conditions',
            accessibilityHint: 'You must accept the terms.',
          }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
      <Typography.Paragraph className="text-danger" webProps={{ id: \`\${id}-error\` }}>
        You must accept the terms.
      </Typography.Paragraph>
    </>
  );
}`,
  'checkbox-controlled': `import { Checkbox, Description, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function Controlled() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          webProps={{ 'aria-label': 'Accept terms and conditions', id }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions' }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
      <Description>Selected: {selected ? 'true' : 'false'}</Description>
    </>
  );
}`,
  'checkbox-form': `import { Button, Checkbox, Label, Typography } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function Form() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && !selected;

  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          isInvalid={invalid}
          webProps={{
            'aria-label': 'Accept terms and conditions',
            id,
            'aria-describedby': invalid ? \`\${id}-error\` : undefined,
          }}
          nativeProps={{
            accessibilityLabel: 'Accept terms and conditions',
            accessibilityHint: invalid ? 'You must accept the terms.' : undefined,
          }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Submit</Button.Label>
      </Button>
      <Typography.Paragraph>
        {submitted
          ? selected
            ? 'Terms accepted.'
            : 'Please accept the terms to continue.'
          : 'Accept the terms before submitting.'}
      </Typography.Paragraph>
      {invalid && (
        <Typography.Paragraph className="text-danger" webProps={{ id: \`\${id}-error\` }}>
          You must accept the terms.
        </Typography.Paragraph>
      )}
    </>
  );
}`,
  'checkbox-custom-indicator': `import { Checkbox, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export function CustomIndicator() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          webProps={{ 'aria-label': 'Accept terms and conditions', id }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions' }}>
          <Checkbox.Indicator>
            {selected ? (
              <Svg viewBox="0 0 24 24" width={16} height={16}>
                <Path
                  fill="currentColor"
                  d="M12 21C9 19 2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-7 11-10 13Z"
                />
              </Svg>
            ) : undefined}
          </Checkbox.Indicator>
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
    </>
  );
}`,
  'checkbox-custom-styles': `import { Checkbox, Label } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function CustomStyles() {
  const id = useId();
  const [selected, setSelected] = useState(false);
  return (
    <>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <Checkbox
          isSelected={selected}
          onSelectedChange={setSelected}
          className="border border-purple-500"
          webProps={{ 'aria-label': 'Accept terms and conditions', id }}
          nativeProps={{ accessibilityLabel: 'Accept terms and conditions' }}>
          <Checkbox.Indicator />
        </Checkbox>
        <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
          Accept terms and conditions
        </Label>
      </View>
    </>
  );
}`,
  'close-button-default': `import { CloseButton } from '@nh-kng/react-native-heroui';

export function Default() {
  return (
    <CloseButton
      webProps={{ 'aria-label': 'Close' }}
      nativeProps={{ accessibilityLabel: 'Close' }}
    />
  );
}`,
  'close-button-interactive': `import { CloseButton, Description } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function Interactive() {
  const [count, setCount] = useState(0);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <CloseButton
        onPress={() => setCount((current) => current + 1)}
        webProps={{ 'aria-label': 'Close' }}
        nativeProps={{ accessibilityLabel: 'Close' }}
      />
      <Description>Pressed {count} times</Description>
    </View>
  );
}`,
  'close-button-with-custom-icon': `import { CloseButton } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function WithCustomIcon() {
  return (
    <CloseButton webProps={{ 'aria-label': 'Close' }} nativeProps={{ accessibilityLabel: 'Close' }}>
      <Text className="text-base text-foreground">×</Text>
    </CloseButton>
  );
}`,
  'close-button-custom-styles': `import { CloseButton } from '@nh-kng/react-native-heroui';

export function CustomStyles() {
  return (
    <CloseButton
      className="rounded-full bg-danger/10"
      webProps={{ 'aria-label': 'Close' }}
      nativeProps={{ accessibilityLabel: 'Close' }}
    />
  );
}`,
  'radio-group-basic': `import { RadioGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

export function Basic() {
  const [value, setValue] = useState('standard');

  return (
    <RadioGroup
      value={value}
      onValueChange={setValue}
      webProps={{ 'aria-label': 'Delivery method' }}
      nativeProps={{ accessibilityLabel: 'Delivery method' }}>
      {options.map(([key, label]) => (
        <RadioGroup.Item key={key} value={key}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup>
  );
}`,
  'radio-group-horizontal': `import { RadioGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

export function Horizontal() {
  const [value, setValue] = useState('standard');

  return (
    <RadioGroup
      value={value}
      onValueChange={setValue}
      className="flex-row flex-wrap gap-4"
      webProps={{ 'aria-label': 'Delivery method', orientation: 'horizontal' }}
      nativeProps={{ accessibilityLabel: 'Delivery method' }}>
      {options.map(([key, label]) => (
        <RadioGroup.Item key={key} value={key}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup>
  );
}`,
  'radio-group-variants': `import { RadioGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

function DeliveryGroup({ variant }: { variant: 'primary' | 'secondary' }) {
  const [value, setValue] = useState('standard');

  return (
    <RadioGroup
      value={value}
      onValueChange={setValue}
      webProps={{ 'aria-label': 'Delivery method', variant }}
      nativeProps={{ accessibilityLabel: 'Delivery method' }}>
      {options.map(([key, label]) => (
        <RadioGroup.Item key={key} value={key} nativeProps={{ variant }}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup>
  );
}

export function Variants() {
  return (
    <>
      <DeliveryGroup variant="primary" />
      <DeliveryGroup variant="secondary" />
    </>
  );
}`,
  'radio-group-on-surface': `import { RadioGroup, Surface } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

export function OnSurface() {
  const [value, setValue] = useState('standard');

  return (
    <Surface className="rounded-xl p-5">
      <RadioGroup
        value={value}
        onValueChange={setValue}
        webProps={{ 'aria-label': 'Delivery method', variant: 'secondary' }}
        nativeProps={{ accessibilityLabel: 'Delivery method' }}>
        {options.map(([key, label]) => (
          <RadioGroup.Item key={key} value={key} nativeProps={{ variant: 'secondary' }}>
            {label}
          </RadioGroup.Item>
        ))}
      </RadioGroup>
    </Surface>
  );
}`,
  'radio-group-disabled': `import { RadioGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

export function Disabled() {
  const [value, setValue] = useState('standard');

  return (
    <RadioGroup
      value={value}
      onValueChange={setValue}
      isDisabled
      webProps={{ 'aria-label': 'Delivery method' }}
      nativeProps={{ accessibilityLabel: 'Delivery method' }}>
      {options.map(([key, label]) => (
        <RadioGroup.Item key={key} value={key}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup>
  );
}`,
  'radio-group-controlled': `import { Description, RadioGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

export function Controlled() {
  const [value, setValue] = useState('standard');

  return (
    <>
      <RadioGroup
        value={value}
        onValueChange={setValue}
        webProps={{ 'aria-label': 'Delivery method' }}
        nativeProps={{ accessibilityLabel: 'Delivery method' }}>
        {options.map(([key, label]) => (
          <RadioGroup.Item key={key} value={key}>
            {label}
          </RadioGroup.Item>
        ))}
      </RadioGroup>
      <Description>Selected: {value}</Description>
    </>
  );
}`,
  'radio-group-uncontrolled': `import { RadioGroup } from '@nh-kng/react-native-heroui';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

export function Uncontrolled() {
  return (
    <RadioGroup
      defaultValue="standard"
      webProps={{ 'aria-label': 'Delivery method' }}
      nativeProps={{ accessibilityLabel: 'Delivery method' }}>
      {options.map(([key, label]) => (
        <RadioGroup.Item key={key} value={key}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup>
  );
}`,
  'radio-group-validation': `import { Button, FieldError, RadioGroup, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

export function Validation() {
  const [value, setValue] = useState('standard');
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && value === 'standard';

  return (
    <>
      <RadioGroup
        value={value}
        onValueChange={setValue}
        isInvalid={invalid}
        webProps={{ 'aria-label': 'Delivery method' }}
        nativeProps={{ accessibilityLabel: 'Delivery method' }}>
        {options.map(([key, label]) => (
          <RadioGroup.Item key={key} value={key}>
            {label}
          </RadioGroup.Item>
        ))}
        {invalid && <FieldError>Choose an express or overnight delivery method.</FieldError>}
      </RadioGroup>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Confirm express delivery</Button.Label>
      </Button>
      {submitted && (
        <Typography.Paragraph>
          {value === 'standard'
            ? 'Choose an express or overnight delivery method.'
            : \`Delivery confirmed: \${value}\`}
        </Typography.Paragraph>
      )}
    </>
  );
}`,
  'radio-group-delivery-and-payment': `import { RadioGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard delivery — Free'],
  ['express', 'Express delivery — $9.99'],
  ['overnight', 'Overnight — $19.99'],
];

export function DeliveryAndPayment() {
  const [value, setValue] = useState('standard');

  return (
    <RadioGroup
      value={value}
      onValueChange={setValue}
      webProps={{ 'aria-label': 'Delivery method' }}
      nativeProps={{ accessibilityLabel: 'Delivery method' }}>
      {options.map(([key, label]) => (
        <RadioGroup.Item key={key} value={key}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup>
  );
}`,
  'radio-group-custom-styles': `import { RadioGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  ['standard', 'Standard'],
  ['express', 'Express'],
  ['overnight', 'Overnight'],
];

export function CustomStyles() {
  const [value, setValue] = useState('standard');

  return (
    <RadioGroup
      value={value}
      onValueChange={setValue}
      className="rounded-xl border border-purple-500 p-4"
      webProps={{ 'aria-label': 'Delivery method' }}
      nativeProps={{ accessibilityLabel: 'Delivery method' }}>
      {options.map(([key, label]) => (
        <RadioGroup.Item key={key} value={key}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup>
  );
}`,
  'slider-default': `import { Label, Slider } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Default() {
  const [value, setValue] = useState<number | number[]>(30);

  return (
    <>
      <Slider value={value} onChange={setValue} webProps={{ 'aria-label': 'Volume' }}>
        <Label>Volume</Label>
        <Slider.Output>{String(value)}</Slider.Output>
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb index={0} nativeProps={{ accessibilityLabel: 'Volume' }} />
        </Slider.Track>
      </Slider>
    </>
  );
}`,
  'slider-disabled': `import { Label, Slider } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Disabled() {
  const [value, setValue] = useState<number | number[]>(30);

  return (
    <>
      <Slider value={value} onChange={setValue} isDisabled webProps={{ 'aria-label': 'Volume' }}>
        <Label>Volume</Label>
        <Slider.Output>{String(value)}</Slider.Output>
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb index={0} nativeProps={{ accessibilityLabel: 'Volume' }} />
        </Slider.Track>
      </Slider>
    </>
  );
}`,
  'slider-vertical': `import { Label, Slider } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Vertical() {
  const [value, setValue] = useState<number | number[]>(30);

  return (
    <>
      <Slider
        value={value}
        onChange={setValue}
        orientation="vertical"
        className="h-48"
        webProps={{ 'aria-label': 'Volume' }}>
        <Label className="web:justify-self-center">Volume</Label>
        <Slider.Output>{String(value)}</Slider.Output>
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb index={0} nativeProps={{ accessibilityLabel: 'Volume' }} />
        </Slider.Track>
      </Slider>
    </>
  );
}`,
  'slider-range': `import { Label, Slider } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Range() {
  const [value, setValue] = useState<number | number[]>([25, 75]);

  return (
    <>
      <Slider value={value} onChange={setValue} webProps={{ 'aria-label': 'Price range' }}>
        <Label>Price range</Label>
        <Slider.Output>{String(value)}</Slider.Output>
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb index={0} nativeProps={{ accessibilityLabel: 'Minimum price' }} />
          <Slider.Thumb index={1} nativeProps={{ accessibilityLabel: 'Maximum price' }} />
        </Slider.Track>
      </Slider>
    </>
  );
}`,
  'slider-controlled': `import { Description, Label, Slider } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Controlled() {
  const [value, setValue] = useState<number | number[]>(25);

  return (
    <>
      <Slider
        value={value}
        onChange={setValue}
        className="w-full max-w-xs"
        webProps={{ 'aria-label': 'Volume' }}>
        <Label>Volume</Label>
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb index={0} nativeProps={{ accessibilityLabel: 'Volume' }} />
        </Slider.Track>
      </Slider>
      <Description>Current value: {String(value)}</Description>
    </>
  );
}`,
  'slider-custom-value-formatting': `import { Label, Slider } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const formatOptions: Intl.NumberFormatOptions = { currency: 'USD', style: 'currency' };

export function CustomValueFormatting() {
  const [value, setValue] = useState<number | number[]>(60);

  return (
    <>
      <Slider
        value={value}
        onChange={setValue}
        className="w-full max-w-xs"
        webProps={{ 'aria-label': 'Price', formatOptions }}
        nativeProps={{ formatOptions }}>
        <Label>Price</Label>
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb index={0} nativeProps={{ accessibilityLabel: 'Price' }} />
        </Slider.Track>
      </Slider>
    </>
  );
}`,
  'slider-custom-output': `import { Label, Slider, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomOutput() {
  const [value, setValue] = useState<number | number[]>([25, 75]);

  return (
    <>
      <Slider
        value={value}
        onChange={setValue}
        className="w-full max-w-xs"
        webProps={{ 'aria-label': 'Range' }}>
        <Label>Range</Label>
        <Slider.Output>
          <Typography>{Array.isArray(value) ? value.join(' – ') : String(value)}</Typography>
        </Slider.Output>
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb index={0} nativeProps={{ accessibilityLabel: 'Minimum value' }} />
          <Slider.Thumb index={1} nativeProps={{ accessibilityLabel: 'Maximum value' }} />
        </Slider.Track>
      </Slider>
    </>
  );
}`,
  'slider-custom-styles': `import { Label, Slider } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState<number | number[]>(30);

  return (
    <>
      <Slider
        value={value}
        onChange={setValue}
        className="w-full max-w-72"
        webProps={{ 'aria-label': 'Volume' }}>
        <Label>Volume</Label>
        <Slider.Output>{String(value)}</Slider.Output>
        <Slider.Track className="web:border-s-purple-500">
          <Slider.Fill className="bg-purple-500" />
          <Slider.Thumb index={0} nativeProps={{ accessibilityLabel: 'Volume' }} />
        </Slider.Track>
      </Slider>
    </>
  );
}`,
  'switch-basic': `import { Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function Basic() {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': 'Airplane mode', id }}
        nativeProps={{ accessibilityLabel: 'Airplane mode' }}>
        <Switch.Thumb />
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        Airplane mode
      </Label>
    </View>
  );
}`,
  'switch-with-icons': `import { Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { Text, View } from 'react-native';

export function WithIcons() {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': 'Airplane mode', id }}
        nativeProps={{ accessibilityLabel: 'Airplane mode' }}>
        <Switch.Thumb>
          <Text className="text-base text-foreground">{selected ? '☀' : '☾'}</Text>
        </Switch.Thumb>
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        Airplane mode
      </Label>
    </View>
  );
}`,
  'switch-disabled': `import { Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function Disabled() {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        isDisabled
        webProps={{ 'aria-label': 'Airplane mode', id }}
        nativeProps={{ accessibilityLabel: 'Airplane mode' }}>
        <Switch.Thumb />
      </Switch>
      <Label
        isDisabled
        webProps={{ htmlFor: id }}
        nativeProps={{ onPress: () => setSelected(!selected) }}>
        Airplane mode
      </Label>
    </View>
  );
}`,
  'switch-without-label': `import { Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function WithoutLabel() {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': 'Airplane mode', id }}
        nativeProps={{ accessibilityLabel: 'Airplane mode' }}>
        <Switch.Thumb />
      </Switch>
    </View>
  );
}`,
  'switch-with-description': `import { Description, Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function WithDescription() {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': 'Airplane mode', id, 'aria-describedby': \`\${id}-description\` }}
        nativeProps={{
          accessibilityLabel: 'Airplane mode',
          accessibilityHint: 'Disable wireless connections while flying.',
        }}>
        <Switch.Thumb />
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        Airplane mode
      </Label>
      <Description webProps={{ id: \`\${id}-description\` }}>
        Disable wireless connections while flying.
      </Description>
    </View>
  );
}`,
  'switch-default-selected': `import { Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function DefaultSelected() {
  const id = useId();
  const [selected, setSelected] = useState(true);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': 'Airplane mode', id }}
        nativeProps={{ accessibilityLabel: 'Airplane mode' }}>
        <Switch.Thumb />
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        Airplane mode
      </Label>
    </View>
  );
}`,
  'switch-controlled': `import { Description, Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function Controlled() {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': 'Airplane mode', id }}
        nativeProps={{ accessibilityLabel: 'Airplane mode' }}>
        <Switch.Thumb />
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        Airplane mode
      </Label>
      <Description>{selected ? 'On' : 'Off'}</Description>
    </View>
  );
}`,
  'switch-label-position': `import { Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function LabelPosition() {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        Airplane mode
      </Label>
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': 'Airplane mode', id }}
        nativeProps={{ accessibilityLabel: 'Airplane mode' }}>
        <Switch.Thumb />
      </Switch>
    </View>
  );
}`,
  'switch-custom-styles': `import { Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

export function CustomStyles() {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        className="bg-purple-100"
        webProps={{ 'aria-label': 'Airplane mode', id }}
        nativeProps={{ accessibilityLabel: 'Airplane mode' }}>
        <Switch.Thumb />
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        Airplane mode
      </Label>
    </View>
  );
}`,
  'switch-group': `import { Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

function NotificationSwitch({ label }: { label: string }) {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': label, id }}
        nativeProps={{ accessibilityLabel: label }}>
        <Switch.Thumb />
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        {label}
      </Label>
    </View>
  );
}

export function Group() {
  return (
    <View className="items-start gap-4 self-center">
      <NotificationSwitch label="Email notifications" />
      <NotificationSwitch label="Push notifications" />
      <NotificationSwitch label="SMS notifications" />
    </View>
  );
}`,
  'switch-group-horizontal': `import { Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

function NotificationSwitch({ label }: { label: string }) {
  const id = useId();
  const [selected, setSelected] = useState(false);

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={setSelected}
        webProps={{ 'aria-label': label, id }}
        nativeProps={{ accessibilityLabel: label }}>
        <Switch.Thumb />
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => setSelected(!selected) }}>
        {label}
      </Label>
    </View>
  );
}

export function GroupHorizontal() {
  return (
    <View className="flex-row flex-wrap gap-4">
      <NotificationSwitch label="Email notifications" />
      <NotificationSwitch label="Push notifications" />
      <NotificationSwitch label="SMS notifications" />
    </View>
  );
}`,
  'switch-form': `import { Button, Description, Label, Switch } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';
import { View } from 'react-native';

function PreferenceSwitch({
  label,
  selected,
  onChange,
}: {
  label: string;
  selected: boolean;
  onChange: (selected: boolean) => void;
}) {
  const id = useId();

  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Switch
        isSelected={selected}
        onSelectedChange={onChange}
        webProps={{ 'aria-label': label, id }}
        nativeProps={{ accessibilityLabel: label }}>
        <Switch.Thumb />
      </Switch>
      <Label webProps={{ htmlFor: id }} nativeProps={{ onPress: () => onChange(!selected) }}>
        {label}
      </Label>
    </View>
  );
}

export function Form() {
  const [preferences, setPreferences] = useState<Record<string, boolean>>({
    'Enable notifications': false,
    'Subscribe to newsletter': true,
    'Receive marketing updates': false,
  });
  const [saved, setSaved] = useState<Record<string, boolean>>();

  return (
    <>
      <View className="items-start gap-4">
        {Object.entries(preferences).map(([label, selected]) => (
          <PreferenceSwitch
            key={label}
            label={label}
            selected={selected}
            onChange={(next) => setPreferences((current) => ({ ...current, [label]: next }))}
          />
        ))}
      </View>
      <Button onPress={() => setSaved({ ...preferences })}>
        <Button.Label>Save preferences</Button.Label>
      </Button>
      {saved && (
        <Description>
          Saved:{' '}
          {Object.entries(saved)
            .map(([label, enabled]) => \`\${label}: \${enabled ? 'on' : 'off'}\`)
            .join('; ')}
        </Description>
      )}
    </>
  );
}`,
};
