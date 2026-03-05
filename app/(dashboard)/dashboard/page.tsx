"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { BookProject } from "@/lib/types";

export default function DashboardPage() {
  const [projects, setProjects] = useState<BookProject[]>([]);
  const [credits, setCredits] = useState(10);
  const [tiers, setTiers] = useState<Record<string, { name: string; price: number; projects: string; credits: string }>>(
    {},
  );
  const [title, setTitle] = useState("My Book Project");
  const [bookType, setBookType] = useState<"children" | "indie-fiction">("children");
  const [error, setError] = useState("");
  const router = useRouter();

  const fetchProjects = async () => {
    const response = await fetch("/api/projects?userId=guest-user", { cache: "no-store" });
    const data = await response.json();
    setProjects(data.projects ?? []);
  };

  useEffect(() => {
    fetchProjects();
    fetch("/api/payments")
      .then((response) => response.json())
      .then((data) => setTiers(data.tiers ?? {}));
    fetch("/api/auth/guest")
      .then((response) => response.json())
      .then((data) => setCredits(data.profile?.inkCredits ?? 10));
  }, []);

  const createProject = async () => {
    setError("");
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: "guest-user", title, bookType }),
    });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error ?? "Could not create project.");
      return;
    }
    const data = await response.json();
    router.push(`/editor/${data.project.id}`);
  };

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-8">
      <header className="flex items-center justify-between border-b border-ms-border pb-4">
        <div>
          <h1 className="text-2xl font-semibold">BookForge Studio</h1>
          <p className="text-sm text-ms-muted">Professional authoring and illustration workspace. Ink credits: {credits}</p>
        </div>
        <Link href="/api/auth/guest" className="text-sm text-ms-blue underline">
          Continue as guest
        </Link>
      </header>

      <section className="grid gap-4 border border-ms-border bg-white p-4 md:grid-cols-4">
        <div className="md:col-span-2">
          <label className="mb-1 block text-xs text-ms-muted">Project title</label>
          <Input value={title} onChange={(event) => setTitle(event.target.value)} />
        </div>
        <div>
          <label className="mb-1 block text-xs text-ms-muted">Book type</label>
          <select
            className="h-9 w-full border border-ms-border px-2 text-sm"
            value={bookType}
            onChange={(event) => setBookType(event.target.value as "children" | "indie-fiction")}
          >
            <option value="children">Children&apos;s Book</option>
            <option value="indie-fiction">Indie Fiction</option>
          </select>
        </div>
        <div className="flex items-end">
          <Button className="w-full" onClick={createProject}>
            Create New Project
          </Button>
        </div>
      </section>

      {error ? <p className="text-sm text-ms-error">{error}</p> : null}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Projects</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.id} className="border border-ms-border bg-white p-4">
              <h3 className="font-medium">{project.title}</h3>
              <p className="text-sm text-ms-muted">
                {project.bookType} • {project.pages.length} page{project.pages.length === 1 ? "" : "s"}
              </p>
              <div className="mt-3 flex gap-2">
                <Button variant="secondary" onClick={() => router.push(`/editor/${project.id}`)}>
                  Open Editor
                </Button>
                <Button variant="ghost" onClick={() => router.push(`/character-creator/${project.id}`)}>
                  Characters
                </Button>
                <Button variant="ghost" onClick={() => router.push(`/preview/${project.id}`)}>
                  Preview
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-2 border border-ms-border bg-white p-4">
        <h2 className="text-lg font-semibold">Subscription Tiers</h2>
        <div className="grid gap-2 md:grid-cols-3">
          {Object.entries(tiers).map(([key, tier]) => (
            <article key={key} className="border border-ms-border p-3">
              <p className="font-medium">{tier.name}</p>
              <p className="text-sm text-ms-muted">${tier.price}</p>
              <p className="text-xs text-ms-muted">
                Projects: {tier.projects} • Credits: {tier.credits}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
