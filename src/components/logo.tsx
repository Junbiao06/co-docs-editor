import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Co Docs logo"
      className={cn("size-9 text-foreground", className)}
      {...props}
    >
      <path
        d="M400 320V80C400 53.5 384.5 48 368 48H144C117.5 48 112 64.5 112 80V432C112 458.5 127.5 464 144 464C265 464 400 416 400 320Z"
        stroke="currentColor"
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M288 336C288 415 235 464 144 464"
        stroke="currentColor"
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="160"
        y="96"
        width="96"
        height="32"
        rx="16"
        fill="currentColor"
      />
      <rect
        x="160"
        y="160"
        width="192"
        height="32"
        rx="16"
        fill="currentColor"
      />
      <rect
        x="280"
        y="320"
        width="120"
        height="32"
        rx="16"
        fill="currentColor"
      />
    </svg>
  );
}

