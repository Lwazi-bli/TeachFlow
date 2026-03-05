import { NextRequest, NextResponse } from "next/server";
import { generateSceneVariations } from "@/lib/ai/sceneGenerator";
import { decrementCredits, ensureGuestProfile, listCharacters } from "@/lib/state/mockDb";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      projectId: string;
      characterId: string;
      expression: string;
      pose: string;
      sceneDescription: string;
      mood: string;
      background: string;
      count?: number;
      userId?: string;
      isBatch?: boolean;
    };
    const profile = ensureGuestProfile(body.userId ?? "guest-user");
    if (profile.subscriptionTier === "free" && body.isBatch) {
      return NextResponse.json({ error: "Batch generation is not available on the free tier." }, { status: 403 });
    }
    decrementCredits(profile.id, body.count ?? 4);

    const characters = listCharacters(body.projectId);
    const character = characters.find((entry) => entry.id === body.characterId);
    if (!character) return NextResponse.json({ error: "Character not found." }, { status: 404 });

    const variations = await generateSceneVariations({
      character,
      expression: body.expression,
      pose: body.pose,
      sceneDescription: body.sceneDescription,
      mood: body.mood,
      background: body.background,
      count: body.count ?? 4,
    });

    return NextResponse.json({ variations });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to generate scene." },
      { status: 400 },
    );
  }
}
