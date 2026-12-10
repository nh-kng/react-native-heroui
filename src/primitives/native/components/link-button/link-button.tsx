/*
 * Derived from heroui-native/src/components/link-button/link-button.tsx at 1980fbbbd6e8112cf9363614abec683379e89da3.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import { forwardRef } from 'react';

import { DISPLAY_NAME } from './link-button.constants.js';
import linkButtonClassNames from './link-button.styles.js';
import type { LinkButtonProps } from './link-button.types.js';
import type { PressableRef, TextRef } from '../../helpers/internal/types/index.js';
import type { ButtonLabelProps } from '../button/button.types.js';
import { resolveAnimationObject } from '../button/button.utils.js';
import { Button } from '../button/index.js';

// --------------------------------------------------

const LinkButtonRoot = forwardRef<PressableRef, LinkButtonProps>(
  (props, ref) => {
    const { className, animation, ...restProps } = props;

    const rootClassName = linkButtonClassNames.root({ className });

    const resolvedAnimation = {
      ...resolveAnimationObject(animation),
      highlight: false,
    };

    return (
      <Button
        ref={ref}
        variant="ghost"
        className={rootClassName}
        animation={resolvedAnimation}
        {...restProps}
      />
    );
  }
);

// --------------------------------------------------

const LinkButtonLabel = forwardRef<TextRef, ButtonLabelProps>((props, ref) => {
  return <Button.Label ref={ref} {...props} />;
});

// --------------------------------------------------

LinkButtonRoot.displayName = DISPLAY_NAME.LINK_BUTTON_ROOT;
LinkButtonLabel.displayName = DISPLAY_NAME.LINK_BUTTON_LABEL;

/**
 * Compound LinkButton component
 *
 * @component LinkButton - A ghost-variant button with no highlight feedback,
 * designed for inline link-style interactions (e.g. "Terms" / "Privacy Policy" links).
 * The ghost variant and disabled highlight are enforced internally and cannot be overridden.
 *
 * @component LinkButton.Label - Text content of the link button. Inherits size and variant
 * styling from the parent LinkButton context (delegates to Button.Label).
 *
 * @see Full documentation: https://heroui.com/docs/native/components/link-button
 */
const LinkButton = Object.assign(LinkButtonRoot, {
  /** Link button label - renders text or custom content */
  Label: LinkButtonLabel,
});

export default LinkButton;
