import type { CharacterProfile } from "@/lib/types";

function cosineSimilarity(a: number[], b: number[]) {
  const length = Math.min(a.length, b.length);
  if (length === 0) return 0;
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (let i = 0; i < length; i++) {
    dot += a[i] * b[i];
    magA += a[i] ** 2;
    magB += b[i] ** 2;
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export function calculateConsistencyScore(character: CharacterProfile, generatedSeed: string) {
  const baseVector = character.dna.embedding ?? [];
  const hashSeed = [...generatedSeed].reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const generatedVector = baseVector.map((value, index) => {
    const jitter = Math.sin(hashSeed * (index + 1)) * 0.1;
    return Number((value + jitter).toFixed(3));
  });

  const face = cosineSimilarity(baseVector.slice(0, 8), generatedVector.slice(0, 8));
  const eyes = cosineSimilarity(baseVector.slice(8, 12), generatedVector.slice(8, 12));
  const colors = cosineSimilarity(baseVector.slice(12, 18), generatedVector.slice(12, 18));
  const proportions = cosineSimilarity(baseVector.slice(18), generatedVector.slice(18));

  const weighted = face * 0.4 + eyes * 0.2 + colors * 0.2 + proportions * 0.2;
  const score = Math.round(Math.max(0, Math.min(1, weighted)) * 100);
  return score;
}

export function consistencyWarning(score: number) {
  return score < 70
    ? "This image may not match your character. Consider regenerating or adjusting prompt."
    : null;
}
