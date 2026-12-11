import { proxyToBackend } from "../../../../lib/api";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Ctx) {
  const { id } = await params;
  return proxyToBackend(request, `/conversations/${encodeURIComponent(id)}/messages`);
}

export async function POST(request: Request, { params }: Ctx) {
  const { id } = await params;
  return proxyToBackend(request, `/conversations/${encodeURIComponent(id)}/messages`);
}
