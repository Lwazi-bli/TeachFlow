"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error ?? "Unable to sign up");
      return;
    }
    router.push("/dashboard");
  };

  return (
    <main className="mx-auto mt-20 w-full max-w-md border border-ms-border bg-white p-6">
      <h1 className="mb-4 text-xl font-semibold">Create account</h1>
      <div className="space-y-3">
        <Input placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
        <Input placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <Input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error ? <p className="text-sm text-ms-error">{error}</p> : null}
        <Button className="w-full" onClick={submit}>
          Sign up
        </Button>
      </div>
    </main>
  );
}
