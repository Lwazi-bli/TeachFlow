"use client";

import type { BookPage } from "@/lib/types";
import { Button } from "@/components/ui/Button";

interface PageThumbnailsProps {
  pages: BookPage[];
  currentPageId?: string;
  onSelect: (pageId: string) => void;
  onAdd: () => void;
}

export function PageThumbnails({ pages, currentPageId, onSelect, onAdd }: PageThumbnailsProps) {
  return (
    <aside className="panel h-full w-52 p-3">
      <h3 className="mb-3 text-sm font-semibold">Page Thumbnails</h3>
      <div className="space-y-2 overflow-auto">
        {pages.map((page) => (
          <button
            key={page.id}
            className={`w-full border px-2 py-2 text-left text-xs ${
              currentPageId === page.id ? "border-ms-blue bg-[#eaf4fc]" : "border-ms-border bg-white"
            }`}
            onClick={() => onSelect(page.id)}
          >
            Page {page.pageNumber}
          </button>
        ))}
      </div>
      <Button variant="secondary" className="mt-3 w-full" onClick={onAdd}>
        + Add
      </Button>
    </aside>
  );
}
