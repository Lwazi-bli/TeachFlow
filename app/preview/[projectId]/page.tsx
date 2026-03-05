import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/state/mockDb";
import { DevicePreviewer } from "@/app/preview/[projectId]/components/DevicePreviewer";
import { FlipbookMode } from "@/app/preview/[projectId]/components/FlipbookMode";
import { ExportPanel } from "@/app/preview/[projectId]/components/ExportPanel";

export default async function PreviewPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = getProject(projectId);
  if (!project) return notFound();

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl space-y-4 p-6">
      <header className="flex items-center justify-between border-b border-ms-border pb-3">
        <div>
          <h1 className="text-xl font-semibold">Preview & Export</h1>
          <p className="text-sm text-ms-muted">{project.title}</p>
        </div>
        <Link className="text-sm text-ms-blue underline" href={`/editor/${projectId}`}>
          Back to editor
        </Link>
      </header>

      <DevicePreviewer project={project} />
      <FlipbookMode project={project} />
      <ExportPanel project={project} />
    </main>
  );
}
