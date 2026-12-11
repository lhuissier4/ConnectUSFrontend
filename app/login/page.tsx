import { safeNext } from "../lib/safe-next";
import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  const target = safeNext(Array.isArray(next) ? next[0] : next);

  return (
    <div className="flex h-[100svh] w-full items-center justify-center bg-[#0f1623] text-zinc-100">
      <div className="w-full max-w-sm rounded-xl border border-white/10 bg-[#121a2a] p-6">
        <h1 className="text-xl font-semibold tracking-tight">Connect&apos;US</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Connecte-toi avec ton email et ton mot de passe.
        </p>
        <LoginForm next={target} />
      </div>
    </div>
  );
}
