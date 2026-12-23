/** Source for previews in combo-box.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const comboBoxCode: Partial<Record<string, string>> = {
  'combo-box-default': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxDefault() {
  return (
    <ComboBox className="w-[256px]" items={animals}>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content />
    </ComboBox>
  );
}`,
  'combo-box-full-width': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxFullWidth() {
  return (
    <View className="w-[400px] max-w-full gap-4">
      <ComboBox fullWidth items={animals.slice(0, 3)}>
        <Label>Favorite Animal</Label>
        <ComboBox.InputGroup>
          <ComboBox.Input placeholder="Search animals..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Content />
      </ComboBox>
    </View>
  );
}`,
  'combo-box-with-description': `import { ComboBox, Description, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxWithDescription() {
  return (
    <ComboBox className="w-[256px]" items={animals}>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content />
      <Description>Search and select your favorite animal</Description>
    </ComboBox>
  );
}`,
  'combo-box-required': `import { Button, ComboBox, FieldError, Form, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxRequired() {
  const [value, setValue] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  return (
    <Form
      accessibilityLabel="Favorite animal"
      className="flex flex-col w-[256px] gap-4"
      onSubmit={() => {
        setSubmitted(true);
        setMessage(value ? 'Form submitted successfully!' : null);
      }}>
      <ComboBox
        isRequired
        className="w-full"
        isInvalid={submitted && !value}
        items={animals}
        value={value}
        onValueChange={setValue}
        webProps={{ name: 'animal' }}>
        <Label>Favorite Animal</Label>
        <ComboBox.InputGroup>
          <ComboBox.Input placeholder="Search animals..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Content />
        <FieldError>Please select an animal</FieldError>
      </ComboBox>
      <Form.Submit>
        <Button>Submit</Button>
      </Form.Submit>
      {message !== null && <Text className="text-sm text-muted">{message}</Text>}
    </Form>
  );
}`,
  'combo-box-disabled': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxDisabled() {
  return (
    <ComboBox isDisabled className="w-[256px]" defaultValue="cat" items={animals}>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content />
    </ComboBox>
  );
}`,
  'combo-box-with-disabled-options': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

const pets = [
  { value: 'dog', label: 'Dog' },
  { value: 'cat', label: 'Cat', isDisabled: true },
  { value: 'bird', label: 'Bird' },
  { value: 'kangaroo', label: 'Kangaroo', isDisabled: true },
  { value: 'elephant', label: 'Elephant' },
  { value: 'tiger', label: 'Tiger' },
];

export function ComboBoxWithDisabledOptions() {
  return (
    <ComboBox className="w-[256px]" items={pets}>
      <Label>Animal</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content />
    </ComboBox>
  );
}`,
  'combo-box-with-sections': `import { ComboBox, Label, Separator } from '@nh-kng/react-native-heroui';

const regions = [
  {
    name: 'North America',
    countries: [
      { value: 'usa', label: 'United States' },
      { value: 'canada', label: 'Canada' },
      { value: 'mexico', label: 'Mexico' },
    ],
  },
  {
    name: 'Europe',
    countries: [
      { value: 'uk', label: 'United Kingdom' },
      { value: 'france', label: 'France' },
      { value: 'germany', label: 'Germany' },
      { value: 'spain', label: 'Spain' },
      { value: 'italy', label: 'Italy' },
    ],
  },
  {
    name: 'Asia',
    countries: [
      { value: 'japan', label: 'Japan' },
      { value: 'china', label: 'China' },
      { value: 'india', label: 'India' },
      { value: 'south-korea', label: 'South Korea' },
    ],
  },
];

const countries = regions.flatMap((region) => region.countries);

export function ComboBoxWithSections() {
  return (
    <ComboBox className="w-[256px]" items={countries}>
      <Label>Country</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search countries..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content>
        {regions.map((region, index) => [
          index > 0 && <Separator key={\`\${region.name}-separator\`} />,
          <ComboBox.Section key={region.name}>
            <ComboBox.SectionLabel>{region.name}</ComboBox.SectionLabel>
            {region.countries.map((country) => (
              <ComboBox.Item key={country.value} id={country.value} textValue={country.label}>
                {country.label}
                <ComboBox.ItemIndicator />
              </ComboBox.Item>
            ))}
          </ComboBox.Section>,
        ])}
      </ComboBox.Content>
    </ComboBox>
  );
}`,
  'combo-box-controlled': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

const housePets = [
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'bird', label: 'Bird' },
  { value: 'fish', label: 'Fish' },
  { value: 'hamster', label: 'Hamster' },
];

export function ComboBoxControlled() {
  const [selectedKey, setSelectedKey] = useState<string | undefined>('cat');
  const selectedAnimal = housePets.find((animal) => animal.value === selectedKey);
  return (
    <View className="gap-2">
      <ComboBox
        className="w-[256px]"
        items={housePets}
        value={selectedKey}
        onValueChange={setSelectedKey}>
        <Label>Animal (controlled)</Label>
        <ComboBox.InputGroup>
          <ComboBox.Input placeholder="Search animals..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Content />
      </ComboBox>
      <Text className="text-sm text-muted">{\`Selected: \${selectedAnimal?.label || 'None'}\`}</Text>
    </View>
  );
}`,
  'combo-box-controlled-input-value': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxControlledInputValue() {
  const [inputValue, setInputValue] = useState('');
  return (
    <View className="gap-2">
      <ComboBox
        className="w-[256px]"
        inputValue={inputValue}
        items={animals}
        onInputChange={setInputValue}>
        <Label>Search (controlled input)</Label>
        <ComboBox.InputGroup>
          <ComboBox.Input placeholder="Type to search..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Content />
      </ComboBox>
      <Text className="text-sm text-muted">{\`Input value: \${inputValue || '(empty)'}\`}</Text>
    </View>
  );
}`,
  'combo-box-default-selected-key': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxDefaultSelectedKey() {
  return (
    <ComboBox className="w-[256px]" defaultValue="cat" items={animals}>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content />
    </ComboBox>
  );
}`,
  'combo-box-allows-custom-value': `import { ComboBox, Description, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxAllowsCustomValue() {
  return (
    <ComboBox allowsCustomValue className="w-[256px]" items={animals}>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search or type an animal..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content />
      <Description>You can type any animal name, even if it's not in the list</Description>
    </ComboBox>
  );
}`,
  'combo-box-custom-indicator': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxCustomIndicator() {
  return (
    <ComboBox className="w-[256px]" items={animals}>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger>
          <Text className="text-xs text-muted">⇕</Text>
        </ComboBox.Trigger>
      </ComboBox.InputGroup>
      <ComboBox.Content />
    </ComboBox>
  );
}`,
  'combo-box-custom-value': `import { Avatar, ComboBox, Description, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const users = [
  {
    avatarUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    email: 'bob@heroui.com',
    fallback: 'B',
    id: '1',
    name: 'Bob',
  },
  {
    avatarUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    email: 'fred@heroui.com',
    fallback: 'F',
    id: '2',
    name: 'Fred',
  },
  {
    avatarUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    email: 'martha@heroui.com',
    fallback: 'M',
    id: '3',
    name: 'Martha',
  },
  {
    avatarUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    email: 'john@heroui.com',
    fallback: 'J',
    id: '4',
    name: 'John',
  },
  {
    avatarUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    email: 'jane@heroui.com',
    fallback: 'J',
    id: '5',
    name: 'Jane',
  },
];

export function ComboBoxCustomValue() {
  return (
    <ComboBox
      className="w-[256px]"
      items={users.map((user) => ({ value: user.id, label: user.name }))}>
      <Label>User</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search users..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content>
        {users.map((user) => (
          <ComboBox.Item key={user.id} id={user.id} textValue={user.name}>
            <Avatar size="sm">
              <Avatar.Image alt={user.name} src={user.avatarUrl} />
              <Avatar.Fallback>{user.fallback}</Avatar.Fallback>
            </Avatar>
            <View className="flex-1">
              <Label>{user.name}</Label>
              <Description>{user.email}</Description>
            </View>
            <ComboBox.ItemIndicator />
          </ComboBox.Item>
        ))}
      </ComboBox.Content>
    </ComboBox>
  );
}`,
  'combo-box-custom-filtering': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

const housePets = [
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'bird', label: 'Bird' },
  { value: 'fish', label: 'Fish' },
  { value: 'hamster', label: 'Hamster' },
];

export function ComboBoxCustomFiltering() {
  return (
    <ComboBox
      className="w-[256px]"
      items={housePets}
      webProps={{
        defaultFilter: (text, inputValue) => {
          if (!inputValue) return true;
          return text.toLowerCase().includes(inputValue.toLowerCase());
        },
      }}>
      <Label>Animal (custom filter)</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content />
    </ComboBox>
  );
}`,
  'combo-box-menu-trigger': `import { ComboBox, Description, Label } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

const menuTriggers = [
  {
    trigger: 'focus',
    title: 'Focus (default)',
    description: 'Popover opens when the input is focused',
  },
  {
    trigger: 'input',
    title: 'Input',
    description: 'Popover opens when the user edits the input text',
  },
  {
    trigger: 'manual',
    title: 'Manual',
    description: 'Popover only opens when the trigger button is pressed or arrow keys are used',
  },
] as const;

export function ComboBoxMenuTrigger() {
  return (
    <View className="gap-8">
      {menuTriggers.map(({ trigger, title, description }) => (
        <View key={trigger} className="gap-2">
          <Text className="text-sm font-medium text-muted">{title}</Text>
          <ComboBox className="w-[256px]" items={animals} menuTrigger={trigger}>
            <Label>Favorite Animal</Label>
            <ComboBox.InputGroup>
              <ComboBox.Input placeholder="Search animals..." />
              <ComboBox.Trigger />
            </ComboBox.InputGroup>
            <ComboBox.Content />
            <Description>{description}</Description>
          </ComboBox>
        </View>
      ))}
    </View>
  );
}`,
  'combo-box-form-value': `import {
  Button,
  ComboBox,
  Description,
  FieldError,
  Form,
  Label,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxFormValue() {
  const [key, setKey] = useState<string | undefined>();
  const [text, setText] = useState<string | undefined>();
  const [message, setMessage] = useState<string | null>(null);
  const textLabel = animals.find((animal) => animal.value === text)?.label;
  return (
    <Form
      accessibilityLabel="Animals"
      className="flex flex-col w-[256px] gap-4"
      onSubmit={() => setMessage(\`Key: \${key ?? ''}. Text: \${textLabel ?? ''}.\`)}>
      <ComboBox
        isRequired
        className="w-full"
        items={animals}
        value={key}
        onValueChange={setKey}
        webProps={{ formValue: 'key', name: 'animal' }}>
        <Label>Animal</Label>
        <ComboBox.InputGroup>
          <ComboBox.Input placeholder="Select an animal..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Content />
        <Description>Submits the selected key</Description>
        <FieldError />
      </ComboBox>
      <ComboBox
        isRequired
        className="w-full"
        items={animals}
        value={text}
        onValueChange={setText}
        webProps={{ formValue: 'text', name: 'animal-text' }}>
        <Label>Animal (text)</Label>
        <ComboBox.InputGroup>
          <ComboBox.Input placeholder="Select an animal..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Content />
        <Description>Submits the selected text</Description>
        <FieldError />
      </ComboBox>
      <Form.Submit>
        <Button className="w-fit">Submit</Button>
      </Form.Submit>
      {message !== null && <Text className="text-sm text-muted">{message}</Text>}
    </Form>
  );
}`,
  'combo-box-validation-behavior': `import {
  Button,
  ComboBox,
  Description,
  FieldError,
  Form,
  Label,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

function ValidationForm({
  behavior,
  label,
  description,
  submittedMessage,
}: {
  behavior: 'native' | 'aria';
  label: string;
  description: string;
  submittedMessage: string;
}) {
  const [message, setMessage] = useState<string | null>(null);
  return (
    <Form
      accessibilityLabel={label}
      className="flex flex-col w-[256px] gap-4"
      onSubmit={() => setMessage(submittedMessage)}>
      <ComboBox
        isRequired
        className="w-full"
        items={animals}
        webProps={{ name: \`animal-\${behavior}\`, validationBehavior: behavior }}>
        <Label>{label}</Label>
        <ComboBox.InputGroup>
          <ComboBox.Input placeholder="Select an animal..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Content />
        <Description>{description}</Description>
        <FieldError />
      </ComboBox>
      <Form.Submit>
        <Button className="w-fit">Submit</Button>
      </Form.Submit>
      {message !== null && <Text className="text-sm text-muted">{message}</Text>}
    </Form>
  );
}

export function ComboBoxValidationBehavior() {
  return (
    <View className="gap-8">
      <ValidationForm
        behavior="native"
        description="Blocks submission when the value is missing"
        label="Animal (native)"
        submittedMessage="Submitted with native validation."
      />
      <ValidationForm
        behavior="aria"
        description="Shows errors in realtime and does not block submission"
        label="Animal (ARIA)"
        submittedMessage="Submitted with ARIA validation."
      />
    </View>
  );
}`,
  'combo-box-custom-validation': `import { Button, ComboBox, FieldError, Form, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

function validateAnimal(value: string | undefined) {
  if (value == null) return 'Please select an animal';
  if (value === 'snake') return 'Snakes are not allowed';
  return null;
}

export function ComboBoxCustomValidation() {
  const [value, setValue] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const error = validateAnimal(value);
  return (
    <Form
      accessibilityLabel="Favorite animal"
      className="flex flex-col w-[256px] gap-4"
      onSubmit={() => {
        setSubmitted(true);
        setMessage(error ? null : 'Form submitted successfully!');
      }}>
      <ComboBox
        isRequired
        className="w-full"
        isInvalid={submitted && error !== null}
        items={animals}
        value={value}
        onValueChange={setValue}>
        <Label>Favorite Animal</Label>
        <ComboBox.InputGroup>
          <ComboBox.Input placeholder="Search animals..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Content />
        <FieldError>{error}</FieldError>
      </ComboBox>
      <Form.Submit>
        <Button className="w-fit">Submit</Button>
      </Form.Submit>
      {message !== null && <Text className="text-sm text-muted">{message}</Text>}
    </Form>
  );
}`,
  'combo-box-read-only': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxReadOnly() {
  return (
    <ComboBox isReadOnly className="w-[256px]" defaultValue="cat" items={animals}>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Content />
    </ComboBox>
  );
}`,
  'combo-box-multiple-selection': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxMultipleSelection() {
  return (
    <ComboBox className="w-[256px]" items={animals} selectionMode="multiple">
      <Label>Favorite Animals</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Value placeholder="No animals selected" />
      <ComboBox.Content />
    </ComboBox>
  );
}`,
  'combo-box-on-surface': `import { Button, ComboBox, FieldError, Form, Label, Surface } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

const animals = [
  { value: 'aardvark', label: 'Aardvark' },
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
  { value: 'kangaroo', label: 'Kangaroo' },
  { value: 'panda', label: 'Panda' },
  { value: 'snake', label: 'Snake' },
];

export function ComboBoxOnSurface() {
  const [value, setValue] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  return (
    <Surface className="w-[320px] max-w-full rounded-3xl p-6">
      <Form
        accessibilityLabel="Favorite animal"
        className="flex flex-col w-full gap-4"
        onSubmit={() => {
          setSubmitted(true);
          setMessage(value ? 'Form submitted successfully!' : null);
        }}>
        <ComboBox
          isRequired
          className="w-full"
          isInvalid={submitted && !value}
          items={animals}
          value={value}
          variant="secondary"
          onValueChange={setValue}>
          <Label>Favorite Animal</Label>
          <ComboBox.InputGroup>
            <ComboBox.Input placeholder="Search animals..." />
            <ComboBox.Trigger />
          </ComboBox.InputGroup>
          <ComboBox.Content />
          <FieldError>Please select an animal</FieldError>
        </ComboBox>
        <Form.Submit>
          <Button>Submit</Button>
        </Form.Submit>
        {message !== null && <Text className="text-sm text-muted">{message}</Text>}
      </Form>
    </Surface>
  );
}`,
  'combo-box-custom-styles': `import { ComboBox, Label } from '@nh-kng/react-native-heroui';

const frameworks = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
];

export function ComboBoxCustomStyles() {
  return (
    <ComboBox className="w-64 gap-1.5" items={frameworks}>
      <Label className="font-medium text-neutral-800 dark:text-neutral-100">Framework</Label>
      <ComboBox.InputGroup className="rounded-xl border border-border/80 bg-surface shadow-sm">
        <ComboBox.Input placeholder="Search..." />
        <ComboBox.Trigger className="text-muted" />
      </ComboBox.InputGroup>
      <ComboBox.Content className="rounded-xl border border-border/80 bg-surface p-1 shadow-lg">
        {frameworks.map((framework) => (
          <ComboBox.Item
            key={framework.value}
            className="rounded-lg"
            id={framework.value}
            textValue={framework.label}>
            {framework.label}
            <ComboBox.ItemIndicator />
          </ComboBox.Item>
        ))}
      </ComboBox.Content>
    </ComboBox>
  );
}`,
};
