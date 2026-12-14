/** Source for previews in alert-dialog.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const alertDialogCode: Partial<Record<string, string>> = {
  'alert-dialog-default': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function AlertDialogDefault() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger>
        <Button variant="danger">Delete Project</Button>
      </AlertDialog.Trigger>
      <AlertDialog.Content className="sm:max-w-[400px]">
        <AlertDialog.CloseTrigger />
        <AlertDialog.Header>
          <AlertDialog.Icon status="danger" />
          <AlertDialog.Title>Delete project permanently?</AlertDialog.Title>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Typography.Paragraph>
            This will permanently delete{' '}
            <Text className="font-semibold text-foreground">My Awesome Project</Text> and all of its
            data. This action cannot be undone.
          </Typography.Paragraph>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <AlertDialog.Close>
            <Button variant="tertiary">Cancel</Button>
          </AlertDialog.Close>
          <AlertDialog.Close>
            <Button variant="danger">Delete Project</Button>
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  );
}`,
  'alert-dialog-statuses': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const statusExamples = [
  {
    actions: { cancel: 'Stay Signed In', confirm: 'Sign Out' },
    body: "You'll need to sign in again to access your account. Any unsaved changes will be lost.",
    classNames: 'bg-accent-soft',
    header: 'Sign out of your account?',
    status: 'accent',
    trigger: 'Sign Out',
  },
  {
    actions: { cancel: 'Not Yet', confirm: 'Mark Complete' },
    body: 'This will mark the task as complete and notify all team members. The task will be moved to your completed list.',
    classNames: 'bg-success-soft',
    header: 'Complete this task?',
    status: 'success',
    trigger: 'Complete Task',
  },
  {
    actions: { cancel: 'Keep Editing', confirm: 'Discard' },
    body: 'You have unsaved changes that will be permanently lost. Are you sure you want to discard them?',
    classNames: 'bg-warning-soft',
    header: 'Discard unsaved changes?',
    status: 'warning',
    trigger: 'Discard Changes',
  },
  {
    actions: { cancel: 'Cancel', confirm: 'Delete Account' },
    body: 'This will permanently delete your account and remove all your data from our servers. This action is irreversible.',
    classNames: 'bg-danger-soft',
    header: 'Delete your account?',
    status: 'danger',
    trigger: 'Delete Account',
  },
] as const;

export function AlertDialogStatuses() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {statusExamples.map(({ actions, body, classNames, header, status, trigger }) => (
        <AlertDialog key={status}>
          <AlertDialog.Trigger>
            <Button variant="secondary" className={classNames}>
              {trigger}
            </Button>
          </AlertDialog.Trigger>
          <AlertDialog.Content className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status={status} />
              <AlertDialog.Title>{header}</AlertDialog.Title>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <Typography.Paragraph>{body}</Typography.Paragraph>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <AlertDialog.Close>
                <Button variant="tertiary">{actions.cancel}</Button>
              </AlertDialog.Close>
              <AlertDialog.Close>
                <Button variant={status === 'danger' ? 'danger' : 'primary'}>
                  {actions.confirm}
                </Button>
              </AlertDialog.Close>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog>
      ))}
    </View>
  );
}`,
  'alert-dialog-placements': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const alertPlacements = ['auto', 'top', 'center', 'bottom'] as const;

export function AlertDialogPlacements() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {alertPlacements.map((placement) => {
        const name = placement.charAt(0).toUpperCase() + placement.slice(1);
        return (
          <AlertDialog key={placement}>
            <AlertDialog.Trigger>
              <Button variant="secondary">{name}</Button>
            </AlertDialog.Trigger>
            <AlertDialog.Content placement={placement} className="sm:max-w-[400px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon status="accent" />
                <AlertDialog.Title>
                  {placement === 'auto' ? 'Auto Placement' : \`\${name} Position\`}
                </AlertDialog.Title>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <Typography.Paragraph>
                  {placement === 'auto'
                    ? 'Automatically positions at the bottom on mobile and center on desktop for optimal user experience.'
                    : \`This dialog is positioned at the \${placement} of the viewport. Critical confirmations are typically centered for maximum attention.\`}
                </Typography.Paragraph>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <AlertDialog.Close>
                  <Button variant="tertiary">Cancel</Button>
                </AlertDialog.Close>
                <AlertDialog.Close>
                  <Button>Confirm</Button>
                </AlertDialog.Close>
              </AlertDialog.Footer>
            </AlertDialog.Content>
          </AlertDialog>
        );
      })}
    </View>
  );
}`,
  'alert-dialog-sizes': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const alertSizes = ['xs', 'sm', 'md', 'lg', 'cover'] as const;

export function AlertDialogSizes() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {alertSizes.map((size) => {
        const name = size.charAt(0).toUpperCase() + size.slice(1);
        return (
          <AlertDialog key={size}>
            <AlertDialog.Trigger>
              <Button variant="secondary">{name}</Button>
            </AlertDialog.Trigger>
            <AlertDialog.Content size={size}>
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon className="bg-default">
                  <Text className="text-base text-foreground">🚀</Text>
                </AlertDialog.Icon>
                <AlertDialog.Title>{\`Size: \${name}\`}</AlertDialog.Title>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <Typography.Paragraph>
                  {size === 'cover'
                    ? 'This alert dialog uses the cover size variant. It spans the full screen with margins: 16px on mobile and 40px on desktop. Maintains rounded corners and standard padding. Perfect for critical confirmations that need maximum width while preserving alert dialog aesthetics.'
                    : \`This alert dialog uses the \${size} size variant. On mobile devices, all sizes adapt to near full-width for optimal viewing. On desktop, each size provides a different maximum width to suit various content needs.\`}
                </Typography.Paragraph>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <AlertDialog.Close>
                  <Button variant="tertiary">Cancel</Button>
                </AlertDialog.Close>
                <AlertDialog.Close>
                  <Button>Confirm</Button>
                </AlertDialog.Close>
              </AlertDialog.Footer>
            </AlertDialog.Content>
          </AlertDialog>
        );
      })}
    </View>
  );
}`,
  'alert-dialog-controlled': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function AlertDialogControlled() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View className="w-full max-w-md gap-3">
      <Typography.Heading type="h4">With React.useState()</Typography.Heading>
      <Typography.Paragraph type="body-sm" color="muted">
        Control the alert dialog with <Typography.Code>isOpen</Typography.Code> and{' '}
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
            Open Dialog
          </Button>
          <Button size="sm" variant="tertiary" onPress={() => setIsOpen(!isOpen)}>
            Toggle
          </Button>
        </View>
      </View>
      <AlertDialog isOpen={isOpen} onOpenChange={setIsOpen}>
        <AlertDialog.Content className="sm:max-w-[400px]">
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header>
            <AlertDialog.Icon status="accent" />
            <AlertDialog.Title>Controlled with useState()</AlertDialog.Title>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <Typography.Paragraph>
              This alert dialog is controlled by React's useState hook. Pass isOpen and onOpenChange
              props to manage the dialog state externally.
            </Typography.Paragraph>
          </AlertDialog.Body>
          <AlertDialog.Footer>
            <AlertDialog.Close>
              <Button variant="tertiary">Cancel</Button>
            </AlertDialog.Close>
            <AlertDialog.Close>
              <Button>Confirm</Button>
            </AlertDialog.Close>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
    </View>
  );
}`,
  'alert-dialog-custom-icon': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function AlertDialogCustomIcon() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger>
        <Button variant="secondary">Reset Password</Button>
      </AlertDialog.Trigger>
      <AlertDialog.Content className="sm:max-w-[400px]">
        <AlertDialog.CloseTrigger />
        <AlertDialog.Header>
          <AlertDialog.Icon status="warning">
            <Text className="text-base text-warning">🔓</Text>
          </AlertDialog.Icon>
          <AlertDialog.Title>Reset your password?</AlertDialog.Title>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Typography.Paragraph>
            We'll send a password reset link to your email address. You'll need to create a new
            password to regain access to your account.
          </Typography.Paragraph>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <AlertDialog.Close>
            <Button variant="tertiary">Cancel</Button>
          </AlertDialog.Close>
          <AlertDialog.Close>
            <Button>Send Reset Link</Button>
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  );
}`,
  'alert-dialog-custom-trigger': `import { AlertDialog, Button, PressableFeedback, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function AlertDialogCustomTrigger() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger>
        <PressableFeedback
          webProps={{ 'aria-label': 'Delete Item' }}
          nativeProps={{ accessibilityLabel: 'Delete Item' }}
          className="flex-row items-center gap-3 rounded-2xl bg-surface p-4 shadow-xs">
          <PressableFeedback.Highlight />
          <View className="size-12 items-center justify-center rounded-xl bg-danger-soft">
            <Text className="text-xl text-danger">🗑</Text>
          </View>
          <View className="flex-1 gap-0.5">
            <Typography.Paragraph type="body-sm" weight="semibold">
              Delete Item
            </Typography.Paragraph>
            <Typography.Paragraph type="body-xs" color="muted">
              Permanently remove this item
            </Typography.Paragraph>
          </View>
        </PressableFeedback>
      </AlertDialog.Trigger>
      <AlertDialog.Content className="sm:max-w-[400px]">
        <AlertDialog.CloseTrigger />
        <AlertDialog.Header>
          <AlertDialog.Icon status="danger">
            <Text className="text-base text-danger">🗑</Text>
          </AlertDialog.Icon>
          <AlertDialog.Title>Delete this item?</AlertDialog.Title>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Typography.Paragraph>
            Use <Typography.Code>AlertDialog.Trigger</Typography.Code> to create custom trigger
            elements beyond standard buttons. This example shows a card-style trigger with icons and
            descriptive text.
          </Typography.Paragraph>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <AlertDialog.Close>
            <Button variant="tertiary">Cancel</Button>
          </AlertDialog.Close>
          <AlertDialog.Close>
            <Button variant="danger">Delete Item</Button>
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  );
}`,
  'alert-dialog-backdrop-variants': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const alertBackdrops = [
  {
    variant: 'opaque',
    body: 'An opaque dark backdrop that completely obscures the background, providing maximum focus on the dialog.',
  },
  {
    variant: 'blur',
    body: 'A blurred backdrop that softly obscures the background while maintaining visual context.',
  },
  {
    variant: 'transparent',
    body: 'A transparent backdrop that keeps the background fully visible, useful for less critical confirmations.',
  },
] as const;

export function AlertDialogBackdropVariants() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {alertBackdrops.map(({ variant, body }) => {
        const name = variant.charAt(0).toUpperCase() + variant.slice(1);
        return (
          <AlertDialog key={variant}>
            <AlertDialog.Trigger>
              <Button variant="secondary">{name}</Button>
            </AlertDialog.Trigger>
            <AlertDialog.Content variant={variant} className="sm:max-w-[400px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon status="accent" />
                <AlertDialog.Title>{\`Backdrop: \${name}\`}</AlertDialog.Title>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <Typography.Paragraph>{body}</Typography.Paragraph>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <AlertDialog.Close>
                  <Button variant="tertiary">Cancel</Button>
                </AlertDialog.Close>
                <AlertDialog.Close>
                  <Button>Confirm</Button>
                </AlertDialog.Close>
              </AlertDialog.Footer>
            </AlertDialog.Content>
          </AlertDialog>
        );
      })}
    </View>
  );
}`,
  'alert-dialog-custom-backdrop': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function AlertDialogCustomBackdrop() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger>
        <Button variant="danger">Delete Account</Button>
      </AlertDialog.Trigger>
      <AlertDialog.Content
        variant="blur"
        className="sm:max-w-[420px]"
        webProps={{
          backdrop: {
            style: {
              backgroundImage:
                'linear-gradient(to top, rgb(69 10 10 / 0.9), rgb(69 10 10 / 0.5), transparent)',
            },
          },
        }}
        nativeProps={{ overlay: { style: { backgroundColor: 'rgba(69, 10, 10, 0.7)' } } }}>
        <AlertDialog.CloseTrigger />
        <AlertDialog.Header className="items-center">
          <AlertDialog.Icon status="danger">
            <Text className="text-base text-danger">⚠</Text>
          </AlertDialog.Icon>
          <AlertDialog.Title className="text-center">
            Permanently delete your account?
          </AlertDialog.Title>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Typography.Paragraph>
            This action cannot be undone. All your data, settings, and content will be permanently
            removed from our servers. The dramatic red backdrop emphasizes the severity and
            irreversibility of this decision.
          </Typography.Paragraph>
        </AlertDialog.Body>
        <AlertDialog.Footer className="flex-col-reverse">
          <AlertDialog.Close>
            <Button className="w-full">Keep Account</Button>
          </AlertDialog.Close>
          <AlertDialog.Close>
            <Button className="w-full" variant="danger">
              Delete Forever
            </Button>
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  );
}`,
  'alert-dialog-dismiss-behavior': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function AlertDialogDismissBehavior() {
  return (
    <View className="w-full max-w-sm gap-6">
      <View className="gap-2">
        <Typography.Heading type="h4">isDismissable = false</Typography.Heading>
        <Typography.Paragraph type="body-sm" color="muted">
          Alert dialogs require an explicit action, so isDismissable defaults to false: pressing the
          backdrop, Escape, or the Android back button does not close them.
        </Typography.Paragraph>
        <AlertDialog>
          <AlertDialog.Trigger>
            <Button variant="secondary">Open Alert Dialog</Button>
          </AlertDialog.Trigger>
          <AlertDialog.Content isDismissable={false} className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger">
                <Text className="text-base text-danger">ⓘ</Text>
              </AlertDialog.Icon>
              <AlertDialog.Title>isDismissable = false</AlertDialog.Title>
              <AlertDialog.Description>
                Pressing the backdrop won't close this alert dialog
              </AlertDialog.Description>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <Typography.Paragraph>
                Try pressing outside this alert dialog or pressing Escape - it won't close. You must
                use the action buttons to dismiss it.
              </Typography.Paragraph>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <AlertDialog.Close>
                <Button variant="tertiary">Cancel</Button>
              </AlertDialog.Close>
              <AlertDialog.Close>
                <Button>Confirm</Button>
              </AlertDialog.Close>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog>
      </View>
      <View className="gap-2">
        <Typography.Heading type="h4">isDismissable = true</Typography.Heading>
        <Typography.Paragraph type="body-sm" color="muted">
          Set isDismissable for less critical confirmations. The backdrop, Escape, and the Android
          back button then close the dialog.
        </Typography.Paragraph>
        <AlertDialog>
          <AlertDialog.Trigger>
            <Button variant="secondary">Open Alert Dialog</Button>
          </AlertDialog.Trigger>
          <AlertDialog.Content isDismissable className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="accent">
                <Text className="text-base text-accent">ⓘ</Text>
              </AlertDialog.Icon>
              <AlertDialog.Title>isDismissable = true</AlertDialog.Title>
              <AlertDialog.Description>Escape and the backdrop are enabled</AlertDialog.Description>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <Typography.Paragraph>
                Press Escape or the backdrop to dismiss this alert dialog without choosing an
                action.
              </Typography.Paragraph>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <AlertDialog.Close>
                <Button variant="tertiary">Cancel</Button>
              </AlertDialog.Close>
              <AlertDialog.Close>
                <Button>Confirm</Button>
              </AlertDialog.Close>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog>
      </View>
    </View>
  );
}`,
  'alert-dialog-close-methods': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function AlertDialogCloseMethods() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View className="w-full max-w-2xl gap-8">
      <View className="items-start gap-2">
        <Typography.Heading type="h4">Using AlertDialog.Close</Typography.Heading>
        <Typography.Paragraph type="body-sm" color="muted">
          The simplest way to close a dialog. Wrap any Button in AlertDialog.Close; pressing it runs
          the button's own handler and then closes the dialog.
        </Typography.Paragraph>
        <AlertDialog>
          <AlertDialog.Trigger>
            <Button variant="secondary">Open Dialog</Button>
          </AlertDialog.Trigger>
          <AlertDialog.Content className="sm:max-w-[400px]">
            <AlertDialog.Header>
              <AlertDialog.Icon status="accent" />
              <AlertDialog.Title>Using AlertDialog.Close</AlertDialog.Title>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <Typography.Paragraph>
                Press either button below - both are wrapped in AlertDialog.Close and will close the
                dialog automatically.
              </Typography.Paragraph>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <AlertDialog.Close>
                <Button variant="tertiary">Cancel</Button>
              </AlertDialog.Close>
              <AlertDialog.Close>
                <Button>Confirm</Button>
              </AlertDialog.Close>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog>
      </View>
      <View className="items-start gap-2">
        <Typography.Heading type="h4">Using controlled state</Typography.Heading>
        <Typography.Paragraph type="body-sm" color="muted">
          Control isOpen yourself for full control over when and how to close the dialog, allowing
          you to add custom logic before closing.
        </Typography.Paragraph>
        <AlertDialog isOpen={isOpen} onOpenChange={setIsOpen}>
          <AlertDialog.Trigger>
            <Button variant="secondary">Open Dialog</Button>
          </AlertDialog.Trigger>
          <AlertDialog.Content className="sm:max-w-[400px]">
            <AlertDialog.Header>
              <AlertDialog.Icon status="success" />
              <AlertDialog.Title>Using controlled state</AlertDialog.Title>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <Typography.Paragraph>
                The buttons below call setIsOpen(false). You can add validation or other logic
                before closing.
              </Typography.Paragraph>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button variant="tertiary" onPress={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button onPress={() => setIsOpen(false)}>Confirm</Button>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog>
      </View>
    </View>
  );
}`,
  'alert-dialog-custom-styles': `import { AlertDialog, Button, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function AlertDialogCustomStyles() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger>
        <Button variant="secondary">Sign out</Button>
      </AlertDialog.Trigger>
      <AlertDialog.Content
        variant="blur"
        className="relative overflow-hidden border border-border/80 bg-surface shadow-2xl sm:max-w-[400px]">
        <View
          pointerEvents="none"
          className="absolute inset-x-0 top-0 h-24 bg-accent/5"
          aria-hidden
        />
        <View
          pointerEvents="none"
          className="absolute inset-x-8 top-0 h-px bg-accent/35"
          aria-hidden
        />
        <AlertDialog.Header className="relative">
          <AlertDialog.Icon status="accent" />
          <AlertDialog.Title>Sign out of your account?</AlertDialog.Title>
        </AlertDialog.Header>
        <AlertDialog.Body className="relative">
          <Typography.Paragraph color="muted">
            You will be signed out on this device. Unsaved work in{' '}
            <Text className="font-semibold text-foreground">Acme Workspace</Text> may be lost unless
            it was saved to the cloud.
          </Typography.Paragraph>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <AlertDialog.Close>
            <Button variant="tertiary">Stay signed in</Button>
          </AlertDialog.Close>
          <AlertDialog.Close>
            <Button>Sign out</Button>
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  );
}`,
};
