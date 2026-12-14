/*
 * Derived from heroui-react/packages/react/src/components/meter/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {MeterFill, MeterOutput, MeterRoot, MeterTrack} from "./meter.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Meter = Object.assign(MeterRoot, {
  Root: MeterRoot,
  Output: MeterOutput,
  Track: MeterTrack,
  Fill: MeterFill,
});

export type Meter = {
  Props: ComponentProps<typeof MeterRoot>;
  RootProps: ComponentProps<typeof MeterRoot>;
  OutputProps: ComponentProps<typeof MeterOutput>;
  TrackProps: ComponentProps<typeof MeterTrack>;
  FillProps: ComponentProps<typeof MeterFill>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {MeterRoot, MeterOutput, MeterTrack, MeterFill};

export type {
  MeterRootProps,
  MeterRootProps as MeterProps,
  MeterOutputProps,
  MeterTrackProps,
  MeterFillProps,
} from "./meter.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {meterVariants} from "../../../../styles/web/components/meter/meter.styles.js";

export type {MeterVariants} from "../../../../styles/web/components/meter/meter.styles.js";
