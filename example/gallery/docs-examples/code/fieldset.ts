/** Source for previews in fieldset.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const fieldsetCode: Partial<Record<string, string>> = {
  'fieldset-basic': `import {
  Button,
  Description,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

function profileErrors(profile: { name: string; email: string; bio: string }) {
  return {
    name: profile.name.length < 3 ? 'Name must be at least 3 characters' : null,
    email: !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(profile.email)
      ? 'Please enter a valid email address'
      : null,
    bio: profile.bio.length < 10 ? 'Bio must be at least 10 characters' : null,
  };
}

const emptyProfile = { name: '', email: '', bio: '' };

export function FieldsetBasic() {
  const [profile, setProfile] = useState(emptyProfile);
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);
  const errors = profileErrors(profile);
  const show = (key: keyof typeof errors) => (submitted ? errors[key] : null);
  const update = (key: keyof typeof emptyProfile) => (value: string) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };
  return (
    <Form
      accessibilityLabel="Profile settings"
      className="w-full max-w-96"
      onSubmit={() => {
        setSubmitted(true);
        setSaved(!Object.values(errors).some(Boolean));
      }}>
      <Fieldset>
        <Fieldset.Legend>Profile Settings</Fieldset.Legend>
        <Description>Update your profile information.</Description>
        <Fieldset.Group>
          <TextField isRequired isInvalid={!!show('name')}>
            <Label>Name</Label>
            <Input value={profile.name} onChangeText={update('name')} placeholder="John Doe" />
            <FieldError>{show('name')}</FieldError>
          </TextField>
          <TextField isRequired isInvalid={!!show('email')}>
            <Label>Email</Label>
            <Input
              value={profile.email}
              onChangeText={update('email')}
              keyboardType="email-address"
              placeholder="john@example.com"
            />
            <FieldError>{show('email')}</FieldError>
          </TextField>
          <TextField isRequired isInvalid={!!show('bio')}>
            <Label>Bio</Label>
            <TextArea
              value={profile.bio}
              onChangeText={update('bio')}
              placeholder="Tell us about yourself..."
            />
            <Description>Minimum 10 characters</Description>
            <FieldError>{show('bio')}</FieldError>
          </TextField>
        </Fieldset.Group>
        <Fieldset.Actions className="flex-wrap">
          <Form.Submit>
            <Button>
              <Text className="text-sm text-accent-foreground">💾</Text>
              <Button.Label>Save changes</Button.Label>
            </Button>
          </Form.Submit>
          <Button
            variant="secondary"
            onPress={() => {
              setProfile(emptyProfile);
              setSubmitted(false);
              setSaved(false);
            }}>
            Cancel
          </Button>
        </Fieldset.Actions>
        {saved && (
          <Typography.Paragraph type="body-sm" color="muted">
            Form submitted successfully!
          </Typography.Paragraph>
        )}
      </Fieldset>
    </Form>
  );
}`,
  'fieldset-on-surface': `import {
  Button,
  Description,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  Surface,
  TextArea,
  TextField,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

function surfaceProfileErrors(profile: { name: string; email: string; bio: string }) {
  return {
    name: profile.name.length < 3 ? 'Name must be at least 3 characters' : null,
    email: !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(profile.email)
      ? 'Please enter a valid email address'
      : null,
    bio: profile.bio.length < 10 ? 'Bio must be at least 10 characters' : null,
  };
}

const emptySurfaceProfile = { name: '', email: '', bio: '' };

export function FieldsetOnSurface() {
  const [profile, setProfile] = useState(emptySurfaceProfile);
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);
  const errors = surfaceProfileErrors(profile);
  const show = (key: keyof typeof errors) => (submitted ? errors[key] : null);
  const update = (key: keyof typeof emptySurfaceProfile) => (value: string) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };
  return (
    <View className="items-center justify-center rounded-3xl bg-surface p-6">
      <Surface className="w-full">
        <Form
          accessibilityLabel="Profile settings"
          onSubmit={() => {
            setSubmitted(true);
            setSaved(!Object.values(errors).some(Boolean));
          }}>
          <Fieldset className="w-full">
            <Fieldset.Legend>Profile Settings</Fieldset.Legend>
            <Description>Update your profile information.</Description>
            <Fieldset.Group>
              <TextField isRequired isInvalid={!!show('name')}>
                <Label>Name</Label>
                <Input
                  variant="secondary"
                  value={profile.name}
                  onChangeText={update('name')}
                  placeholder="John Doe"
                />
                <FieldError>{show('name')}</FieldError>
              </TextField>
              <TextField isRequired isInvalid={!!show('email')}>
                <Label>Email</Label>
                <Input
                  variant="secondary"
                  value={profile.email}
                  onChangeText={update('email')}
                  keyboardType="email-address"
                  placeholder="john@example.com"
                />
                <FieldError>{show('email')}</FieldError>
              </TextField>
              <TextField isRequired isInvalid={!!show('bio')}>
                <Label>Bio</Label>
                <TextArea
                  webProps={{ variant: 'secondary' }}
                  nativeProps={{ variant: 'secondary' }}
                  value={profile.bio}
                  onChangeText={update('bio')}
                  placeholder="Tell us about yourself..."
                />
                <Description>Minimum 10 characters</Description>
                <FieldError>{show('bio')}</FieldError>
              </TextField>
            </Fieldset.Group>
            <Fieldset.Actions className="flex-wrap">
              <Form.Submit>
                <Button>
                  <Text className="text-sm text-accent-foreground">💾</Text>
                  <Button.Label>Save changes</Button.Label>
                </Button>
              </Form.Submit>
              <Button
                variant="tertiary"
                onPress={() => {
                  setProfile(emptySurfaceProfile);
                  setSubmitted(false);
                  setSaved(false);
                }}>
                Cancel
              </Button>
            </Fieldset.Actions>
            {saved && (
              <Typography.Paragraph type="body-sm" color="muted">
                Form submitted successfully!
              </Typography.Paragraph>
            )}
          </Fieldset>
        </Form>
      </Surface>
    </View>
  );
}`,
  'fieldset-custom-styles': `import {
  Button,
  Description,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

function styledProfileErrors(profile: { name: string; email: string; bio: string }) {
  return {
    name: profile.name.length < 3 ? 'Name must be at least 3 characters' : null,
    email: !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(profile.email)
      ? 'Please enter a valid email address'
      : null,
    bio: profile.bio.length < 10 ? 'Bio must be at least 10 characters' : null,
  };
}

const emptyStyledProfile = { name: '', email: '', bio: '' };

const fieldsetShell = 'rounded-xl border border-border/70 bg-neutral-50 p-4 dark:bg-neutral-900';

const fieldsetField = 'rounded-xl border border-border/80 bg-surface shadow-sm';

export function FieldsetCustomStyles() {
  const [profile, setProfile] = useState(emptyStyledProfile);
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);
  const errors = styledProfileErrors(profile);
  const show = (key: keyof typeof errors) => (submitted ? errors[key] : null);
  const update = (key: keyof typeof emptyStyledProfile) => (value: string) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };
  return (
    <Form
      accessibilityLabel="Profile settings"
      className="w-full max-w-96"
      onSubmit={() => {
        setSubmitted(true);
        setSaved(!Object.values(errors).some(Boolean));
      }}>
      <Fieldset className={fieldsetShell}>
        <Fieldset.Legend className="font-medium text-neutral-800 dark:text-neutral-100 web:float-left">
          Profile Settings
        </Fieldset.Legend>
        <Description className="text-neutral-600 dark:text-neutral-400">
          Update your profile information.
        </Description>
        <Fieldset.Group>
          <TextField isRequired isInvalid={!!show('name')}>
            <Label>Name</Label>
            <Input
              className={fieldsetField}
              value={profile.name}
              onChangeText={update('name')}
              placeholder="John Doe"
            />
            <FieldError>{show('name')}</FieldError>
          </TextField>
          <TextField isRequired isInvalid={!!show('email')}>
            <Label>Email</Label>
            <Input
              className={fieldsetField}
              value={profile.email}
              onChangeText={update('email')}
              keyboardType="email-address"
              placeholder="john@example.com"
            />
            <FieldError>{show('email')}</FieldError>
          </TextField>
          <TextField isRequired isInvalid={!!show('bio')}>
            <Label>Bio</Label>
            <TextArea
              className={fieldsetField}
              value={profile.bio}
              onChangeText={update('bio')}
              placeholder="Tell us about yourself..."
            />
            <Description>Minimum 10 characters</Description>
            <FieldError>{show('bio')}</FieldError>
          </TextField>
        </Fieldset.Group>
        <Fieldset.Actions className="flex-wrap">
          <Form.Submit>
            <Button>
              <Text className="text-sm text-accent-foreground">💾</Text>
              <Button.Label>Save changes</Button.Label>
            </Button>
          </Form.Submit>
          <Button
            variant="secondary"
            onPress={() => {
              setProfile(emptyStyledProfile);
              setSubmitted(false);
              setSaved(false);
            }}>
            Cancel
          </Button>
        </Fieldset.Actions>
        {saved && (
          <Typography.Paragraph type="body-sm" color="muted">
            Form submitted successfully!
          </Typography.Paragraph>
        )}
      </Fieldset>
    </Form>
  );
}`,
};
