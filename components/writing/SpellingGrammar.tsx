"use client";

import { useEffect, useState } from "react";
import type { SupportedLanguage } from "@/lib/types";
import { checkSpellingAndGrammar, type LanguageIssue } from "@/lib/writing/spelling";

interface SpellingGrammarProps {
  text: string;
  language: SupportedLanguage;
}

export function SpellingGrammar({ text, language }: SpellingGrammarProps) {
  const [issues, setIssues] = useState<LanguageIssue[]>([]);

  useEffect(() => {
    if (!text.trim()) {
      setIssues([]);
      return;
    }
    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      if (controller.signal.aborted) return;
      const result = await checkSpellingAndGrammar(text, language);
      setIssues(result.slice(0, 8));
    }, 350);
    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [text, language]);

  return (
    <div className="space-y-1 text-xs">
      {issues.length === 0 ? (
        <p className="text-ms-success">No spelling or grammar issues found.</p>
      ) : (
        issues.map((issue) => (
          <div
            key={`${issue.offset}-${issue.length}-${issue.message}`}
            className="border-l-2 border-ms-border bg-ms-surface px-2 py-1"
          >
            <p className={issue.type === "spelling" ? "text-ms-error" : "text-ms-blue"}>{issue.message}</p>
            {issue.replacements.length > 0 ? (
              <p className="text-ms-muted">Suggestions: {issue.replacements.join(", ")}</p>
            ) : null}
          </div>
        ))
      )}
    </div>
  );
}
