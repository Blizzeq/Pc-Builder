import * as React from "react";

import { cn } from "@/lib/utils";

const Progress = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    value?: number;
    max?: number;
  }
>(({ className, value = 0, max = 100, ...props }, ref) => {
  const percentage = max > 0 ? Math.min(Math.max((value / max) * 100, 0), 100) : 0;
  const clampedValue = Math.min(Math.max(value, 0), max);

  return (
    <div
      ref={ref}
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-muted ring-1 ring-border/70", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clampedValue}
      {...props}
    >
      <div className="h-full w-full flex-1 bg-primary transition-transform duration-700 ease-out" style={{ transform: `translateX(-${100 - percentage}%)` }} />
    </div>
  );
});
Progress.displayName = "Progress";

export { Progress };
