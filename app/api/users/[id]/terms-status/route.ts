import { proxyToBackend } from "../../../../lib/api";

// Statut d'acceptation des CGU : le compte lui-même ou un administrateur.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return proxyToBackend(request, `/users/${encodeURIComponent(id)}/terms-status`);
}
