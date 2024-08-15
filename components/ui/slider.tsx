"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

const Slider = React.forwardRef<
    React.ElementRef<typeof SliderPrimitive.Root>,
    React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
    <SliderPrimitive.Root
        ref={ref}
        className={cn(
            "relative flex w-full touch-none select-none items-center",
            className
        )}
        {...props}
    >
        <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-midnightBlue dark:bg-coolGray">
            {/* coolGray for light mode, midnightBlue for dark mode */}
            <SliderPrimitive.Range className="absolute h-full bg-electricBlue dark:bg-electricBlue/90" />
            {/* electricBlue for both light and dark mode */}
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-midnightBlue dark:border-alabasterWhite bg-electricBlue dark:bg-electricBlue/90 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricBlue dark:focus-visible:ring-electricBlue/90 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
        {/* midnightBlue border and electricBlue background for light mode, alabasterWhite border and electricBlue/90 background for dark mode */}
    </SliderPrimitive.Root>
));

Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
