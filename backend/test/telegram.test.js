import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { boot } from "../test-support/api.js";

let t;
let tg;
before(async () => {
  t = await boot();
  tg = await import("../src/telegram.js");
});
after(async () => {
  await t?.stop();
});

const CHAT = 700100;
async function callHook(update, secret = tg.webhookSecret()) {
  const res = await fetch(`${t.baseUrl}/api/telegram/webhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Telegram-Bot-Api-Secret-Token": secret },
    body: JSON.stringify(update),
  });
  return res.status;
}
const msg = (text) => ({ update_id: 1, message: { message_id: 1, chat: { id: CHAT, type: "private" }, from: { id: CHAT, first_name: "Ona", username: "ona_test" }, text } });
const cb = (data) => ({ update_id: 2, callback_query: { id: "cb1", data, message: { message_id: 55, chat: { id: CHAT } } } });
const last = (method) => [...tg.telegramOutbox()].reverse().find((m) => m.method === method);

test("Telegram bot: ulash, menyu, limit tugmasi, tasdiqlash, PIN ogohlantirishi va bugunga to‘xtatish", async () => {
  const { token, user } = await t.signup("tgbot");
  const parent = await t.parentToken(token);
  const child = user.child.id;

  assert.equal(await callHook(msg("/start"), "wrong-secret"), 403, "maxfiy kalitsiz so‘rov rad etiladi");

  const link = await t.call("POST", "/api/parent/telegram/link", { token, parent });
  assert.equal(link.status, 200, JSON.stringify(link.body));
  const start = new URL(link.body.url).searchParams.get("start");
  assert.match(start, /^[a-f0-9]{32}$/);
  assert.equal(await callHook(msg(`/start ${start}`)), 200);
  assert.ok(last("sendPhoto"), "logotipli kutib olish rasmi yuborildi");
  assert.match(last("sendMessage").text, /Ota-ona paneli/);
  assert.equal((await t.call("GET", "/api/parent/telegram", { token, parent })).body.linked, true);
  assert.equal(await callHook(msg(`/start ${start}`)), 200);
  assert.match(last("sendMessage").text, /eskirgan/, "havola bir martalik");

  // Menyu → Vaqt va limit → 30 daqiqa
  await callHook(cb("time"));
  assert.match(last("editMessageText").text, /Vaqt va limit/);
  await callHook(cb("lim:30"));
  const s1 = (await t.call("GET", `/api/parent/insights?child=${child}`, { token, parent })).body.settings;
  assert.equal(s1.dailyLimitMin, 30);

  // Saytdan limitni olib tashlash — cheklovni yumshatadi → Telegram'da tasdiqlash
  const put = await t.call("PUT", "/api/parent/settings", { token, parent, body: { child, ...s1, dailyLimitMin: null } });
  assert.equal(put.status, 202);
  const ask = last("sendMessage");
  assert.match(ask.text, /Tasdiqlash so‘raldi/);
  const yes = ask.reply_markup.inline_keyboard[0][0].callback_data;
  assert.equal((await t.call("GET", `/api/parent/approvals/${put.body.approvalId}`, { token })).body.status, "pending");
  assert.equal((await t.call("GET", `/api/parent/insights?child=${child}`, { token, parent })).body.settings.dailyLimitMin, 30, "tasdiqlanmaguncha o‘zgarmaydi");
  await callHook(cb(yes));
  assert.equal((await t.call("GET", `/api/parent/approvals/${put.body.approvalId}`, { token })).body.status, "approved");
  assert.equal((await t.call("GET", `/api/parent/insights?child=${child}`, { token, parent })).body.settings.dailyLimitMin, null);

  // Cheklovni kuchaytirish tasdiqsiz amalga oshadi
  assert.equal((await t.call("PUT", "/api/parent/settings", { token, parent, body: { child, ...s1, dailyLimitMin: 20 } })).status, 200);

  // PIN almashtirish Telegram'da tasdiqlanadi
  const pin = await t.call("POST", "/api/parent/pin", { token, body: { pin: "5678", password: "secret123" } });
  assert.equal(pin.status, 202);

  // Noto‘g‘ri PIN → ogohlantirish
  assert.equal((await t.call("POST", "/api/parent/verify", { token, body: { pin: "0000" } })).status, 401);
  await new Promise((r) => setTimeout(r, 200));
  assert.match(last("sendMessage").text, /noto‘g‘ri PIN/);

  // Bugunga to‘xtatish → test boshlanmaydi
  await callHook(cb("pause"));
  const blocked = await t.start(token, { grade: 1, subject: "mathematics" });
  assert.equal(blocked.status, 423);
  assert.equal(blocked.body.code, "paused");
  await callHook(cb("resume"));
  assert.equal((await t.start(token, { grade: 1, subject: "mathematics" })).status, 200);

  // Botdan maqtov → bola ko‘radi
  await callHook(cb("pr:0"));
  assert.equal((await t.call("GET", "/api/me/extras", { token })).body.messages.length, 1);

  // Uzish
  assert.equal((await t.call("DELETE", "/api/parent/telegram", { token, parent })).status, 200);
  assert.equal((await t.call("GET", "/api/parent/telegram", { token, parent })).body.linked, false);
});
