"use client";

import { useState } from "react";

export function LoginForm({ slug }: { slug: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [hint, setHint] = useState(false);
  const [pending, setPending] = useState(false);

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[var(--color-paper)] px-5">
      <form
        className="w-full max-w-[540px] rounded-[13px] border border-[var(--color-border)] bg-white px-[33px] pb-8 pt-8"
        onSubmit={async (event) => {
          event.preventDefault();
          setPending(true);
          setError(null);
          const response = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ slug, password, email }),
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/dashboard/face-signin.svg"
          alt=""
          width={43}
          height={54}
          className="mx-auto rotate-[15deg]"
        />
        <h1 className="mt-6 text-center font-[family-name:var(--font-display)] text-[27px] font-bold leading-8">
          Sign in to your dashboard
        </h1>
        <p className="mt-2 text-center text-[15px] text-[var(--color-muted-text)]">
          Private portfolio workspace
        </p>
        <label className="mt-8 grid gap-1.5 text-[14px] font-medium">
          Email
          <input
            type="email"
            autoComplete="username"
            placeholder="Your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 rounded-[9px] border border-[var(--color-border)] px-3 text-[15px] font-normal"
          />
        </label>
        <label className="mt-5 grid gap-1.5 text-[14px] font-medium">
          Password
          <input
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-12 rounded-[9px] border border-[var(--color-border)] px-3 text-[15px] font-normal"
          />
        </label>
        {error ? <p className="mt-3 text-[13px]">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="mt-8 flex h-12 w-full items-center justify-center rounded-[10px] bg-[var(--color-brand)] text-[14px] font-medium text-white disabled:opacity-60"
        >
          {pending ? "Signing in" : "Sign in"}
        </button>
        <button
          type="button"
          className="mt-4 text-[14px] font-medium text-[var(--color-muted-text)]"
          onClick={() => setHint(true)}
        >
          Forgot password?
        </button>
        {hint ? (
          <p className="mt-2 text-[13px] text-[var(--color-muted-text)]">
            The owner password is stored in the app secrets. It is not reset from this screen.
          </p>
        ) : null}
      </form>
    </main>
  );
}
