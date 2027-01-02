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

test("o‘quv dasturi (ochiq): faqat 1–4-sinflar, 1-sinfda 5 fan (rus tilisiz), qolganlarida 6 fan, hammasi tayyor", async () => {
  const r = await t.call("GET", "/api/curriculum");
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.grades.map((g) => g.grade), [1, 2, 3, 4]);
  for (const g of r.body.grades) {
    const all = ["mathematics", "native-language", "reading", "natural-science", "english", "russian"];
    assert.deepEqual(g.subjects.map((s) => s.id), g.grade === 1 ? all.filter((s) => s !== "russian") : all, `${g.grade}-sinf fanlari (1-sinfda rus tili yo‘q)`);
    for (const s of g.subjects) assert.equal(s.ready, true, `${g.grade}-sinf ${s.id} tayyor`);
  }
});

test("1–4 dan tashqari sinf (5–12, 0) va boshqa fanlar rad etiladi; profilda modul maydoni yo‘q", async () => {
  const { token } = await t.signup("g13", { grade: 3, subject: "mathematics" });
  const me = (await t.call("GET", "/api/me", { token })).body.user;
  assert.deepEqual(Object.keys(me.profile).sort(), ["design", "gender", "grade", "mascot", "subject"]);
  const parent = await t.parentToken(token);
  for (const grade of [0, 5, 7, 12, 13]) {
    assert.equal((await t.call("POST", "/api/me/grade", { token, parent, body: { grade } })).status, 400, `${grade}-sinfga o‘tish`);
    assert.equal((await t.start(token, { grade, subject: "mathematics" })).status, 400, `${grade}-sinf testi`);
  }
  assert.equal((await t.call("PATCH", "/api/me", { token, body: { subject: "algebra" } })).status, 400);
  assert.equal((await t.start(token, { grade: 3, subject: "sat-math" })).status, 400);
});

test("1-sinfda rus tili yo‘q: test boshlab bo‘lmaydi, avval tanlangan rus tili sinfning birinchi faniga almashadi", async () => {
  const { token } = await t.signup("g1-ru", { grade: 1, subject: "mathematics" });
  assert.equal((await t.start(token, { grade: 1, subject: "russian" })).status, 400, "1-sinf rus tili testi");
  assert.equal((await t.call("PATCH", "/api/me", { token, body: { subject: "russian" } })).status, 400, "1-sinfda rus tilini tanlab bo‘lmaydi");
  const two = await t.signup("g2-ru", { grade: 2, subject: "russian" });
  assert.equal((await t.call("GET", "/api/me", { token: two.token })).body.user.profile.subject, "russian", "2-sinfda rus tili bor");
});
