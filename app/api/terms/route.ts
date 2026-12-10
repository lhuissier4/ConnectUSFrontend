const getBackendBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5555";

// Proxy serveur → backend : version courante des CGU ({ version, content }).
// Évite un appel direct navigateur → backend (le REST n'expose pas de CORS).
export async function GET() {
  const res = await fetch(`${getBackendBaseUrl()}/terms`, {
    cache: "no-store",
  });

  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "application/json",
    },
  });
}
