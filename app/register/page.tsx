import Link from "next/link";
import { redirect } from "next/navigation";
import { TermsContent } from "../components/TermsContent";
import { fetchCurrentTerms } from "../lib/terms";
import { RegisterForm } from "./register-form";

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5555";

const optional = (formData: FormData, name: string) =>
  String(formData.get(name) ?? "").trim() || undefined;

/** Message lisible depuis une réponse d'erreur Nest (`message` texte ou liste). */
async function readError(res: Response): Promise<string> {
  const raw = await res.text().catch(() => "");
  try {
    const { message } = JSON.parse(raw) as { message?: string | string[] };
    if (Array.isArray(message)) return message.join(" ; ");
    if (message) return message;
  } catch {
    // corps non JSON : on retombe sur le statut
  }
  return `Erreur ${res.status}`;
}

async function register(formData: FormData): Promise<void> {
  "use server";

  // Garde côté serveur : la case est aussi `required` côté navigateur.
  if (formData.get("acceptTerms") !== "on") {
    redirect(
      `/register?error=${encodeURIComponent("Vous devez accepter les conditions d'utilisation.")}`,
    );
  }

  const statusInSchool = String(formData.get("statusInSchool") ?? "");
  const body = {
    firstName: String(formData.get("firstName") ?? "").trim(),
    lastName: String(formData.get("lastName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
    statusInSchool,
    studentClass:
      statusInSchool === "STUDENT" ? optional(formData, "studentClass") : undefined,
    phoneNumber: optional(formData, "phoneNumber"),
    currentCourse: optional(formData, "currentCourse"),
    acceptedTermsVersion: String(formData.get("acceptedTermsVersion") ?? ""),
  };

  const res = await fetch(`${getBaseUrl()}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  // redirect() lève une exception : à appeler hors de tout try/catch.
  if (!res.ok) {
    redirect(`/register?error=${encodeURIComponent(await readError(res))}`);
  }

  const created = (await res.json()) as { id?: number };
  redirect(`/register?createdId=${created.id ?? ""}`);
}

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; createdId?: string }>;
}) {
  const { error, createdId } = await searchParams;
  const terms = await fetchCurrentTerms();

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Inscription
          </h1>
          <Link className="text-sm text-zinc-700 underline dark:text-zinc-300" href="/">
            Retour accueil
          </Link>
        </div>

        {createdId ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-100">
            Compte créé (id {createdId}).{" "}
            <Link className="font-medium underline" href="/login">
              Se connecter
            </Link>
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100"
          >
            {error}
          </div>
        ) : null}

        <section className="rounded-xl bg-white p-6 shadow-sm dark:bg-zinc-950">
          <RegisterForm action={register} termsVersion={terms.version}>
            <TermsContent content={terms.content} />
          </RegisterForm>
          <p className="mt-3 text-xs text-zinc-500">
            <Link className="underline" href="/terms" target="_blank">
              Ouvrir les conditions dans une page séparée
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
