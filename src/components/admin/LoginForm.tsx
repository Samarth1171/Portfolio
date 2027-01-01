"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function LoginForm({ slug }: { slug: string }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5">
      <h1 className="text-[28px] font-semibold">Dashboard</h1>
      <p className="mt-2 text-[14px] text-[var(--color-muted-text)]">Owner access only.</p>
      <form
        className="mt-6 grid gap-3"
        onSubmit={async (event) => {
          event.preventDefault();
          setPending(true);
          setError(null);
          const response = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ slug, password }),
          });
          setPending(false);
          if (!response.ok) {
            const body = (await response.json()) as { error?: string };
            setError(body.error || "Could not sign in.");
            return;
          }
          window.location.reload();
        }}
      >
        <label className="grid gap-1 text-[13px]">
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-11 rounded-[9px] border border-[var(--color-border-strong)] px-3"
          />
        </label>
        {error ? <p className="text-[13px]">{error}</p> : null}
        <Button type="submit" loading={pending}>
          Sign in
        </Button>
      </form>
    </main>
  );
}
