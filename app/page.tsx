import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 font-sans dark:bg-black">
      <main className="w-full max-w-2xl rounded-xl bg-white p-8 shadow-sm dark:bg-zinc-950">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          ConnectUS
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          POC réseau social.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/register"
            className="flex h-12 items-center justify-center rounded-md bg-black px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            S&apos;inscrire
          </Link>
          <Link
            href="/users"
            className="flex h-12 items-center justify-center rounded-md border border-zinc-200 bg-white px-4 text-sm font-medium text-black hover:bg-zinc-50 dark:border-zinc-800 dark:bg-black dark:text-white dark:hover:bg-zinc-900"
          >
            Créer un utilisateur
          </Link>
          <Link
            href="/chat"
            className="flex h-12 items-center justify-center rounded-md border border-zinc-200 bg-white px-4 text-sm font-medium text-black hover:bg-zinc-50 dark:border-zinc-800 dark:bg-black dark:text-white dark:hover:bg-zinc-900"
          >
            Messagerie
          </Link>
        </div>
      </main>
    </div>
  );
}
