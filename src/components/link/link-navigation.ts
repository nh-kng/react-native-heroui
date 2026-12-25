export interface LinkNavigationOptions {
  isDisabled?: boolean;
  onNavigate?: (href: string) => void;
  onNavigationError?: (error: unknown) => void;
  /** App-level handler, used only for in-app destinations. */
  navigate?: (href: string) => void;
}

/** Paths, queries, and fragments belong to the app; anything with a scheme or host does not. */
export function isInAppHref(href: string): boolean {
  return !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href);
}

export function navigateLink(
  href: string,
  { isDisabled = false, onNavigate, onNavigationError, navigate }: LinkNavigationOptions,
  openURL: (url: string) => Promise<unknown>,
  reportError: (error: unknown) => void
): Promise<void> {
  if (isDisabled) return Promise.resolve();
  const handler = onNavigate ?? (isInAppHref(href) ? navigate : undefined);
  if (handler) {
    handler(href);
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
