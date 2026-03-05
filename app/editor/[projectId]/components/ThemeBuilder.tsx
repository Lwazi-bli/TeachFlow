"use client";

import { useState } from "react";
import type { ThemeSettings } from "@/lib/types";
import { Button } from "@/components/ui/Button";

const tabs = ["Chapter Headers", "Body Text", "Drop Caps", "Headers & Footers", "Save/Load Themes"] as const;
type Tab = (typeof tabs)[number];

const presetThemes = [
  "Classic Serif",
  "Modern Minimal",
  "Storybook Light",
  "Storybook Dark",
  "Crisp Academic",
  "Novel Pro",
  "Elegant Fiction",
  "Children Pastel",
  "Vintage Paper",
  "Bold Display",
  "Indie Airy",
  "Digest Compact",
  "Magazine Hybrid",
  "Monochrome Pro",
  "Wide Margin",
  "Dense Typeset",
  "Publisher Standard",
];

interface ThemeBuilderProps {
  theme: ThemeSettings;
  onThemeChange: (theme: ThemeSettings) => void;
}

export function ThemeBuilder({ theme, onThemeChange }: ThemeBuilderProps) {
  const [tab, setTab] = useState<Tab>("Chapter Headers");

  return (
    <section className="panel mt-4">
      <header className="border-b border-ms-border px-3 py-2 text-sm font-semibold">Theme Builder</header>
      <div className="flex border-b border-ms-border bg-ms-surface">
        {tabs.map((entry) => (
          <button
            key={entry}
            className={`h-9 px-3 text-xs ${tab === entry ? "border-b-2 border-ms-blue bg-white" : ""}`}
            onClick={() => setTab(entry)}
          >
            {entry}
          </button>
        ))}
      </div>
      <div className="p-4 text-sm">
        {tab === "Chapter Headers" ? (
          <div className="grid gap-2 md:grid-cols-3">
            <label className="text-xs">
              Number format
              <select
                className="mt-1 h-9 w-full border border-ms-border px-2"
                value={theme.chapter.numberFormat}
                onChange={(event) =>
                  onThemeChange({
                    ...theme,
                    chapter: { ...theme.chapter, numberFormat: event.target.value as ThemeSettings["chapter"]["numberFormat"] },
                  })
                }
              >
                <option value="chapter">Chapter 1</option>
                <option value="numeric">1</option>
                <option value="word">One</option>
                <option value="roman">I</option>
              </select>
            </label>
            <label className="text-xs">
              Size
              <input
                className="mt-1 h-9 w-full border border-ms-border px-2"
                type="number"
                value={theme.chapter.size}
                onChange={(event) => onThemeChange({ ...theme, chapter: { ...theme.chapter, size: Number(event.target.value) } })}
              />
            </label>
            <label className="text-xs">
              Align
              <select
                className="mt-1 h-9 w-full border border-ms-border px-2"
                value={theme.chapter.align}
                onChange={(event) =>
                  onThemeChange({
                    ...theme,
                    chapter: { ...theme.chapter, align: event.target.value as ThemeSettings["chapter"]["align"] },
                  })
                }
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </label>
          </div>
        ) : null}

        {tab === "Body Text" ? (
          <div className="grid gap-2 md:grid-cols-3">
            <label className="text-xs">
              Body Font
              <input
                className="mt-1 h-9 w-full border border-ms-border px-2"
                value={theme.body.font}
                onChange={(event) => onThemeChange({ ...theme, body: { ...theme.body, font: event.target.value } })}
              />
            </label>
            <label className="text-xs">
              Size
              <input
                className="mt-1 h-9 w-full border border-ms-border px-2"
                type="number"
                value={theme.body.size}
                onChange={(event) => onThemeChange({ ...theme, body: { ...theme.body, size: Number(event.target.value) } })}
              />
            </label>
            <label className="text-xs">
              Line Height
              <input
                className="mt-1 h-9 w-full border border-ms-border px-2"
                type="number"
                step="0.1"
                value={theme.body.lineHeight}
                onChange={(event) =>
                  onThemeChange({ ...theme, body: { ...theme.body, lineHeight: Number(event.target.value) } })
                }
              />
            </label>
          </div>
        ) : null}

        {tab === "Drop Caps" ? (
          <div className="grid gap-2 md:grid-cols-2">
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={theme.dropCaps.enabled}
                onChange={(event) =>
                  onThemeChange({ ...theme, dropCaps: { ...theme.dropCaps, enabled: event.target.checked } })
                }
              />
              Enable drop caps
            </label>
            <label className="text-xs">
              Number of lines
              <input
                className="mt-1 h-9 w-full border border-ms-border px-2"
                type="number"
                value={theme.dropCaps.lines}
                onChange={(event) =>
                  onThemeChange({ ...theme, dropCaps: { ...theme.dropCaps, lines: Number(event.target.value) } })
                }
              />
            </label>
          </div>
        ) : null}

        {tab === "Headers & Footers" ? (
          <div className="grid gap-2 md:grid-cols-2">
            <input
              className="h-9 border border-ms-border px-2 text-xs"
              value={theme.headerFooter.headerLeft}
              onChange={(event) =>
                onThemeChange({ ...theme, headerFooter: { ...theme.headerFooter, headerLeft: event.target.value } })
              }
            />
            <input
              className="h-9 border border-ms-border px-2 text-xs"
              value={theme.headerFooter.footerCenter}
              onChange={(event) =>
                onThemeChange({ ...theme, headerFooter: { ...theme.headerFooter, footerCenter: event.target.value } })
              }
            />
          </div>
        ) : null}

        {tab === "Save/Load Themes" ? (
          <div>
            <p className="mb-2 text-xs text-ms-muted">17 built-in themes</p>
            <div className="grid gap-2 md:grid-cols-3">
              {presetThemes.map((preset) => (
                <Button
                  key={preset}
                  variant="secondary"
                  className="justify-start text-xs"
                  onClick={() => onThemeChange({ ...theme, chapter: { ...theme.chapter, font: preset.includes("Modern") ? "Segoe UI" : "Georgia" } })}
                >
                  {preset}
                </Button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
