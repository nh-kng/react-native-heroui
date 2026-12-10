export interface LinkNavigationOptions {
  isDisabled?: boolean;
  onNavigate?: (href: string) => void;
  onNavigationError?: (error: unknown) => void;
}

export function navigateLink(
  href: string,
  { isDisabled = false, onNavigate, onNavigationError }: LinkNavigationOptions,
  openURL: (url: string) => Promise<unknown>,
  reportError: (error: unknown) => void
): Promise<void> {
  if (isDisabled) return Promise.resolve();
  if (onNavigate) {
    onNavigate(href);
    return Promise.resolve();
  }
  const handleError = onNavigationError ?? reportError;
  try {
    return openURL(href).then(
      () => undefined,
      (error: unknown) => handleError(error)
    );
  } catch (error) {
    handleError(error);
    return Promise.resolve();
  }
}
