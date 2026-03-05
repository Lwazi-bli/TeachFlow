"use client";

import { useMemo, useState } from "react";
import type { ThemeSettings } from "@/lib/types";

const googleLikeFonts = Array.from({ length: 1000 }, (_, index) => `Font Family ${index + 1}`);
const categories = ["Stars", "Flowers", "Lines", "Fantasy", "Classic", "Modern"] as const;

function ornamentSvg(category: string, index: number, color = "#000000") {
  const shapes: Record<string, string> = {
    Stars: `<polygon points="50,5 61,39 97,39 68,59 79,93 50,72 21,93 32,59 3,39 39,39" fill="${color}" />`,
    Flowers: `<circle cx="50" cy="50" r="18" fill="${color}" /><circle cx="28" cy="50" r="12" fill="${color}" opacity="0.8"/><circle cx="72" cy="50" r="12" fill="${color}" opacity="0.8"/>`,
    Lines: `<path d="M5 50 Q25 ${35 + index} 45 50 T95 50" stroke="${color}" stroke-width="6" fill="none" />`,
    Fantasy: `<path d="M10 80 L50 10 L90 80 Z" stroke="${color}" stroke-width="5" fill="none"/><circle cx="50" cy="52" r="10" fill="${color}" />`,
    Classic: `<rect x="15" y="30" width="70" height="40" stroke="${color}" stroke-width="5" fill="none" /><line x1="15" y1="50" x2="85" y2="50" stroke="${color}" stroke-width="4"/>`,
    Modern: `<path d="M10 70 C25 ${80 - index} 75 ${20 + index} 90 30" stroke="${color}" stroke-width="5" fill="none"/>`,
  };
  return `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>${shapes[category]}</svg>`)}`;
}

interface DesignControlPanelProps {
  theme: ThemeSettings;
  onThemeChange: (theme: ThemeSettings) => void;
}

export function DesignControlPanel({ theme, onThemeChange }: DesignControlPanelProps) {
  const [tab, setTab] = useState<"typography" | "layout" | "ornaments">("typography");
  const [ornamentColor, setOrnamentColor] = useState("#000000");
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("Stars");

  const ornaments = useMemo(() => {
    return categories.flatMap((category) =>
      Array.from({ length: 5 }, (_, idx) => ({
        id: `${category}-${idx + 1}`,
        category,
        svg: ornamentSvg(category, idx, ornamentColor),
      })),
    );
  }, [ornamentColor]);

  return (
    <section className="panel mt-4">
      <header className="border-b border-ms-border px-3 py-2 text-sm font-semibold">Design Control</header>
      <div className="flex border-b border-ms-border bg-ms-surface">
        <button className="h-9 border-r border-ms-border px-3 text-xs" onClick={() => setTab("typography")}>
          Typography Engine
        </button>
        <button className="h-9 border-r border-ms-border px-3 text-xs" onClick={() => setTab("layout")}>
          Layout Master
        </button>
        <button className="h-9 px-3 text-xs" onClick={() => setTab("ornaments")}>
          Ornamental Library
        </button>
      </div>

      <div className="p-4">
        {tab === "typography" ? (
          <div className="grid gap-2 md:grid-cols-3">
            <label className="text-xs">
              Body Font (1000+ catalog)
              <select
                className="mt-1 h-9 w-full border border-ms-border px-2"
                value={theme.body.font}
                onChange={(event) => onThemeChange({ ...theme, body: { ...theme.body, font: event.target.value } })}
              >
                <option value="Georgia">Georgia</option>
                {googleLikeFonts.slice(0, 300).map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs">
              Weight
              <input className="mt-1 h-9 w-full border border-ms-border px-2" type="number" min={100} max={900} step={100} />
            </label>
            <label className="text-xs">
              Upload custom TTF/OTF
              <input className="mt-1 h-9 w-full border border-ms-border px-2 text-xs" type="file" accept=".ttf,.otf" />
            </label>
            <label className="text-xs">
              OpenType features
              <select className="mt-1 h-9 w-full border border-ms-border px-2">
                <option>Ligatures</option>
                <option>Old-style figures</option>
                <option>Both</option>
              </select>
            </label>
            <label className="text-xs">
              Kerning
              <select className="mt-1 h-9 w-full border border-ms-border px-2">
                <option>Optical</option>
                <option>Metric</option>
              </select>
            </label>
            <label className="text-xs">
              Tracking
              <input
                className="mt-1 h-9 w-full border border-ms-border px-2"
                type="number"
                value={theme.body.letterSpacing}
                onChange={(event) =>
                  onThemeChange({ ...theme, body: { ...theme.body, letterSpacing: Number(event.target.value) } })
                }
              />
            </label>
          </div>
        ) : null}

        {tab === "layout" ? (
          <div className="grid gap-2 md:grid-cols-3">
            <label className="text-xs">
              Trim Size
              <select className="mt-1 h-9 w-full border border-ms-border px-2">
                <option>6 x 9 in (US Trade)</option>
                <option>5.5 x 8.5 in (Digest)</option>
                <option>8.5 x 11 in (US Letter)</option>
                <option>8 x 10 in (Square)</option>
                <option>5 x 8 in (Pocket)</option>
              </select>
            </label>
            <label className="text-xs">
              Orientation
              <select className="mt-1 h-9 w-full border border-ms-border px-2">
                <option>Portrait</option>
                <option>Landscape</option>
              </select>
            </label>
            <label className="text-xs">
              Bleed
              <select className="mt-1 h-9 w-full border border-ms-border px-2">
                <option>0.125 in</option>
                <option>0.25 in</option>
                <option>No bleed</option>
              </select>
            </label>
            <label className="text-xs">
              Inside margin
              <input className="mt-1 h-9 w-full border border-ms-border px-2" defaultValue="0.75" />
            </label>
            <label className="text-xs">
              Outside margin
              <input className="mt-1 h-9 w-full border border-ms-border px-2" defaultValue="0.5" />
            </label>
            <label className="text-xs">
              Background
              <select className="mt-1 h-9 w-full border border-ms-border px-2">
                <option>Solid color</option>
                <option>Gradient</option>
                <option>Vintage paper</option>
                <option>Parchment</option>
                <option>Linen</option>
                <option>Craft</option>
              </select>
            </label>
          </div>
        ) : null}

        {tab === "ornaments" ? (
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <select
                className="h-9 border border-ms-border px-2 text-sm"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value as (typeof categories)[number])}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
              <input className="h-9 border border-ms-border" type="color" value={ornamentColor} onChange={(e) => setOrnamentColor(e.target.value)} />
              <input className="h-9 border border-ms-border px-2 text-sm" type="file" accept=".svg" />
            </div>
            <div className="grid grid-cols-5 gap-2">
              {ornaments
                .filter((ornament) => ornament.category === selectedCategory)
                .map((ornament) => (
                  <img key={ornament.id} src={ornament.svg} alt={ornament.id} className="h-14 w-full border border-ms-border p-1" />
                ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
