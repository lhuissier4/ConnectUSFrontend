import Link from "next/link";
import { TermsContent } from "../components/TermsContent";
import { fetchCurrentTerms } from "../lib/terms";

export default async function TermsPage() {
  const terms = await fetchCurrentTerms();

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-zinc-500">Version {terms.version}</p>
          <Link className="text-sm text-zinc-700 underline dark:text-zinc-300" href="/register">
            Retour à l&apos;inscription
          </Link>
        </div>
        <section className="rounded-xl bg-white p-6 shadow-sm dark:bg-zinc-950">
          <TermsContent content={terms.content} />
        </section>
      </main>
    </div>
  );
}
