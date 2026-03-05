"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const topMenus = ["File", "Edit", "View", "Insert", "Format", "Illustrate", "Tools", "Help"];
const languageOptions = ["US English", "UK English", "French", "Spanish", "German"];

interface MenuBarProps {
  onLanguageChange: (language: string) => void;
}

export function MenuBar({ onLanguageChange }: MenuBarProps) {
  const [language, setLanguage] = useState(languageOptions[0]);

  return (
    <>
      <header className="flex h-12 items-center justify-between border-b border-ms-border px-4">
        <div className="text-base font-semibold">BookForge Studio</div>
        <div className="flex items-center gap-3 text-sm">
          <select
            className="h-8 border border-ms-border px-2"
            value={language}
            onChange={(event) => {
              const next = event.target.value;
              setLanguage(next);
              onLanguageChange(next);
            }}
          >
            {languageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <Button variant="secondary">👤 Profile</Button>
          <Button variant="secondary">$</Button>
        </div>
      </header>
      <nav className="flex h-10 items-center gap-3 border-b border-ms-border bg-white px-4 text-sm">
        {topMenus.map((menu) => (
          <button key={menu} className="rounded-none px-1 py-1 hover:bg-ms-surface">
            {menu}
          </button>
        ))}
      </nav>
    </>
  );
}
