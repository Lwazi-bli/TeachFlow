import Link from "next/link";
import { CharacterCreatorWizard } from "@/app/character-creator/[projectId]/components/CharacterCreatorWizard";

export default async function CharacterCreatorPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl p-6">
      <header className="mb-4 flex items-center justify-between border-b border-ms-border pb-3">
        <div>
          <h1 className="text-xl font-semibold">Character Consistency Engine</h1>
          <p className="text-sm text-ms-muted">Create Character DNA and consistent scenes.</p>
        </div>
        <Link className="text-sm text-ms-blue underline" href={`/editor/${projectId}`}>
          Back to editor
        </Link>
      </header>
      <CharacterCreatorWizard projectId={projectId} />
    </main>
  );
}
