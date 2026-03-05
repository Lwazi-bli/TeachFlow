import { NextRequest, NextResponse } from "next/server";
import { exportPrintReadyPdf } from "@/lib/export/pdf";
import { ensureGuestProfile, getProject } from "@/lib/state/mockDb";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { projectId: string };
  const project = getProject(body.projectId);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

  const profile = ensureGuestProfile(project.userId);
  const watermark = profile.subscriptionTier === "free" ? "BookForge Studio" : undefined;
  const result = await exportPrintReadyPdf(project, watermark);
  if (!result.ok) return NextResponse.json({ preflight: result.preflight, error: "Preflight failed" }, { status: 400 });

  return new NextResponse(new Uint8Array(result.buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${project.title}.pdf"`,
    },
  });
}
