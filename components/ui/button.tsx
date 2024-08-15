import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-[#5c8491] text-alabasterWhite hover:bg-[#35454c]", // Blue Gray to Charcoal on hover
                tan: "bg-[#ac8e69] text-midnightBlue hover:bg-[#c0b3a0]", // Tan to Khaki on hover
                destructive: "bg-red-600 text-alabasterWhite hover:bg-red-700", // Red for destructive actions
                outline: "border border-midnightBlue text-midnightBlue bg-coolGray hover:bg-accent hover:text-accent-foreground", // Outline with cool gray and accent colors
                secondary: "bg-electricBlue text-white hover:bg-electricBlue/80", // Secondary button with Electric Blue
                ghost: "text-midnightBlue hover:bg-midnightBlue hover:text-alabasterWhite", // Ghost button with inverse hover
                link: "text-electricBlue underline-offset-4 hover:underline", // Link style button
            },
            size: {
                default: "h-10 px-6 py-3 rounded-md",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button, buttonVariants };
