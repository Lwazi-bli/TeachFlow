export async function replicateGenerateImage(prompt: string): Promise<string> {
  const token = process.env.REPLICATE_API_TOKEN;
  if (!token) {
    return `https://picsum.photos/seed/${encodeURIComponent(`replicate-${prompt}`)}/1024/1024`;
  }

  try {
    const response = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        version: process.env.REPLICATE_MODEL_VERSION,
        input: { prompt },
      }),
    });
    if (!response.ok) throw new Error("Replicate API error");
    const data = (await response.json()) as { urls?: { get: string } };
    return data.urls?.get ?? `https://picsum.photos/seed/${encodeURIComponent(prompt)}/1024/1024`;
  } catch {
    return `https://picsum.photos/seed/${encodeURIComponent(prompt)}/1024/1024`;
  }
}
