/* Shmitt admin: вход по логину и паролю.
   Cloudflare Worker хранит ключ GitHub в секрете и пропускает к GitHub API только запросы
   к репозиторию сайта и только с действующей сессией.

   Секреты (wrangler secret put …):
     GITHUB_TOKEN    fine-grained токен: Contents read & write только к репозиторию сайта
     SESSION_SECRET  длинная случайная строка (подписывает сессии)
     USERS           JSON {"логин":"pbkdf2:100000:соль:хэш", …} — делает node add-user.mjs
   Переменные (wrangler.toml): REPO, ORIGINS.

   POST /login {login,password} → {token,user,exp}
   GET  /me                     → {user,exp}
   *    /gh/<путь>              → https://api.github.com/repos/<REPO><путь>  */

const SESSION_DAYS = 30;
const ITER = 100000; // максимум PBKDF2 в Workers

const enc = new TextEncoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const b64url = (s) => s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64url = (s) => s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4);

function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

async function pbkdf2(password, salt, iter) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return b64(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, key, 256));
}

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(b64(await crypto.subtle.sign("HMAC", key, enc.encode(data))));
}

function users(env) {
  try { return JSON.parse(env.USERS || "{}"); } catch { return {}; }
}

// В сессию кладём кусок хэша пароля: сменили пароль — старые сессии перестают работать.
const stamp = (rec) => rec.split(":")[3].slice(0, 10);

async function makeSession(env, user, rec) {
  const exp = Date.now() + SESSION_DAYS * 864e5;
  const body = b64url(btoa(JSON.stringify({ u: user, s: stamp(rec), exp })));
  return { token: body + "." + (await hmac(env.SESSION_SECRET, body)), exp };
}

async function readSession(env, req) {
  const m = /^Bearer (.+)\.(.+)$/.exec(req.headers.get("Authorization") || "");
  if (!m || !env.SESSION_SECRET) return null;
  if (!same(m[2], await hmac(env.SESSION_SECRET, m[1]))) return null;
  let p;
  try { p = JSON.parse(atob(unb64url(m[1]))); } catch { return null; }
  const rec = users(env)[p.u];
  if (!rec || p.exp < Date.now() || !same(p.s, stamp(rec))) return null;
  return p;
}

function cors(env, req) {
  const origin = req.headers.get("Origin") || "";
  const ok = (env.ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const local = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return {
    "Access-Control-Allow-Origin": ok.includes(origin) || local ? origin : ok[0] || "",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type, Accept, X-GitHub-Api-Version",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

const json = (h, status, data) =>
  new Response(JSON.stringify(data), { status, headers: { ...h, "Content-Type": "application/json; charset=utf-8" } });

async function login(env, req, h) {
  const ip = req.headers.get("CF-Connecting-IP") || "local";
  if (env.LOGIN_LIMIT) {
    const { success } = await env.LOGIN_LIMIT.limit({ key: ip });
    if (!success) return json(h, 429, { message: "Слишком много попыток. Подождите минуту." });
  }
  let body = {};
  try { body = await req.json(); } catch {}
  const user = String(body.login || "").trim().toLowerCase();
  const pass = String(body.password || "");
  const rec = users(env)[user];
  const bad = () => json(h, 401, { message: "Неверный логин или пароль." });
  if (!rec || !pass) {
    await pbkdf2(pass || "x", enc.encode("timing"), ITER); // одинаковое время ответа
    return bad();
  }
  const [, iter, salt, hash] = rec.split(":");
  if (!same(await pbkdf2(pass, unb64(salt), +iter), hash)) return bad();
  const s = await makeSession(env, user, rec);
  return json(h, 200, { ...s, user });
}

async function proxy(env, req, h, path, sess) {
  const url = new URL(req.url);
  if (!/^(\/[A-Za-z0-9._~\-\/]*)?$/.test(path)) return json(h, 400, { message: "Bad path" });
  const target = `https://api.github.com/repos/${env.REPO}${path}${url.search}`;
  let body = req.method === "GET" ? undefined : await req.text();
  // в истории изменений видно, кто публиковал
  if (body && req.method === "POST" && path === "/git/commits") {
    try { const c = JSON.parse(body); c.message = `${c.message}\n\nАдминка: ${sess.u}`; body = JSON.stringify(c); } catch {}
  }
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "shmitt-admin-worker",
  };
  if (env.GITHUB_TOKEN) headers.Authorization = "Bearer " + env.GITHUB_TOKEN;
  if (body) headers["Content-Type"] = "application/json";
  const r = await fetch(target, { method: req.method, headers, body });
  const out = new Response(r.body, { status: r.status, headers: h });
  out.headers.set("Content-Type", r.headers.get("Content-Type") || "application/json");
  out.headers.set("Cache-Control", "no-store");
  return out;
}

export default {
  async fetch(req, env) {
    const h = cors(env, req);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const { pathname } = new URL(req.url);
    try {
      if (pathname === "/login" && req.method === "POST") return await login(env, req, h);
      if (pathname === "/me" || pathname.startsWith("/gh")) {
        const sess = await readSession(env, req);
        if (!sess) return json(h, 401, { message: "Сессия закончилась. Войдите снова." });
        if (pathname === "/me") return json(h, 200, { user: sess.u, exp: sess.exp });
        if (!["GET", "POST", "PATCH"].includes(req.method)) return json(h, 405, { message: "Method not allowed" });
        return await proxy(env, req, h, pathname.slice(3), sess);
      }
      return json(h, 404, { message: "Not found" });
    } catch (e) {
      return json(h, 500, { message: "Ошибка сервера: " + e.message });
    }
  },
};
