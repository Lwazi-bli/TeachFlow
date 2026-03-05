"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { CharacterProfile, GeneratedScene } from "@/lib/types";

const schema = z.object({
  name: z.string().min(1),
  species: z.string().min(1),
  age: z.string().min(1),
  gender: z.string().min(1),
  description: z.string().min(1),
  furSkinColor: z.string().min(1),
  eyeColor: z.string().min(1),
  hairStyle: z.string().min(1),
  distinguishingFeatures: z.string().min(1),
  clothing: z.string().min(1),
  accessories: z.string().min(1),
  style: z.string().min(1),
  backstory: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const traits = ["Brave", "Curious", "Shy", "Grumpy", "Joyful", "Wise"];

interface CharacterCreatorWizardProps {
  projectId: string;
}

export function CharacterCreatorWizard({ projectId }: CharacterCreatorWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [referenceImages, setReferenceImages] = useState<string[]>([]);
  const [characters, setCharacters] = useState<CharacterProfile[]>([]);
  const [selectedCharacterId, setSelectedCharacterId] = useState("");
  const [sceneResults, setSceneResults] = useState<GeneratedScene[]>([]);
  const [batchProgress, setBatchProgress] = useState(0);
  const [batchMessage, setBatchMessage] = useState("");
  const [sceneForm, setSceneForm] = useState({
    expression: "happy expression",
    pose: "standing front pose",
    description: "",
    mood: "Joyful",
    background: "Forest",
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      species: "Fox",
      age: "Child",
      gender: "Male",
      description: "",
      furSkinColor: "",
      eyeColor: "",
      hairStyle: "",
      distinguishingFeatures: "",
      clothing: "",
      accessories: "",
      style: "Children's Book",
      backstory: "",
    },
  });

  const selectedCharacter = useMemo(
    () => characters.find((character) => character.id === selectedCharacterId),
    [characters, selectedCharacterId],
  );

  const loadCharacters = async () => {
    const response = await fetch(`/api/characters?projectId=${projectId}`, { cache: "no-store" });
    const data = await response.json();
    setCharacters(data.characters ?? []);
    if (!selectedCharacterId && data.characters?.[0]) setSelectedCharacterId(data.characters[0].id);
  };

  useMemo(() => {
    loadCharacters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const toggleTrait = (trait: string) => {
    setSelectedTraits((prev) => (prev.includes(trait) ? prev.filter((item) => item !== trait) : [...prev, trait]));
  };

  const onFiles = (files: FileList | null) => {
    if (!files) return;
    const urls = Array.from(files).slice(0, 10).map((file) => URL.createObjectURL(file));
    setReferenceImages((prev) => [...prev, ...urls].slice(0, 10));
  };

  const submit = form.handleSubmit(async (values) => {
    const description = `${values.description}. ${values.furSkinColor} skin/fur, ${values.eyeColor} eyes, ${values.hairStyle} hair, ${values.distinguishingFeatures}.`;
    const response = await fetch("/api/characters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId,
        name: values.name,
        description,
        species: values.species,
        age: values.age,
        gender: values.gender,
        personality: selectedTraits,
        backstory: values.backstory,
        clothing: values.clothing,
        accessories: values.accessories,
        style: values.style,
        referenceImages,
      }),
    });
    if (!response.ok) return;
    await loadCharacters();
    setStep(1);
    form.reset();
    setReferenceImages([]);
    setSelectedTraits([]);
  });

  const generateScene = async () => {
    if (!selectedCharacterId) return;
    const response = await fetch("/api/ai/generate-scene", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId,
        characterId: selectedCharacterId,
        expression: sceneForm.expression,
        pose: sceneForm.pose,
        sceneDescription: sceneForm.description,
        mood: sceneForm.mood,
        background: sceneForm.background,
        userId: "guest-user",
      }),
    });
    const data = await response.json();
    setSceneResults(data.variations ?? []);
  };

  const batchGenerate = async () => {
    if (!selectedCharacterId) return;
    const batches = ["Opening scene", "Conflict scene", "Resolution scene", "Final page"];
    setBatchProgress(0);
    setBatchMessage(`Generating ${batches.length} illustrations (0% complete)`);
    for (let i = 0; i < batches.length; i++) {
      await fetch("/api/ai/generate-scene", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          characterId: selectedCharacterId,
          expression: sceneForm.expression,
          pose: sceneForm.pose,
          sceneDescription: batches[i],
          mood: sceneForm.mood,
          background: sceneForm.background,
          userId: "guest-user",
          isBatch: true,
          count: 1,
        }),
      });
      const progress = Math.round(((i + 1) / batches.length) * 100);
      setBatchProgress(progress);
      setBatchMessage(`Generating ${batches.length} illustrations (${progress}% complete)`);
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <form className="space-y-4 border border-ms-border bg-white p-4" onSubmit={submit}>
        <h2 className="text-lg font-semibold">Character Creator</h2>
        <p className="text-sm text-ms-muted">Step {step} of 5</p>

        {step === 1 ? (
          <div className="grid gap-3 md:grid-cols-2">
            <Input placeholder="Character Name" {...form.register("name")} />
            <select className="h-9 border border-ms-border px-2 text-sm" {...form.register("species")}>
              <option>Fox</option>
              <option>Human</option>
              <option>Robot</option>
              <option>Dragon</option>
              <option>Custom</option>
            </select>
            <select className="h-9 border border-ms-border px-2 text-sm" {...form.register("age")}>
              <option>Child</option>
              <option>Teen</option>
              <option>Adult</option>
              <option>Elder</option>
            </select>
            <select className="h-9 border border-ms-border px-2 text-sm" {...form.register("gender")}>
              <option>Male</option>
              <option>Female</option>
              <option>Non-binary</option>
              <option>Other</option>
            </select>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-3 md:grid-cols-2">
            <Input placeholder="Height/build" {...form.register("description")} />
            <Input placeholder="Fur/skin color" {...form.register("furSkinColor")} />
            <Input placeholder="Eye color" {...form.register("eyeColor")} />
            <Input placeholder="Hair style" {...form.register("hairStyle")} />
            <Input placeholder="Distinguishing features" {...form.register("distinguishingFeatures")} />
            <Input placeholder="Clothing" {...form.register("clothing")} />
            <Input placeholder="Accessories" {...form.register("accessories")} />
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {traits.map((trait) => (
                <button
                  type="button"
                  key={trait}
                  className={`border px-2 py-1 text-xs ${
                    selectedTraits.includes(trait) ? "border-ms-blue bg-[#eaf4fc]" : "border-ms-border"
                  }`}
                  onClick={() => toggleTrait(trait)}
                >
                  {trait}
                </button>
              ))}
            </div>
            <textarea
              className="h-24 w-full border border-ms-border p-2 text-sm"
              placeholder="Backstory (optional)"
              {...form.register("backstory")}
            />
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-3">
            <label className="flex h-32 cursor-pointer flex-col items-center justify-center border border-dashed border-ms-border bg-ms-surface text-sm text-ms-muted">
              Upload 3-10 reference images
              <input className="hidden" type="file" multiple accept="image/*" onChange={(event) => onFiles(event.target.files)} />
            </label>
            <div className="grid grid-cols-5 gap-2">
              {referenceImages.map((url) => (
                <img key={url} src={url} alt="reference" className="h-16 w-full border border-ms-border object-cover" />
              ))}
            </div>
          </div>
        ) : null}

        {step === 5 ? (
          <div>
            <select className="h-9 w-full border border-ms-border px-2 text-sm" {...form.register("style")}>
              <option>Children&apos;s Book</option>
              <option>Watercolor</option>
              <option>Cartoon</option>
              <option>Realistic</option>
              <option>Manga</option>
              <option>Custom</option>
            </select>
          </div>
        ) : null}

        <div className="flex justify-between">
          <Button type="button" variant="secondary" onClick={() => setStep((prev) => Math.max(1, prev - 1))}>
            Previous
          </Button>
          {step < 5 ? (
            <Button type="button" onClick={() => setStep((prev) => Math.min(5, prev + 1))}>
              Next
            </Button>
          ) : (
            <Button type="submit">Create Character DNA</Button>
          )}
        </div>
      </form>

      <section className="space-y-4">
        <div className="border border-ms-border bg-white p-4">
          <h3 className="mb-2 font-semibold">Scene Generator</h3>
          <select
            className="mb-2 h-9 w-full border border-ms-border px-2 text-sm"
            value={selectedCharacterId}
            onChange={(event) => setSelectedCharacterId(event.target.value)}
          >
            <option value="">Select character</option>
            {characters.map((character) => (
              <option key={character.id} value={character.id}>
                {character.name}
              </option>
            ))}
          </select>
          <Input
            className="mb-2"
            placeholder="Expression"
            value={sceneForm.expression}
            onChange={(event) => setSceneForm((prev) => ({ ...prev, expression: event.target.value }))}
          />
          <Input
            className="mb-2"
            placeholder="Pose"
            value={sceneForm.pose}
            onChange={(event) => setSceneForm((prev) => ({ ...prev, pose: event.target.value }))}
          />
          <textarea
            className="mb-2 h-20 w-full border border-ms-border p-2 text-sm"
            placeholder="Scene description"
            value={sceneForm.description}
            onChange={(event) => setSceneForm((prev) => ({ ...prev, description: event.target.value }))}
          />
          <div className="mb-3 grid gap-2 md:grid-cols-2">
            <Input
              placeholder="Mood"
              value={sceneForm.mood}
              onChange={(event) => setSceneForm((prev) => ({ ...prev, mood: event.target.value }))}
            />
            <Input
              placeholder="Background"
              value={sceneForm.background}
              onChange={(event) => setSceneForm((prev) => ({ ...prev, background: event.target.value }))}
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={generateScene}>Generate 4 Variations</Button>
            <Button variant="secondary" onClick={batchGenerate}>
              Batch Generate
            </Button>
          </div>
          {batchMessage ? (
            <div className="mt-2 text-xs text-ms-muted">
              {batchMessage} <span className="text-ms-blue">{batchProgress}%</span>
            </div>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-2 border border-ms-border bg-white p-3">
          {sceneResults.map((result) => (
            <article key={result.id} className="border border-ms-border p-2">
              <img src={result.url} alt="scene" className="mb-2 h-32 w-full object-cover" />
              <p className="text-xs">Score: {result.consistencyScore}%</p>
              {result.consistencyScore < 70 ? (
                <p className="text-xs text-ms-error">
                  This image may not match your character. Consider regenerating or adjusting prompt.
                </p>
              ) : null}
              <Button className="mt-2 w-full" variant="secondary">
                Select
              </Button>
            </article>
          ))}
        </div>

        {selectedCharacter ? (
          <div className="border border-ms-border bg-white p-3">
            <h4 className="mb-2 text-sm font-semibold">Expression & Pose Library</h4>
            <div className="grid grid-cols-4 gap-1">
              {[...selectedCharacter.expressions, ...selectedCharacter.poses].slice(0, 8).map((asset) => (
                <img key={asset.id} src={asset.url} alt={asset.label} className="h-16 w-full border border-ms-border object-cover" />
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
