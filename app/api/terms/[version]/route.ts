const getBackendBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5555";

// Proxy serveur → backend : une version historique des CGU. Permet au front de
// comparer la dernière version acceptée à la version courante (changelog).
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ version: string }> },
) {
  const { version } = await params;

  const res = await fetch(
    `${getBackendBaseUrl()}/terms/${encodeURIComponent(version)}`,
    { cache: "no-store" },
  );

  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "application/json",
    },
  });
}
