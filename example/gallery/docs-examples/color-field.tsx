import {
  Button,
  ColorField,
  ColorSwatch,
  Description,
  FieldError,
  Form,
  formatColor,
  Label,
  parseColor,
  Surface,
  type HsbaColor,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../text';

export function ColorFieldBasic() {
  const [color, setColor] = useState<HsbaColor | null>(parseColor('#0485F7'));
  return (
    <ColorField className="w-[280px]" value={color} onValueChange={setColor}>
      <Label>Color</Label>
      <ColorField.Group>
        <ColorField.Prefix>
          <ColorSwatch color={color ?? undefined} size="xs" />
        </ColorField.Prefix>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  );
}

export function ColorFieldVariants() {
  return (
    <View className="gap-4">
      <ColorField className="w-[280px]" defaultValue="#0485F7" variant="primary">
        <Label>Primary variant</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
      <ColorField className="w-[280px]" defaultValue="#F43F5E" variant="secondary">
        <Label>Secondary variant</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
    </View>
  );
}

export function ColorFieldOnSurface() {
  return (
    <Surface className="w-[320px] max-w-full p-4">
      <ColorField defaultValue="#3B82F6" variant="secondary">
        <Label>Theme Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
        <Description>Select your theme color</Description>
      </ColorField>
    </Surface>
  );
}

export function ColorFieldWithDescription() {
  return (
    <View className="gap-4">
      <ColorField className="w-[280px]" defaultValue="#3B82F6">
        <Label>Primary Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
        <Description>Enter your brand's primary color</Description>
      </ColorField>
      <ColorField className="w-[280px]" defaultValue="#F59E0B">
        <Label>Accent Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
        <Description>Used for highlights and CTAs</Description>
      </ColorField>
    </View>
  );
}

export function ColorFieldRequired() {
  return (
    <View className="gap-4">
      <ColorField isRequired className="w-[280px]">
        <Label>Brand Color</Label>
        <ColorField.Group>
          <ColorField.Input placeholder="#000000" />
        </ColorField.Group>
      </ColorField>
      <ColorField isRequired className="w-[280px]">
        <Label>Theme Color</Label>
        <ColorField.Group>
          <ColorField.Input placeholder="#000000" />
        </ColorField.Group>
        <Description>Required field</Description>
      </ColorField>
    </View>
  );
}

export function ColorFieldDisabled() {
  return (
    <View className="gap-4">
      <ColorField isDisabled className="w-[280px]" defaultValue="#0485F7">
        <Label>Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
        <Description>This color field is disabled</Description>
      </ColorField>
      <ColorField isDisabled className="w-[280px]">
        <Label>Color</Label>
        <ColorField.Group>
          <ColorField.Input placeholder="#000000" />
        </ColorField.Group>
        <Description>This color field is disabled</Description>
      </ColorField>
    </View>
  );
}

export function ColorFieldFullWidth() {
  return (
    <View className="w-[400px] max-w-full gap-4">
      <ColorField fullWidth defaultValue="#10B981">
        <Label>Brand Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
      <ColorField fullWidth defaultValue="#8B5CF6">
        <Label>Theme Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
    </View>
  );
}

export function ColorFieldInvalid() {
  return (
    <View className="gap-4">
      <ColorField isInvalid isRequired className="w-[280px]">
        <Label>Color</Label>
        <ColorField.Group>
          <ColorField.Input placeholder="#000000" />
        </ColorField.Group>
        <FieldError>Please enter a valid hex color</FieldError>
      </ColorField>
      <ColorField isInvalid className="w-[280px]">
        <Label>Background Color</Label>
        <ColorField.Group>
          <ColorField.Input placeholder="not-a-color" />
        </ColorField.Group>
        <FieldError>Invalid color format. Use hex (e.g., #FF5733)</FieldError>
      </ColorField>
    </View>
  );
}

export function ColorFieldChannelEditing() {
  const [color, setColor] = useState<HsbaColor | null>(parseColor('#7F007F'));
  return (
    <View className="gap-4">
      <Text className="text-sm text-muted">Edit individual HSL channels:</Text>
      <View className="flex-row gap-4">
        <ColorField
          channel="hue"
          className="w-[100px]"
          colorSpace="hsl"
          value={color}
          onValueChange={setColor}>
          <Label>Hue</Label>
          <ColorField.Group>
            <ColorField.Input />
          </ColorField.Group>
        </ColorField>
        <ColorField
          channel="saturation"
          className="w-[100px]"
          colorSpace="hsl"
          value={color}
          onValueChange={setColor}>
          <Label>Saturation</Label>
          <ColorField.Group>
            <ColorField.Input />
            <ColorField.Suffix>
              <Text className="text-sm text-muted">%</Text>
            </ColorField.Suffix>
          </ColorField.Group>
        </ColorField>
        <ColorField
          channel="lightness"
          className="w-[100px]"
          colorSpace="hsl"
          value={color}
          onValueChange={setColor}>
          <Label>Lightness</Label>
          <ColorField.Group>
            <ColorField.Input />
            <ColorField.Suffix>
              <Text className="text-sm text-muted">%</Text>
            </ColorField.Suffix>
          </ColorField.Group>
        </ColorField>
      </View>
      <View className="flex-row items-center gap-2">
        <ColorSwatch color={color ?? undefined} size="md" />
        <Text className="text-sm text-foreground">
          {`Current: ${color ? formatColor(color, 'hex') : '(empty)'}`}
        </Text>
      </View>
    </View>
  );
}

export function ColorFieldControlled() {
  const [value, setValue] = useState<HsbaColor | null>(parseColor('#0485F7'));
  return (
    <View className="gap-4">
      <ColorField className="w-[280px]" value={value} onValueChange={setValue}>
        <Label>Color</Label>
        <ColorField.Group>
          <ColorField.Prefix>
            <ColorSwatch color={value ?? undefined} size="xs" />
          </ColorField.Prefix>
          <ColorField.Input />
        </ColorField.Group>
        <Description>{`Current value: ${value ? formatColor(value, 'hex') : '(empty)'}`}</Description>
      </ColorField>
      <View className="flex-row flex-wrap gap-2">
        <Button variant="tertiary" onPress={() => setValue(parseColor('#EF4444'))}>
          Set Red
        </Button>
        <Button variant="tertiary" onPress={() => setValue(parseColor('#10B981'))}>
          Set Green
        </Button>
        <Button variant="tertiary" onPress={() => setValue(null)}>
          Clear
        </Button>
      </View>
    </View>
  );
}

export function ColorFieldFormExample() {
  const [value, setValue] = useState<HsbaColor | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  return (
    <Form
      accessibilityLabel="Brand color"
      className="flex flex-col w-[280px] max-w-full gap-4"
      onSubmit={() => {
        if (!value) return;
        setIsSubmitting(true);
        setTimeout(() => {
          setSaved(formatColor(value, 'hex'));
          setValue(null);
          setIsSubmitting(false);
        }, 1500);
      }}>
      <ColorField
        fullWidth
        isRequired
        value={value}
        onValueChange={(next) => {
          setValue(next);
          setSaved(null);
        }}>
        <Label>Brand Color</Label>
        <ColorField.Group>
          <ColorField.Prefix>
            <ColorSwatch color={value ?? undefined} size="xs" />
          </ColorField.Prefix>
          <ColorField.Input placeholder="#000000" />
        </ColorField.Group>
        <Description>Choose your brand's primary color</Description>
      </ColorField>
      <Form.Submit>
        <Button className="w-full" isDisabled={!value} isLoading={isSubmitting} variant="primary">
          {isSubmitting ? 'Saving...' : 'Save Color'}
        </Button>
      </Form.Submit>
      {saved !== null && <Description>{`Color submitted: ${saved}`}</Description>}
    </Form>
  );
}

export function ColorFieldCustomStyles() {
  const [color, setColor] = useState<HsbaColor | null>(parseColor('#6366F1'));
  return (
    <ColorField
      className="w-full max-w-xs gap-1.5"
      value={color}
      variant="secondary"
      onValueChange={setColor}>
      <Label className="font-medium text-foreground">Accent color</Label>
      <Description>Applied to buttons, links, and focus rings.</Description>
      <ColorField.Group className="rounded-xl bg-default shadow-none">
        <ColorField.Prefix>
          <ColorSwatch className="rounded-md" color={color ?? undefined} size="xs" />
        </ColorField.Prefix>
        <ColorField.Input className="font-mono text-sm text-foreground" />
      </ColorField.Group>
    </ColorField>
  );
}

export const colorFieldDemos = {
  'color-field-basic': ColorFieldBasic,
  'color-field-variants': ColorFieldVariants,
  'color-field-on-surface': ColorFieldOnSurface,
  'color-field-with-description': ColorFieldWithDescription,
  'color-field-required': ColorFieldRequired,
  'color-field-disabled': ColorFieldDisabled,
  'color-field-full-width': ColorFieldFullWidth,
  'color-field-invalid': ColorFieldInvalid,
  'color-field-channel-editing': ColorFieldChannelEditing,
  'color-field-controlled': ColorFieldControlled,
  'color-field-form-example': ColorFieldFormExample,
  'color-field-custom-styles': ColorFieldCustomStyles,
};
