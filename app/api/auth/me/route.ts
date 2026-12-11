import { proxyToBackend } from "../../../lib/api";

export const GET = (request: Request) => proxyToBackend(request, "/auth/me");
