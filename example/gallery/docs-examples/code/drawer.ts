/** Source for previews in drawer.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const drawerCode: Partial<Record<string, string>> = {
  'drawer-basic': `import { Button, Drawer, Typography } from '@nh-kng/react-native-heroui';

export function DrawerBasic() {
  return (
    <Drawer>
      <Drawer.Trigger>
        <Button variant="secondary">Open Drawer</Button>
      </Drawer.Trigger>
      <Drawer.Content placement="right">
        <Drawer.Header>
          <Drawer.Title>Drawer Title</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          <Typography.Paragraph>
            This drawer slides in from the right edge of the screen. It is built on the HeroUI
            drawer for web and an animated panel for native.
          </Typography.Paragraph>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close>
            <Button variant="secondary">Cancel</Button>
          </Drawer.Close>
          <Drawer.Close>
            <Button>Confirm</Button>
          </Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}`,
  'drawer-placements': `import { Button, Drawer, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const drawerPlacements = ['bottom', 'top', 'left', 'right'] as const;

export function DrawerPlacements() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {drawerPlacements.map((placement) => {
        const name = placement.charAt(0).toUpperCase() + placement.slice(1);
        return (
          <Drawer key={placement}>
            <Drawer.Trigger>
              <Button variant="secondary">{name}</Button>
            </Drawer.Trigger>
            <Drawer.Content placement={placement}>
              <Drawer.CloseTrigger />
              {placement === 'bottom' && <Drawer.Handle />}
              <Drawer.Header>
                <Drawer.Title>{\`\${name} Drawer\`}</Drawer.Title>
              </Drawer.Header>
              <Drawer.Body>
                <Typography.Paragraph>
                  This drawer slides in from the{' '}
                  <Text className="font-semibold text-foreground">{placement}</Text> edge of the
                  screen.
                </Typography.Paragraph>
              </Drawer.Body>
              <Drawer.Footer>
                <Drawer.Close>
                  <Button variant="secondary">Cancel</Button>
                </Drawer.Close>
                <Drawer.Close>
                  <Button>Done</Button>
                </Drawer.Close>
              </Drawer.Footer>
              {placement === 'top' && <Drawer.Handle />}
            </Drawer.Content>
          </Drawer>
        );
      })}
    </View>
  );
}`,
  'drawer-non-dismissable': `import { Button, Drawer, Typography } from '@nh-kng/react-native-heroui';

export function DrawerNonDismissable() {
  return (
    <Drawer>
      <Drawer.Trigger>
        <Button variant="secondary">Important Action</Button>
      </Drawer.Trigger>
      <Drawer.Content isDismissable={false}>
        <Drawer.Header>
          <Drawer.Title>Confirm Action</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          <Typography.Paragraph>
            This drawer cannot be dismissed by pressing outside or dragging. You must use one of the
            buttons below.
          </Typography.Paragraph>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close>
            <Button variant="secondary">Cancel</Button>
          </Drawer.Close>
          <Drawer.Close>
            <Button>Confirm</Button>
          </Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}`,
  'drawer-scrollable-content': `import { Button, Drawer, Typography } from '@nh-kng/react-native-heroui';

export function DrawerScrollableContent() {
  return (
    <Drawer>
      <Drawer.Trigger>
        <Button variant="secondary">Terms & Conditions</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Handle />
        <Drawer.CloseTrigger />
        <Drawer.Header>
          <Drawer.Title>Terms & Conditions</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          {Array.from({ length: 20 }, (_, i) => (
            <Typography.Paragraph key={i} className="mb-3">
              {\`Paragraph \${i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam.\`}
            </Typography.Paragraph>
          ))}
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close>
            <Button variant="secondary">Decline</Button>
          </Drawer.Close>
          <Drawer.Close>
            <Button>Accept</Button>
          </Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}`,
  'drawer-controlled': `import { Button, Drawer, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function DrawerControlled() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View className="w-full max-w-md gap-3">
      <Typography.Heading type="h4">With React.useState()</Typography.Heading>
      <Typography.Paragraph type="body-sm" color="muted">
        Control the drawer with <Typography.Code>isOpen</Typography.Code> and{' '}
        <Typography.Code>onOpenChange</Typography.Code> for simple state management.
      </Typography.Paragraph>
      <View className="items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <Typography.Paragraph type="body-xs" color="muted">
          Status:{' '}
          <Text className="font-mono font-medium text-foreground">
            {isOpen ? 'open' : 'closed'}
          </Text>
        </Typography.Paragraph>
        <View className="flex-row gap-2">
          <Button size="sm" variant="secondary" onPress={() => setIsOpen(true)}>
            Open Drawer
          </Button>
          <Button size="sm" variant="tertiary" onPress={() => setIsOpen(!isOpen)}>
            Toggle
          </Button>
        </View>
      </View>
      <Drawer isOpen={isOpen} onOpenChange={setIsOpen}>
        <Drawer.Content placement="right">
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Title>Controlled with useState()</Drawer.Title>
          </Drawer.Header>
          <Drawer.Body>
            <Typography.Paragraph>
              This drawer is controlled by React's useState hook. Pass isOpen and onOpenChange props
              to manage the drawer state externally.
            </Typography.Paragraph>
          </Drawer.Body>
          <Drawer.Footer>
            <Drawer.Close>
              <Button variant="secondary">Close</Button>
            </Drawer.Close>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </View>
  );
}`,
  'drawer-with-form': `import { Button, Drawer, Form, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const profileFields = [
  { label: 'Name', placeholder: 'Enter your name', keyboardType: 'default' },
  { label: 'Email', placeholder: 'Enter your email', keyboardType: 'email-address' },
  { label: 'Bio', placeholder: 'Tell us about yourself', keyboardType: 'default' },
] as const;

export function DrawerWithForm() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Drawer isOpen={isOpen} onOpenChange={setIsOpen}>
      <Drawer.Trigger>
        <Button variant="secondary">Edit Profile</Button>
      </Drawer.Trigger>
      <Drawer.Content placement="right">
        <Drawer.CloseTrigger />
        <Drawer.Header>
          <Drawer.Title>Edit Profile</Drawer.Title>
        </Drawer.Header>
        <Form accessibilityLabel="Profile" onSubmit={() => setIsOpen(false)} className="flex-1">
          <Drawer.Body className="gap-4">
            {profileFields.map(({ label, placeholder, keyboardType }) => (
              <TextField key={label} className="w-full">
                <Label>{label}</Label>
                <Input variant="secondary" placeholder={placeholder} keyboardType={keyboardType} />
              </TextField>
            ))}
          </Drawer.Body>
          <Drawer.Footer>
            <Drawer.Close>
              <Button variant="secondary">Cancel</Button>
            </Drawer.Close>
            <Form.Submit>
              <Button>Save Changes</Button>
            </Form.Submit>
          </Drawer.Footer>
        </Form>
      </Drawer.Content>
    </Drawer>
  );
}`,
  'drawer-navigation': `import { Button, Drawer, Label, PressableFeedback, Typography } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

const navItems = [
  { icon: '⌂', label: 'Home' },
  { icon: '⌕', label: 'Search' },
  { icon: '🔔', label: 'Notifications' },
  { icon: '✉', label: 'Messages' },
  { icon: '👤', label: 'Profile' },
  { icon: '⚙', label: 'Settings' },
];

export function DrawerNavigation() {
  return (
    <Drawer>
      <Drawer.Trigger>
        <Button variant="secondary">
          <Text className="text-base text-foreground">☰</Text>
          <Button.Label>Menu</Button.Label>
        </Button>
      </Drawer.Trigger>
      <Drawer.Content placement="left">
        <Drawer.CloseTrigger />
        <Drawer.Header>
          <Drawer.Title>Navigation</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body className="gap-1">
          {navItems.map((item) => (
            <Drawer.Close key={item.label}>
              <PressableFeedback className="flex-row items-center gap-3 rounded-xl px-3 py-2.5">
                <PressableFeedback.Highlight />
                <Text className="w-5 text-center text-base text-muted">{item.icon}</Text>
                <Typography.Paragraph type="body-sm">{item.label}</Typography.Paragraph>
              </PressableFeedback>
            </Drawer.Close>
          ))}
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  );
}`,
  'drawer-backdrop-variants': `import { Button, Drawer, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const drawerBackdrops = ['opaque', 'blur', 'transparent'] as const;

export function DrawerBackdropVariants() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {drawerBackdrops.map((variant) => {
        const name = variant.charAt(0).toUpperCase() + variant.slice(1);
        return (
          <Drawer key={variant}>
            <Drawer.Trigger>
              <Button variant="secondary">{name}</Button>
            </Drawer.Trigger>
            <Drawer.Content variant={variant}>
              <Drawer.Handle />
              <Drawer.CloseTrigger />
              <Drawer.Header>
                <Drawer.Title>{\`Backdrop: \${name}\`}</Drawer.Title>
              </Drawer.Header>
              <Drawer.Body>
                <Typography.Paragraph>
                  This drawer uses the <Typography.Code>{variant}</Typography.Code> backdrop
                  variant.
                </Typography.Paragraph>
              </Drawer.Body>
              <Drawer.Footer>
                <Drawer.Close>
                  <Button className="w-full">Close</Button>
                </Drawer.Close>
              </Drawer.Footer>
            </Drawer.Content>
          </Drawer>
        );
      })}
    </View>
  );
}`,
  'drawer-custom-styles': `import { Button, Drawer, Typography } from '@nh-kng/react-native-heroui';

export function DrawerCustomStyles() {
  return (
    <Drawer>
      <Drawer.Trigger>
        <Button variant="secondary">Open filters</Button>
      </Drawer.Trigger>
      <Drawer.Content
        placement="right"
        variant="blur"
        className="border-l border-border/80 bg-surface">
        <Drawer.Header>
          <Drawer.Title className="text-foreground">Filters</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          <Typography.Paragraph type="body-sm" color="muted">
            Narrow results by status, owner, or date.
          </Typography.Paragraph>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close>
            <Button variant="secondary">Cancel</Button>
          </Drawer.Close>
          <Drawer.Close>
            <Button>Apply</Button>
          </Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}`,
};
