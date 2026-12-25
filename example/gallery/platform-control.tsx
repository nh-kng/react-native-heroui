import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { Platform, useWindowDimensions } from 'react-native';

import { IconSegments } from './icon-segments';
import { AndroidIcon, AppleIcon } from './icons';

const platforms = [
  { value: 'web', label: 'Web', icon: 'globe' },
  { value: 'android', label: 'Android', icon: AndroidIcon },
  { value: 'ios', label: 'iOS', icon: AppleIcon },
] as const;

export type SpecPlatform = (typeof platforms)[number]['value'];

const currentPlatform: SpecPlatform =
  Platform.OS === 'ios' || Platform.OS === 'android' ? Platform.OS : 'web';

/** Narrowest window that fits a section heading and the labeled control on one row. */
const labelBreakpoint = 900;

const PlatformContext = createContext<{
  platform: SpecPlatform;
  setPlatform: (platform: SpecPlatform) => void;
}>({ platform: currentPlatform, setPlatform: () => undefined });

/** Shares one platform selection between every control and specimen on a page. */
export function PlatformProvider({ children }: { children: ReactNode }) {
  const [platform, setPlatform] = useState(currentPlatform);
  const value = useMemo(() => ({ platform, setPlatform }), [platform]);
  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function useSpecPlatform() {
  return useContext(PlatformContext).platform;
}

export function PlatformControl({ section }: { section: string }) {
  const { platform, setPlatform } = useContext(PlatformContext);
  const { width } = useWindowDimensions();
  return (
    <IconSegments
      label={`${section} platform`}
      segments={platforms}
      value={platform}
      onValueChange={setPlatform}
      hasLabels={width >= labelBreakpoint}
    />
  );
}
