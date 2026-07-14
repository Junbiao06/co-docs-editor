export const DOCUMENT_LAYOUT = {
  pageWidth: 816,
  pageMinHeight: 1054,
  defaultMargin: 56,
  minContentWidth: 400,
} as const;

export function getDocumentEditorStyle(
  leftMargin: number,
  rightMargin: number,
) {
  return [
    `width: ${DOCUMENT_LAYOUT.pageWidth}px`,
    `min-height: ${DOCUMENT_LAYOUT.pageMinHeight}px`,
    `padding-left: ${leftMargin}px`,
    `padding-right: ${rightMargin}px`,
  ].join("; ");
}
