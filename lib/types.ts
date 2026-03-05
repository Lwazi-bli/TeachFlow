export type SupportedLanguage =
  | "en-US"
  | "en-GB"
  | "fr"
  | "es"
  | "de"
  | "it"
  | "pt"
  | "zh-CN"
  | "ja";

export type SubscriptionTier =
  | "free"
  | "pro_monthly"
  | "pro_annual"
  | "book_pack"
  | "lifetime";

export interface Profile {
  id: string;
  name: string;
  avatarUrl?: string;
  subscriptionTier: SubscriptionTier;
  inkCredits: number;
  createdAt: string;
  settings: Record<string, unknown>;
}

export interface VersionSnapshot {
  id: string;
  createdAt: string;
  pages: BookPage[];
  theme: ThemeSettings;
}

export interface BookProject {
  id: string;
  userId: string;
  title: string;
  bookType: "children" | "indie-fiction";
  pageSize: string;
  orientation: "portrait" | "landscape";
  bleed: string;
  margins: {
    inside: number;
    outside: number;
    top: number;
    bottom: number;
  };
  pages: BookPage[];
  theme: ThemeSettings;
  versions: VersionSnapshot[];
  createdAt: string;
  updatedAt: string;
}

export interface BookPage {
  id: string;
  pageNumber: number;
  blocks: PageBlock[];
  needsIllustration?: boolean;
  sceneDescription?: string;
  background?: string;
}

export type PageBlock = TextBlock | ImageBlock | OrnamentBlock;

export interface TextBlock {
  id: string;
  type: "text";
  html: string;
}

export interface ImageBlock {
  id: string;
  type: "image";
  url: string;
  width: number;
  height: number;
  position: { x: number; y: number };
  metadata?: Record<string, unknown>;
}

export interface OrnamentBlock {
  id: string;
  type: "ornament";
  ornamentId: string;
  size: number;
  color: string;
  align: "left" | "center" | "right";
}

export interface CharacterDNA {
  modelUrl?: string;
  embedding?: number[];
  triggerWord: string;
  styleParameters: Record<string, unknown>;
}

export interface CharacterProfile {
  id: string;
  projectId: string;
  name: string;
  description: string;
  species: string;
  age: string;
  gender: string;
  personality: string[];
  backstory?: string;
  clothing?: string;
  accessories?: string;
  style: string;
  referenceImages: string[];
  dna: CharacterDNA;
  expressions: CharacterAsset[];
  poses: CharacterAsset[];
  createdAt: string;
}

export interface CharacterAsset {
  id: string;
  label: string;
  url: string;
}

export interface GeneratedScene {
  id: string;
  url: string;
  prompt: string;
  consistencyScore: number;
}

export interface ThemeSettings {
  chapter: {
    numberFormat: "chapter" | "numeric" | "word" | "roman";
    font: string;
    size: number;
    color: string;
    align: "left" | "center" | "right";
  };
  body: {
    font: string;
    size: number;
    lineHeight: number;
    letterSpacing: number;
    color: string;
    paragraphMode: "indent" | "spacing" | "both";
    justification: "left" | "center" | "right" | "justify";
  };
  dropCaps: {
    enabled: boolean;
    lines: number;
    font: string;
    color: string;
  };
  headerFooter: {
    headerLeft: string;
    headerCenter: string;
    headerRight: string;
    showOnFirstPage: boolean;
    footerLeft: string;
    footerCenter: string;
    footerRight: string;
    pageNumberFormat: "1" | "-1-" | "page-1" | "(1)";
    startAt: number;
  };
}

export interface AutoCompleteSuggestion {
  suggestion: string;
  confidence: number;
}
