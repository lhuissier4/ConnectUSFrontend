"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "../lib/auth-client";

type TermsStatus = {
  lastAcceptedVersion: string | null;
  currentVersion: string;
  upToDate: boolean;
};

/**
 * Bandeau d'acceptation des CGU : s'affiche tant que le compte n'a pas accepté
 * la version courante (cas d'un compte créé par un administrateur), puis
 * confirme l'état « à jour ».
 */
export function TermsBanner({ userId }: { userId: number }) {
  const [status, setStatus] = useState<TermsStatus | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justAccepted, setJustAccepted] = useState(false);

  const load = useCallback(async () => {
    const res = await apiFetch(`/api/users/${userId}/terms-status`, {
      cache: "no-store",
    });
    if (res.ok) setStatus((await res.json()) as TermsStatus);
  }, [userId]);

  useEffect(() => {
    load().catch(() => undefined);
  }, [load]);

  async function accept() {
    if (!status) return;
    setSaving(true);
    setError(null);
    try {
      const res = await apiFetch("/api/terms/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version: status.currentVersion }),
      });
      if (!res.ok) {
        setError(`Acceptation impossible (${res.status}).`);
        return;
      }
      await load();
      setJustAccepted(true);
    } catch {
      setError("Connexion au serveur impossible.");
    } finally {
      setSaving(false);
    }
  }

  if (!status) return null;

  if (status.upToDate) {
    if (!justAccepted) return null;
    return (
      <div
        role="status"
        className="fixed inset-x-0 top-0 z-40 bg-emerald-500/20 px-4 py-2 text-center text-sm text-emerald-100"
      >
        CGU {status.currentVersion} acceptées : ton compte est à jour.{" "}
        <button
          type="button"
          onClick={() => setJustAccepted(false)}
          className="underline"
        >
          Fermer
        </button>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="fixed inset-x-0 top-0 z-40 flex flex-wrap items-center justify-center gap-3 bg-amber-500/20 px-4 py-2 text-sm text-amber-100"
    >
      <span>
        Tu n&apos;as pas encore accepté les CGU ({status.currentVersion}).{" "}
        <Link href="/terms" target="_blank" className="underline">
          Les lire
        </Link>
      </span>
      <button
        type="button"
        onClick={() => void accept()}
        disabled={saving}
        className="rounded-md bg-amber-400 px-3 py-1 font-medium text-black hover:bg-amber-300 disabled:opacity-50"
      >
        {saving ? "Enregistrement…" : "Accepter"}
      </button>
      {error ? <span className="text-rose-200">{error}</span> : null}
    </div>
  );
}
