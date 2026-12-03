// Lokal ishlab chiqish uchun PostgreSQL (alohida o‘rnatish shart emas): npm run db:local
// Ma’lumotlar backend/.pgdata da saqlanadi. Server fonda ishlaydi; to‘xtatish: npm run db:local -- stop
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import pg from "pg";
import EmbeddedPostgres from "embedded-postgres";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, ".pgdata");
const pkg = { win32: "windows-x64", linux: `linux-${process.arch}`, darwin: `darwin-${process.arch}` }[process.platform];
const ctl = path.join(root, "node_modules", "@embedded-postgres", pkg, "native", "bin", process.platform === "win32" ? "pg_ctl.exe" : "pg_ctl");

const port = Number(process.env.PGPORT) || 5432;
const user = process.env.PGUSER || "postgres";
const password = process.env.PGPASSWORD || "postgres";
const database = process.env.PGDATABASE || "multikids";

const running = () => {
  try {
    execFileSync(ctl, ["-D", dir, "status"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};

if (process.argv[2] === "stop") {
  if (running()) execFileSync(ctl, ["-D", dir, "-m", "fast", "-w", "stop"], { stdio: "inherit" });
  console.log("Lokal PostgreSQL to‘xtatildi.");
  process.exit(0);
}

if (!fs.existsSync(path.join(dir, "PG_VERSION"))) {
  console.log("Lokal baza yaratilmoqda:", dir);
  const helper = new EmbeddedPostgres({ databaseDir: dir, user, password, port, persistent: true, initdbFlags: ["--encoding=UTF8", "--locale=C"], onLog: () => {}, onError: () => {} });
  await helper.initialise();
}

// pg_ctl orqali: Windows'da administrator huquqlarini o‘zi pasaytiradi va server fonda qoladi.
if (!running()) execFileSync(ctl, ["-D", dir, "-o", `-p ${port}`, "-w", "-l", path.join(dir, "server.log"), "start"], { stdio: "ignore" });

const admin = new pg.Client({ host: "localhost", port, user, password, database: "postgres" });
await admin.connect();
const { rowCount } = await admin.query("SELECT 1 FROM pg_database WHERE datname = $1", [database]);
if (!rowCount) await admin.query(`CREATE DATABASE "${database}" ENCODING 'UTF8'`);
await admin.end();
console.log(`Lokal PostgreSQL ishlamoqda: localhost:${port}, baza "${database}".`);
