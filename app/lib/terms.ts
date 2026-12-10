export type Terms = { version: string; content: string };

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5555";

/** Version courante des CGU, lue côté serveur (pas de CORS à gérer). */
export async function fetchCurrentTerms(): Promise<Terms> {
  const res = await fetch(`${getBaseUrl()}/terms`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Impossible de charger les CGU: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as Terms;
}
