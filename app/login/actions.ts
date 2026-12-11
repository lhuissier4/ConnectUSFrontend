"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { backendFetch, parseSetCookie } from "../lib/api";
import { safeNext } from "../lib/safe-next";

export type LoginState = { error: string | null };

/**
 * Connexion : appelle le backend, recopie le `Set-Cookie` de session vers le
 * navigateur (mêmes attributs), puis redirige vers `next` s'il est sûr.
 */
export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));

  if (!email || !password) {
    return { error: "Renseigne ton email et ton mot de passe." };
  }

  let res: Response;
  try {
    res = await backendFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  } catch {
    return { error: "Connexion au serveur impossible." };
  }

  if (res.status === 401) return { error: "Identifiants invalides." };
  if (res.status === 429) {
    const wait = res.headers.get("retry-after");
    return {
      error: `Trop de tentatives. Réessaie dans ${wait ?? "quelques"} secondes.`,
    };
  }
  if (!res.ok) return { error: `Erreur serveur (${res.status}).` };

  const jar = await cookies();
  for (const header of res.headers.getSetCookie()) {
    const c = parseSetCookie(header);
    jar.set(c.name, c.value, {
      httpOnly: c.httpOnly,
      secure: c.secure,
      path: c.path ?? "/",
      domain: c.domain,
      maxAge: c.maxAge,
      sameSite: c.sameSite,
    });
  }

  redirect(next);
}
