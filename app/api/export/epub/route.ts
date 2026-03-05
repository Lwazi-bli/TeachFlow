import { NextRequest, NextResponse } from "next/server";
import { exportEpub } from "@/lib/export/epub";
import { ensureGuestProfile, getProject } from "@/lib/state/mockDb";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { projectId: string };
  const project = getProject(body.projectId);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  const profile = ensureGuestProfile(project.userId);
  const watermark = profile.subscriptionTier === "free" ? "BookForge Studio" : undefined;
  const buffer = await exportEpub(project, watermark);
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/epub+zip",
      "Content-Disposition": `attachment; filename="${project.title}.epub"`,
    },
  });
}
