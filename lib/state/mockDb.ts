import { v4 as uuidv4 } from "uuid";
import type {
  BookProject,
  CharacterProfile,
  Profile,
  SubscriptionTier,
  ThemeSettings,
} from "@/lib/types";

type DbState = {
  profiles: Profile[];
  projects: BookProject[];
  characters: CharacterProfile[];
};

declare global {
  // eslint-disable-next-line no-var
  var __bookforgeDb: DbState | undefined;
}

const defaultTheme: ThemeSettings = {
  chapter: {
    numberFormat: "chapter",
    font: "Georgia",
    size: 24,
    color: "#000000",
    align: "left",
  },
  body: {
    font: "Georgia",
    size: 12,
    lineHeight: 1.5,
    letterSpacing: 0,
    color: "#000000",
    paragraphMode: "indent",
    justification: "left",
  },
  dropCaps: {
    enabled: false,
    lines: 3,
    font: "Georgia",
    color: "#000000",
  },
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
};

function getStore(): DbState {
  if (!globalThis.__bookforgeDb) {
    globalThis.__bookforgeDb = {
      profiles: [],
      projects: [],
      characters: [],
    };
  }
  return globalThis.__bookforgeDb;
}

function tierProjectLimit(tier: SubscriptionTier): number {
  if (tier === "free" || tier === "book_pack") return 1;
  return Number.MAX_SAFE_INTEGER;
}

function tierInitialCredits(tier: SubscriptionTier): number {
  switch (tier) {
    case "free":
      return 10;
    case "pro_monthly":
      return 100;
    case "pro_annual":
      return 1200;
    case "book_pack":
      return 50;
    case "lifetime":
      return 1000;
    default:
      return 10;
  }
}

export function ensureGuestProfile(id = "guest-user"): Profile {
  const db = getStore();
  const existing = db.profiles.find((p) => p.id === id);
  if (existing) return existing;
  const profile: Profile = {
    id,
    name: "Guest Author",
    avatarUrl: "",
    subscriptionTier: "free",
    inkCredits: tierInitialCredits("free"),
    createdAt: new Date().toISOString(),
    settings: { language: "en-US" },
  };
  db.profiles.push(profile);
  return profile;
}

export function listProjects(userId: string): BookProject[] {
  return getStore().projects.filter((p) => p.userId === userId);
}

export function getProject(projectId: string): BookProject | undefined {
  return getStore().projects.find((p) => p.id === projectId);
}

export function createProject(params: {
  userId: string;
  title: string;
  bookType: "children" | "indie-fiction";
}): BookProject {
  const db = getStore();
  const profile = ensureGuestProfile(params.userId);
  const existingProjects = db.projects.filter((p) => p.userId === params.userId);
  if (existingProjects.length >= tierProjectLimit(profile.subscriptionTier)) {
    throw new Error("Project limit reached for current subscription tier.");
  }

  const firstPage = {
    id: uuidv4(),
    pageNumber: 1,
    blocks: [{ id: uuidv4(), type: "text" as const, html: "<p></p>" }],
  };

  const project: BookProject = {
    id: uuidv4(),
    userId: params.userId,
    title: params.title,
    bookType: params.bookType,
    pageSize: "6x9",
    orientation: "portrait",
    bleed: "0.125in",
    margins: { inside: 0.75, outside: 0.5, top: 0.5, bottom: 0.5 },
    pages: [firstPage],
    theme: defaultTheme,
    versions: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  db.projects.push(project);
  return project;
}

export function updateProject(projectId: string, update: Partial<BookProject>): BookProject {
  const db = getStore();
  const index = db.projects.findIndex((p) => p.id === projectId);
  if (index < 0) throw new Error("Project not found");
  const current = db.projects[index];
  const profile = ensureGuestProfile(current.userId);
  if (profile.subscriptionTier === "free" && update.pages && update.pages.length > 50) {
    throw new Error("Free tier supports up to 50 pages per book.");
  }
  const next: BookProject = {
    ...current,
    ...update,
    updatedAt: new Date().toISOString(),
  };
  db.projects[index] = next;
  return next;
}

export function saveVersion(projectId: string): BookProject {
  const project = getProject(projectId);
  if (!project) throw new Error("Project not found");
  const snapshot = {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    pages: structuredClone(project.pages),
    theme: structuredClone(project.theme),
  };
  const versions = [snapshot, ...project.versions].slice(0, 100);
  return updateProject(projectId, { versions });
}

export function listCharacters(projectId: string): CharacterProfile[] {
  return getStore().characters.filter((c) => c.projectId === projectId);
}

export function createCharacter(character: CharacterProfile): CharacterProfile {
  const db = getStore();
  db.characters.push(character);
  return character;
}

export function decrementCredits(userId: string, amount: number): Profile {
  const db = getStore();
  const profile = ensureGuestProfile(userId);
  if (profile.inkCredits < amount) {
    throw new Error("Not enough ink credits.");
  }
  profile.inkCredits -= amount;
  const idx = db.profiles.findIndex((p) => p.id === userId);
  if (idx >= 0) db.profiles[idx] = profile;
  return profile;
}
