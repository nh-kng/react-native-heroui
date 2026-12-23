import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';

import { isNativeMarkdownUrl } from '../../../../../components/markdown/markdown-policy.js';
import { HeroText } from '../../../helpers/internal/components/hero-text.js';

export function MarkdownImage({
  source,
  alt,
  className,
}: {
  source: string;
  alt: string;
  className?: string;
}) {
  const [size, setSize] = useState<{ source: string; ratio: number }>();
  const [failed, setFailed] = useState<string>();
  const [loaded, setLoaded] = useState<string>();
  useEffect(() => {
    let active = true;
    if (isNativeMarkdownUrl(source, true)) {
      Image.getSize(
        source,
        (width, height) => {
          if (active && width > 0 && height > 0) setSize({ source, ratio: width / height });
        },
        () => {
          if (active) setFailed(source);
        }
      );
    }
    return () => {
      active = false;
    };
  }, [source]);
  if (!isNativeMarkdownUrl(source, true) || failed === source)
    return (
      <HeroText
        className={className}
        accessible={!!alt}
        accessibilityRole="image"
        accessibilityLabel={alt}>
        {alt}
      </HeroText>
    );
  return (
    <View className={className}>
      {loaded !== source && (
        <HeroText className="markdown__image-status" accessibilityLiveRegion="polite">
          Loading image{alt ? `: ${alt}` : ''}
        </HeroText>
      )}
      <Image
        source={{ uri: source }}
        accessibilityLabel={alt}
        accessible={!!alt}
        resizeMode="contain"
        style={{ width: '100%', aspectRatio: size?.source === source ? size.ratio : 1 }}
        onLoad={() => setLoaded(source)}
        onError={() => setFailed(source)}
      />
    </View>
  );
}
