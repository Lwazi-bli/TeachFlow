"use client";

interface ColorPickerProps {
  value: string;
  onChange: (value: string) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <label className="flex items-center gap-2 text-xs text-ms-muted">
      <input
        className="h-8 w-10 cursor-pointer border border-ms-border p-0"
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value.toUpperCase()}
    </label>
  );
}
