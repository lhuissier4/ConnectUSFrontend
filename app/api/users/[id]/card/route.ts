import { proxyToBackend } from "../../../../lib/api";

// Proxy serveur → backend : carte d'un utilisateur (session requise).
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return proxyToBackend(request, `/users/${encodeURIComponent(id)}/card`);
}
