/**
 * Utilitaire SERVEUR (proxys `app/api/**`, server actions) : le navigateur ne
 * parle jamais directement au backend en REST. Le cookie de session reçu du
 * navigateur est transmis au backend, et tout `Set-Cookie` du backend est
 * recopié vers le navigateur avec les mêmes attributs.
 */
export const backendBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5555";

export type ParsedSetCookie = {
  name: string;
  value: string;
  httpOnly: boolean;
  secure: boolean;
  path?: string;
  domain?: string;
  maxAge?: number;
  sameSite?: "lax" | "strict" | "none";
};

/** Lit un en-tête `Set-Cookie` du backend (nom, valeur, attributs). */
export function parseSetCookie(header: string): ParsedSetCookie {
  const [pair, ...attrs] = header.split(";").map((p) => p.trim());
  const eq = pair.indexOf("=");
  const cookie: ParsedSetCookie = {
    name: pair.slice(0, eq),
    value: pair.slice(eq + 1),
    httpOnly: false,
    secure: false,
  };
  for (const attr of attrs) {
    const [rawKey, ...rest] = attr.split("=");
    const key = rawKey.toLowerCase();
    const val = rest.join("=");
    if (key === "httponly") cookie.httpOnly = true;
    else if (key === "secure") cookie.secure = true;
    else if (key === "path") cookie.path = val;
    else if (key === "domain") cookie.domain = val;
    else if (key === "max-age") cookie.maxAge = Number(val);
    else if (key === "samesite") {
      const v = val.toLowerCase();
      if (v === "lax" || v === "strict" || v === "none") cookie.sameSite = v;
    }
  }
  return cookie;
}

/**
 * Appelle le backend en transmettant le cookie du navigateur. Pas d'en-tête
 * `Origin` : les appels serveur à serveur ne sont soumis qu'à la session.
 */
export async function backendFetch(
  path: string,
  init: { method?: string; body?: string; cookie?: string | null } = {},
): Promise<Response> {
  const headers: Record<string, string> = {};
  if (init.body !== undefined) headers["Content-Type"] = "application/json";
  if (init.cookie) headers["Cookie"] = init.cookie;
  return fetch(`${backendBaseUrl()}${path}`, {
    method: init.method ?? "GET",
    headers,
    body: init.body,
    cache: "no-store",
  });
}

/**
 * Proxy générique : relaie méthode, corps, requête et cookie vers le backend,
 * puis renvoie statut, corps et `Set-Cookie` au navigateur. Un `401` est
 * renvoyé tel quel : le client redirige vers `/login?next=`.
 */
export async function proxyToBackend(
  request: Request,
  backendPath: string,
): Promise<Response> {
  const method = request.method;
  const hasBody = method !== "GET" && method !== "HEAD" && method !== "DELETE";
  const body = hasBody ? await request.text() : undefined;
  const search = new URL(request.url).search;

  let res: Response;
  try {
    res = await backendFetch(`${backendPath}${search}`, {
      method,
      body: body || undefined,
      cookie: request.headers.get("cookie"),
    });
  } catch (error) {
    console.error("[proxy] backend injoignable", backendBaseUrl(), error);
    return Response.json({ message: "Backend injoignable." }, { status: 502 });
  }

  const headers = new Headers();
  const contentType = res.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);
  for (const setCookie of res.headers.getSetCookie()) {
    headers.append("Set-Cookie", setCookie);
  }
  const noBody = res.status === 204 || res.status === 205;
  return new Response(noBody ? null : await res.text(), {
    status: res.status,
    headers,
  });
}
