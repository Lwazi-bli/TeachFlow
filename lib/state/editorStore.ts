"use client";

import { create } from "zustand";
import type { BookPage, CharacterProfile, SupportedLanguage } from "@/lib/types";

type SelectionType = "text" | "image" | "character" | "page";

type EditorState = {
  projectId?: string;
  language: SupportedLanguage;
  pages: BookPage[];
  currentPageId?: string;
  selectedType: SelectionType;
  characters: CharacterProfile[];
  autoSaveStatus: "idle" | "saving" | "saved";
  setProjectId: (projectId: string) => void;
  setLanguage: (language: SupportedLanguage) => void;
  setPages: (pages: BookPage[]) => void;
  setCurrentPage: (pageId: string) => void;
  setSelectionType: (selectionType: SelectionType) => void;
  setCharacters: (characters: CharacterProfile[]) => void;
  setAutoSaveStatus: (status: EditorState["autoSaveStatus"]) => void;
};

export const useEditorStore = create<EditorState>((set) => ({
  language: "en-US",
  pages: [],
  selectedType: "page",
  characters: [],
  autoSaveStatus: "idle",
  setProjectId: (projectId) => set({ projectId }),
  setLanguage: (language) => set({ language }),
  setPages: (pages) => set({ pages }),
  setCurrentPage: (currentPageId) => set({ currentPageId }),
  setSelectionType: (selectedType) => set({ selectedType }),
  setCharacters: (characters) => set({ characters }),
  setAutoSaveStatus: (autoSaveStatus) => set({ autoSaveStatus }),
}));
