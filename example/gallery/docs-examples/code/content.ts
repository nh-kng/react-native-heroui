/** Source for Alert, Avatar, Card, Chip, Separator, Skeleton, Spinner, Surface, and Typography previews, keyed by upstream preview ID. */
export const contentCode: Partial<Record<string, string>> = {
  'alert-basic': `import { Alert } from '@nh-kng/react-native-heroui';

const alerts = [
  {
    status: 'default',
    title: 'New features available',
    description:
      'Check out our latest updates including dark mode support and improved accessibility features.',
  },
  {
    status: 'accent',
    title: 'New features available',
    description:
      'Check out our latest updates including dark mode support and improved accessibility features.',
  },
  {
    status: 'success',
    title: 'Profile updated successfully',
    description:
      'Check out our latest updates including dark mode support and improved accessibility features.',
  },
  {
    status: 'warning',
    title: 'Scheduled maintenance',
    description:
      'Check out our latest updates including dark mode support and improved accessibility features.',
  },
  {
    status: 'danger',
    title: 'Unable to connect to server',
    description: 'Check your details and try again.',
  },
] as const;

export function Basic() {
  return (
    <>
      {alerts.map(({ status, title, description }) => (
        <Alert key={status} status={status}>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{title}</Alert.Title>
            <Alert.Description>{description}</Alert.Description>
          </Alert.Content>
        </Alert>
      ))}
    </>
  );
}`,
  'alert-custom-styles': `import { Alert } from '@nh-kng/react-native-heroui';

const alerts = [
  {
    status: 'default',
    title: 'New features available',
    description:
      'Check out our latest updates including dark mode support and improved accessibility features.',
  },
  {
    status: 'accent',
    title: 'New features available',
    description:
      'Check out our latest updates including dark mode support and improved accessibility features.',
  },
  {
    status: 'success',
    title: 'Profile updated successfully',
    description:
      'Check out our latest updates including dark mode support and improved accessibility features.',
  },
  {
    status: 'warning',
    title: 'Scheduled maintenance',
    description:
      'Check out our latest updates including dark mode support and improved accessibility features.',
  },
  {
    status: 'danger',
    title: 'Unable to connect to server',
    description: 'Check your details and try again.',
  },
] as const;

export function CustomStyles() {
  return (
    <>
      {alerts.map(({ status, title, description }) => (
        <Alert key={status} status={status} className="rounded-2xl border border-purple-500">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{title}</Alert.Title>
            <Alert.Description>{description}</Alert.Description>
          </Alert.Content>
        </Alert>
      ))}
    </>
  );
}`,
  'avatar-basic': `import { Avatar } from '@nh-kng/react-native-heroui';

const portrait = 'https://img.heroui.chat/image/avatar?w=400&h=400&u=3';

export function Basic() {
  return (
    <Avatar>
      <Avatar.Image src={portrait} alt="Jane Doe" />
      <Avatar.Fallback>JD</Avatar.Fallback>
    </Avatar>
  );
}`,
  'avatar-custom-styles': `import { Avatar } from '@nh-kng/react-native-heroui';

const portrait = 'https://img.heroui.chat/image/avatar?w=400&h=400&u=3';

export function CustomStyles() {
  return (
    <Avatar className="rounded-xl border-2 border-purple-500">
      <Avatar.Image src={portrait} alt="Jane Doe" />
      <Avatar.Fallback>JD</Avatar.Fallback>
    </Avatar>
  );
}`,
  'avatar-sizes': `import { Avatar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const portrait = 'https://img.heroui.chat/image/avatar?w=400&h=400&u=3';

export function Sizes() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Avatar key={size} size={size}>
          <Avatar.Image src={portrait} alt="Jane Doe" />
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar>
      ))}
    </View>
  );
}`,
  'avatar-colors': `import { Avatar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Colors() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['default', 'accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Avatar key={color} color={color}>
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar>
      ))}
    </View>
  );
}`,
  'avatar-variants': `import { Avatar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Variants() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Avatar webProps={{ variant: 'soft' }} className="bg-accent/10">
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Avatar webProps={{ variant: 'default' }} className="bg-accent">
        <Avatar.Fallback
          className="web:text-accent-foreground"
          nativeProps={{ textProps: { className: 'text-accent-foreground' } }}>
          JD
        </Avatar.Fallback>
      </Avatar>
    </View>
  );
}`,
  'avatar-fallback': `import { Avatar } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function Fallback() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Avatar>
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>
          <Text className="text-base text-foreground">♙</Text>
        </Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Image src="data:image/png;base64,invalid" alt="Unavailable portrait" />
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar>
    </View>
  );
}`,
  'card-default': `import { Button, Card, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Default() {
  const [saved, setSaved] = useState(false);

  return (
    <Card>
      <Card.Header>
        <Card.Title>Become an Acme Creator!</Card.Title>
        <Card.Description>
          Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
          followers.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <Typography.Paragraph>
          Build accessible interfaces with carefully crafted components.
        </Typography.Paragraph>
      </Card.Body>
      <Card.Footer>
        <Button onPress={() => setSaved(!saved)}>
          <Button.Label>{saved ? 'Added to your collection' : 'Add to collection'}</Button.Label>
        </Button>
      </Card.Footer>
    </Card>
  );
}`,
  'card-variants': `import { Button, Card, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function VariantCard({
  variant,
}: {
  variant: 'default' | 'secondary' | 'tertiary' | 'transparent';
}) {
  const [saved, setSaved] = useState(false);

  return (
    <Card variant={variant}>
      <Card.Header>
        <Card.Title>{\`\${variant} card\`}</Card.Title>
        <Card.Description>
          Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
          followers.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <Typography.Paragraph>
          Build accessible interfaces with carefully crafted components.
        </Typography.Paragraph>
      </Card.Body>
      <Card.Footer>
        <Button onPress={() => setSaved(!saved)}>
          <Button.Label>{saved ? 'Added to your collection' : 'Add to collection'}</Button.Label>
        </Button>
      </Card.Footer>
    </Card>
  );
}

export function Variants() {
  return (
    <>
      {(['default', 'secondary', 'tertiary', 'transparent'] as const).map((variant) => (
        <VariantCard key={variant} variant={variant} />
      ))}
    </>
  );
}`,
  'card-horizontal': `import { Button, Card, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function Horizontal() {
  const [saved, setSaved] = useState(false);

  return (
    <Card className="flex-row flex-wrap">
      <Card.Header>
        <Card.Title>Become an Acme Creator!</Card.Title>
        <Card.Description>
          Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
          followers.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <Typography.Paragraph>
          Build accessible interfaces with carefully crafted components.
        </Typography.Paragraph>
      </Card.Body>
      <Card.Footer>
        <Button onPress={() => setSaved(!saved)}>
          <Button.Label>{saved ? 'Added to your collection' : 'Add to collection'}</Button.Label>
        </Button>
      </Card.Footer>
    </Card>
  );
}`,
  'card-with-avatar': `import { Avatar, Button, Card, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const portrait = 'https://img.heroui.chat/image/avatar?w=400&h=400&u=3';

export function WithAvatar() {
  const [saved, setSaved] = useState(false);

  return (
    <Card>
      <Card.Header>
        <Avatar>
          <Avatar.Image src={portrait} alt="Jane Doe" />
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar>
        <Card.Title>Become an Acme Creator!</Card.Title>
        <Card.Description>
          Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
          followers.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <Typography.Paragraph>
          Build accessible interfaces with carefully crafted components.
        </Typography.Paragraph>
      </Card.Body>
      <Card.Footer>
        <Button onPress={() => setSaved(!saved)}>
          <Button.Label>{saved ? 'Added to your collection' : 'Add to collection'}</Button.Label>
        </Button>
      </Card.Footer>
    </Card>
  );
}`,
  'card-with-images': `import { Button, Card, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Image } from 'react-native';

export function WithImages() {
  const [saved, setSaved] = useState(false);

  return (
    <Card>
      <Image
        source={{ uri: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/cherries.jpeg' }}
        accessibilityLabel="Cherries"
        className="h-45 rounded-xl"
      />
      <Card.Header>
        <Card.Title>Become an Acme Creator!</Card.Title>
        <Card.Description>
          Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
          followers.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <Typography.Paragraph>
          Build accessible interfaces with carefully crafted components.
        </Typography.Paragraph>
      </Card.Body>
      <Card.Footer>
        <Button onPress={() => setSaved(!saved)}>
          <Button.Label>{saved ? 'Added to your collection' : 'Add to collection'}</Button.Label>
        </Button>
      </Card.Footer>
    </Card>
  );
}`,
  'card-with-form': `import { Button, Card, Description, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function WithForm() {
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <Card>
      <Card.Header>
        <Card.Title>Create an account</Card.Title>
        <Card.Description>Enter your email to get started.</Card.Description>
      </Card.Header>
      <Card.Body>
        <TextField isInvalid={saved && !email.includes('@')}>
          <Label>Email</Label>
          <Input
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
          />
          <Description>
            {saved
              ? email.includes('@')
                ? \`Account draft created for \${email}\`
                : 'Enter a valid email address.'
              : 'Your information stays in this demo.'}
          </Description>
        </TextField>
      </Card.Body>
      <Card.Footer>
        <Button onPress={() => setSaved(!saved)}>
          <Button.Label>Create account draft</Button.Label>
        </Button>
      </Card.Footer>
    </Card>
  );
}`,
  'card-custom-styles': `import { Button, Card, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function CustomStyles() {
  const [saved, setSaved] = useState(false);

  return (
    <Card className="rounded-2xl border border-purple-500">
      <Card.Header>
        <Card.Title>Become an Acme Creator!</Card.Title>
        <Card.Description>
          Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
          followers.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <Typography.Paragraph>
          Build accessible interfaces with carefully crafted components.
        </Typography.Paragraph>
      </Card.Body>
      <Card.Footer>
        <Button onPress={() => setSaved(!saved)}>
          <Button.Label>{saved ? 'Added to your collection' : 'Add to collection'}</Button.Label>
        </Button>
      </Card.Footer>
    </Card>
  );
}`,
  'chip-basic': `import { Chip } from '@nh-kng/react-native-heroui';

export function Basic() {
  return (
    <Chip color="accent">
      <Chip.Label>New</Chip.Label>
    </Chip>
  );
}`,
  'chip-variants': `import { Chip } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Variants() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['primary', 'secondary', 'tertiary', 'soft'] as const).map((variant) => (
        <Chip key={variant} variant={variant}>
          <Chip.Label>{variant}</Chip.Label>
        </Chip>
      ))}
    </View>
  );
}`,
  'chip-statuses': `import { Chip } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Statuses() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['default', 'accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Chip key={color} color={color}>
          <Chip.Label>{color}</Chip.Label>
        </Chip>
      ))}
    </View>
  );
}`,
  'chip-with-icon': `import { Chip } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function WithIcon() {
  return (
    <Chip color="accent">
      <Text className="text-base text-accent-foreground">✓</Text>
      <Chip.Label>New</Chip.Label>
    </Chip>
  );
}`,
  'chip-custom-styles': `import { Chip } from '@nh-kng/react-native-heroui';

export function CustomStyles() {
  return (
    <Chip color="accent" className="rounded-md border border-purple-500">
      <Chip.Label>New</Chip.Label>
    </Chip>
  );
}`,
  'separator-basic': `import { Separator, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Basic() {
  return (
    <View className="gap-4">
      <Typography.Paragraph>HeroUI</Typography.Paragraph>
      <Separator />
      <Typography.Paragraph>Beautiful, fast and modern.</Typography.Paragraph>
    </View>
  );
}`,
  'separator-variants': `import { Separator, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const variants = [
  { variant: 'default', thickness: 1 },
  { variant: 'secondary', thickness: 2 },
  { variant: 'tertiary', thickness: 3 },
] as const;

export function Variants() {
  return (
    <>
      {variants.map(({ variant, thickness }) => (
        <View key={variant} className="gap-3">
          <Typography.Paragraph>{variant} variant</Typography.Paragraph>
          <Separator webProps={{ variant }} nativeProps={{ thickness }} />
        </View>
      ))}
    </>
  );
}`,
  'separator-with-surface': `import { Separator, Surface, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function WithSurface() {
  return (
    <Surface className="rounded-xl p-5">
      <View className="gap-4">
        <Typography.Paragraph>HeroUI</Typography.Paragraph>
        <Separator />
        <Typography.Paragraph>Beautiful, fast and modern.</Typography.Paragraph>
      </View>
    </Surface>
  );
}`,
  'separator-vertical': `import { Separator, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Vertical() {
  return (
    <View className="h-12 flex-row items-center gap-4">
      <Typography.Paragraph>HeroUI</Typography.Paragraph>
      <Separator orientation="vertical" />
      <Typography.Paragraph>Beautiful, fast and modern.</Typography.Paragraph>
    </View>
  );
}`,
  'separator-with-content': `import { Separator, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function WithContent() {
  return (
    <View className="gap-4">
      <Typography.Paragraph>HeroUI</Typography.Paragraph>
      <View className="flex-row flex-wrap items-center justify-center gap-3">
        <View className="flex-1">
          <Separator />
        </View>
        <Typography.Paragraph>OR</Typography.Paragraph>
        <View className="flex-1">
          <Separator />
        </View>
      </View>
      <Typography.Paragraph>Beautiful, fast and modern.</Typography.Paragraph>
    </View>
  );
}`,
  'separator-custom-styles': `import { Separator, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function CustomStyles() {
  return (
    <View className="gap-4">
      <Typography.Paragraph>HeroUI</Typography.Paragraph>
      <Separator className="bg-purple-500" />
      <Typography.Paragraph>Beautiful, fast and modern.</Typography.Paragraph>
    </View>
  );
}`,
  'skeleton-basic': `import { Skeleton, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Basic() {
  return (
    <View className="w-full gap-6">
      {([true, false] as const).map((loading) => (
        <View key={String(loading)} className="gap-3">
          <Typography.Paragraph weight="semibold">
            {loading ? 'Loading' : 'Loaded'}
          </Typography.Paragraph>
          <Skeleton isLoading={loading} className={loading ? 'h-24 w-full rounded-xl' : 'w-full'}>
            <Typography.Paragraph>Content loaded</Typography.Paragraph>
          </Skeleton>
          <Skeleton isLoading={loading} className={loading ? 'h-4 w-3/4 rounded-md' : 'w-full'}>
            <Typography.Paragraph>Your content is ready</Typography.Paragraph>
          </Skeleton>
          <Skeleton isLoading={loading} className={loading ? 'h-4 w-1/2 rounded-md' : 'w-full'}>
            <Typography.Paragraph>More details</Typography.Paragraph>
          </Skeleton>
        </View>
      ))}
    </View>
  );
}`,
  'skeleton-text-content': `import { Skeleton, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function TextContent() {
  return (
    <View className="w-full gap-6">
      {([true, false] as const).map((loading) => (
        <View key={String(loading)} className="gap-3">
          <Typography.Paragraph weight="semibold">
            {loading ? 'Loading' : 'Loaded'}
          </Typography.Paragraph>
          <Skeleton isLoading={loading} className={loading ? 'h-4 w-3/4 rounded-md' : 'w-full'}>
            <Typography.Paragraph>Your content is ready</Typography.Paragraph>
          </Skeleton>
          <Skeleton isLoading={loading} className={loading ? 'h-4 w-1/2 rounded-md' : 'w-full'}>
            <Typography.Paragraph>More details</Typography.Paragraph>
          </Skeleton>
        </View>
      ))}
    </View>
  );
}`,
  'skeleton-user-profile': `import { Avatar, Skeleton, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function UserProfile() {
  return (
    <View className="w-full gap-6">
      {([true, false] as const).map((loading) => (
        <View key={String(loading)} className="gap-3">
          <Typography.Paragraph weight="semibold">
            {loading ? 'Loading' : 'Loaded'}
          </Typography.Paragraph>
          <Skeleton isLoading={loading} className="size-12 rounded-full">
            <Avatar>
              <Avatar.Fallback>JD</Avatar.Fallback>
            </Avatar>
          </Skeleton>
          <Skeleton isLoading={loading} className={loading ? 'h-24 w-full rounded-xl' : 'w-full'}>
            <Typography.Paragraph>Content loaded</Typography.Paragraph>
          </Skeleton>
          <Skeleton isLoading={loading} className={loading ? 'h-4 w-3/4 rounded-md' : 'w-full'}>
            <Typography.Paragraph>Jane Doe</Typography.Paragraph>
          </Skeleton>
          <Skeleton isLoading={loading} className={loading ? 'h-4 w-1/2 rounded-md' : 'w-full'}>
            <Typography.Paragraph>More details</Typography.Paragraph>
          </Skeleton>
        </View>
      ))}
    </View>
  );
}`,
  'skeleton-list': `import { Skeleton, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function List() {
  return (
    <View className="w-full gap-6">
      {([true, false] as const).map((loading) => (
        <View key={String(loading)} className="gap-3">
          <Typography.Paragraph weight="semibold">
            {loading ? 'Loading' : 'Loaded'}
          </Typography.Paragraph>
          <View className="gap-4">
            {[1, 2, 3].map((item) => (
              <View key={item} className="w-full gap-3">
                <Skeleton isLoading={loading} className={loading ? 'h-24 w-full rounded-xl' : 'w-full'}>
                  <Typography.Paragraph>Content loaded</Typography.Paragraph>
                </Skeleton>
                <Skeleton isLoading={loading} className={loading ? 'h-4 w-3/4 rounded-md' : 'w-full'}>
                  <Typography.Paragraph>Your content is ready</Typography.Paragraph>
                </Skeleton>
                <Skeleton isLoading={loading} className={loading ? 'h-4 w-1/2 rounded-md' : 'w-full'}>
                  <Typography.Paragraph>More details</Typography.Paragraph>
                </Skeleton>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}`,
  'skeleton-grid': `import { Skeleton, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Grid() {
  return (
    <View className="w-full gap-6">
      {([true, false] as const).map((loading) => (
        <View key={String(loading)} className="gap-3">
          <Typography.Paragraph weight="semibold">
            {loading ? 'Loading' : 'Loaded'}
          </Typography.Paragraph>
          <View className="flex-row flex-wrap gap-4">
            {[1, 2, 3].map((item) => (
              <View key={item} className="min-w-28 flex-1 gap-3">
                <Skeleton isLoading={loading} className={loading ? 'h-24 w-full rounded-xl' : 'w-full'}>
                  <Typography.Paragraph>Content loaded</Typography.Paragraph>
                </Skeleton>
                <Skeleton isLoading={loading} className={loading ? 'h-4 w-3/4 rounded-md' : 'w-full'}>
                  <Typography.Paragraph>Your content is ready</Typography.Paragraph>
                </Skeleton>
                <Skeleton isLoading={loading} className={loading ? 'h-4 w-1/2 rounded-md' : 'w-full'}>
                  <Typography.Paragraph>More details</Typography.Paragraph>
                </Skeleton>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}`,
  'skeleton-animation-types': `import { Description, Skeleton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function AnimationTypes() {
  return (
    <>
      {(['shimmer', 'pulse', 'none'] as const).map((animationType) => (
        <View key={animationType} className="gap-3">
          <Description>{animationType}</Description>
          <Skeleton
            className="h-20 w-full rounded-lg"
            webProps={{ animationType }}
            nativeProps={{ variant: animationType }}
          />
          <Skeleton
            className="h-3 w-3/5 rounded-lg"
            webProps={{ animationType }}
            nativeProps={{ variant: animationType }}
          />
          <Skeleton
            className="h-3 w-4/5 rounded-lg"
            webProps={{ animationType }}
            nativeProps={{ variant: animationType }}
          />
        </View>
      ))}
    </>
  );
}`,
  'skeleton-custom-styles': `import { Skeleton, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function CustomStyles() {
  return (
    <View className="w-full gap-6">
      {([true, false] as const).map((loading) => (
        <View key={String(loading)} className="gap-3">
          <Typography.Paragraph weight="semibold">
            {loading ? 'Loading' : 'Loaded'}
          </Typography.Paragraph>
          <Skeleton isLoading={loading} className={loading ? 'h-24 w-full rounded-2xl bg-purple-200' : 'w-full'}>
            <Typography.Paragraph>Content loaded</Typography.Paragraph>
          </Skeleton>
          <Skeleton isLoading={loading} className={loading ? 'h-4 w-3/4 rounded-md' : 'w-full'}>
            <Typography.Paragraph>Your content is ready</Typography.Paragraph>
          </Skeleton>
          <Skeleton isLoading={loading} className={loading ? 'h-4 w-1/2 rounded-md' : 'w-full'}>
            <Typography.Paragraph>More details</Typography.Paragraph>
          </Skeleton>
        </View>
      ))}
    </View>
  );
}`,
  'spinner-basic': `import { Spinner } from '@nh-kng/react-native-heroui';

export function Basic() {
  return <Spinner />;
}`,
  'spinner-colors': `import { Spinner } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Colors() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Spinner key={color} color={color} />
      ))}
    </View>
  );
}`,
  'spinner-sizes': `import { Spinner } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Sizes() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Spinner key={size} size={size} />
      ))}
    </View>
  );
}`,
  'spinner-speed': `import { Description, Spinner } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const speeds = [
  { label: 'Slow', className: 'animate-[spin_1.5s_linear_infinite] motion-reduce:animate-none' },
  { label: 'Default', className: undefined },
  { label: 'Fast', className: 'animate-[spin_0.4s_linear_infinite] motion-reduce:animate-none' },
];

export function Speed() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {speeds.map(({ label, className }) => (
        <View key={label} className="items-center gap-2">
          <Spinner className={className} />
          <Description>{label}</Description>
        </View>
      ))}
    </View>
  );
}`,
  'spinner-custom-styles': `import { Spinner } from '@nh-kng/react-native-heroui';

export function CustomStyles() {
  return <Spinner className="size-12 text-purple-500" />;
}`,
  'surface-basic': `import { Surface, Typography } from '@nh-kng/react-native-heroui';

export function Basic() {
  return (
    <Surface variant="default" className="rounded-xl p-6">
      <Typography.Paragraph>Surface Content</Typography.Paragraph>
    </Surface>
  );
}`,
  'surface-variants': `import { Surface, Typography } from '@nh-kng/react-native-heroui';

export function Variants() {
  return (
    <>
      {(['default', 'secondary', 'tertiary', 'transparent'] as const).map((variant) => (
        <Surface key={variant} variant={variant} className="rounded-xl p-6">
          <Typography.Paragraph>
            {variant === 'default' ? 'Surface Content' : \`\${variant} surface\`}
          </Typography.Paragraph>
        </Surface>
      ))}
    </>
  );
}`,
  'surface-with-form-components': `import { Description, Input, Label, Surface, TextField } from '@nh-kng/react-native-heroui';

export function WithFormComponents() {
  return (
    <Surface variant="default" className="rounded-xl p-6">
      <TextField>
        <Label>Email</Label>
        <Input placeholder="you@example.com" />
        <Description>Form controls inside a surface.</Description>
      </TextField>
    </Surface>
  );
}`,
  'surface-custom-styles': `import { Surface, Typography } from '@nh-kng/react-native-heroui';

export function CustomStyles() {
  return (
    <Surface variant="default" className="rounded-2xl border border-purple-500 p-6">
      <Typography.Paragraph>Surface Content</Typography.Paragraph>
    </Surface>
  );
}`,
  'typography-default': `import { Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Default() {
  return (
    <View className="gap-4">
      <Typography.Heading type="h3">Beautiful typography</Typography.Heading>
      <Typography.Paragraph>
        Typography establishes a clear hierarchy, guides readers through content, and brings your
        interface to life.
      </Typography.Paragraph>
    </View>
  );
}`,
  'typography-typography-scale': `import { Typography } from '@nh-kng/react-native-heroui';

const headings = {
  h1: 'Build better interfaces',
  h2: 'Built for the intelligence age',
  h3: 'Pricing on your terms',
  h4: 'Apply to the startup program',
  h5: 'Card titles',
  h6: 'Smaller feature headers',
} as const;

export function TypographyScale() {
  return (
    <>
      {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((type) => (
        <Typography.Heading key={type} type={type}>
          {headings[type]}
        </Typography.Heading>
      ))}
      {(['body', 'body-sm', 'body-xs'] as const).map((type) => (
        <Typography.Paragraph key={type} type={type}>
          {type} — The quick brown fox jumps over the lazy dog.
        </Typography.Paragraph>
      ))}
    </>
  );
}`,
  'typography-primitives': `import { Typography } from '@nh-kng/react-native-heroui';

export function Primitives() {
  return (
    <>
      <Typography.Heading type="h3">Dashboard</Typography.Heading>
      <Typography.Paragraph>
        Convenience primitives are thin wrappers over Typography. Compose a paragraph with{' '}
        <Typography.Code>inline code</Typography.Code>.
      </Typography.Paragraph>
      <Typography.Paragraph weight="bold">Bold text</Typography.Paragraph>
      <Typography.Paragraph color="muted">Muted supporting text.</Typography.Paragraph>
    </>
  );
}`,
  'typography-prose': `import { Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Prose() {
  return (
    <View className="gap-4">
      <Typography.Heading type="h3">Beautiful typography</Typography.Heading>
      <Typography.Paragraph>
        Typography establishes a clear hierarchy, guides readers through content, and brings your
        interface to life.
      </Typography.Paragraph>
      <Typography.Heading type="h4">Getting started</Typography.Heading>
      <Typography.Paragraph>
        Compose headings and paragraphs to make your content easy to read. Use{' '}
        <Typography.Code>Typography.Code</Typography.Code> to call out inline code.
      </Typography.Paragraph>
    </View>
  );
}`,
  'typography-custom-styles': `import { Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function CustomStyles() {
  return (
    <View className="gap-4">
      <Typography.Heading type="h3" className="text-purple-600">
        Beautiful typography
      </Typography.Heading>
      <Typography.Paragraph>
        Typography establishes a clear hierarchy, guides readers through content, and brings your
        interface to life.
      </Typography.Paragraph>
    </View>
  );
}`,
};
