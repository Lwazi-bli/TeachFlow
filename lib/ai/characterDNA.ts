import { v4 as uuidv4 } from "uuid";
import { falGenerateImage } from "@/lib/ai/fal";
import type { CharacterDNA, CharacterProfile } from "@/lib/types";

export async function extractCharacterDNA(params: {
  name: string;
  description: string;
  referenceImages: string[];
  style: string;
}): Promise<CharacterDNA> {
  const triggerWord = `${params.name.toLowerCase().replace(/\s+/g, "-")}-${uuidv4().slice(0, 6)}`;
  const embedding = Array.from({ length: 24 }, () => Number((Math.random() * 2 - 1).toFixed(3)));
  return {
    modelUrl: `mock://lora/${triggerWord}`,
    embedding,
    triggerWord,
    styleParameters: {
      style: params.style,
      referenceImageCount: params.referenceImages.length,
    },
  };
}

const expressionPrompts = [
  "happy expression",
  "sad expression",
  "angry expression",
  "surprised expression",
  "scared expression",
  "thoughtful expression",
  "sleepy expression",
  "excited expression",
];

const posePrompts = [
  "standing front pose",
  "standing side pose",
  "sitting pose",
  "walking pose",
  "running pose",
  "jumping pose",
  "lying down pose",
  "pointing pose",
];

export async function generateExpressionAndPoseLibrary(character: CharacterProfile) {
  const expressions = await Promise.all(
    expressionPrompts.map(async (promptText) => {
      const prompt = `${character.dna.triggerWord} ${character.description}, ${promptText}, looking at camera, ${character.style}`;
      const url = await falGenerateImage(prompt);
      return { id: uuidv4(), label: promptText, url };
    }),
  );

  const poses = await Promise.all(
    posePrompts.map(async (promptText) => {
      const prompt = `${character.dna.triggerWord} ${character.description}, ${promptText}, full body, ${character.style}`;
      const url = await falGenerateImage(prompt);
      return { id: uuidv4(), label: promptText, url };
    }),
  );

  return { expressions, poses };
}
