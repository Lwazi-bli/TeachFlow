"use client";

import { ColorPicker } from "@/components/ui/ColorPicker";
import { FontPicker } from "@/components/ui/FontPicker";
import { Slider } from "@/components/ui/Slider";

interface PropertiesPanelProps {
  selectedType: "text" | "image" | "character" | "page";
}

export function PropertiesPanel({ selectedType }: PropertiesPanelProps) {
  return (
    <section className="panel mt-4">
      <header className="border-b border-ms-border px-3 py-2 text-sm font-semibold">PROPERTIES PANEL</header>
      <div className="grid gap-3 p-4 text-sm">
        {selectedType === "text" ? (
          <>
            <div>
              <p className="mb-1 text-xs text-ms-muted">Font</p>
              <FontPicker value="Georgia" onChange={() => undefined} />
            </div>
            <div>
              <p className="mb-1 text-xs text-ms-muted">Size</p>
              <Slider min={8} max={144} value={12} onChange={() => undefined} />
            </div>
            <ColorPicker value="#000000" onChange={() => undefined} />
          </>
        ) : null}

        {selectedType === "image" ? (
          <>
            <label className="text-xs text-ms-muted">Width</label>
            <Slider min={50} max={1000} value={420} onChange={() => undefined} />
            <label className="text-xs text-ms-muted">Height</label>
            <Slider min={50} max={1000} value={320} onChange={() => undefined} />
            <button className="h-9 border border-ms-border bg-white px-2">Regenerate</button>
          </>
        ) : null}

        {selectedType === "character" ? (
          <>
            <label className="text-xs text-ms-muted">Expression</label>
            <select className="h-9 border border-ms-border px-2">
              <option>Happy</option>
              <option>Sad</option>
              <option>Angry</option>
            </select>
            <label className="text-xs text-ms-muted">Pose</label>
            <select className="h-9 border border-ms-border px-2">
              <option>Standing</option>
              <option>Sitting</option>
              <option>Running</option>
            </select>
            <button className="h-9 border border-ms-border bg-white px-2">Generate Scene</button>
          </>
        ) : null}

        {selectedType === "page" ? (
          <>
            <label className="text-xs text-ms-muted">Background</label>
            <input className="h-9 border border-ms-border px-2" defaultValue="#FFFFFF" />
            <label className="text-xs text-ms-muted">Margins</label>
            <input className="h-9 border border-ms-border px-2" defaultValue="0.5 in" />
            <label className="text-xs text-ms-muted">Page Number</label>
            <input className="h-9 border border-ms-border px-2" defaultValue="1" />
          </>
        ) : null}
      </div>
    </section>
  );
}
