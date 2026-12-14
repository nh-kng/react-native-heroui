/** Source for previews in breadcrumbs.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const breadcrumbsCode: Partial<Record<string, string>> = {
  'breadcrumbs-basic': `import { Breadcrumbs } from '@nh-kng/react-native-heroui';

const stayInGallery = () => undefined;

export function BreadcrumbsBasic() {
  return (
    <Breadcrumbs onNavigate={stayInGallery}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Products</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Electronics</Breadcrumbs.Item>
      <Breadcrumbs.Item>Laptop</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}`,
  'breadcrumbs-level-2': `import { Breadcrumbs } from '@nh-kng/react-native-heroui';

const stayInGallery = () => undefined;

export function BreadcrumbsLevel2() {
  return (
    <Breadcrumbs onNavigate={stayInGallery}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item>Current Page</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}`,
  'breadcrumbs-level-3': `import { Breadcrumbs } from '@nh-kng/react-native-heroui';

const stayInGallery = () => undefined;

export function BreadcrumbsLevel3() {
  return (
    <Breadcrumbs onNavigate={stayInGallery}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Category</Breadcrumbs.Item>
      <Breadcrumbs.Item>Current Page</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}`,
  'breadcrumbs-disabled': `import { Breadcrumbs } from '@nh-kng/react-native-heroui';

const stayInGallery = () => undefined;

export function BreadcrumbsDisabled() {
  return (
    <Breadcrumbs isDisabled onNavigate={stayInGallery}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Products</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Electronics</Breadcrumbs.Item>
      <Breadcrumbs.Item>Laptop</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}`,
  'breadcrumbs-custom-separator': `import { Breadcrumbs } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

const stayInGallery = () => undefined;

export function BreadcrumbsCustomSeparator() {
  return (
    <Breadcrumbs
      separator={<Text className="text-[8px] text-muted">▶</Text>}
      onNavigate={stayInGallery}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Products</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Electronics</Breadcrumbs.Item>
      <Breadcrumbs.Item>Laptop</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}`,
  'breadcrumbs-custom-styles': `import { Breadcrumbs } from '@nh-kng/react-native-heroui';

const stayInGallery = () => undefined;

export function BreadcrumbsCustomStyles() {
  return (
    <Breadcrumbs className="rounded-lg bg-default-soft px-3 py-2" onNavigate={stayInGallery}>
      <Breadcrumbs.Item className="text-muted hover:text-accent" href="#">
        Home
      </Breadcrumbs.Item>
      <Breadcrumbs.Item className="text-muted hover:text-accent" href="#">
        Products
      </Breadcrumbs.Item>
      <Breadcrumbs.Item className="font-medium text-foreground">Laptop</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}`,
};
