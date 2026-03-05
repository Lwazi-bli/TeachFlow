"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-9 w-full border border-ms-border bg-white px-3 text-sm text-ms-text outline-none focus:border-ms-blue",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
