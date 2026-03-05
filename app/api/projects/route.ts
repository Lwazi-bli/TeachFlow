import { NextRequest, NextResponse } from "next/server";
import { createProject, ensureGuestProfile, getProject, listProjects, saveVersion, updateProject } from "@/lib/state/mockDb";
import type { BookPage, ThemeSettings } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId") ?? "guest-user";
  ensureGuestProfile(userId);
  const projectId = searchParams.get("projectId");
  if (projectId) {
    const project = getProject(projectId);
    return NextResponse.json({ project: project ?? null });
  }
  return NextResponse.json({ projects: listProjects(userId) });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      userId?: string;
      title?: string;
      bookType?: "children" | "indie-fiction";
    };
    const project = createProject({
      userId: body.userId ?? "guest-user",
      title: body.title ?? "Untitled Project",
      bookType: body.bookType ?? "children",
    });
    return NextResponse.json({ project });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create project." },
      { status: 400 },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      projectId: string;
      pages?: BookPage[];
      title?: string;
      theme?: ThemeSettings;
    };
    const patch: { pages?: BookPage[]; title?: string; theme?: ThemeSettings } = {};
    if (body.pages) patch.pages = body.pages;
    if (body.title) patch.title = body.title;
    if (body.theme) patch.theme = body.theme;
    const project = updateProject(body.projectId, patch);
    return NextResponse.json({ project });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to update project." },
      { status: 400 },
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = (await request.json()) as { projectId: string };
    const project = saveVersion(body.projectId);
    return NextResponse.json({ project });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to save version." },
      { status: 400 },
    );
  }
}
