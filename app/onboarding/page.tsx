import Link from "next/link";

const steps = [
  "Create a project from Dashboard",
  "Set language and theme in the editor",
  "Write manuscript content on 3D page",
  "Create character DNA and expression library",
  "Generate scenes and check consistency score",
  "Preview on devices and export PDF/ePub",
];

export default function OnboardingPage() {
  return (
    <main className="mx-auto mt-10 w-full max-w-3xl border border-ms-border bg-white p-6">
      <h1 className="mb-2 text-2xl font-semibold">Welcome to BookForge Studio</h1>
      <p className="mb-4 text-sm text-ms-muted">Guided setup for writing, illustration, and publishing.</p>
      <ol className="space-y-2 text-sm">
        {steps.map((step, index) => (
          <li key={step} className="border border-ms-border bg-ms-surface p-2">
            {index + 1}. {step}
          </li>
        ))}
      </ol>
      <div className="mt-4 flex gap-3">
        <Link className="text-sm text-ms-blue underline" href="/dashboard">
          Go to dashboard
        </Link>
        <Link className="text-sm text-ms-blue underline" href="/login">
          Sign in
        </Link>
      </div>
    </main>
  );
}
