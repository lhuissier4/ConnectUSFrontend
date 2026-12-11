import { proxyToBackend } from "../../../lib/api";

// Le compte connecté accepte la version courante des CGU (session requise).
export const POST = (request: Request) => proxyToBackend(request, "/terms/accept");
