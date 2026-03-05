import OpenAI from "openai";
import type { SupportedLanguage } from "@/lib/types";

const translationMap: Record<Exclude<SupportedLanguage, "en-US" | "en-GB">, string> = {
  fr: "French",
  es: "Spanish",
  de: "German",
  it: "Italian",
  pt: "Portuguese",
  "zh-CN": "Chinese (Simplified)",
  ja: "Japanese",
};

const openaiClient = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function translateTextBatch(texts: string[], targetLanguage: SupportedLanguage): Promise<string[]> {
  if (targetLanguage === "en-US" || targetLanguage === "en-GB") return texts;

  if (openaiClient) {
    try {
      const prompt = `Translate each input into ${translationMap[targetLanguage]}. Preserve meaning and tone. Return JSON array only.`;
      const input = JSON.stringify(texts);
      const completion = await openaiClient.responses.create({
        model: "gpt-4.1-mini",
        input: `${prompt}\n\n${input}`,
      });
      const content = completion.output_text.trim();
      const parsed = JSON.parse(content) as string[];
      if (Array.isArray(parsed) && parsed.length === texts.length) return parsed;
    } catch {
      // Fall back below.
    }
  }

  // Fallback translation engine keeps formatting flow working in local/dev mode.
  return texts.map((text) => `[${targetLanguage}] ${text}`);
}
