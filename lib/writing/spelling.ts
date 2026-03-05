import type { SupportedLanguage } from "@/lib/types";

export interface LanguageIssue {
  offset: number;
  length: number;
  message: string;
  replacements: string[];
  type: "spelling" | "grammar";
}

const LANGUAGE_TOOL_URL = process.env.LANGUAGE_TOOL_API_URL ?? "https://api.languagetool.org/v2/check";

export async function checkSpellingAndGrammar(text: string, language: SupportedLanguage) {
  if (!text.trim()) return [] as LanguageIssue[];

  try {
    const params = new URLSearchParams();
    params.append("text", text);
    params.append("language", language);
    const response = await fetch(LANGUAGE_TOOL_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
      cache: "no-store",
    });
    if (!response.ok) throw new Error("LanguageTool unavailable");
    const data = (await response.json()) as {
      matches: Array<{
        offset: number;
        length: number;
        message: string;
        replacements: Array<{ value: string }>;
        rule: { issueType: string };
      }>;
    };
    return data.matches.map((m) => ({
      offset: m.offset,
      length: m.length,
      message: m.message,
      replacements: m.replacements.map((r) => r.value).slice(0, 5),
      type: m.rule.issueType === "misspelling" ? ("spelling" as const) : ("grammar" as const),
    }));
  } catch {
    // Local fallback to keep spellcheck functional without API keys.
    const localIssues: LanguageIssue[] = [];
    const typoMap: Record<string, string> = {
      teh: "the",
      recieve: "receive",
      definately: "definitely",
      occured: "occurred",
    };
    const words = text.split(/\b/);
    let cursor = 0;
    words.forEach((token) => {
      const normalized = token.toLowerCase().trim();
      if (typoMap[normalized]) {
        localIssues.push({
          offset: cursor,
          length: token.length,
          message: `Possible misspelling: ${token}`,
          replacements: [typoMap[normalized]],
          type: "spelling",
        });
      }
      cursor += token.length;
    });
    return localIssues;
  }
}
