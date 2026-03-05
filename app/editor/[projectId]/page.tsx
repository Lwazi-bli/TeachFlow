"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useParams } from "next/navigation";
import { MenuBar } from "@/app/editor/[projectId]/components/MenuBar";
import { Ribbon } from "@/app/editor/[projectId]/components/Ribbon";
import { PageThumbnails } from "@/app/editor/[projectId]/components/PageThumbnails";
import { PropertiesPanel } from "@/app/editor/[projectId]/components/PropertiesPanel";
import { ThemeBuilder } from "@/app/editor/[projectId]/components/ThemeBuilder";
import { DesignControlPanel } from "@/app/editor/[projectId]/components/DesignControlPanel";
import { BookCanvas } from "@/app/editor/[projectId]/components/canvas/BookCanvas";
import { Button } from "@/components/ui/Button";
import type { BookPage, SupportedLanguage, ThemeSettings } from "@/lib/types";
import { translateTextBatch } from "@/lib/writing/translation";

const languageMap: Record<string, SupportedLanguage> = {
  "US English": "en-US",
  "UK English": "en-GB",
  French: "fr",
  Spanish: "es",
  German: "de",
};

export default function EditorPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? "";
  const [pages, setPages] = useState<BookPage[]>([]);
  const [currentPageId, setCurrentPageId] = useState<string>();
  const [selectedType, setSelectedType] = useState<"text" | "image" | "character" | "page">("page");
  const [language, setLanguage] = useState<SupportedLanguage>("en-US");
  const [plainText, setPlainText] = useState("");
  const [autoSaveStatus, setAutoSaveStatus] = useState("Idle");
  const [versionIndex, setVersionIndex] = useState(0);
  const [versionsCount, setVersionsCount] = useState(0);
  const [tierError, setTierError] = useState("");
  const [theme, setTheme] = useState<ThemeSettings>({
    chapter: { numberFormat: "chapter", font: "Georgia", size: 24, color: "#000000", align: "left" },
    body: {
      font: "Georgia",
      size: 12,
      lineHeight: 1.5,
      letterSpacing: 0,
      color: "#000000",
      paragraphMode: "indent",
      justification: "left",
    },
    dropCaps: { enabled: false, lines: 3, font: "Georgia", color: "#000000" },
    headerFooter: {
      headerLeft: "Book Title",
      headerCenter: "None",
      headerRight: "Chapter Title",
      showOnFirstPage: false,
      footerLeft: "Author Name",
      footerCenter: "Page Number",
      footerRight: "None",
      pageNumberFormat: "1",
      startAt: 1,
    },
  });

  const loadProject = useCallback(async () => {
    if (!projectId) return;
    const response = await fetch(`/api/projects?projectId=${projectId}&userId=guest-user`, {
      cache: "no-store",
    });
    const data = await response.json();
    if (data.project) {
      setPages(data.project.pages);
      setCurrentPageId(data.project.pages[0]?.id);
      setVersionsCount(data.project.versions?.length ?? 0);
      if (data.project.theme) setTheme(data.project.theme);
    }
  }, [projectId]);

  useEffect(() => {
    loadProject();
  }, [loadProject]);

  const currentPage = useMemo(() => pages.find((page) => page.id === currentPageId), [pages, currentPageId]);
  const currentHtml =
    (currentPage?.blocks.find((block) => block.type === "text" && block.id)?.type === "text"
      ? (currentPage.blocks.find((block) => block.type === "text") as { html: string } | undefined)?.html
      : undefined) ?? "<p></p>";

  const onTextChange = (html: string, text: string) => {
    if (!currentPageId) return;
    setSelectedType("text");
    setPlainText(text);
    setPages((prev) =>
      prev.map((page) => {
        if (page.id !== currentPageId) return page;
        const textBlock = page.blocks.find((block) => block.type === "text");
        if (textBlock?.type === "text") {
          return {
            ...page,
            blocks: page.blocks.map((block) => (block.id === textBlock.id ? { ...textBlock, html } : block)),
          };
        }
        return {
          ...page,
          blocks: [...page.blocks, { id: uuidv4(), type: "text" as const, html }],
        };
      }),
    );
  };

  const persistProject = useCallback(async () => {
    if (pages.length === 0) return;
    setAutoSaveStatus("Saving...");
    await fetch("/api/projects", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId,
        userId: "guest-user",
        pages,
        theme,
      }),
    });
    setAutoSaveStatus("Saved");
  }, [pages, projectId, theme]);

  useEffect(() => {
    const interval = setInterval(() => {
      persistProject();
    }, 30000);
    window.addEventListener("beforeunload", persistProject);
    return () => {
      clearInterval(interval);
      window.removeEventListener("beforeunload", persistProject);
    };
  }, [persistProject]);

  const addPage = () => {
    if (pages.length >= 50) {
      setTierError("Free tier is limited to 50 pages per book.");
      return;
    }
    const nextNumber = pages.length + 1;
    const nextPage: BookPage = {
      id: uuidv4(),
      pageNumber: nextNumber,
      blocks: [{ id: uuidv4(), type: "text", html: "<p></p>" }],
    };
    setPages((prev) => [...prev, nextPage]);
    setCurrentPageId(nextPage.id);
    setSelectedType("page");
    setTierError("");
  };

  const translateBook = async () => {
    const original = pages.flatMap((page) =>
      page.blocks
        .filter((block): block is Extract<BookPage["blocks"][number], { type: "text" }> => block.type === "text")
        .map((block) => block.html.replace(/<[^>]+>/g, "")),
    );
    const translated = await translateTextBatch(original, language);
    let idx = 0;
    setPages((prev) =>
      prev.map((page) => ({
        ...page,
        blocks: page.blocks.map((block) => {
          if (block.type !== "text") return block;
          const text = translated[idx] ?? "";
          idx += 1;
          return { ...block, html: `<p>${text}</p>` };
        }),
      })),
    );
  };

  const saveVersion = async () => {
    await fetch("/api/projects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId }),
    });
    await loadProject();
  };

  return (
    <main className="min-h-screen bg-ms-bg">
      <MenuBar
        onLanguageChange={(next) => {
          setLanguage(languageMap[next] ?? "en-US");
        }}
      />
      <Ribbon />

      <section className="px-4 py-3">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
          <Button variant="secondary" onClick={translateBook}>
            Translate Book
          </Button>
          <Button variant="secondary" onClick={saveVersion}>
            Save Version Snapshot
          </Button>
          <span className="text-ms-muted">{autoSaveStatus}</span>
          <span className="text-ms-muted">Versions: {versionsCount}</span>
          <label className="ml-2 text-xs text-ms-muted">
            History
            <input
              className="ml-2 align-middle"
              type="range"
              min={0}
              max={Math.max(0, versionsCount - 1)}
              value={versionIndex}
              onChange={(event) => setVersionIndex(Number(event.target.value))}
            />
          </label>
          {versionIndex > 0 ? (
            <span className="text-xs text-ms-warning">Drag slider, then click restore in Version panel (API ready).</span>
          ) : null}
          {tierError ? <span className="text-xs text-ms-error">{tierError}</span> : null}
        </div>

        <div className="flex gap-3">
          <PageThumbnails pages={pages} currentPageId={currentPageId} onSelect={setCurrentPageId} onAdd={addPage} />
          <div className="flex-1">
            <BookCanvas html={currentHtml} plainText={plainText} language={language} onTextChange={onTextChange} />
            <PropertiesPanel selectedType={selectedType} />
            <ThemeBuilder theme={theme} onThemeChange={setTheme} />
            <DesignControlPanel theme={theme} onThemeChange={setTheme} />
          </div>
        </div>
      </section>
    </main>
  );
}
