/** Source for previews in modal.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const modalCode: Partial<Record<string, string>> = {
  'modal-default': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function ModalDefault() {
  return (
    <Modal>
      <Modal.Trigger>
        <Button variant="secondary">Open Modal</Button>
      </Modal.Trigger>
      <Modal.Content className="sm:max-w-[360px]">
        <Modal.CloseTrigger />
        <Modal.Header>
          <Modal.Icon className="bg-default">
            <Text className="text-base text-foreground">🚀</Text>
          </Modal.Icon>
          <Modal.Title>Welcome to HeroUI</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Typography.Paragraph>
            A beautiful, fast, and modern React UI library for building accessible and customizable
            web applications with ease.
          </Typography.Paragraph>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>
            <Button className="w-full">Continue</Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}`,
  'modal-sizes': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const modalSizes = ['xs', 'sm', 'md', 'lg', 'cover', 'full'] as const;

export function ModalSizes() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {modalSizes.map((size) => {
        const name = size.charAt(0).toUpperCase() + size.slice(1);
        return (
          <Modal key={size}>
            <Modal.Trigger>
              <Button variant="secondary">{name}</Button>
            </Modal.Trigger>
            <Modal.Content size={size}>
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon className="bg-default">
                  <Text className="text-base text-foreground">🚀</Text>
                </Modal.Icon>
                <Modal.Title>{\`Size: \${name}\`}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Typography.Paragraph>
                  {size === 'cover'
                    ? 'This modal uses the cover size variant. It spans the full screen with margins: 16px on mobile and 40px on desktop. Maintains rounded corners and standard padding. Perfect for cover-style content that needs maximum width while preserving modal aesthetics.'
                    : size === 'full'
                      ? 'This modal uses the full size variant. It occupies the entire viewport without any margins, rounded corners, or shadows, creating a true fullscreen experience. Ideal for immersive content or full-page interactions.'
                      : \`This modal uses the \${size} size variant. On mobile devices, all sizes adapt to near full-width for optimal viewing. On desktop, each size provides a different maximum width to suit various content needs.\`}
                </Typography.Paragraph>
              </Modal.Body>
              <Modal.Footer>
                <Modal.Close>
                  <Button variant="secondary">Cancel</Button>
                </Modal.Close>
                <Modal.Close>
                  <Button>Confirm</Button>
                </Modal.Close>
              </Modal.Footer>
            </Modal.Content>
          </Modal>
        );
      })}
    </View>
  );
}`,
  'modal-placements': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const modalPlacements = ['auto', 'top', 'center', 'bottom'] as const;

export function ModalPlacements() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {modalPlacements.map((placement) => {
        const name = placement.charAt(0).toUpperCase() + placement.slice(1);
        return (
          <Modal key={placement}>
            <Modal.Trigger>
              <Button variant="secondary">{name}</Button>
            </Modal.Trigger>
            <Modal.Content placement={placement} className="sm:max-w-[360px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon className="bg-default">
                  <Text className="text-base text-foreground">🚀</Text>
                </Modal.Icon>
                <Modal.Title>{\`Placement: \${name}\`}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Typography.Paragraph>
                  This modal uses the <Typography.Code>{placement}</Typography.Code> placement
                  option. Try different placements to see how the modal positions itself on the
                  screen.
                </Typography.Paragraph>
              </Modal.Body>
              <Modal.Footer>
                <Modal.Close>
                  <Button className="w-full">Continue</Button>
                </Modal.Close>
              </Modal.Footer>
            </Modal.Content>
          </Modal>
        );
      })}
    </View>
  );
}`,
  'modal-scroll-comparison': `import { Button, Modal, RadioGroup, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function ModalScrollComparison() {
  const [scroll, setScroll] = useState('inside');
  const name = scroll.charAt(0).toUpperCase() + scroll.slice(1);
  return (
    <View className="gap-4">
      <RadioGroup
        value={scroll}
        onValueChange={setScroll}
        className="flex-row gap-4"
        webProps={{ 'aria-label': 'Scroll behavior', orientation: 'horizontal' }}
        nativeProps={{ accessibilityLabel: 'Scroll behavior' }}>
        <RadioGroup.Item value="inside">Inside</RadioGroup.Item>
        <RadioGroup.Item value="outside">Outside</RadioGroup.Item>
      </RadioGroup>
      <Modal>
        <Modal.Trigger>
          <Button variant="secondary">{\`Open Modal (\${name})\`}</Button>
        </Modal.Trigger>
        <Modal.Content
          className="sm:max-w-[360px]"
          webProps={{ container: { scroll: scroll === 'outside' ? 'outside' : 'inside' } }}>
          <Modal.Header>
            <Modal.Title>{\`Scroll: \${name}\`}</Modal.Title>
            <Modal.Description>
              Compare scroll behaviors - inside keeps content scrollable within the modal, outside
              allows page scrolling
            </Modal.Description>
          </Modal.Header>
          <Modal.Body>
            {Array.from({ length: 30 }, (_, i) => (
              <Typography.Paragraph key={i} className="mb-3">
                {\`Paragraph \${i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam.\`}
              </Typography.Paragraph>
            ))}
          </Modal.Body>
          <Modal.Footer>
            <Modal.Close>
              <Button variant="secondary">Cancel</Button>
            </Modal.Close>
            <Modal.Close>
              <Button>Confirm</Button>
            </Modal.Close>
          </Modal.Footer>
          <Modal.CloseTrigger />
        </Modal.Content>
      </Modal>
    </View>
  );
}`,
  'modal-controlled': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function ModalControlled() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View className="w-full max-w-md gap-3">
      <Typography.Heading type="h4">With React.useState()</Typography.Heading>
      <Typography.Paragraph type="body-sm" color="muted">
        Control the modal with <Typography.Code>isOpen</Typography.Code> and{' '}
        <Typography.Code>onOpenChange</Typography.Code> for simple state management.
      </Typography.Paragraph>
      <View className="items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <Text className="text-xs text-muted">
          Status:{' '}
          <Text className="font-mono font-medium text-foreground">{isOpen ? 'open' : 'closed'}</Text>
        </Text>
        <View className="flex-row gap-2">
          <Button size="sm" variant="secondary" onPress={() => setIsOpen(true)}>
            Open Modal
          </Button>
          <Button size="sm" variant="tertiary" onPress={() => setIsOpen(!isOpen)}>
            Toggle
          </Button>
        </View>
      </View>
      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <Modal.Content className="sm:max-w-[360px]">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon className="bg-accent-soft">
              <Text className="text-base text-accent">✓</Text>
            </Modal.Icon>
            <Modal.Title>Controlled with useState()</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Typography.Paragraph>
              This modal is controlled by React's useState hook. Pass isOpen and onOpenChange props
              to manage the modal state externally.
            </Typography.Paragraph>
          </Modal.Body>
          <Modal.Footer>
            <Modal.Close>
              <Button variant="secondary">Cancel</Button>
            </Modal.Close>
            <Modal.Close>
              <Button>Confirm</Button>
            </Modal.Close>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </View>
  );
}`,
  'modal-with-form': `import { Button, Form, Input, Label, Modal, Surface, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

const contactFields = [
  { label: 'Name', placeholder: 'Enter your name', keyboardType: 'default' },
  { label: 'Email', placeholder: 'Enter your email', keyboardType: 'email-address' },
  { label: 'Phone', placeholder: 'Enter your phone number', keyboardType: 'phone-pad' },
  { label: 'Company', placeholder: 'Enter your company name', keyboardType: 'default' },
  { label: 'Message', placeholder: 'Enter your message', keyboardType: 'default' },
] as const;

export function ModalWithForm() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Modal.Trigger>
        <Button variant="secondary">Open Contact Form</Button>
      </Modal.Trigger>
      <Modal.Content placement="auto" className="sm:max-w-md">
        <Modal.CloseTrigger />
        <Modal.Header>
          <Modal.Icon className="bg-accent-soft">
            <Text className="text-base text-accent">✉</Text>
          </Modal.Icon>
          <Modal.Title>Contact Us</Modal.Title>
          <Modal.Description>
            Fill out the form below and we'll get back to you. The modal adapts automatically when
            the keyboard appears on mobile.
          </Modal.Description>
        </Modal.Header>
        <Form
          accessibilityLabel="Contact form"
          className="shrink"
          onSubmit={() => setIsOpen(false)}>
          <Modal.Body className="p-6">
            <Surface variant="default" className="flex flex-col gap-4">
              {contactFields.map(({ label, placeholder, keyboardType }) => (
                <TextField key={label} className="w-full">
                  <Label>{label}</Label>
                  <Input
                    variant="secondary"
                    placeholder={placeholder}
                    keyboardType={keyboardType}
                  />
                </TextField>
              ))}
            </Surface>
          </Modal.Body>
          <Modal.Footer>
            <Modal.Close>
              <Button variant="secondary">Cancel</Button>
            </Modal.Close>
            <Form.Submit>
              <Button>Send Message</Button>
            </Form.Submit>
          </Modal.Footer>
        </Form>
      </Modal.Content>
    </Modal>
  );
}`,
  'modal-custom-trigger': `import { Button, Modal, PressableFeedback, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function ModalCustomTrigger() {
  return (
    <Modal>
      <Modal.Trigger>
        <PressableFeedback
          webProps={{ 'aria-label': 'Settings' }}
          nativeProps={{ accessibilityLabel: 'Settings' }}
          className="flex-row items-center gap-3 rounded-2xl bg-surface p-4 shadow-xs">
          <PressableFeedback.Highlight />
          <View className="size-12 items-center justify-center rounded-xl bg-accent-soft">
            <Text className="text-xl text-accent">⚙</Text>
          </View>
          <View className="flex-1 gap-0.5">
            <Typography.Paragraph type="body-sm" weight="semibold">
              Settings
            </Typography.Paragraph>
            <Typography.Paragraph type="body-xs" color="muted">
              Manage your preferences
            </Typography.Paragraph>
          </View>
        </PressableFeedback>
      </Modal.Trigger>
      <Modal.Content className="sm:max-w-[360px]">
        <Modal.CloseTrigger />
        <Modal.Header>
          <Modal.Icon className="bg-accent-soft">
            <Text className="text-base text-accent">⚙</Text>
          </Modal.Icon>
          <Modal.Title>Settings</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Typography.Paragraph>
            Use <Typography.Code>Modal.Trigger</Typography.Code> to create custom trigger elements
            beyond standard buttons. This example shows a card-style trigger with icons and
            descriptive text.
          </Typography.Paragraph>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>
            <Button variant="secondary">Cancel</Button>
          </Modal.Close>
          <Modal.Close>
            <Button>Save</Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}`,
  'modal-backdrop-variants': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const modalBackdrops = ['opaque', 'blur', 'transparent'] as const;

export function ModalBackdropVariants() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {modalBackdrops.map((variant) => {
        const name = variant.charAt(0).toUpperCase() + variant.slice(1);
        return (
          <Modal key={variant}>
            <Modal.Trigger>
              <Button variant="secondary">{name}</Button>
            </Modal.Trigger>
            <Modal.Content variant={variant} className="sm:max-w-[360px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon className="bg-default">
                  <Text className="text-base text-foreground">🚀</Text>
                </Modal.Icon>
                <Modal.Title>{\`Backdrop: \${name}\`}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Typography.Paragraph>
                  This modal uses the <Typography.Code>{variant}</Typography.Code> backdrop variant.
                  Compare the different visual effects: opaque provides full opacity, blur adds a
                  backdrop filter, and transparent removes the background.
                </Typography.Paragraph>
              </Modal.Body>
              <Modal.Footer>
                <Modal.Close>
                  <Button className="w-full">Continue</Button>
                </Modal.Close>
              </Modal.Footer>
            </Modal.Content>
          </Modal>
        );
      })}
    </View>
  );
}`,
  'modal-custom-backdrop': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function ModalCustomBackdrop() {
  return (
    <Modal>
      <Modal.Trigger>
        <Button variant="secondary">Custom Backdrop</Button>
      </Modal.Trigger>
      <Modal.Content
        variant="blur"
        className="sm:max-w-[360px]"
        webProps={{
          backdrop: {
            style: {
              backgroundImage:
                'linear-gradient(to top, rgb(0 0 0 / 0.8), rgb(0 0 0 / 0.4), transparent)',
            },
          },
        }}
        nativeProps={{ overlay: { style: { backgroundColor: 'rgba(0, 0, 0, 0.6)' } } }}>
        <Modal.Header className="items-center">
          <Modal.Icon className="bg-accent-soft">
            <Text className="text-base text-accent">✦</Text>
          </Modal.Icon>
          <Modal.Title className="text-center">Premium Backdrop</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Typography.Paragraph>
            This backdrop features a sophisticated gradient that transitions from a dark color at
            the bottom to complete transparency at the top, combined with a smooth blur effect. The
            gradient automatically adapts its intensity for optimal contrast in both light and dark
            modes.
          </Typography.Paragraph>
        </Modal.Body>
        <Modal.Footer className="flex-col-reverse">
          <Modal.Close>
            <Button className="w-full">Amazing!</Button>
          </Modal.Close>
          <Modal.Close>
            <Button className="w-full" variant="secondary">
              Close
            </Button>
          </Modal.Close>
        </Modal.Footer>
        <Modal.CloseTrigger />
      </Modal.Content>
    </Modal>
  );
}`,
  'modal-dismiss-behavior': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function ModalDismissBehavior() {
  return (
    <View className="w-full max-w-sm gap-6">
      <View className="items-start gap-2">
        <Typography.Heading type="h4">isDismissable</Typography.Heading>
        <Typography.Paragraph type="body-sm" color="muted">
          Controls whether the modal can be dismissed by pressing the backdrop, Escape, or the
          Android back button. Defaults to <Typography.Code>true</Typography.Code>. Set to{' '}
          <Typography.Code>false</Typography.Code> to require an explicit close action.
        </Typography.Paragraph>
        <Modal>
          <Modal.Trigger>
            <Button variant="secondary">Open Modal</Button>
          </Modal.Trigger>
          <Modal.Content isDismissable={false} className="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-default">
                <Text className="text-base text-foreground">ⓘ</Text>
              </Modal.Icon>
              <Modal.Title>isDismissable = false</Modal.Title>
              <Modal.Description>Pressing the backdrop won't close this modal</Modal.Description>
            </Modal.Header>
            <Modal.Body>
              <Typography.Paragraph>
                Try pressing outside this modal on the overlay - it won't close. You must use the
                close button to dismiss it.
              </Typography.Paragraph>
            </Modal.Body>
            <Modal.Footer>
              <Modal.Close>
                <Button className="w-full">Close</Button>
              </Modal.Close>
            </Modal.Footer>
          </Modal.Content>
        </Modal>
      </View>
      <View className="items-start gap-2">
        <Typography.Heading type="h4">Default dismissal</Typography.Heading>
        <Typography.Paragraph type="body-sm" color="muted">
          Without isDismissable, the backdrop, Escape, and the Android back button all close the
          modal.
        </Typography.Paragraph>
        <Modal>
          <Modal.Trigger>
            <Button variant="secondary">Open Modal</Button>
          </Modal.Trigger>
          <Modal.Content className="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-default">
                <Text className="text-base text-foreground">ⓘ</Text>
              </Modal.Icon>
              <Modal.Title>isDismissable = true</Modal.Title>
              <Modal.Description>Escape and the backdrop close this modal</Modal.Description>
            </Modal.Header>
            <Modal.Body>
              <Typography.Paragraph>
                Press Escape, press the backdrop, or use the close button to dismiss this modal.
              </Typography.Paragraph>
            </Modal.Body>
            <Modal.Footer>
              <Modal.Close>
                <Button className="w-full">Close</Button>
              </Modal.Close>
            </Modal.Footer>
          </Modal.Content>
        </Modal>
      </View>
    </View>
  );
}`,
  'modal-close-methods': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function ModalCloseMethods() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View className="w-full max-w-2xl gap-8">
      <View className="items-start gap-2">
        <Typography.Heading type="h4">Using Modal.Close</Typography.Heading>
        <Typography.Paragraph type="body-sm" color="muted">
          The simplest way to close a modal. Wrap any Button in Modal.Close; pressing it runs the
          button's own handler and then closes the modal.
        </Typography.Paragraph>
        <Modal>
          <Modal.Trigger>
            <Button variant="secondary">Open Modal</Button>
          </Modal.Trigger>
          <Modal.Content className="sm:max-w-[360px]">
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft">
                <Text className="text-base text-accent">ⓘ</Text>
              </Modal.Icon>
              <Modal.Title>Using Modal.Close</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Typography.Paragraph>
                Press either button below - both are wrapped in Modal.Close and will close the modal
                automatically.
              </Typography.Paragraph>
            </Modal.Body>
            <Modal.Footer>
              <Modal.Close>
                <Button variant="secondary">Cancel</Button>
              </Modal.Close>
              <Modal.Close>
                <Button>Confirm</Button>
              </Modal.Close>
            </Modal.Footer>
          </Modal.Content>
        </Modal>
      </View>
      <View className="items-start gap-2">
        <Typography.Heading type="h4">Using controlled state</Typography.Heading>
        <Typography.Paragraph type="body-sm" color="muted">
          Control isOpen yourself for full control over when and how to close the modal, allowing
          you to add custom logic before closing.
        </Typography.Paragraph>
        <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
          <Modal.Trigger>
            <Button variant="secondary">Open Modal</Button>
          </Modal.Trigger>
          <Modal.Content className="sm:max-w-[360px]">
            <Modal.Header>
              <Modal.Icon className="bg-success-soft">
                <Text className="text-base text-success">✓</Text>
              </Modal.Icon>
              <Modal.Title>Using controlled state</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Typography.Paragraph>
                The buttons below call setIsOpen(false). You can add validation or other logic
                before closing.
              </Typography.Paragraph>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onPress={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button onPress={() => setIsOpen(false)}>Confirm</Button>
            </Modal.Footer>
          </Modal.Content>
        </Modal>
      </View>
    </View>
  );
}`,
  'modal-custom-styles': `import { Button, Modal, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function ModalCustomStyles() {
  return (
    <Modal>
      <Modal.Trigger>
        <Button variant="secondary">Open</Button>
      </Modal.Trigger>
      <Modal.Content
        variant="blur"
        className="relative overflow-hidden border border-border/80 bg-surface/90 shadow-2xl android:bg-surface sm:max-w-[340px]">
        <View
          pointerEvents="none"
          className="absolute inset-x-0 top-0 h-20 bg-neutral-500/5"
          aria-hidden
        />
        <View
          pointerEvents="none"
          className="absolute inset-x-10 top-0 h-px bg-neutral-400/40"
          aria-hidden
        />
        <Modal.CloseTrigger />
        <Modal.Header className="relative">
          <Modal.Icon className="bg-neutral-100 dark:bg-neutral-800">
            <Text className="text-base text-neutral-700 dark:text-neutral-200">✓</Text>
          </Modal.Icon>
          <Modal.Title>Changes saved</Modal.Title>
        </Modal.Header>
        <Modal.Body className="relative">
          <Typography.Paragraph type="body-sm" color="muted">
            Your draft is synced across devices.
          </Typography.Paragraph>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>
            <Button className="w-full">Done</Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}`,
};
