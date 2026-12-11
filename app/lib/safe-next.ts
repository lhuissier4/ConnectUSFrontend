/**
 * Redirection post-connexion : uniquement un chemin relatif du site (`/...`,
 * mais pas `//hote` ni `/\hote`), sinon `/chat`. Évite la redirection ouverte.
 */
export function safeNext(next: unknown): string {
  if (typeof next !== "string") return "/chat";
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return "/chat";
  }
  return next;
}
