import type { HTMLAttributes } from "react";

import { cn } from "@/app/lib/utils";

function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-surface-strong animate-pulse", className)}
      {...props}
    />
  );
}

export { Skeleton };
