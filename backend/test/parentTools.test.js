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

const base = { dailyGoalMin: null, dailyLimitMin: null, allowedFrom: null, allowedTo: null, hiddenSubjects: [], focusSubject: null };

test("ota-ona sozlamalari: yopilgan fan, kunlik limit va dam olish soatlari testni to‘xtatadi", async () => {
  const { token, user } = await t.signup("ptools");
  const parent = await t.parentToken(token);
  const child = user.child.id;
  const put = (s) => t.call("PUT", "/api/parent/settings", { token, parent, body: { child, ...base, ...s } });

  assert.equal((await put({ hiddenSubjects: ["mathematics"], focusSubject: "reading" })).status, 200);
  const me = (await t.call("GET", "/api/me", { token })).body.user;
  assert.deepEqual(me.child.hiddenSubjects, ["mathematics"]);
  assert.equal(me.child.focusSubject, "reading");
  const hidden = await t.start(token, { grade: 1, subject: "mathematics" });
  assert.equal(hidden.status, 403);
  assert.equal(hidden.body.code, "subject-hidden");
  assert.ok((await t.call("GET", "/api/books", { token })).body.books.every((b) => b.subject !== "mathematics"), "darsliklarda ham ko‘rinmaydi");
  assert.equal((await put({ hiddenSubjects: ["reading"], focusSubject: "reading" })).status, 400, "ustuvor fan yopilgan bo‘lmasin");

  // Kunlik limit: bugun 6 daqiqa o‘qilgan, limit 5 daqiqa
  assert.equal((await put({ dailyLimitMin: 5, dailyGoalMin: 5 })).status, 200);
  const tz = (await t.db.pool.query("SELECT timezone FROM children WHERE id = $1", [child])).rows[0].timezone;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  await t.db.pool.query("INSERT INTO daily_activity (child_id, day, quizzes, duration_sec) VALUES ($1, $2, 1, 360)", [child, today]);
  const limited = await t.start(token, { grade: 1, subject: "reading" });
  assert.equal(limited.status, 423);
  assert.equal(limited.body.code, "daily-limit");
  const extras = (await t.call("GET", "/api/me/extras", { token })).body;
  assert.equal(extras.access.blocked, "daily-limit");
  assert.equal(extras.access.todayMinutes, 6);

  // Dam olish soatlari: hozirgi soat ruxsat etilgan oraliqdan tashqarida
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", hourCycle: "h23" }).format(new Date()));
  assert.equal((await put({ allowedFrom: (hour + 2) % 24, allowedTo: (hour + 3) % 24 || 24 })).status, 200);
  const quiet = await t.start(token, { grade: 1, subject: "reading" });
  assert.equal(quiet.status, 423);
  assert.equal(quiet.body.code, "quiet-hours");

  // Hammasi olib tashlansa — yana o‘qish mumkin
  assert.equal((await put({})).status, 200);
  assert.equal((await t.start(token, { grade: 1, subject: "mathematics" })).status, 200);
  assert.equal((await t.call("PUT", "/api/parent/settings", { token, body: { child, ...base } })).status, 403, "PIN-kodsiz o‘zgartirib bo‘lmaydi");
});

test("ota-ona mukofoti, maqtov xabari, hisobot va kirish tarixi", async () => {
  const { token, user } = await t.signup("ptools2");
  const parent = await t.parentToken(token);
  const child = user.child.id;

  const g = await t.call("POST", "/api/parent/goals", { token, parent, body: { child, reward: "Parkka boramiz", targetTests: 1, minAccuracy: 0, days: 7 } });
  assert.equal(g.status, 200, JSON.stringify(g.body));
  assert.equal(g.body.goals[0].progress, 0);
  const s = (await t.start(token)).body;
  await t.playAll(token, s);
  await t.finish(token, s);
  const ex = (await t.call("GET", "/api/me/extras", { token })).body;
  assert.equal(ex.goals[0].done, true, "1 ta test topshirilgach maqsad bajariladi");

  const m = await t.call("POST", "/api/parent/messages", { token, parent, body: { child, text: "Barakalla, o‘g‘lim!", sticker: "star" } });
  assert.equal(m.status, 200);
  const unseen = (await t.call("GET", "/api/me/extras", { token })).body.messages;
  assert.equal(unseen.length, 1);
  assert.equal(unseen[0].text, "Barakalla, o‘g‘lim!");
  await t.call("POST", `/api/me/messages/${unseen[0].id}/seen`, { token });
  assert.equal((await t.call("GET", "/api/me/extras", { token })).body.messages.length, 0);

  const ins = (await t.call("GET", `/api/parent/insights?child=${child}`, { token, parent })).body;
  assert.equal(ins.weekly.current.tests, 1);
  assert.equal(ins.weekly.daily.length, 7);
  assert.ok(ins.visits.length >= 1, "kirish tarixi yozilgan");
  assert.equal(ins.messages[0].seenAt !== null, true);
  assert.equal(ins.compare.length, 1);
  assert.ok(Array.isArray(ins.weak));
  assert.equal((await t.call("GET", `/api/parent/insights?child=${child}`, { token })).status, 403, "PIN-kodsiz yopiq");
});
