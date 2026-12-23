import { createContext } from 'react';

export interface AvatarGroupDefaults {
  size?: 'sm' | 'md' | 'lg';
  color?: 'accent' | 'information' | 'default' | 'success' | 'warning' | 'danger';
}

/** Size and color inherited by avatars placed directly inside an AvatarGroup. */
export const AvatarGroupDefaultsContext = createContext<AvatarGroupDefaults>({});
