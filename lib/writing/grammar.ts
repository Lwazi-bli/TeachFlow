export function applySmartPunctuation(text: string): string {
  return text
    .replace(/"([^"]*)"/g, "“$1”")
    .replace(/--/g, "—")
    .replace(/\.\.\./g, "…")
    .replace(/\s+([,.;!?])/g, "$1")
    .replace(/([.!?]\s+)([a-z])/g, (_, p1, p2) => `${p1}${String(p2).toUpperCase()}`);
}

export function grammarFallbackSuggestions(text: string): string[] {
  const suggestions: string[] = [];
  if (/\s{2,}/.test(text)) suggestions.push("Replace double spaces with a single space.");
  if (/\bi\b/.test(text)) suggestions.push("Capitalize the pronoun 'I'.");
  if (/([.!?])([A-Za-z])/.test(text)) suggestions.push("Add a space after punctuation.");
  return suggestions;
}
