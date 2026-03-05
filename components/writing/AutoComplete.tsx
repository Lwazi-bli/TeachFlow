"use client";

import { useEffect, useState } from "react";
import type { AutoCompleteSuggestion } from "@/lib/types";

const localCompletions = [
  "and looked around.",
  "with a gentle smile.",
  "as the sun set.",
  "in the quiet forest.",
  "for the first time.",
];

function computeLocalSuggestion(text: string): AutoCompleteSuggestion {
  if (text.trim().split(/\s+/).length < 3) return { suggestion: "", confidence: 0 };
  const seed = text.length % localCompletions.length;
  return { suggestion: localCompletions[seed], confidence: 0.52 };
}

interface AutoCompleteProps {
  context: string;
  onAccept: (completion: string) => void;
}

export function AutoComplete({ context, onAccept }: AutoCompleteProps) {
  const [suggestion, setSuggestion] = useState<AutoCompleteSuggestion>({ suggestion: "", confidence: 0 });

  useEffect(() => {
    const handler = setTimeout(() => {
      setSuggestion(computeLocalSuggestion(context));
    }, 180);
    return () => clearTimeout(handler);
  }, [context]);

  useEffect(() => {
    const keyHandler = (event: KeyboardEvent) => {
      if (event.key === "Tab" && suggestion.suggestion) {
        event.preventDefault();
        onAccept(` ${suggestion.suggestion}`);
      }
    };
    window.addEventListener("keydown", keyHandler);
    return () => window.removeEventListener("keydown", keyHandler);
  }, [suggestion, onAccept]);

  if (!suggestion.suggestion) return null;
  return <span className="pointer-events-none text-xs italic text-zinc-400">{suggestion.suggestion}</span>;
}
