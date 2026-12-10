const getBackendBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5555";

// Proxy serveur → backend : versions publiées des CGU ({ versions, current }).
export async function GET() {
  const res = await fetch(`${getBackendBaseUrl()}/terms/versions`, {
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
