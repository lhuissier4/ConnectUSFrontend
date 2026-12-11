import { proxyToBackend } from "../../lib/api";

export const GET = (request: Request) => proxyToBackend(request, "/conversations");
export const POST = (request: Request) => proxyToBackend(request, "/conversations");
