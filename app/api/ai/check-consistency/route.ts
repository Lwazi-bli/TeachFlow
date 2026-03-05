import { NextRequest, NextResponse } from "next/server";
import { calculateConsistencyScore, consistencyWarning } from "@/lib/ai/consistencyEngine";
import { listCharacters } from "@/lib/state/mockDb";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    projectId: string;
    characterId: string;
    imageSeed: string;
  };
  const character = listCharacters(body.projectId).find((item) => item.id === body.characterId);
  if (!character) return NextResponse.json({ error: "Character not found." }, { status: 404 });
  const score = calculateConsistencyScore(character, body.imageSeed);
  return NextResponse.json({ score, warning: consistencyWarning(score) });
}
