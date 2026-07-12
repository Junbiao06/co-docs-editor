import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type FullScreenLoaderProps = ComponentProps<"div"> & {
  label?: string;
};

const LOADER_RAYS = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  delay: `${index * 100}ms`,
  transform: `translate(-50%, -50%) rotate(${index * 45}deg) translateX(16px)`,
}));

export function FullScreenLoader({
  className,
  label = "Loading...",
  ...props
}: FullScreenLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed inset-0 flex min-h-dvh items-center justify-center bg-black/25 backdrop-blur-[2px] dark:bg-black/45",
        className,
      )}
      {...props}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="relative size-14" aria-hidden="true">
          {LOADER_RAYS.map((ray) => (
            <span
              key={ray.id}
              className="absolute left-1/2 top-1/2 h-1 w-4 animate-pulse rounded-full bg-primary/80 motion-reduce:animate-none"
              style={{
                animationDelay: ray.delay,
                transform: ray.transform,
              }}
            />
          ))}
        </div>
        <span className="text-base font-medium text-muted-foreground">
          {label}
        </span>
      </div>
    </div>
  );
}
