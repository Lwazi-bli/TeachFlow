import { v4 as uuidv4 } from "uuid";
import { falGenerateImage } from "@/lib/ai/fal";
import { calculateConsistencyScore } from "@/lib/ai/consistencyEngine";
import type { CharacterProfile, GeneratedScene } from "@/lib/types";

export async function generateSceneVariations(params: {
  character: CharacterProfile;
  expression: string;
  pose: string;
  sceneDescription: string;
  mood: string;
  background: string;
  count?: number;
}): Promise<GeneratedScene[]> {
  const count = params.count ?? 4;
  const prompts = Array.from({ length: count }).map((_, index) => {
    return `${params.character.dna.triggerWord}, ${params.character.description}, expression: ${params.expression}, pose: ${params.pose}, scene: ${params.sceneDescription}, mood: ${params.mood}, background: ${params.background}, variation ${index + 1}`;
  });

  const urls = await Promise.all(prompts.map((prompt) => falGenerateImage(prompt)));

  return urls.map((url, index) => {
    const prompt = prompts[index];
    const consistencyScore = calculateConsistencyScore(params.character, `${prompt}-${url}`);
    return {
      id: uuidv4(),
      url,
      prompt,
      consistencyScore,
    };
  });
}
