import { SegmentedControlExamples } from './examples/segmented-control';
import { IconExamples } from './examples/icon';
import { LinkButtonExamples } from './examples/link-button';
import { LoadingTextExamples } from './examples/loading-text';
import { DocsExamples } from './docs-examples';
import { ApiReferenceSection } from './docs-examples/reference/sections';
import { SurfaceExamples } from './examples/surface';
import { SeparatorExamples } from './examples/separator';
import { SpinnerExamples } from './examples/spinner';
import { SkeletonExamples } from './examples/skeleton';
import { AvatarExamples } from './examples/avatar';
import { AlertExamples } from './examples/alert';
import { CloseButtonExamples } from './examples/close-button';
import { CheckboxExamples } from './examples/checkbox';
import { SwitchExamples } from './examples/switch';
import { RadioGroupExamples } from './examples/radio-group';
import { TextAreaExamples } from './examples/text-area';
import { InputGroupExamples } from './examples/input-group';
import { SearchFieldExamples } from './examples/search-field';
import { InputOTPExamples } from './examples/input-otp';
import { AccordionExamples } from './examples/accordion';
import { TabsExamples } from './examples/tabs';
import { SliderExamples } from './examples/slider';
import { TagGroupExamples } from './examples/tag-group';
import { PopoverExamples } from './examples/popover';
import { SelectExamples } from './examples/select';
import { ScrollShadowExamples } from './examples/scroll-shadow';
import { ToastExamples } from './examples/toast';
import {
  Button,
  Card,
  Chip,
  Description,
  FieldError,
  Input,
  Label,
  PressableFeedback,
  TextField,
  Typography,
} from '@nh-kng/react-native-heroui';
import { lazy, Suspense, useState, type ComponentType, type ReactNode } from 'react';
import { Platform, View } from 'react-native';

import type { ComponentName } from './navigation';
import { ExpandedExamples } from './expanded';
import { isExpandedName, type ExpandedName } from './expanded/pages';
import { PreviewSection } from './preview-section';
import { PreviewsSkeleton } from './preview-skeleton';

const MarkdownExamples = lazy(async () => ({
  default: (await import('./examples/markdown')).MarkdownExamples,
}));

function Row({ children }: { children: ReactNode }) {
  return <View className="flex-row flex-wrap items-center justify-center gap-3">{children}</View>;
}

function ButtonExamples() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  return (
    <>
      <PreviewSection title="Variants">
        <Row>
          {(
            [
              'primary',
              'secondary',
              'tertiary',
              'outline',
              'ghost',
              'danger',
              'danger-soft',
            ] as const
          ).map((variant) => (
            <Button key={variant} variant={variant}>
              <Button.Label>{variant}</Button.Label>
            </Button>
          ))}
        </Row>
      </PreviewSection>
      <PreviewSection title="Sizes">
        <Row>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Button key={size} size={size}>
              <Button.Label>{size}</Button.Label>
            </Button>
          ))}
        </Row>
      </PreviewSection>
      <PreviewSection title="Interactive counter">
        <Row>
          <Button onPress={() => setCount((value) => value + 1)}>
            <Button.Label>Pressed {count} times</Button.Label>
          </Button>
        </Row>
      </PreviewSection>
      <PreviewSection title="Disabled and loading">
        <Row>
          <Button isDisabled>
            <Button.Label>Unavailable</Button.Label>
          </Button>
          <Button isLoading={loading}>
            <Button.Label>Save changes</Button.Label>
          </Button>
          <Button variant="secondary" onPress={() => setLoading((value) => !value)}>
            <Button.Label>{loading ? 'Stop loading' : 'Start loading'}</Button.Label>
          </Button>
        </Row>
      </PreviewSection>
    </>
  );
}

const pressableCode = {
  highlight: `import { PressableFeedback, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function ScaleAndHighlight() {
  const [count, setCount] = useState(0);

  return (
    <PressableFeedback
      className="rounded-xl bg-surface px-4 py-4"
      onPress={() => setCount((value) => value + 1)}>
      <PressableFeedback.Highlight />
      <Typography.Paragraph>Pressed {count} times</Typography.Paragraph>
    </PressableFeedback>
  );
}`,
  ripple: `import { PressableFeedback, Typography } from '@nh-kng/react-native-heroui';

export function Ripple() {
  return (
    <PressableFeedback className="rounded-xl bg-surface px-4 py-4">
      <PressableFeedback.Ripple />
      <Typography.Paragraph>Press for a ripple</Typography.Paragraph>
    </PressableFeedback>
  );
}`,
  scale: `import { PressableFeedback, Typography } from '@nh-kng/react-native-heroui';

export function ScaleAChild() {
  return (
    <PressableFeedback animation={false} className="rounded-xl bg-surface px-4 py-4">
      <PressableFeedback.Scale>
        <Typography.Paragraph>Only this content scales</Typography.Paragraph>
      </PressableFeedback.Scale>
    </PressableFeedback>
  );
}`,
  disabled: `import { PressableFeedback, Typography } from '@nh-kng/react-native-heroui';

export function DisabledAndAnimationsOff() {
  return (
    <>
      <PressableFeedback isDisabled className="rounded-xl bg-surface px-4 py-4 opacity-50">
        <PressableFeedback.Highlight />
        <Typography.Paragraph>Unavailable</Typography.Paragraph>
      </PressableFeedback>
      <PressableFeedback animation="disable-all" className="rounded-xl bg-surface px-4 py-4">
        <PressableFeedback.Highlight />
        <Typography.Paragraph>Press without animation</Typography.Paragraph>
      </PressableFeedback>
    </>
  );
}`,
};

function PressableFeedbackExamples() {
  const [count, setCount] = useState(0);
  return (
    <>
      <PreviewSection title="Scale and highlight" code={pressableCode.highlight}>
        <PressableFeedback
          className="rounded-xl bg-surface px-4 py-4"
          onPress={() => setCount((value) => value + 1)}>
          <PressableFeedback.Highlight />
          <Typography.Paragraph>Pressed {count} times</Typography.Paragraph>
        </PressableFeedback>
      </PreviewSection>
      <PreviewSection title="Ripple" code={pressableCode.ripple}>
        <PressableFeedback className="rounded-xl bg-surface px-4 py-4">
          <PressableFeedback.Ripple />
          <Typography.Paragraph>Press for a ripple</Typography.Paragraph>
        </PressableFeedback>
      </PreviewSection>
      <PreviewSection title="Scale a child" code={pressableCode.scale}>
        <PressableFeedback animation={false} className="rounded-xl bg-surface px-4 py-4">
          <PressableFeedback.Scale>
            <Typography.Paragraph>Only this content scales</Typography.Paragraph>
          </PressableFeedback.Scale>
        </PressableFeedback>
      </PreviewSection>
      <PreviewSection title="Disabled and animations off" code={pressableCode.disabled}>
        <PressableFeedback
          isDisabled
          className="rounded-xl bg-surface px-4 py-4 opacity-50"
          onPress={() => setCount((value) => value + 1)}>
          <PressableFeedback.Highlight />
          <Typography.Paragraph>Unavailable</Typography.Paragraph>
        </PressableFeedback>
        <PressableFeedback
          animation="disable-all"
          className="rounded-xl bg-surface px-4 py-4"
          onPress={() => setCount((value) => value + 1)}>
          <PressableFeedback.Highlight />
          <Typography.Paragraph>Press without animation</Typography.Paragraph>
        </PressableFeedback>
      </PreviewSection>
    </>
  );
}

function CardExamples() {
  return (
    <>
      <PreviewSection title="Basic card">
        <Card>
          <Card.Body>
            <Typography.Paragraph>A little space for your next big idea.</Typography.Paragraph>
          </Card.Body>
        </Card>
      </PreviewSection>
      <PreviewSection title="Project overview">
        <Card>
          <Card.Header>
            <Card.Title>Summer collection</Card.Title>
            <Card.Description>Your next launch is taking shape.</Card.Description>
          </Card.Header>
          <Card.Body className="gap-4">
            <Chip color="success" variant="soft">
              <Chip.Label>On track</Chip.Label>
            </Chip>
            <Typography.Paragraph>
              Bring your favorite ideas together and share them with your team.
            </Typography.Paragraph>
          </Card.Body>
          <Card.Footer>
            <Button fullWidth>
              <Button.Label>View project</Button.Label>
            </Button>
          </Card.Footer>
        </Card>
      </PreviewSection>
    </>
  );
}

function ChipExamples() {
  return (
    <>
      <PreviewSection title="Colors">
        <Row>
          {(['default', 'accent', 'information', 'success', 'warning', 'danger'] as const).map((color) => (
            <Chip key={color} color={color}>
              <Chip.Label>{color}</Chip.Label>
            </Chip>
          ))}
        </Row>
      </PreviewSection>
      <PreviewSection title="Variants">
        <Row>
          {(['primary', 'secondary', 'tertiary', 'soft'] as const).map((variant) => (
            <Chip key={variant} color="accent" variant={variant}>
              <Chip.Label>{variant}</Chip.Label>
            </Chip>
          ))}
        </Row>
      </PreviewSection>
      <PreviewSection title="Sizes">
        <Row>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Chip key={size} size={size}>
              <Chip.Label>{size}</Chip.Label>
            </Chip>
          ))}
        </Row>
      </PreviewSection>
    </>
  );
}

function DescriptionExamples() {
  return (
    <>
      <PreviewSection title="Field helper text">
        <TextField>
          <Label>Display name</Label>
          <Input placeholder="Alex Morgan" />
          <Description>This is how your name appears to others.</Description>
        </TextField>
      </PreviewSection>
      <PreviewSection title="Multiline guidance">
        <TextField>
          <Label>Delivery instructions</Label>
          <Input placeholder="Leave at the front desk" />
          <Description>
            Include a floor, apartment number, or a safe place for your package. Please keep access
            codes private.
          </Description>
        </TextField>
      </PreviewSection>
    </>
  );
}

function ValidationExample() {
  const [email, setEmail] = useState('');
  const invalid = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <TextField isRequired isInvalid={invalid}>
      <Label>Email address</Label>
      <Input
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        placeholder="you@example.com"
        isInvalid={invalid}
      />
      <Description>We will send your receipt to this address.</Description>
      <FieldError>Enter a valid email address.</FieldError>
    </TextField>
  );
}

function FieldErrorExamples() {
  return (
    <>
      <PreviewSection title="Invalid field">
        <TextField isInvalid>
          <Label>Invitation code</Label>
          <Input value="EXPIRED" isInvalid />
          <FieldError>This invitation has expired. Request a new code.</FieldError>
        </TextField>
      </PreviewSection>
      <PreviewSection title="Interactive validation">
        <ValidationExample />
      </PreviewSection>
    </>
  );
}

function InputExamples() {
  const [query, setQuery] = useState('');
  return (
    <>
      <PreviewSection title="Basic input">
        <TextField>
          <Label>City</Label>
          <Input placeholder="San Francisco" />
        </TextField>
      </PreviewSection>
      <PreviewSection title="Controlled input">
        <TextField>
          <Label>Search products</Label>
          <Input value={query} onChangeText={setQuery} placeholder="Try a product name" />
          <Description>
            {query ? `Searching for: ${query}` : 'Your search appears here as you type.'}
          </Description>
        </TextField>
      </PreviewSection>
      <PreviewSection title="Disabled input">
        <TextField isDisabled>
          <Label>Account ID</Label>
          <Input value="ACCT-2048" isDisabled />
          <Description>Your account ID is assigned automatically.</Description>
        </TextField>
      </PreviewSection>
    </>
  );
}

function LabelExamples() {
  return (
    <>
      <PreviewSection title="Labeled field">
        <TextField>
          <Label>Full name</Label>
          <Input placeholder="Alex Morgan" />
        </TextField>
      </PreviewSection>
      <PreviewSection title="Required label">
        <TextField isRequired>
          <Label>Shipping address</Label>
          <Input placeholder="Street address" />
          <Description>Required for delivery.</Description>
        </TextField>
      </PreviewSection>
      <PreviewSection title="Disabled label">
        <TextField isDisabled>
          <Label>Membership number</Label>
          <Input value="MEM-1001" isDisabled />
        </TextField>
      </PreviewSection>
    </>
  );
}

function TextFieldExamples() {
  return (
    <>
      <PreviewSection title="Complete field">
        <TextField>
          <Label>Project name</Label>
          <Input placeholder="My next project" />
          <Description>Choose a name your team will recognize.</Description>
          <FieldError>Enter a project name.</FieldError>
        </TextField>
      </PreviewSection>
      <PreviewSection title="Validation">
        <ValidationExample />
      </PreviewSection>
      <PreviewSection title="Uncontrolled value">
        <TextField webProps={Platform.OS === 'web' ? { defaultValue: 'Weekend plans' } : undefined}>
          <Label>List name</Label>
          <Input defaultValue={Platform.OS === 'web' ? undefined : 'Weekend plans'} />
          <Description>Make this list your own.</Description>
        </TextField>
      </PreviewSection>
    </>
  );
}

function TypographyExamples() {
  return (
    <>
      <PreviewSection title="Heading hierarchy">
        {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((type) => (
          <Typography.Heading key={type} type={type}>
            {type.toUpperCase()} — Make room for ideas
          </Typography.Heading>
        ))}
      </PreviewSection>
      <PreviewSection title="Paragraph styles">
        <Typography.Paragraph>
          A fresh perspective starts with a little curiosity.
        </Typography.Paragraph>
        <Typography.Paragraph type="body-sm">
          Small details can make a big difference.
        </Typography.Paragraph>
        <Typography.Paragraph type="body-xs" color="muted">
          Last updated just now.
        </Typography.Paragraph>
      </PreviewSection>
      <PreviewSection title="Inline code">
        <Typography.Paragraph>
          Use a clear name like <Typography.Code>summer-collection</Typography.Code> for your
          project.
        </Typography.Paragraph>
      </PreviewSection>
    </>
  );
}

const examples: Partial<Record<Exclude<ComponentName, ExpandedName>, ComponentType>> = {
  SegmentedControl: SegmentedControlExamples,
  Icon: IconExamples,
  LinkButton: LinkButtonExamples,
  LoadingText: LoadingTextExamples,
  Markdown: MarkdownExamples,
  Surface: SurfaceExamples,
  Separator: SeparatorExamples,
  Spinner: SpinnerExamples,
  Skeleton: SkeletonExamples,
  Avatar: AvatarExamples,
  Alert: AlertExamples,
  CloseButton: CloseButtonExamples,
  Checkbox: CheckboxExamples,
  Switch: SwitchExamples,
  RadioGroup: RadioGroupExamples,
  TextArea: TextAreaExamples,
  InputGroup: InputGroupExamples,
  SearchField: SearchFieldExamples,
  InputOTP: InputOTPExamples,
  Accordion: AccordionExamples,
  Tabs: TabsExamples,
  Slider: SliderExamples,
  TagGroup: TagGroupExamples,
  Popover: PopoverExamples,
  Select: SelectExamples,
  ScrollShadow: ScrollShadowExamples,
  Toast: ToastExamples,

  Button: ButtonExamples,
  Card: CardExamples,
  Chip: ChipExamples,
  Description: DescriptionExamples,
  FieldError: FieldErrorExamples,
  Input: InputExamples,
  Label: LabelExamples,
  PressableFeedback: PressableFeedbackExamples,
  TextField: TextFieldExamples,
  Typography: TypographyExamples,
};

export function ComponentExamples({ name }: { name: ComponentName }) {
  if (isExpandedName(name)) {
    return (
      <>
        <ExpandedExamples name={name} />
        <ApiReferenceSection name={name} />
      </>
    );
  }
  if (name === 'SegmentedControl' || name === 'PressableFeedback' || name === 'Markdown' || name === 'LoadingText' || name === 'LinkButton' || name === 'Icon') {
    const Examples = examples[name];
    return (
      <>
        {Examples && <Suspense fallback={<PreviewsSkeleton />}><Examples /></Suspense>}
        <ApiReferenceSection name={name} />
      </>
    );
  }
  return <DocsExamples name={name} />;
}
