"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center border text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ms-blue disabled:pointer-events-none disabled:opacity-50 h-9 px-3",
  {
    variants: {
      variant: {
        default: "bg-ms-blue text-white border-ms-blue hover:brightness-95",
        secondary: "bg-white text-ms-text border-ms-border hover:bg-ms-surface",
        ghost: "bg-transparent border-transparent text-ms-text hover:bg-ms-surface",
        danger: "bg-ms-error text-white border-ms-error hover:brightness-95",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, ...props }, ref) => (
    <button className={cn(buttonVariants({ variant }), className)} ref={ref} {...props} />
  ),
);
Button.displayName = "Button";
