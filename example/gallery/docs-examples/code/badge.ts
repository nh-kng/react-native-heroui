/** Source for previews in badge.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const badgeCode: Partial<Record<string, string>> = {
  'badge-basic': `import { Avatar, Badge } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';

const ORANGE_AVATAR_URL =
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg';

const BLUE_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

export function BadgeBasic() {
  return (
    <View className="flex-row items-center gap-6">
      <Badge.Anchor>
        <UserAvatar />
        <Badge color="danger" size="sm">
          5
        </Badge>
      </Badge.Anchor>
      <Badge.Anchor>
        <UserAvatar fallback="AB" src={ORANGE_AVATAR_URL} />
        <Badge color="accent" size="sm">
          New
        </Badge>
      </Badge.Anchor>
      <Badge.Anchor>
        <UserAvatar fallback="CD" src={BLUE_AVATAR_URL} />
        <Badge color="success" placement="bottom-right" size="sm" />
      </Badge.Anchor>
    </View>
  );
}`,
  'badge-variants': `import { Avatar, Badge, Separator } from '@nh-kng/react-native-heroui';
import { Fragment } from 'react';
import { Text, View } from 'react-native';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

const variants = ['primary', 'secondary', 'soft'] as const;

const colors = ['accent', 'default', 'success', 'warning', 'danger'] as const;

export function BadgeVariants() {
  return (
    <View className="gap-8">
      {variants.map((variant, index) => (
        <Fragment key={variant}>
          <View className="gap-4">
            <Text className="text-sm font-semibold capitalize text-muted">{variant}</Text>
            <View className="flex-row items-center gap-6">
              {colors.map((color) => (
                <Badge.Anchor key={color}>
                  <UserAvatar />
                  <Badge color={color} size="sm" variant={variant}>
                    5
                  </Badge>
                </Badge.Anchor>
              ))}
            </View>
          </View>
          {index < variants.length - 1 && <Separator />}
        </Fragment>
      ))}
    </View>
  );
}`,
  'badge-sizes': `import { Avatar, Badge } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

export function BadgeSizes() {
  return (
    <View className="flex-row items-center gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Badge.Anchor key={size}>
          <UserAvatar size={size} />
          <Badge color="danger" size={size}>
            5
          </Badge>
        </Badge.Anchor>
      ))}
    </View>
  );
}`,
  'badge-colors': `import { Avatar, Badge } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

export function BadgeColors() {
  return (
    <View className="flex-row items-center gap-6">
      {(['default', 'accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Badge.Anchor key={color}>
          <UserAvatar />
          <Badge color={color} size="sm" />
        </Badge.Anchor>
      ))}
    </View>
  );
}`,
  'badge-placements': `import { Avatar, Badge } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

export function BadgePlacements() {
  return (
    <View className="flex-row items-center gap-8">
      {(['top-right', 'top-left', 'bottom-right', 'bottom-left'] as const).map((placement) => (
        <View key={placement} className="items-center gap-2">
          <Badge.Anchor>
            <UserAvatar />
            <Badge color="accent" placement={placement} size="sm" />
          </Badge.Anchor>
          <Text className="text-xs text-muted">{placement}</Text>
        </View>
      ))}
    </View>
  );
}`,
  'badge-dot': `import { Avatar, Badge } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

export function BadgeDot() {
  return (
    <View className="flex-row items-center gap-6">
      {(['accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Badge.Anchor key={color}>
          <UserAvatar />
          <Badge color={color} placement="bottom-right" size="sm" />
        </Badge.Anchor>
      ))}
    </View>
  );
}`,
  'badge-with-content': `import { Avatar, Badge, Icon } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

export function BadgeWithContent() {
  return (
    <View className="flex-row items-center gap-6">
      {['5', 'New', '99+'].map((content) => (
        <Badge.Anchor key={content}>
          <UserAvatar />
          <Badge color="danger" size="sm">
            {content}
          </Badge>
        </Badge.Anchor>
      ))}
      <Badge.Anchor>
        <UserAvatar />
        <Badge color="accent" size="sm">
          <Icon name="bell" size="xs" className="text-accent-foreground" />
        </Badge>
      </Badge.Anchor>
    </View>
  );
}`,
  'badge-custom-styles': `import { Avatar, Badge } from '@nh-kng/react-native-heroui';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';

const BLUE_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

export function BadgeCustomStyles() {
  return (
    <Badge.Anchor>
      <UserAvatar fallback="KW" src={BLUE_AVATAR_URL} />
      <Badge className="min-w-5 font-semibold tabular-nums" color="accent" size="sm" variant="soft">
        5
      </Badge>
    </Badge.Anchor>
  );
}`,
};
