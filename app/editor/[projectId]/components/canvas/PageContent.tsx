"use client";

import { Html } from "@react-three/drei";
import { TextEditor } from "@/components/writing/TextEditor";
import { SpellingGrammar } from "@/components/writing/SpellingGrammar";
import type { SupportedLanguage } from "@/lib/types";

interface PageContentProps {
  html: string;
  plainText: string;
  language: SupportedLanguage;
  onTextChange: (html: string, plainText: string) => void;
}

export function PageContent({ html, plainText, language, onTextChange }: PageContentProps) {
  return (
    <Html transform distanceFactor={1.2} position={[0, -0.48, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <div className="w-[820px]">
        <TextEditor value={html} onChange={onTextChange} />
        <div className="mt-2 border border-ms-border bg-white p-2">
          <SpellingGrammar text={plainText} language={language} />
        </div>
      </div>
    </Html>
  );
}
