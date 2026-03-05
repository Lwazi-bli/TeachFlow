import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { createCharacter, listCharacters } from "@/lib/state/mockDb";
import { extractCharacterDNA, generateExpressionAndPoseLibrary } from "@/lib/ai/characterDNA";
import type { CharacterProfile } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId");
  if (!projectId) return NextResponse.json({ characters: [] });
  return NextResponse.json({ characters: listCharacters(projectId) });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Omit<
      CharacterProfile,
      "id" | "createdAt" | "dna" | "expressions" | "poses"
    > & { projectId: string };

    const dna = await extractCharacterDNA({
      name: body.name,
      description: body.description,
      referenceImages: body.referenceImages,
      style: body.style,
    });

    const base: CharacterProfile = {
      ...body,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      dna,
      expressions: [],
      poses: [],
    };

    const library = await generateExpressionAndPoseLibrary(base);
    const character = createCharacter({
      ...base,
      expressions: library.expressions,
      poses: library.poses,
    });

    return NextResponse.json({ character });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create character." },
      { status: 400 },
    );
  }
}
