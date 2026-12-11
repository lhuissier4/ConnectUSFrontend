"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isPublicPath } from "../lib/auth-client";

/** Au plus un keepalive toutes les 5 minutes (la session dure 2 h d'inactivité). */
const MIN_INTERVAL_MS = 5 * 60_000;
const EVENTS = ["keydown", "pointerdown", "scroll", "touchstart"] as const;

/**
 * Détecteur d'activité : seule l'activité réelle de l'utilisateur prolonge la
 * session, via `POST /api/auth/keepalive`. Le premier signal après une période
 * d'inactivité part immédiatement. Inactif sur les pages publiques.
 */
export function ActivityKeepalive() {
  const pathname = usePathname();

  useEffect(() => {
    if (isPublicPath(pathname)) return;

    let lastSent = 0;
    const onActivity = () => {
      const now = Date.now();
      if (now - lastSent < MIN_INTERVAL_MS) return;
      lastSent = now;
      void fetch("/api/auth/keepalive", { method: "POST" }).catch(() => {
        // Échec réseau : on retentera au prochain signal.
        lastSent = 0;
      });
    };

    for (const e of EVENTS) {
      window.addEventListener(e, onActivity, { passive: true });
    }
    return () => {
      for (const e of EVENTS) window.removeEventListener(e, onActivity);
    };
  }, [pathname]);

  return null;
}
