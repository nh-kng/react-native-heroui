/*
 * Derived from heroui-react/packages/react/src/components/typography/typography.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef, ReactNode} from "react";
import {useMemo} from "react";
import {Text as TextPrimitive, TextContext} from "react-aria-components/Text";

import type {TypographyVariants} from '../../../../styles/web/components/typography/typography.styles.js';
import {typographyVariants} from '../../../../styles/web/components/typography/typography.styles.js';
import {composeSlotClassName} from "../../utils/compose.js";

type TypographyType = NonNullable<TypographyVariants["type"]>;
type TypographyAlign = NonNullable<TypographyVariants["align"]>;
type TypographyColor = NonNullable<TypographyVariants["color"]>;
type TypographyWeight = NonNullable<TypographyVariants["weight"]>;

const defaultElementByType: Record<TypographyType, string> = {
  body: "p",
  "body-sm": "p",
  "body-xs": "p",
  code: "code",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
};

interface TypographyRootProps extends Omit<
  ComponentPropsWithRef<typeof TextPrimitive>,
  "className" | "elementType"
> {
  align?: TypographyAlign;
  children?: ReactNode;
  className?: string;
  color?: TypographyColor;
  type?: TypographyType;
  truncate?: boolean;
  weight?: TypographyWeight;
}

const TypographyRoot = ({
  align = "start",
  children,
  className,
  color = "default",
  truncate,
  type = "body",
  weight,
  ...props
}: TypographyRootProps) => {
  const slots = useMemo(
    () => typographyVariants({align, color, truncate, type, weight}),
    [align, color, truncate, type, weight],
  );
  const resolvedClassName = useMemo(
    () => composeSlotClassName(slots.base, className),
    [className, slots],
  );

  const content = (
    <TextPrimitive
      className={resolvedClassName}
      data-slot="typography"
      data-type={type}
      elementType={defaultElementByType[type]}
      {...props}
    >
      {children}
    </TextPrimitive>
  );

  return props.slot === undefined ? <TextContext value={null}>{content}</TextContext> : content;
};

TypographyRoot.displayName = "HeroUI.Typography";

interface HeadingProps extends Omit<TypographyRootProps, "type"> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

const Heading = ({level = 1, ...props}: HeadingProps) => {
  return <TypographyRoot type={`h${level}` as TypographyType} {...props} />;
};

Heading.displayName = "HeroUI.Typography.Heading";

interface ParagraphProps extends Omit<TypographyRootProps, "type"> {
  size?: "base" | "sm" | "xs";
}

const Paragraph = ({size = "base", ...props}: ParagraphProps) => {
  const type = size === "base" ? "body" : (`body-${size}` as TypographyType);

  return <TypographyRoot type={type} {...props} />;
};

Paragraph.displayName = "HeroUI.Typography.Paragraph";

interface CodeProps extends Omit<TypographyRootProps, "type"> {}

const Code = (props: CodeProps) => {
  return <TypographyRoot type="code" {...props} />;
};

Code.displayName = "HeroUI.Typography.Code";

interface ProseProps extends Omit<ComponentPropsWithRef<"div">, "color"> {
  children: ReactNode;
}

const Prose = ({children, className, ...props}: ProseProps) => {
  const slots = useMemo(() => typographyVariants(), []);
  const resolvedClassName = useMemo(
    () => composeSlotClassName(slots.prose, className),
    [className, slots],
  );

  return (
    <div className={resolvedClassName} data-slot="prose" {...props}>
      {children}
    </div>
  );
};

Prose.displayName = "HeroUI.Typography.Prose";

export {Code, Heading, Paragraph, Prose, TypographyRoot};

export type {CodeProps, HeadingProps, ParagraphProps, ProseProps, TypographyRootProps};
