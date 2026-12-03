import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { boot } from "../test-support/api.js";

let t;
before(async () => {
  t = await boot();
});
after(async () => {
  await t?.stop();
});

test("o‘quv dasturi (ochiq): faqat 1–4-sinflar, har birida 6 fan va hammasi tayyor", async () => {
  const r = await t.call("GET", "/api/curriculum");
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.grades.map((g) => g.grade), [1, 2, 3, 4]);
  for (const g of r.body.grades) {
    assert.deepEqual(g.subjects.map((s) => s.id), ["mathematics", "native-language", "reading", "natural-science", "english", "russian"]);
    for (const s of g.subjects) assert.equal(s.ready, true, `${g.grade}-sinf ${s.id} tayyor`);
  }
});

test("1–4 dan tashqari sinf (5–12, 0) va boshqa fanlar rad etiladi; profilda modul maydoni yo‘q", async () => {
  const { token } = await t.signup("g13", { grade: 3, subject: "mathematics" });
  const me = (await t.call("GET", "/api/me", { token })).body.user;
  assert.deepEqual(Object.keys(me.profile).sort(), ["grade", "mascot", "subject"]);
  const parent = await t.parentToken(token);
  for (const grade of [0, 5, 7, 12, 13]) {
    assert.equal((await t.call("POST", "/api/me/grade", { token, parent, body: { grade } })).status, 400, `${grade}-sinfga o‘tish`);
    assert.equal((await t.start(token, { grade, subject: "mathematics" })).status, 400, `${grade}-sinf testi`);
  }
  assert.equal((await t.call("PATCH", "/api/me", { token, body: { subject: "algebra" } })).status, 400);
  assert.equal((await t.start(token, { grade: 3, subject: "sat-math" })).status, 400);
});
