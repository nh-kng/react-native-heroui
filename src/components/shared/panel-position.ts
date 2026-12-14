interface Box {
  pageX: number;
  pageY: number;
  width: number;
  height: number;
}

export interface PanelFrame {
  left: number;
  width: number;
  maxHeight: number;
  /** Set when the panel opens below its anchor. */
  top?: number;
  /** Set when the panel opens above its anchor. */
  bottom?: number;
}

const OFFSET = 8;
const EDGE = 12;
const COMFORTABLE_HEIGHT = 200;

/** Places a panel below its anchor, or above when the keyboard or screen edge leaves more room. */
export function placePanel(anchor: Box, container: Box, keyboardTop: number): PanelFrame {
  'worklet';
  const anchorTop = anchor.pageY - container.pageY;
  const anchorBottom = anchorTop + anchor.height;
  const visibleBottom = Math.min(container.height, keyboardTop - container.pageY);
  const below = visibleBottom - anchorBottom - OFFSET - EDGE;
  const above = anchorTop - OFFSET - EDGE;
  const base = { left: anchor.pageX - container.pageX, width: anchor.width };
  return below < COMFORTABLE_HEIGHT && above > below
    ? { ...base, bottom: container.height - anchorTop + OFFSET, maxHeight: Math.max(0, above) }
    : { ...base, top: anchorBottom + OFFSET, maxHeight: Math.max(0, below) };
}
