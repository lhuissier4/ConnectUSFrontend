import { proxyToBackend } from "../../../lib/api";

export const POST = (request: Request) => proxyToBackend(request, "/auth/keepalive");
