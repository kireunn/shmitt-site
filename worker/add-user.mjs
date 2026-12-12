// Пользователи админки: добавить, сменить пароль, удалить.
//   node add-user.mjs                 — добавить или сменить пароль (спросит логин и пароль)
//   node add-user.mjs --remove логин  — удалить
//   node add-user.mjs --list          — список логинов
//   --local                           — записать в .dev.vars для локальной проверки, а не в Cloudflare
// Хэши лежат в .users.json (не в git) и отправляются в секрет USERS командой wrangler.
import { webcrypto as crypto } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import readline from "node:readline";

const FILE = new URL("./.users.json", import.meta.url);
const args = process.argv.slice(2);
const local = args.includes("--local");
const users = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};

function ask(q, hidden) {
  return new Promise((res) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) rl._writeToOutput = (s) => rl.output.write(s.includes(q) ? s : s.replace(/[^\r\n]/g, "•"));
    rl.question(q, (a) => { rl.close(); if (hidden) process.stdout.write("\n"); res(a); });
  });
}

async function hash(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 }, key, 256);
  return `pbkdf2:100000:${Buffer.from(salt).toString("base64")}:${Buffer.from(bits).toString("base64")}`;
}

function push() {
  writeFileSync(FILE, JSON.stringify(users, null, 2));
  const value = JSON.stringify(users);
  if (local) {
    const p = new URL("./.dev.vars", import.meta.url);
    const rest = existsSync(p) ? readFileSync(p, "utf8").split(/\r?\n/).filter((l) => l && !l.startsWith("USERS=")) : [];
    writeFileSync(p, [...rest, "USERS='" + value + "'"].join("\n") + "\n");
    console.log("Записано в .dev.vars");
    return;
  }
  const r = spawnSync("npx", ["wrangler", "secret", "put", "USERS"], { input: value, stdio: ["pipe", "inherit", "inherit"], shell: true, cwd: new URL(".", import.meta.url) });
  if (r.status !== 0) { console.error("Не удалось отправить в Cloudflare. Сначала: npx wrangler login"); process.exit(1); }
  console.log("Готово. Пользователи:", Object.keys(users).join(", ") || "—");
}

if (args.includes("--list")) { console.log(Object.keys(users).join("\n") || "Пользователей нет"); process.exit(0); }
const ri = args.indexOf("--remove");
if (ri >= 0) {
  const u = (args[ri + 1] || "").toLowerCase();
  if (!users[u]) { console.error("Нет такого логина:", u); process.exit(1); }
  delete users[u]; push(); process.exit(0);
}

const login = (await ask("Логин: ")).trim().toLowerCase();
if (!/^[a-z0-9._-]{3,32}$/.test(login)) { console.error("Логин: 3–32 символа, латиница, цифры, . _ -"); process.exit(1); }
const p1 = await ask("Пароль (от 10 символов): ", true);
if (p1.length < 10) { console.error("Пароль слишком короткий"); process.exit(1); }
const p2 = await ask("Ещё раз: ", true);
if (p1 !== p2) { console.error("Пароли не совпали"); process.exit(1); }
users[login] = await hash(p1);
push();
