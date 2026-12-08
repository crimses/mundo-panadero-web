export default {
  async fetch(request, env) {
    if (!isAuthorized(request, env)) {
      return new Response("Autenticación requerida.", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="El Mundo del Panadero", charset="UTF-8"' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};

function isAuthorized(request, env) {
  if (!env.BASIC_AUTH_USER || !env.BASIC_AUTH_PASS) return false;

  const header = request.headers.get("Authorization") || "";
  if (!header.startsWith("Basic ")) return false;

  let decoded;
  try {
    const bytes = Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0));
    decoded = new TextDecoder().decode(bytes);
  } catch {
    return false;
  }

  const idx = decoded.indexOf(":");
  if (idx < 0) return false;
  const user = decoded.slice(0, idx);
  const pass = decoded.slice(idx + 1);

  return safeEqual(user, env.BASIC_AUTH_USER) && safeEqual(pass, env.BASIC_AUTH_PASS);
}

function safeEqual(a, b) {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  const n = Math.max(x.length, y.length);
  let diff = x.length ^ y.length;
  for (let i = 0; i < n; i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}
