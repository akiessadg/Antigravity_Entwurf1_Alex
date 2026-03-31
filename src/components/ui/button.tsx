import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-primary to-[hsl(207_80%_45%)] text-primary-foreground hover:from-[hsl(207_80%_45%)] hover:to-primary hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5",
        destructive: "bg-gradient-to-r from-destructive to-[hsl(0_84%_50%)] text-destructive-foreground hover:from-[hsl(0_84%_50%)] hover:to-destructive hover:shadow-lg hover:shadow-destructive/25 hover:-translate-y-0.5",
        outline: "bg-gradient-to-r from-white to-[hsl(207_40%_97%)] border border-primary/30 text-primary hover:from-[hsl(207_40%_97%)] hover:to-white hover:border-primary/50 hover:shadow-md hover:-translate-y-0.5 transition-all",
        secondary: "bg-gradient-to-r from-white to-[hsl(207_30%_98%)] text-primary border border-primary/20 hover:from-[hsl(207_30%_98%)] hover:to-white hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5 transition-all",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
