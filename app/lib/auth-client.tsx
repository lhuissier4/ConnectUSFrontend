"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export type CurrentUser = {
  id: number;
  firstName: string;
  lastName: string;
  isAdmin: boolean;
};

/** Pages accessibles sans session (pas de redirection, pas de keepalive). */
export const PUBLIC_PATHS = ["/login", "/register", "/terms"];

export function isPublicPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** `/login?next=<page>` : retour à la page d'origine après connexion. */
export function loginUrl(next?: string): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return "/login";
  return `/login?next=${encodeURIComponent(next)}`;
}

/** Envoie le navigateur vers le login en mémorisant la page courante. */
export function redirectToLogin(): void {
  if (typeof window === "undefined") return;
  const here = `${window.location.pathname}${window.location.search}`;
  window.location.assign(loginUrl(here));
}

/**
 * `fetch` vers les proxys `/api/**` : le cookie de session part avec la requête
 * (même origine) ; sur `401`, redirection vers le login.
 */
export async function apiFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const res = await fetch(path, { credentials: "same-origin", ...init });
  if (res.status === 401) redirectToLogin();
  return res;
}

/**
 * Utilisateur courant d'après `GET /auth/me` (remplace l'identité déclarative
 * en sessionStorage). `redirect` : renvoie vers le login si pas de session.
 */
export function useCurrentUser(options: { redirect?: boolean } = {}): {
  user: CurrentUser | null;
  loading: boolean;
} {
  const { redirect = true } = options;
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        setUser((await res.json()) as CurrentUser);
      } else {
        setUser(null);
        if (res.status === 401 && redirect) {
          router.replace(loginUrl(pathname ?? undefined));
        }
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [redirect, router, pathname]);

  useEffect(() => {
    void load();
  }, [load]);

  return { user, loading };
}
