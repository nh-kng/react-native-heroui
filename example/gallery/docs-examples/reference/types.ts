export type Platforms = 'both' | 'web' | 'native';

export interface ApiProp {
  name: string;
  type: string;
  default: string;
  description: string;
  required: boolean;
  platforms: Platforms;
}

export interface ApiPart {
  name: string;
  platforms: Platforms;
  /** Set when the part is an alias, such as `X.Root`, of an earlier part. */
  aliasOf?: string;
  props: ApiProp[];
}

export interface StylingReference {
  web: { name: string; description: string }[];
  native: string[];
  webFiles: string[];
  nativeFiles: string[];
  states: { name: string; selectors: string[] }[];
  globalCss: string;
  nativeCss: string;
}
