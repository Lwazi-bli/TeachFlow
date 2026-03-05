export async function falGenerateImage(prompt: string): Promise<string> {
  const apiKey = process.env.FAL_API_KEY;
  if (!apiKey) {
    return `https://picsum.photos/seed/${encodeURIComponent(prompt)}/1024/1024`;
  }

  try {
    const response = await fetch("https://fal.run/fal-ai/flux/dev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Key ${apiKey}`,
      },
      body: JSON.stringify({ prompt }),
    });
    if (!response.ok) throw new Error("Fal API error");
    const data = (await response.json()) as { images?: Array<{ url: string }> };
    return data.images?.[0]?.url ?? `https://picsum.photos/seed/${encodeURIComponent(prompt)}/1024/1024`;
  } catch {
    return `https://picsum.photos/seed/${encodeURIComponent(prompt)}/1024/1024`;
  }
}
