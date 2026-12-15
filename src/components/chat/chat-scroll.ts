export function isNearChatEnd(contentHeight: number, viewportHeight: number, offset: number) {
  return contentHeight - viewportHeight - offset <= 48;
}
