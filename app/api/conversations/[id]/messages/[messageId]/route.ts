const getBackendBaseUrl = () => process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5555";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string; messageId: string }> },
) {
  const requestingUserId = request.headers.get("x-requesting-user-id");
  if (!requestingUserId) {
    return new Response("Missing x-requesting-user-id", { status: 400 });
  }

  const { id, messageId } = await params;
  const res = await fetch(`${getBackendBaseUrl()}/conversations/${id}/messages/${messageId}`, {
    method: "DELETE",
    headers: { "x-requesting-user-id": requestingUserId },
  });

  const text = await res.text();
  return new Response(res.status === 204 ? null : text, {
    status: res.status,
    headers: { "Content-Type": res.headers.get("content-type") ?? "application/json" },
  });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; messageId: string }> },
) {
  const requestingUserId = request.headers.get("x-requesting-user-id");
  if (!requestingUserId) {
    return new Response("Missing x-requesting-user-id", { status: 400 });
  }

  const { id, messageId } = await params;
  const res = await fetch(`${getBackendBaseUrl()}/conversations/${id}/messages/${messageId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "x-requesting-user-id": requestingUserId,
    },
    body: await request.text(),
  });

  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: { "Content-Type": res.headers.get("content-type") ?? "application/json" },
  });
}
