/** Source for previews in autocomplete.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const autocompleteCode: Partial<Record<string, string>> = {
  'autocomplete-default': `import { Autocomplete, EmptyState, Label, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

function SelectedTags({
  items,
  values,
  onRemove,
  className,
}: {
  items: readonly { value: string; label: string }[];
  values: readonly string[];
  onRemove: (keys: Set<string>) => void;
  className?: string;
}) {
  if (values.length === 0) return null;
  return (
    <TagGroup
      nativeProps={{ size: 'sm' }}
      onRemove={onRemove}
      webProps={{ 'aria-label': 'Selected', size: 'sm' }}>
      <TagGroup.List>
        {values.map((value) => {
          const label = items.find((item) => item.value === value)?.label ?? value;
          return (
            <TagGroup.Item key={value} className={className} id={value} textValue={label}>
              <TagGroup.Label>{label}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          );
        })}
      </TagGroup.List>
    </TagGroup>
  );
}

function removeKeys(setValues: (update: (prev: string[]) => string[]) => void) {
  return (keys: Set<string>) => setValues((prev) => prev.filter((key) => !keys.has(key)));
}

export function AutocompleteDefault() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  return (
    <View className="w-[256px] gap-2">
      <Autocomplete
        fullWidth
        items={states}
        selectionMode="multiple"
        value={selectedKeys}
        onValueChange={setSelectedKeys}>
        <Label>States to Visit</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select states" />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
      <SelectedTags items={states} values={selectedKeys} onRemove={removeKeys(setSelectedKeys)} />
    </View>
  );
}

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];`,
  'autocomplete-variants': `import { Autocomplete, EmptyState, Label, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

function SelectedTags({
  items,
  values,
  onRemove,
  className,
}: {
  items: readonly { value: string; label: string }[];
  values: readonly string[];
  onRemove: (keys: Set<string>) => void;
  className?: string;
}) {
  if (values.length === 0) return null;
  return (
    <TagGroup
      nativeProps={{ size: 'sm' }}
      onRemove={onRemove}
      webProps={{ 'aria-label': 'Selected', size: 'sm' }}>
      <TagGroup.List>
        {values.map((value) => {
          const label = items.find((item) => item.value === value)?.label ?? value;
          return (
            <TagGroup.Item key={value} className={className} id={value} textValue={label}>
              <TagGroup.Label>{label}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          );
        })}
      </TagGroup.List>
    </TagGroup>
  );
}

function removeKeys(setValues: (update: (prev: string[]) => string[]) => void) {
  return (keys: Set<string>) => setValues((prev) => prev.filter((key) => !keys.has(key)));
}

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

function SingleVariant({ variant }: { variant: 'primary' | 'secondary' }) {
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  return (
    <Autocomplete
      className="w-[256px]"
      items={options}
      value={selectedKey}
      variant={variant}
      onValueChange={setSelectedKey}>
      <Label>{variant === 'primary' ? 'Primary variant' : 'Secondary variant'}</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="Select one" />
        <Autocomplete.ClearButton />
      </Autocomplete.Trigger>
      <Autocomplete.Content
        emptyState={<EmptyState>No results found</EmptyState>}
        searchLabel="Search options"
        searchPlaceholder="Search..."
      />
    </Autocomplete>
  );
}

function MultipleVariant({ variant }: { variant: 'primary' | 'secondary' }) {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  return (
    <View className="w-[256px] gap-2">
      <Autocomplete
        fullWidth
        items={options}
        selectionMode="multiple"
        value={selectedKeys}
        variant={variant}
        onValueChange={setSelectedKeys}>
        <Label>{variant === 'primary' ? 'Primary variant' : 'Secondary variant'}</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select multiple" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
      <SelectedTags items={options} values={selectedKeys} onRemove={removeKeys(setSelectedKeys)} />
    </View>
  );
}

export function AutocompleteVariants() {
  return (
    <View className="gap-8">
      <View className="gap-4">
        <Text className="text-lg font-semibold text-foreground">Single Select Variants</Text>
        <SingleVariant variant="primary" />
        <SingleVariant variant="secondary" />
      </View>
      <View className="gap-4">
        <Text className="text-lg font-semibold text-foreground">Multiple Select Variants</Text>
        <MultipleVariant variant="primary" />
        <MultipleVariant variant="secondary" />
      </View>
    </View>
  );
}`,
  'autocomplete-full-width': `import { Autocomplete, EmptyState, Label, Surface } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export function AutocompleteFullWidth() {
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  return (
    <Surface className="flex flex-col w-[380px] max-w-full gap-4 rounded-3xl p-6">
      <Autocomplete fullWidth items={states} value={selectedKey} onValueChange={setSelectedKey}>
        <Label>State</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select one" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
    </Surface>
  );
}`,
  'autocomplete-with-description': `import { Autocomplete, Description, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export function AutocompleteWithDescription() {
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  return (
    <Autocomplete
      className="w-[256px]"
      items={states}
      value={selectedKey}
      onValueChange={setSelectedKey}>
      <Label>State</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="Select one" />
        <Autocomplete.ClearButton />
      </Autocomplete.Trigger>
      <Autocomplete.Content
        emptyState={<EmptyState>No results found</EmptyState>}
        searchLabel="Search options"
        searchPlaceholder="Search..."
      />
      <Description>Select your state of residence</Description>
    </Autocomplete>
  );
}`,
  'autocomplete-required': `import {
  Autocomplete,
  Button,
  EmptyState,
  FieldError,
  Form,
  Label,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const countryOptions = [
  { value: 'usa', label: 'United States' },
  { value: 'canada', label: 'Canada' },
  { value: 'mexico', label: 'Mexico' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'france', label: 'France' },
  { value: 'germany', label: 'Germany' },
];

export function AutocompleteRequired() {
  const [state, setState] = useState<string | undefined>();
  const [country, setCountry] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  return (
    <Form
      accessibilityLabel="Location"
      className="flex flex-col w-[256px] gap-4"
      onSubmit={() => {
        setSubmitted(true);
        setMessage(state && country ? 'Form submitted successfully!' : null);
      }}>
      <Autocomplete
        isRequired
        className="w-full"
        isInvalid={submitted && !state}
        items={states}
        value={state}
        onValueChange={setState}
        webProps={{ name: 'state' }}>
        <Label>State</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select one" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
        <FieldError>Please select a state</FieldError>
      </Autocomplete>
      <Autocomplete
        isRequired
        className="w-full"
        isInvalid={submitted && !country}
        items={countryOptions}
        value={country}
        onValueChange={setCountry}
        webProps={{ name: 'country' }}>
        <Label>Country</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select a country" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
        <FieldError>Please select a country</FieldError>
      </Autocomplete>
      <Form.Submit>
        <Button>Submit</Button>
      </Form.Submit>
      {message !== null && <Text className="text-sm text-muted">{message}</Text>}
    </Form>
  );
}`,
  'autocomplete-disabled': `import { Autocomplete, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const travelCountries = [
  { value: 'argentina', label: 'Argentina' },
  { value: 'venezuela', label: 'Venezuela' },
  { value: 'japan', label: 'Japan' },
  { value: 'france', label: 'France' },
  { value: 'italy', label: 'Italy' },
  { value: 'spain', label: 'Spain' },
];

export function AutocompleteDisabled() {
  return (
    <View className="gap-4">
      <Autocomplete isDisabled className="w-[256px]" defaultValue="california" items={states}>
        <Label>State</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select one" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
      <Autocomplete
        isDisabled
        className="w-[256px]"
        defaultValue={['argentina', 'japan', 'france']}
        items={travelCountries}
        selectionMode="multiple">
        <Label>Countries to Visit</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select countries" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
    </View>
  );
}`,
  'autocomplete-with-disabled-options': `import { Autocomplete, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const animals = [
  { value: 'dog', label: 'Dog' },
  { value: 'cat', label: 'Cat', isDisabled: true },
  { value: 'bird', label: 'Bird' },
  { value: 'kangaroo', label: 'Kangaroo', isDisabled: true },
  { value: 'elephant', label: 'Elephant' },
  { value: 'tiger', label: 'Tiger' },
];

export function AutocompleteWithDisabledOptions() {
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  return (
    <Autocomplete
      className="w-[256px]"
      items={animals}
      value={selectedKey}
      onValueChange={setSelectedKey}>
      <Label>Animal</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="Select an animal" />
        <Autocomplete.ClearButton />
      </Autocomplete.Trigger>
      <Autocomplete.Content
        emptyState={<EmptyState>No results found</EmptyState>}
        searchLabel="Search options"
        searchPlaceholder="Search..."
      />
    </Autocomplete>
  );
}`,
  'autocomplete-allows-empty-collection': `import { Autocomplete, EmptyState, Label } from '@nh-kng/react-native-heroui';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export function AutocompleteAllowsEmptyCollection() {
  return (
    <Autocomplete className="w-[256px]" items={[]} webProps={{ allowsEmptyCollection: true }}>
      <Label>State</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="Select one" />
        <Autocomplete.ClearButton />
      </Autocomplete.Trigger>
      <Autocomplete.Content
        emptyState={<EmptyState>No results found</EmptyState>}
        searchLabel="Search options"
        searchPlaceholder="Search..."
      />
    </Autocomplete>
  );
}`,
  'autocomplete-with-sections': `import { Autocomplete, EmptyState, Label, Separator } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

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

export function AutocompleteWithSections() {
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  return (
    <Autocomplete
      className="w-[256px]"
      items={regions.flatMap((region) => region.countries)}
      value={selectedKey}
      onValueChange={setSelectedKey}>
      <Label>Country</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="Select a country" />
        <Autocomplete.ClearButton />
      </Autocomplete.Trigger>
      <Autocomplete.Content
        emptyState={<EmptyState>No results found</EmptyState>}
        searchLabel="Search options"
        searchPlaceholder="Search...">
        {regions.map((region, index) => [
          index > 0 && <Separator key={\`\${region.name}-separator\`} />,
          <Autocomplete.Section key={region.name}>
            <Autocomplete.SectionLabel>{region.name}</Autocomplete.SectionLabel>
            {region.countries.map((country) => (
              <Autocomplete.Item key={country.value} id={country.value} textValue={country.label}>
                {country.label}
                <Autocomplete.ItemIndicator />
              </Autocomplete.Item>
            ))}
          </Autocomplete.Section>,
        ])}
      </Autocomplete.Content>
    </Autocomplete>
  );
}`,
  'autocomplete-multiple-select': `import { Autocomplete, EmptyState, Label, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

function SelectedTags({
  items,
  values,
  onRemove,
  className,
}: {
  items: readonly { value: string; label: string }[];
  values: readonly string[];
  onRemove: (keys: Set<string>) => void;
  className?: string;
}) {
  if (values.length === 0) return null;
  return (
    <TagGroup
      nativeProps={{ size: 'sm' }}
      onRemove={onRemove}
      webProps={{ 'aria-label': 'Selected', size: 'sm' }}>
      <TagGroup.List>
        {values.map((value) => {
          const label = items.find((item) => item.value === value)?.label ?? value;
          return (
            <TagGroup.Item key={value} className={className} id={value} textValue={label}>
              <TagGroup.Label>{label}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          );
        })}
      </TagGroup.List>
    </TagGroup>
  );
}

function removeKeys(setValues: (update: (prev: string[]) => string[]) => void) {
  return (keys: Set<string>) => setValues((prev) => prev.filter((key) => !keys.has(key)));
}

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const usStates = [
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'florida', label: 'Florida' },
  { value: 'new-york', label: 'New York' },
  { value: 'illinois', label: 'Illinois' },
  { value: 'pennsylvania', label: 'Pennsylvania' },
];

export function AutocompleteMultipleSelect() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  return (
    <View className="w-[256px] gap-2">
      <Autocomplete
        fullWidth
        items={usStates}
        selectionMode="multiple"
        value={selectedKeys}
        onValueChange={setSelectedKeys}>
        <Label>States</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select states" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
      <SelectedTags items={usStates} values={selectedKeys} onRemove={removeKeys(setSelectedKeys)} />
    </View>
  );
}`,
  'autocomplete-controlled': `import { Autocomplete, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const usStates = [
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'florida', label: 'Florida' },
  { value: 'new-york', label: 'New York' },
  { value: 'illinois', label: 'Illinois' },
  { value: 'pennsylvania', label: 'Pennsylvania' },
];

export function AutocompleteControlled() {
  const [state, setState] = useState<string | undefined>('california');
  const selectedState = usStates.find((item) => item.value === state);
  return (
    <View className="gap-2">
      <Autocomplete className="w-[256px]" items={usStates} value={state} onValueChange={setState}>
        <Label>State (controlled)</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select a state" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
      <Text className="text-sm text-muted">{\`Selected: \${selectedState?.label || 'None'}\`}</Text>
    </View>
  );
}`,
  'autocomplete-controlled-multiple': `import { Autocomplete, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const usStates = [
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'florida', label: 'Florida' },
  { value: 'new-york', label: 'New York' },
  { value: 'illinois', label: 'Illinois' },
  { value: 'pennsylvania', label: 'Pennsylvania' },
];

export function AutocompleteControlledMultiple() {
  const [selected, setSelected] = useState<string[]>(['california', 'texas']);
  return (
    <View className="gap-2">
      <Autocomplete
        className="w-[256px]"
        items={usStates}
        selectionMode="multiple"
        value={selected}
        onValueChange={setSelected}>
        <Label>States</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select states" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
      <Text className="text-sm text-muted">
        {\`Selected: \${selected.length > 0 ? selected.join(', ') : 'None'}\`}
      </Text>
    </View>
  );
}`,
  'autocomplete-controlled-open-state': `import { Autocomplete, Button, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export function AutocompleteControlledOpenState() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View className="gap-4">
      <Autocomplete className="w-[256px]" isOpen={isOpen} items={states} onOpenChange={setIsOpen}>
        <Label>State</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select one" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
      <Button onPress={() => setIsOpen(!isOpen)}>
        {\`\${isOpen ? 'Close' : 'Open'} Autocomplete\`}
      </Button>
      <Text className="text-sm text-muted">{\`Autocomplete is \${isOpen ? 'open' : 'closed'}\`}</Text>
    </View>
  );
}`,
  'autocomplete-custom-value': `import { Autocomplete, Description, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const currencies = [
  { code: 'USD', id: 'usd', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', id: 'eur', name: 'Euro', symbol: '€' },
  { code: 'GBP', id: 'gbp', name: 'British Pound', symbol: '£' },
  { code: 'JPY', id: 'jpy', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CHF', id: 'chf', name: 'Swiss Franc', symbol: '₣' },
];

export function AutocompleteCustomValue() {
  return (
    <Autocomplete
      className="w-[256px]"
      defaultValue="usd"
      items={currencies.map((currency) => ({
        value: currency.id,
        label: \`\${currency.symbol} \${currency.code} \${currency.name}\`,
      }))}>
      <Label>Currency</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="Select a currency" />
      </Autocomplete.Trigger>
      <Autocomplete.Content
        emptyState={<EmptyState>No results found</EmptyState>}
        searchLabel="Search options"
        searchPlaceholder="Search...">
        {currencies.map((currency) => (
          <Autocomplete.Item
            key={currency.id}
            id={currency.id}
            textValue={\`\${currency.code} \${currency.name}\`}>
            <View className="flex-1">
              <Label>{currency.code}</Label>
              <Description>{currency.name}</Description>
            </View>
            <Autocomplete.ItemIndicator />
          </Autocomplete.Item>
        ))}
      </Autocomplete.Content>
    </Autocomplete>
  );
}`,
  'autocomplete-on-surface': `import { Autocomplete, EmptyState, Label, Surface } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const states = [
  { value: 'florida', label: 'Florida' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'new-york', label: 'New York' },
  { value: 'washington', label: 'Washington' },
];

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export function AutocompleteOnSurface() {
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  return (
    <Surface className="w-[320px] max-w-full rounded-3xl p-6">
      <Autocomplete
        className="w-full"
        items={states}
        value={selectedKey}
        onValueChange={setSelectedKey}>
        <Label>State</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select one" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
    </Surface>
  );
}`,
  'autocomplete-user-selection': `import { Autocomplete, Avatar, Description, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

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

const userOptions = users.map((user) => ({ value: user.id, label: user.name }));

function UserItems() {
  return users.map((user) => (
    <Autocomplete.Item key={user.id} id={user.id} textValue={user.name}>
      <Avatar size="sm">
        <Avatar.Image alt={user.name} src={user.avatarUrl} />
        <Avatar.Fallback>{user.fallback}</Avatar.Fallback>
      </Avatar>
      <View className="flex-1">
        <Label>{user.name}</Label>
        <Description>{user.email}</Description>
      </View>
      <Autocomplete.ItemIndicator />
    </Autocomplete.Item>
  ));
}

export function AutocompleteUserSelection() {
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  return (
    <Autocomplete
      className="w-[256px]"
      items={userOptions}
      value={selectedKey}
      onValueChange={setSelectedKey}>
      <Label>User</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="Select a user" />
        <Autocomplete.ClearButton />
      </Autocomplete.Trigger>
      <Autocomplete.Content
        emptyState={<EmptyState>No results found</EmptyState>}
        searchLabel="Search options"
        searchPlaceholder="Search...">
        <UserItems />
      </Autocomplete.Content>
    </Autocomplete>
  );
}`,
  'autocomplete-user-selection-multiple': `import {
  Autocomplete,
  Avatar,
  Description,
  EmptyState,
  Label,
  TagGroup,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

function SelectedTags({
  items,
  values,
  onRemove,
  className,
}: {
  items: readonly { value: string; label: string }[];
  values: readonly string[];
  onRemove: (keys: Set<string>) => void;
  className?: string;
}) {
  if (values.length === 0) return null;
  return (
    <TagGroup
      nativeProps={{ size: 'sm' }}
      onRemove={onRemove}
      webProps={{ 'aria-label': 'Selected', size: 'sm' }}>
      <TagGroup.List>
        {values.map((value) => {
          const label = items.find((item) => item.value === value)?.label ?? value;
          return (
            <TagGroup.Item key={value} className={className} id={value} textValue={label}>
              <TagGroup.Label>{label}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          );
        })}
      </TagGroup.List>
    </TagGroup>
  );
}

function removeKeys(setValues: (update: (prev: string[]) => string[]) => void) {
  return (keys: Set<string>) => setValues((prev) => prev.filter((key) => !keys.has(key)));
}

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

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

const userOptions = users.map((user) => ({ value: user.id, label: user.name }));

function UserItems() {
  return users.map((user) => (
    <Autocomplete.Item key={user.id} id={user.id} textValue={user.name}>
      <Avatar size="sm">
        <Avatar.Image alt={user.name} src={user.avatarUrl} />
        <Avatar.Fallback>{user.fallback}</Avatar.Fallback>
      </Avatar>
      <View className="flex-1">
        <Label>{user.name}</Label>
        <Description>{user.email}</Description>
      </View>
      <Autocomplete.ItemIndicator />
    </Autocomplete.Item>
  ));
}

export function AutocompleteUserSelectionMultiple() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>(['1', '2']);
  return (
    <View className="w-[256px] gap-2">
      <Autocomplete
        fullWidth
        items={userOptions}
        selectionMode="multiple"
        value={selectedKeys}
        onValueChange={setSelectedKeys}>
        <Label>Users</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select your teammates" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No results found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search...">
          <UserItems />
        </Autocomplete.Content>
      </Autocomplete>
      <SelectedTags
        items={userOptions}
        values={selectedKeys}
        onRemove={removeKeys(setSelectedKeys)}
      />
    </View>
  );
}

const teammates = [
  { id: 'sarah', name: 'Sarah Chen', role: 'Product Design' },
  { id: 'marcus', name: 'Marcus Lee', role: 'Engineering' },
  { id: 'priya', name: 'Priya Patel', role: 'Data Science' },
  { id: 'jordan', name: 'Jordan Kim', role: 'Customer Success' },
  { id: 'alex', name: 'Alex Rivera', role: 'Marketing' },
];`,
  'autocomplete-location-search': `import { Autocomplete, Description, EmptyState, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const cities = [
  { country: 'USA', name: 'New York' },
  { country: 'USA', name: 'Los Angeles' },
  { country: 'USA', name: 'Chicago' },
  { country: 'UK', name: 'London' },
  { country: 'France', name: 'Paris' },
  { country: 'Japan', name: 'Tokyo' },
  { country: 'Australia', name: 'Sydney' },
  { country: 'Canada', name: 'Toronto' },
  { country: 'Germany', name: 'Berlin' },
  { country: 'Spain', name: 'Madrid' },
];

export function AutocompleteLocationSearch() {
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  return (
    <Autocomplete
      className="w-[256px]"
      items={cities.map((city) => ({ value: city.name, label: city.name }))}
      value={selectedKey}
      onValueChange={setSelectedKey}>
      <Label>City</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="Search for a city" />
        <Autocomplete.ClearButton />
      </Autocomplete.Trigger>
      <Autocomplete.Content
        emptyState={<EmptyState>No cities found</EmptyState>}
        searchLabel="Search options"
        searchPlaceholder="Search...">
        {cities.map((city) => (
          <Autocomplete.Item key={city.name} id={city.name} textValue={city.name}>
            <View className="flex-1">
              <Label>{city.name}</Label>
              <Description>{city.country}</Description>
            </View>
            <Autocomplete.ItemIndicator />
          </Autocomplete.Item>
        ))}
      </Autocomplete.Content>
    </Autocomplete>
  );
}`,
  'autocomplete-tag-group-selection': `import { Autocomplete, EmptyState, Label, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

function SelectedTags({
  items,
  values,
  onRemove,
  className,
}: {
  items: readonly { value: string; label: string }[];
  values: readonly string[];
  onRemove: (keys: Set<string>) => void;
  className?: string;
}) {
  if (values.length === 0) return null;
  return (
    <TagGroup
      nativeProps={{ size: 'sm' }}
      onRemove={onRemove}
      webProps={{ 'aria-label': 'Selected', size: 'sm' }}>
      <TagGroup.List>
        {values.map((value) => {
          const label = items.find((item) => item.value === value)?.label ?? value;
          return (
            <TagGroup.Item key={value} className={className} id={value} textValue={label}>
              <TagGroup.Label>{label}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          );
        })}
      </TagGroup.List>
    </TagGroup>
  );
}

function removeKeys(setValues: (update: (prev: string[]) => string[]) => void) {
  return (keys: Set<string>) => setValues((prev) => prev.filter((key) => !keys.has(key)));
}

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const tags = [
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'nodejs', label: 'Node.js' },
  { value: 'python', label: 'Python' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'nextjs', label: 'Next.js' },
];

export function AutocompleteTagGroupSelection() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  return (
    <View className="w-[256px] gap-2">
      <Autocomplete
        fullWidth
        items={tags}
        selectionMode="multiple"
        value={selectedKeys}
        onValueChange={setSelectedKeys}>
        <Label>Tags</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Select tags" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No tags found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search..."
        />
      </Autocomplete>
      <SelectedTags items={tags} values={selectedKeys} onRemove={removeKeys(setSelectedKeys)} />
    </View>
  );
}`,
  'autocomplete-email-recipients': `import {
  Autocomplete,
  Description,
  EmptyState,
  Label,
  TagGroup,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

function SelectedTags({
  items,
  values,
  onRemove,
  className,
}: {
  items: readonly { value: string; label: string }[];
  values: readonly string[];
  onRemove: (keys: Set<string>) => void;
  className?: string;
}) {
  if (values.length === 0) return null;
  return (
    <TagGroup
      nativeProps={{ size: 'sm' }}
      onRemove={onRemove}
      webProps={{ 'aria-label': 'Selected', size: 'sm' }}>
      <TagGroup.List>
        {values.map((value) => {
          const label = items.find((item) => item.value === value)?.label ?? value;
          return (
            <TagGroup.Item key={value} className={className} id={value} textValue={label}>
              <TagGroup.Label>{label}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          );
        })}
      </TagGroup.List>
    </TagGroup>
  );
}

function removeKeys(setValues: (update: (prev: string[]) => string[]) => void) {
  return (keys: Set<string>) => setValues((prev) => prev.filter((key) => !keys.has(key)));
}

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const emails = [
  { email: 'alice@example.com', name: 'Alice Johnson' },
  { email: 'bob@example.com', name: 'Bob Smith' },
  { email: 'charlie@example.com', name: 'Charlie Brown' },
  { email: 'diana@example.com', name: 'Diana Prince' },
  { email: 'eve@example.com', name: 'Eve Wilson' },
];

const emailOptions = emails.map((item) => ({ value: item.email, label: item.email }));

export function AutocompleteEmailRecipients() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  return (
    <View className="w-[256px] gap-2">
      <Autocomplete
        fullWidth
        items={emailOptions}
        selectionMode="multiple"
        value={selectedKeys}
        onValueChange={setSelectedKeys}>
        <Label>To</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value placeholder="Add recipients" />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          emptyState={<EmptyState>No recipients found</EmptyState>}
          searchLabel="Search options"
          searchPlaceholder="Search...">
          {emails.map((item) => (
            <Autocomplete.Item key={item.email} id={item.email} textValue={item.email}>
              <View className="flex-1">
                <Label>{item.name}</Label>
                <Description>{item.email}</Description>
              </View>
              <Autocomplete.ItemIndicator />
            </Autocomplete.Item>
          ))}
        </Autocomplete.Content>
      </Autocomplete>
      <SelectedTags
        items={emailOptions}
        values={selectedKeys}
        onRemove={removeKeys(setSelectedKeys)}
      />
    </View>
  );
}`,
  'autocomplete-custom-styles': `import {
  Autocomplete,
  Description,
  EmptyState,
  Label,
  TagGroup,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

function SelectedTags({
  items,
  values,
  onRemove,
  className,
}: {
  items: readonly { value: string; label: string }[];
  values: readonly string[];
  onRemove: (keys: Set<string>) => void;
  className?: string;
}) {
  if (values.length === 0) return null;
  return (
    <TagGroup
      nativeProps={{ size: 'sm' }}
      onRemove={onRemove}
      webProps={{ 'aria-label': 'Selected', size: 'sm' }}>
      <TagGroup.List>
        {values.map((value) => {
          const label = items.find((item) => item.value === value)?.label ?? value;
          return (
            <TagGroup.Item key={value} className={className} id={value} textValue={label}>
              <TagGroup.Label>{label}</TagGroup.Label>
              <TagGroup.RemoveButton />
            </TagGroup.Item>
          );
        })}
      </TagGroup.List>
    </TagGroup>
  );
}

function removeKeys(setValues: (update: (prev: string[]) => string[]) => void) {
  return (keys: Set<string>) => setValues((prev) => prev.filter((key) => !keys.has(key)));
}

const teammates = [
  { id: 'sarah', name: 'Sarah Chen', role: 'Product Design' },
  { id: 'marcus', name: 'Marcus Lee', role: 'Engineering' },
  { id: 'priya', name: 'Priya Patel', role: 'Data Science' },
  { id: 'jordan', name: 'Jordan Kim', role: 'Customer Success' },
  { id: 'alex', name: 'Alex Rivera', role: 'Marketing' },
];

const teammateOptions = teammates.map((member) => ({ value: member.id, label: member.name }));

export function AutocompleteCustomStyles() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  return (
    <View className="w-full max-w-sm gap-2 pt-6">
      <Autocomplete
        className="w-full gap-1.5"
        items={teammateOptions}
        selectionMode="multiple"
        value={selectedKeys}
        onValueChange={setSelectedKeys}>
        <Label className="font-medium text-foreground">Assignees</Label>
        <Description>People who will be notified when this task updates.</Description>
        <Autocomplete.Trigger className="rounded-xl border border-border/80 bg-surface shadow-sm">
          <Autocomplete.Value placeholder="Search teammates..." />
          <Autocomplete.ClearButton />
        </Autocomplete.Trigger>
        <Autocomplete.Content
          className="overflow-hidden rounded-xl border border-border/80 bg-surface shadow-xl"
          emptyState={<EmptyState>No teammates found</EmptyState>}
          searchLabel="Search by name or role"
          searchPlaceholder="Search...">
          {teammates.map((member) => (
            <Autocomplete.Item
              key={member.id}
              className="rounded-lg"
              id={member.id}
              textValue={\`\${member.name} \${member.role}\`}>
              <View className="flex-1 gap-0.5">
                <Text className="text-sm font-medium text-foreground">{member.name}</Text>
                <Text className="text-xs text-muted">{member.role}</Text>
              </View>
              <Autocomplete.ItemIndicator />
            </Autocomplete.Item>
          ))}
        </Autocomplete.Content>
      </Autocomplete>
      <SelectedTags
        className="border border-accent/15 bg-accent/8"
        items={teammateOptions}
        values={selectedKeys}
        onRemove={removeKeys(setSelectedKeys)}
      />
    </View>
  );
}`,
};
