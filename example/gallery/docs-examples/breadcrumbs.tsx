import { Breadcrumbs } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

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
}

export function BreadcrumbsLevel2() {
  return (
    <Breadcrumbs onNavigate={stayInGallery}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item>Current Page</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}

export function BreadcrumbsLevel3() {
  return (
    <Breadcrumbs onNavigate={stayInGallery}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Category</Breadcrumbs.Item>
      <Breadcrumbs.Item>Current Page</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}

export function BreadcrumbsDisabled() {
  return (
    <Breadcrumbs isDisabled onNavigate={stayInGallery}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Products</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Electronics</Breadcrumbs.Item>
      <Breadcrumbs.Item>Laptop</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}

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
}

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
}

export const breadcrumbsDemos = {
  'breadcrumbs-basic': BreadcrumbsBasic,
  'breadcrumbs-level-2': BreadcrumbsLevel2,
  'breadcrumbs-level-3': BreadcrumbsLevel3,
  'breadcrumbs-disabled': BreadcrumbsDisabled,
  'breadcrumbs-custom-separator': BreadcrumbsCustomSeparator,
  'breadcrumbs-custom-styles': BreadcrumbsCustomStyles,
};
