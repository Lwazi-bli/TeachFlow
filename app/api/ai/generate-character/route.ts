import { NextRequest, NextResponse } from "next/server";
import { extractCharacterDNA } from "@/lib/ai/characterDNA";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    name: string;
    description: string;
    referenceImages: string[];
    style: string;
  };
  const dna = await extractCharacterDNA(body);
  return NextResponse.json({ dna });
}
