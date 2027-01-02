import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { boot } from "../test-support/api.js";
import { DESIGN_COLORS, DESIGN_PATTERNS, isDesign } from "../src/design.js";

let t;
before(async () => {
  t = await boot();
});
after(async () => {
  await t?.stop();
});

test("sayt dizayni: saqlanadi, noto‘g‘risi rad etiladi, sinf almashsa ham qoladi", async () => {
  const { token } = await t.signup("design", { grade: 2, subject: "mathematics", mascot: "kitobdost" });
  const design = async () => (await t.call("GET", "/api/me", { token })).body.user.profile.design;
  assert.equal(await design(), null, "tanlanmaguncha — odatdagi ko‘rinish");

  const ok = await t.call("PATCH", "/api/me", { token, body: { design: "yellow-yellow-dark-honeycomb" } });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.user.profile.design, "yellow-yellow-dark-honeycomb");
  for (const bad of ["yellow", "yellow-black-dark-stars", "blue-blue-dim-stars", "blue-blue-light-stars-x", "", "blue-blue-light-<b>"])
    assert.equal((await t.call("PATCH", "/api/me", { token, body: { design: bad } })).status, 400, bad);
  assert.equal(await design(), "yellow-yellow-dark-honeycomb");

  await t.call("PATCH", "/api/me", { token, body: { name: "Lola" } });
  assert.equal(await design(), "yellow-yellow-dark-honeycomb", "boshqa o‘zgarish dizaynga tegmaydi");

  const { switchGrade } = await import("../src/store.js");
  const { pool } = await import("../src/db.js");
  const { rows } = await pool.query("SELECT * FROM children WHERE design IS NOT NULL");
  assert.equal(rows.length, 1);
  const next = await switchGrade(rows[0], 3);
  const after = (await pool.query("SELECT grade, design FROM children WHERE id = $1", [next])).rows[0];
  assert.deepEqual(after, { grade: 3, design: "yellow-yellow-dark-honeycomb" });
});

test("sayt dizayni: frontend ro‘yxati va ranglari backend bilan bir xil", () => {
  const ts = readFileSync(new URL("../../frontend/lib/design.ts", import.meta.url), "utf8");
  const css = readFileSync(new URL("../../frontend/app/globals.css", import.meta.url), "utf8");
  const ids = (name) => [...ts.slice(ts.indexOf(`export const ${name}`)).split("] as const")[0].matchAll(/id: "(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids("COLORS"), DESIGN_COLORS);
  assert.deepEqual(ids("PATTERNS"), DESIGN_PATTERNS);
  for (const c of DESIGN_COLORS) assert.ok(css.includes(`[data-main="${c}"] {`) && css.includes(`[data-accent="${c}"] {`), c);
  // Har bir rang hamma o‘zgaruvchini o‘zi belgilaydi — aks holda sahifadagi dizayn kichik namunalarga «yuqadi»
  const vars = (attr) => [...css.matchAll(new RegExp(`^\\[data-${attr}="\\w+"\\] \\{([^}\\n]*)\\}`, "gm"))].map((m) => [...m[1].matchAll(/--\w+/g)].join());
  for (const attr of ["main", "accent"]) {
    assert.equal(vars(attr).length, DESIGN_COLORS.length, attr);
    assert.equal(new Set(vars(attr)).size, 1, attr);
  }
  for (const p of DESIGN_PATTERNS) assert.ok(css.includes(`/decor/pattern-${p}.svg`), p);
  assert.ok(isDesign("blue-yellow-light-stars"));
});
