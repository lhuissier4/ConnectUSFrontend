"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(
    loginAction,
    { error: null },
  );

  return (
    <form action={action} className="mt-6 grid gap-4">
      <input type="hidden" name="next" value={next} />

      <label className="grid gap-1 text-sm text-zinc-200">
        Email
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="h-11 rounded-md border border-white/10 bg-[#0f1623] px-3 text-zinc-100"
        />
      </label>

      <label className="grid gap-1 text-sm text-zinc-200">
        Mot de passe
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="h-11 rounded-md border border-white/10 bg-[#0f1623] px-3 text-zinc-100"
        />
      </label>

      {state.error ? (
        <div
          role="alert"
          className="rounded-md bg-rose-500/15 px-3 py-2 text-sm text-rose-200"
        >
          {state.error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="h-11 w-full rounded-md bg-[#3b82f6] text-sm font-medium text-white hover:bg-[#2563eb] disabled:opacity-50"
      >
        {pending ? "Connexion…" : "Se connecter"}
      </button>

      <p className="text-center text-sm text-zinc-400">
        Pas de compte ?{" "}
        <Link href="/register" className="text-[#3b82f6] hover:underline">
          S&apos;inscrire
        </Link>
      </p>
    </form>
  );
}
