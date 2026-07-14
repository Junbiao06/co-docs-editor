const TOOLBAR_ITEMS = [
  "w-8",
  "w-8",
  "w-8",
  "w-24",
  "w-20",
  "w-14",
  "w-8",
  "w-8",
  "w-8",
  "w-8",
  "w-8",
  "w-8",
] as const;

const DOCUMENT_LINES = [
  "w-2/5 h-6",
  "w-full h-3",
  "w-11/12 h-3",
  "w-4/5 h-3",
  "w-full h-3",
  "w-3/4 h-3",
  "w-5/6 h-3",
  "w-full h-3",
  "w-2/3 h-3",
] as const;

export function DocumentLoadingSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-h-dvh overflow-hidden bg-background"
    >
      <span className="sr-only">Loading document</span>

      <div className="fixed inset-x-0 top-0 z-10 flex flex-col gap-y-2">
        <div className="flex h-16 items-center justify-between border-b border-paper-border bg-navbar-background px-3 shadow-xl shadow-black/10 dark:shadow-black/35">
          <div className="flex items-center gap-4">
            <div className="size-9 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
            <div className="space-y-2">
              <div className="h-4 w-44 animate-pulse rounded bg-muted motion-reduce:animate-none" />
              <div className="h-3 w-64 animate-pulse rounded bg-muted motion-reduce:animate-none" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden h-9 w-24 animate-pulse rounded-md bg-muted motion-reduce:animate-none sm:block" />
            <div className="size-9 animate-pulse rounded-full bg-muted motion-reduce:animate-none" />
          </div>
        </div>

        <div className="mx-auto flex h-15 w-9/10 items-center gap-2 overflow-hidden rounded-full border border-paper-border bg-toolbar-background px-4 shadow-xl shadow-black/10 dark:shadow-black/35">
          {TOOLBAR_ITEMS.map((width, index) => (
            <div
              key={`${width}-${index}`}
              className={`h-8 shrink-0 animate-pulse rounded-md bg-muted motion-reduce:animate-none ${width}`}
            />
          ))}
        </div>
      </div>

      <div
        style={{ width: DOCUMENT_LAYOUT.pageWidth }}
        className="mx-auto mt-36"
      >
        <div className="h-6 w-full animate-pulse border-b border-paper-border bg-muted/40 motion-reduce:animate-none" />
        <div
          style={{
            width: DOCUMENT_LAYOUT.pageWidth,
            minHeight: DOCUMENT_LAYOUT.pageMinHeight,
            paddingInline: DOCUMENT_LAYOUT.defaultMargin,
          }}
          className="border border-paper-border bg-paper py-10"
        >
          <div className="space-y-5">
            {DOCUMENT_LINES.map((size, index) => (
              <div
                key={`${size}-${index}`}
                className={`animate-pulse rounded bg-muted motion-reduce:animate-none ${size}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
import { DOCUMENT_LAYOUT } from "@/constants/document-layout";
