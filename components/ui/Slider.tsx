"use client";

import { cn } from "@/lib/utils/cn";

interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export function Slider({ min = 0, max = 100, step = 1, value, onChange, className }: SliderProps) {
  return (
    <input
      className={cn("h-2 w-full accent-ms-blue", className)}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
