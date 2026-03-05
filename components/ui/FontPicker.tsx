"use client";

const commonFonts = [
  "Georgia",
  "Times New Roman",
  "Arial",
  "Segoe UI",
  "Merriweather",
  "Lora",
  "Roboto",
  "Open Sans",
  "Playfair Display",
];

interface FontPickerProps {
  value: string;
  onChange: (font: string) => void;
}

export function FontPicker({ value, onChange }: FontPickerProps) {
  return (
    <select
      className="h-9 w-full border border-ms-border bg-white px-2 text-sm text-ms-text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {commonFonts.map((font) => (
        <option key={font} value={font}>
          {font}
        </option>
      ))}
    </select>
  );
}
