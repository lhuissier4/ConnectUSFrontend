import { proxyToBackend } from "../../../../../lib/api";

type Ctx = { params: Promise<{ id: string; messageId: string }> };

async function path({ params }: Ctx) {
  const { id, messageId } = await params;
  return `/conversations/${encodeURIComponent(id)}/messages/${encodeURIComponent(messageId)}`;
}

export async function DELETE(request: Request, ctx: Ctx) {
  return proxyToBackend(request, await path(ctx));
}

export async function PATCH(request: Request, ctx: Ctx) {
  return proxyToBackend(request, await path(ctx));
}
