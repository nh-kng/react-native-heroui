/** Source for Description, FieldError, Input, InputGroup, InputOTP, Label, SearchField, TextArea, and TextField previews, keyed by upstream preview ID. */
export const fieldsCode: Partial<Record<string, string>> = {
  'description-basic': `import { Description, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Basic() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
      />
      <Description>We'll never share your email with anyone else.</Description>
    </TextField>
  );
}`,
  'description-custom-styles': `import { Description, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
        className="rounded-xl border border-purple-500"
      />
      <Description className="text-purple-600">
        We'll never share your email with anyone else.
      </Description>
    </TextField>
  );
}`,
  'field-error-basic': `import { FieldError, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Basic() {
  const [value, setValue] = useState('jr');
  const invalid = value.length > 0 && value.length < 3;

  return (
    <TextField isInvalid={invalid} className="w-full">
      <Label>Username</Label>
      <Input
        value={value}
        onChangeText={setValue}
        isInvalid={invalid}
        placeholder="Enter username"
      />
      {invalid && <FieldError>Username must be at least 3 characters</FieldError>}
    </TextField>
  );
}`,
  'field-error-custom-styles': `import { FieldError, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState('jr');
  const invalid = value.length > 0 && value.length < 3;

  return (
    <TextField isInvalid={invalid} className="w-full">
      <Label>Username</Label>
      <Input
        value={value}
        onChangeText={setValue}
        isInvalid={invalid}
        placeholder="Enter username"
        className="rounded-xl border border-purple-500"
      />
      {invalid && (
        <FieldError className="font-semibold">Username must be at least 3 characters</FieldError>
      )}
    </TextField>
  );
}`,
  'input-basic': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Basic() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Name</Label>
      <Input value={value} onChangeText={setValue} placeholder="Enter your name" />
    </TextField>
  );
}`,
  'input-on-surface': `import { Input, Label, Surface, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function OnSurface() {
  const [value, setValue] = useState('');

  return (
    <Surface className="rounded-xl p-6">
      <TextField className="w-full">
        <Label>Email</Label>
        <Input
          value={value}
          onChangeText={setValue}
          keyboardType="email-address"
          placeholder="Enter your email"
          variant="secondary"
        />
      </TextField>
    </Surface>
  );
}`,
  'input-full-width': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function FullWidth() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
      />
    </TextField>
  );
}`,
  'input-controlled': `import { Description, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Controlled() {
  const [value, setValue] = useState('');

  return (
    <>
      <TextField className="w-full">
        <Label>Email</Label>
        <Input
          value={value}
          onChangeText={setValue}
          keyboardType="email-address"
          placeholder="Enter your email"
        />
      </TextField>
      <Description>Value: {value || '(empty)'}</Description>
    </>
  );
}`,
  'input-custom-styles': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
        className="rounded-xl border border-purple-500"
      />
    </TextField>
  );
}`,
  'label-basic': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Basic() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Name</Label>
      <Input value={value} onChangeText={setValue} placeholder="Enter your name" />
    </TextField>
  );
}`,
  'label-custom-styles': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label className="text-purple-600">Name</Label>
      <Input
        value={value}
        onChangeText={setValue}
        placeholder="Enter your name"
        className="rounded-xl border border-purple-500"
      />
    </TextField>
  );
}`,
  'textarea-basic': `import { Label, TextArea, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Basic() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Quick project update</Label>
      <TextArea
        value={value}
        onChangeText={setValue}
        placeholder="Share a quick project update..."
        className="min-h-24"
      />
    </TextField>
  );
}`,
  'textarea-variants': `import { Label, TextArea, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function VariantTextArea({ variant }: { variant: 'primary' | 'secondary' }) {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Quick project update</Label>
      <TextArea
        value={value}
        onChangeText={setValue}
        placeholder="Share a quick project update..."
        className="min-h-24"
        webProps={{ variant }}
        nativeProps={{ variant }}
      />
    </TextField>
  );
}

export function Variants() {
  return (
    <>
      <VariantTextArea variant="primary" />
      <VariantTextArea variant="secondary" />
    </>
  );
}`,
  'textarea-on-surface': `import { Label, Surface, TextArea, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function OnSurface() {
  const [value, setValue] = useState('');

  return (
    <Surface className="rounded-xl p-6">
      <TextField className="w-full">
        <Label>Quick project update</Label>
        <TextArea
          value={value}
          onChangeText={setValue}
          placeholder="Share a quick project update..."
          className="min-h-24"
          webProps={{ variant: 'secondary' }}
          nativeProps={{ variant: 'secondary' }}
        />
      </TextField>
    </Surface>
  );
}`,
  'textarea-full-width': `import { Label, TextArea, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function FullWidth() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Quick project update</Label>
      <TextArea
        value={value}
        onChangeText={setValue}
        placeholder="Share a quick project update..."
        className="min-h-24"
      />
    </TextField>
  );
}`,
  'textarea-controlled': `import { Description, Label, TextArea, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Controlled() {
  const [value, setValue] = useState('');

  return (
    <>
      <TextField className="w-full">
        <Label>Quick project update</Label>
        <TextArea
          value={value}
          onChangeText={setValue}
          placeholder="Share a quick project update..."
          className="min-h-24"
        />
      </TextField>
      <Description>Value: {value || '(empty)'}</Description>
    </>
  );
}`,
  'textarea-rows': `import { Label, TextArea, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Rows() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Quick project update</Label>
      <TextArea
        value={value}
        onChangeText={setValue}
        placeholder="Share a quick project update..."
        className="min-h-24"
        webProps={{ rows: 5, style: { resize: 'vertical' } }}
        nativeProps={{ numberOfLines: 5 }}
      />
    </TextField>
  );
}`,
  'text-area-custom-styles': `import { Label, TextArea, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Quick project update</Label>
      <TextArea
        value={value}
        onChangeText={setValue}
        placeholder="Share a quick project update..."
        className="min-h-32 rounded-xl border border-purple-500"
      />
    </TextField>
  );
}`,
  'textfield-basic': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Basic() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
      />
    </TextField>
  );
}`,
  'textfield-on-surface': `import { Input, Label, Surface, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function OnSurface() {
  const [value, setValue] = useState('');

  return (
    <Surface className="rounded-xl p-6">
      <TextField className="w-full">
        <Label>Email</Label>
        <Input
          value={value}
          onChangeText={setValue}
          keyboardType="email-address"
          placeholder="Enter your email"
          variant="secondary"
        />
      </TextField>
    </Surface>
  );
}`,
  'textfield-with-description': `import { Description, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function WithDescription() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
      />
      <Description>We'll never share your email with anyone else.</Description>
    </TextField>
  );
}`,
  'textfield-required': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Required() {
  const [value, setValue] = useState('');

  return (
    <TextField isRequired className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
      />
    </TextField>
  );
}`,
  'textfield-disabled': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Disabled() {
  const [value, setValue] = useState('');

  return (
    <TextField isDisabled className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        isDisabled
        keyboardType="email-address"
        placeholder="Enter your email"
      />
    </TextField>
  );
}`,
  'textfield-full-width': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function FullWidth() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
      />
    </TextField>
  );
}`,
  'textfield-validation': `import {
  Button,
  Description,
  FieldError,
  Input,
  Label,
  TextField,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Validation() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && value.length < 3;

  return (
    <>
      <TextField isInvalid={invalid} className="w-full">
        <Label>Email</Label>
        <Input
          value={value}
          onChangeText={setValue}
          isInvalid={invalid}
          keyboardType="email-address"
          placeholder="Enter your email"
        />
        {invalid && <FieldError>Please enter at least three characters.</FieldError>}
      </TextField>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Validate</Button.Label>
      </Button>
      {submitted && !invalid && <Description>Looks good.</Description>}
    </>
  );
}`,
  'textfield-controlled': `import { Description, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Controlled() {
  const [value, setValue] = useState('');

  return (
    <>
      <TextField className="w-full">
        <Label>Email</Label>
        <Input
          value={value}
          onChangeText={setValue}
          keyboardType="email-address"
          placeholder="Enter your email"
        />
      </TextField>
      <Description>Value: {value || '(empty)'}</Description>
    </>
  );
}`,
  'textfield-with-error': `import {
  Button,
  Description,
  FieldError,
  Input,
  Label,
  TextField,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function WithError() {
  const [value, setValue] = useState('jr');
  const [submitted, setSubmitted] = useState(false);
  const invalid = value.length > 0 && value.length < 3;

  return (
    <>
      <TextField isInvalid={invalid} className="w-full">
        <Label>Username</Label>
        <Input
          value={value}
          onChangeText={setValue}
          isInvalid={invalid}
          placeholder="Enter username"
        />
        {invalid && <FieldError>Please enter at least three characters.</FieldError>}
      </TextField>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Validate</Button.Label>
      </Button>
      {submitted && !invalid && <Description>Looks good.</Description>}
    </>
  );
}`,
  'textfield-textarea': `import { Label, TextArea, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Textarea() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Quick project update</Label>
      <TextArea
        value={value}
        onChangeText={setValue}
        placeholder="Share a quick project update..."
        className="min-h-24"
      />
    </TextField>
  );
}`,
  'text-field-custom-styles': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState('');

  return (
    <TextField className="w-full">
      <Label>Email</Label>
      <Input
        value={value}
        onChangeText={setValue}
        keyboardType="email-address"
        placeholder="Enter your email"
        className="rounded-xl border border-purple-500"
      />
    </TextField>
  );
}`,
  'input-types': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';

export function Types() {
  return (
    <>
      <TextField>
        <Label>Email</Label>
        <Input keyboardType="email-address" placeholder="you@example.com" />
      </TextField>
      <TextField>
        <Label>Age</Label>
        <Input keyboardType="numeric" placeholder="30" webProps={{ min: 0 }} />
      </TextField>
      <TextField>
        <Label>Password</Label>
        <Input secureTextEntry placeholder="Enter your password" />
      </TextField>
      <TextField>
        <Label>Phone</Label>
        <Input keyboardType="phone-pad" placeholder="+1 (555) 000-0000" />
      </TextField>
      <TextField>
        <Label>Website</Label>
        <Input keyboardType="url" placeholder="https://example.com" />
      </TextField>
    </>
  );
}`,
  'textfield-input-types': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';

export function InputTypes() {
  return (
    <>
      <TextField>
        <Label>Email</Label>
        <Input keyboardType="email-address" placeholder="you@example.com" />
      </TextField>
      <TextField>
        <Label>Age</Label>
        <Input keyboardType="numeric" placeholder="30" webProps={{ min: 0 }} />
      </TextField>
      <TextField>
        <Label>Password</Label>
        <Input secureTextEntry placeholder="Enter your password" />
      </TextField>
      <TextField>
        <Label>Phone</Label>
        <Input keyboardType="phone-pad" placeholder="+1 (555) 000-0000" />
      </TextField>
      <TextField>
        <Label>Website</Label>
        <Input keyboardType="url" placeholder="https://example.com" />
      </TextField>
    </>
  );
}`,
  'input-variants': `import { Input, Label, TextField } from '@nh-kng/react-native-heroui';

export function Variants() {
  return (
    <>
      {(['primary', 'secondary'] as const).map((variant) => (
        <TextField key={variant}>
          <Label>{variant}</Label>
          <Input variant={variant} placeholder="Enter your email" />
        </TextField>
      ))}
    </>
  );
}`,
  'input-group-default': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

export function Default() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Prefix>
          <Text className="text-base text-foreground">$</Text>
        </InputGroup.Prefix>
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
        <InputGroup.Suffix>
          <Text className="text-base text-foreground">USD</Text>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-variants': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function VariantGroup({ variant }: { variant: 'primary' | 'secondary' }) {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup webProps={{ variant }} className="w-full">
        <InputGroup.Input
          value={value}
          onChangeText={setValue}
          placeholder="Enter a value"
          nativeProps={{ variant }}
        />
      </InputGroup>
    </TextField>
  );
}

export function Variants() {
  return (
    <>
      <VariantGroup variant="primary" />
      <VariantGroup variant="secondary" />
    </>
  );
}`,
  'input-group-on-surface': `import { InputGroup, Label, Surface, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function OnSurface() {
  const [value, setValue] = useState('');

  return (
    <Surface className="rounded-xl p-6">
      <TextField>
        <Label>Amount</Label>
        <InputGroup webProps={{ variant: 'secondary' }} className="w-full">
          <InputGroup.Input
            value={value}
            onChangeText={setValue}
            placeholder="Enter a value"
            nativeProps={{ variant: 'secondary' }}
          />
        </InputGroup>
      </TextField>
    </Surface>
  );
}`,
  'input-group-with-loading-suffix': `import { InputGroup, Label, Spinner, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function WithLoadingSuffix() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
        <InputGroup.Suffix>
          <Spinner size="sm" />
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-required': `import { Button, Description, InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Required() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <TextField isRequired>
        <Label>Amount</Label>
        <InputGroup className="w-full">
          <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
        </InputGroup>
      </TextField>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Submit</Button.Label>
      </Button>
      {submitted && (
        <Description>
          {value ? \`Submitted: \${value}\` : 'Please complete the required field.'}
        </Description>
      )}
    </>
  );
}`,
  'input-group-disabled': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Disabled() {
  const [value, setValue] = useState('');

  return (
    <TextField isDisabled>
      <Label>Amount</Label>
      <InputGroup isDisabled className="w-full">
        <InputGroup.Input
          value={value}
          onChangeText={setValue}
          placeholder="Enter a value"
          isDisabled
        />
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-full-width': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function FullWidth() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-with-text-prefix': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

export function WithTextPrefix() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Website</Label>
      <InputGroup className="w-full">
        <InputGroup.Prefix>
          <Text className="text-base text-foreground">https://</Text>
        </InputGroup.Prefix>
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-with-text-suffix': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

export function WithTextSuffix() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
        <InputGroup.Suffix>
          <Text className="text-base text-foreground">USD</Text>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-with-icon-prefix-and-text-suffix': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

export function WithIconPrefixAndTextSuffix() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Prefix>
          <Text className="text-base text-foreground">⌕</Text>
        </InputGroup.Prefix>
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
        <InputGroup.Suffix>
          <Text className="text-base text-foreground">USD</Text>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-with-copy-suffix': `import { Button, InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { setStringAsync } from 'expo-clipboard';
import { useEffect, useState } from 'react';
import Svg, { Path } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

const icons = {
  copy: 'M9 9h10v10H9zM15 9V5H5v10h4',
  check: 'M5 12l5 5 9-9',
  close: 'M6 6l12 12M18 6L6 18',
};

function Icon({ name }: { name: keyof typeof icons }) {
  const color = useCSSVariable('--color-foreground');
  return (
    <Svg viewBox="0 0 24 24" width={16} height={16} pointerEvents="none">
      <Path
        d={icons[name]}
        fill="none"
        stroke={typeof color === 'string' ? color : 'currentColor'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const copyLabels = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' } as const;
const copyIcons = { idle: 'copy', copied: 'check', failed: 'close' } as const;

export function WithCopySuffix() {
  const [value, setValue] = useState('heroui.com');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  const copy = async () => {
    try {
      setCopyState((await setStringAsync(value)) ? 'copied' : 'failed');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <TextField>
      <Label>Website</Label>
      <InputGroup className="w-full">
        <InputGroup.Input value={value} onChangeText={setValue} />
        <InputGroup.Suffix className="pe-0">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            webProps={{ 'aria-label': copyLabels[copyState] }}
            nativeProps={{ accessibilityLabel: copyLabels[copyState] }}
            onPress={copy}>
            <Icon name={copyIcons[copyState]} />
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-with-icon-prefix-and-copy-suffix': `import { Button, InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { setStringAsync } from 'expo-clipboard';
import { useEffect, useState } from 'react';
import Svg, { Path } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

const icons = {
  copy: 'M9 9h10v10H9zM15 9V5H5v10h4',
  check: 'M5 12l5 5 9-9',
  close: 'M6 6l12 12M18 6L6 18',
  globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18',
};

function Icon({
  name,
  tone = 'foreground',
}: {
  name: keyof typeof icons;
  tone?: 'foreground' | 'muted';
}) {
  const color = useCSSVariable(tone === 'muted' ? '--color-muted' : '--color-foreground');
  return (
    <Svg viewBox="0 0 24 24" width={16} height={16} pointerEvents="none">
      <Path
        d={icons[name]}
        fill="none"
        stroke={typeof color === 'string' ? color : 'currentColor'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const copyLabels = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' } as const;
const copyIcons = { idle: 'copy', copied: 'check', failed: 'close' } as const;

export function WithIconPrefixAndCopySuffix() {
  const [value, setValue] = useState('heroui.com');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  const copy = async () => {
    try {
      setCopyState((await setStringAsync(value)) ? 'copied' : 'failed');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <TextField>
      <Label>Website</Label>
      <InputGroup className="w-full">
        <InputGroup.Prefix>
          <Icon name="globe" tone="muted" />
        </InputGroup.Prefix>
        <InputGroup.Input value={value} onChangeText={setValue} />
        <InputGroup.Suffix className="pe-0">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            webProps={{ 'aria-label': copyLabels[copyState] }}
            nativeProps={{ accessibilityLabel: copyLabels[copyState] }}
            onPress={copy}>
            <Icon name={copyIcons[copyState]} />
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-password-with-toggle': `import { Button, InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function PasswordWithToggle() {
  const [value, setValue] = useState('');
  const [visible, setVisible] = useState(false);

  return (
    <TextField>
      <Label>Password</Label>
      <InputGroup className="w-full">
        <InputGroup.Input
          value={value}
          onChangeText={setValue}
          placeholder="Enter password"
          webProps={{ type: visible ? 'text' : 'password' }}
          nativeProps={{ secureTextEntry: !visible }}
        />
        <InputGroup.Suffix>
          <Button size="sm" variant="ghost" onPress={() => setVisible(!visible)}>
            <Button.Label>{visible ? 'Hide' : 'Show'}</Button.Label>
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-with-badge-suffix': `import { Chip, InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function WithBadgeSuffix() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
        <InputGroup.Suffix>
          <Chip size="sm">
            <Chip.Label>PRO</Chip.Label>
          </Chip>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-invalid': `import { FieldError, InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Invalid() {
  const [value, setValue] = useState('');
  const invalid = !value;

  return (
    <TextField isInvalid={invalid}>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Input
          value={value}
          onChangeText={setValue}
          placeholder="Enter a value"
          isInvalid={invalid}
        />
      </InputGroup>
      {invalid && <FieldError>Please enter an amount.</FieldError>}
    </TextField>
  );
}`,
  'input-group-with-prefix-icon': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

export function WithPrefixIcon() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Prefix>
          <Text className="text-base text-foreground">⌕</Text>
        </InputGroup.Prefix>
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-with-suffix-icon': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

export function WithSuffixIcon() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
        <InputGroup.Suffix>
          <Text className="text-base text-foreground">✓</Text>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-with-prefix-and-suffix': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

export function WithPrefixAndSuffix() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="w-full">
        <InputGroup.Prefix>
          <Text className="text-base text-foreground">$</Text>
        </InputGroup.Prefix>
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
        <InputGroup.Suffix>
          <Text className="text-base text-foreground">USD</Text>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}`,
  'input-group-custom-styles': `import { InputGroup, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState('');

  return (
    <TextField>
      <Label>Amount</Label>
      <InputGroup className="rounded-xl border border-purple-500">
        <InputGroup.Input value={value} onChangeText={setValue} placeholder="Enter a value" />
      </InputGroup>
    </TextField>
  );
}`,
  'input-otp-basic': `import { Description, InputOTP } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function Basic() {
  const statusId = useId();
  const [value, setValue] = useState('');

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={setValue}
        pattern="^[0-9]+$"
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}>
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
    </>
  );
}`,
  'input-otp-variants': `import { Description, InputOTP } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

function VariantOTP({ variant }: { variant: 'primary' | 'secondary' }) {
  const statusId = useId();
  const [value, setValue] = useState('');

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={setValue}
        pattern="^[0-9]+$"
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId, variant }}>
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} nativeProps={{ variant }} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
    </>
  );
}

export function Variants() {
  return (
    <>
      <VariantOTP variant="primary" />
      <VariantOTP variant="secondary" />
    </>
  );
}`,
  'input-otp-on-surface': `import { Description, InputOTP, Surface } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function OnSurface() {
  const statusId = useId();
  const [value, setValue] = useState('');

  return (
    <>
      <Surface className="rounded-xl p-5">
        <InputOTP
          maxLength={6}
          value={value}
          onChangeText={setValue}
          pattern="^[0-9]+$"
          webProps={{
            'aria-label': 'Verification code',
            'aria-describedby': statusId,
            variant: 'secondary',
          }}
          className="native:w-full">
          <InputOTP.Group className="native:flex-1">
            {Array.from({ length: 6 }, (_, index) => (
              <InputOTP.Slot
                key={index}
                index={index}
                nativeProps={{ variant: 'secondary' }}
                className="native:w-auto native:flex-1"
              />
            ))}
          </InputOTP.Group>
        </InputOTP>
      </Surface>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
    </>
  );
}`,
  'input-otp-disabled': `import { Description, InputOTP } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function Disabled() {
  const statusId = useId();
  const [value, setValue] = useState('');

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={setValue}
        pattern="^[0-9]+$"
        isDisabled
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}>
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
    </>
  );
}`,
  'input-otp-four-digits': `import { Description, InputOTP } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function FourDigits() {
  const statusId = useId();
  const [value, setValue] = useState('');

  return (
    <>
      <InputOTP
        maxLength={4}
        value={value}
        onChangeText={setValue}
        pattern="^[0-9]+$"
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}>
        <InputOTP.Group>
          {Array.from({ length: 4 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 4-digit code.</Description>
    </>
  );
}`,
  'input-otp-controlled': `import { Description, InputOTP } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function Controlled() {
  const statusId = useId();
  const [value, setValue] = useState('');

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={setValue}
        pattern="^[0-9]+$"
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}>
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
      <Description>Value: {value || '(empty)'}</Description>
    </>
  );
}`,
  'input-otp-on-complete': `import { Description, InputOTP } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function OnComplete() {
  const statusId = useId();
  const [value, setValue] = useState('');
  const [complete, setComplete] = useState('');

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={(next) => {
          setValue(next);
          setComplete('');
        }}
        onComplete={setComplete}
        pattern="^[0-9]+$"
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}>
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
      <Description>{complete ? \`Completed: \${complete}\` : 'Waiting for all digits…'}</Description>
    </>
  );
}`,
  'input-otp-form-example': `import { Button, Description, InputOTP, Typography } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function FormExample() {
  const statusId = useId();
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && value.length !== 6;

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={setValue}
        pattern="^[0-9]+$"
        isInvalid={invalid}
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}>
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Verify</Button.Label>
      </Button>
      <Typography.Paragraph>
        {submitted
          ? invalid
            ? 'Enter all 6 digits.'
            : 'Code submitted for this demo.'
          : 'Enter your code to continue.'}
      </Typography.Paragraph>
    </>
  );
}`,
  'input-otp-with-pattern': `import { Description, InputOTP } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function WithPattern() {
  const statusId = useId();
  const [value, setValue] = useState('');

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={setValue}
        pattern="^[a-zA-Z0-9]+$"
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}>
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter letters or digits.</Description>
    </>
  );
}`,
  'input-otp-with-validation': `import { Button, Description, InputOTP, Typography } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function WithValidation() {
  const statusId = useId();
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && value.length !== 6;

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={setValue}
        pattern="^[0-9]+$"
        isInvalid={invalid}
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}>
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Verify</Button.Label>
      </Button>
      <Typography.Paragraph>
        {submitted
          ? invalid
            ? 'Enter all 6 digits.'
            : 'Code submitted for this demo.'
          : 'Enter your code to continue.'}
      </Typography.Paragraph>
    </>
  );
}`,
  'input-otp-custom-styles': `import { Description, InputOTP } from '@nh-kng/react-native-heroui';
import { useId, useState } from 'react';

export function CustomStyles() {
  const statusId = useId();
  const [value, setValue] = useState('');

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChangeText={setValue}
        pattern="^[0-9]+$"
        webProps={{ 'aria-label': 'Verification code', 'aria-describedby': statusId }}
        className="gap-3">
        <InputOTP.Group>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTP.Slot key={index} index={index} className="rounded-xl border border-purple-500" />
          ))}
        </InputOTP.Group>
      </InputOTP>
      <Description webProps={{ id: statusId }}>Enter the 6-digit code.</Description>
    </>
  );
}`,
  'search-field-basic': `import { Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Basic() {
  const [value, setValue] = useState('');

  return (
    <SearchField value={value} onChangeText={setValue} className="w-full">
      <Label>Search</Label>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input placeholder="Search fruit…" />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}`,
  'search-field-variants': `import { Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function VariantSearch({ variant }: { variant: 'primary' | 'secondary' }) {
  const [value, setValue] = useState('');

  return (
    <SearchField value={value} onChangeText={setValue} className="w-full" webProps={{ variant }}>
      <Label>Search</Label>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input placeholder="Search fruit…" nativeProps={{ variant }} />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}

export function Variants() {
  return (
    <>
      <VariantSearch variant="primary" />
      <VariantSearch variant="secondary" />
    </>
  );
}`,
  'search-field-on-surface': `import { Label, SearchField, Surface } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function OnSurface() {
  const [value, setValue] = useState('');

  return (
    <Surface className="rounded-xl p-6">
      <SearchField
        value={value}
        onChangeText={setValue}
        className="w-full"
        webProps={{ variant: 'secondary' }}>
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search fruit…" nativeProps={{ variant: 'secondary' }} />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
    </Surface>
  );
}`,
  'search-field-with-description': `import { Description, Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function WithDescription() {
  const [value, setValue] = useState('');

  return (
    <SearchField value={value} onChangeText={setValue} className="w-full">
      <Label>Search</Label>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input placeholder="Search fruit…" />
        <SearchField.ClearButton />
      </SearchField.Group>
      <Description>Search for your favorite fruit.</Description>
    </SearchField>
  );
}`,
  'search-field-required': `import { Button, Description, FieldError, Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const fruit = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry'];

export function Required() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && !value;
  const results = fruit.filter((item) => item.toLowerCase().includes(value.toLowerCase()));

  return (
    <>
      <SearchField
        value={value}
        onChangeText={setValue}
        isInvalid={invalid}
        className="w-full"
        webProps={{ isRequired: true }}
        nativeProps={{ isRequired: true }}>
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search fruit…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        {invalid && <FieldError>Enter at least three characters.</FieldError>}
      </SearchField>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Search</Button.Label>
      </Button>
      {submitted && !invalid && <Description>Found {results.length} matching fruit.</Description>}
    </>
  );
}`,
  'search-field-disabled': `import { Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Disabled() {
  const [value, setValue] = useState('');

  return (
    <SearchField value={value} onChangeText={setValue} isDisabled className="w-full">
      <Label>Search</Label>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input placeholder="Search fruit…" />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}`,
  'search-field-full-width': `import { Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function FullWidth() {
  const [value, setValue] = useState('');

  return (
    <SearchField value={value} onChangeText={setValue} className="w-full">
      <Label>Search</Label>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input placeholder="Search fruit…" />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}`,
  'search-field-validation': `import { Button, Description, FieldError, Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const fruit = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry'];

export function Validation() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const invalid = (value.length > 0 && value.length < 3) || (submitted && !value);
  const results = fruit.filter((item) => item.toLowerCase().includes(value.toLowerCase()));

  return (
    <>
      <SearchField value={value} onChangeText={setValue} isInvalid={invalid} className="w-full">
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search fruit…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        {invalid && <FieldError>Enter at least three characters.</FieldError>}
      </SearchField>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Search</Button.Label>
      </Button>
      {submitted && !invalid && <Description>Found {results.length} matching fruit.</Description>}
    </>
  );
}`,
  'search-field-controlled': `import { Description, Label, SearchField, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const fruit = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry'];

export function Controlled() {
  const [value, setValue] = useState('');
  const results = fruit.filter((item) => item.toLowerCase().includes(value.toLowerCase()));

  return (
    <>
      <SearchField value={value} onChangeText={setValue} className="w-full">
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search fruit…" />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
      <Description>{value ? \`Results for “\${value}”\` : 'All fruit'}</Description>
      {results.length ? (
        results.map((item) => <Typography.Paragraph key={item}>{item}</Typography.Paragraph>)
      ) : (
        <Description>No matches. Clear the search to try again.</Description>
      )}
    </>
  );
}`,
  'search-field-form-example': `import {
  Button,
  Description,
  FieldError,
  Label,
  SearchField,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const fruit = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry'];

export function FormExample() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && !value;
  const results = fruit.filter((item) => item.toLowerCase().includes(value.toLowerCase()));

  return (
    <>
      <SearchField value={value} onChangeText={setValue} isInvalid={invalid} className="w-full">
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search fruit…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        {invalid && <FieldError>Enter at least three characters.</FieldError>}
      </SearchField>
      <Description>{value ? \`Results for “\${value}”\` : 'All fruit'}</Description>
      {results.length ? (
        results.map((item) => <Typography.Paragraph key={item}>{item}</Typography.Paragraph>)
      ) : (
        <Description>No matches. Clear the search to try again.</Description>
      )}
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Search</Button.Label>
      </Button>
      {submitted && !invalid && <Description>Found {results.length} matching fruit.</Description>}
    </>
  );
}`,
  'search-field-with-validation': `import { Button, Description, FieldError, Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const fruit = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry'];

export function WithValidation() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const invalid = (value.length > 0 && value.length < 3) || (submitted && !value);
  const results = fruit.filter((item) => item.toLowerCase().includes(value.toLowerCase()));

  return (
    <>
      <SearchField value={value} onChangeText={setValue} isInvalid={invalid} className="w-full">
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search fruit…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        {invalid && <FieldError>Enter at least three characters.</FieldError>}
      </SearchField>
      <Button onPress={() => setSubmitted(true)}>
        <Button.Label>Search</Button.Label>
      </Button>
      {submitted && !invalid && <Description>Found {results.length} matching fruit.</Description>}
    </>
  );
}`,
  'search-field-custom-icons': `import { Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

export function CustomIcons() {
  const [value, setValue] = useState('');

  return (
    <SearchField value={value} onChangeText={setValue} className="w-full">
      <Label>Search</Label>
      <SearchField.Group>
        <SearchField.SearchIcon>
          <Text className="text-base text-foreground">⌕</Text>
        </SearchField.SearchIcon>
        <SearchField.Input placeholder="Search fruit…" />
        <SearchField.ClearButton>
          <Text className="text-base text-foreground">×</Text>
        </SearchField.ClearButton>
      </SearchField.Group>
    </SearchField>
  );
}`,
  'search-field-custom-styles': `import { Label, SearchField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [value, setValue] = useState('');

  return (
    <SearchField value={value} onChangeText={setValue} className="w-full">
      <Label>Search</Label>
      <SearchField.Group className="overflow-hidden rounded-full border border-purple-500">
        <SearchField.SearchIcon />
        <SearchField.Input placeholder="Search fruit…" />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}`,
};
