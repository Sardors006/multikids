import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { boot } from "../test-support/api.js";

// VoiceLab so‘rovlari soxta WAV bilan almashtiriladi; test serveriga so‘rovlar o‘z holicha o‘tadi.
const realFetch = globalThis.fetch;
let ttsCalls = [];
const FAKE_WAV = Buffer.concat([Buffer.from("RIFF"), Buffer.alloc(40)]);
globalThis.fetch = async (url, init) => {
  if (String(url).startsWith("https://api.voicelab.uz/")) {
    ttsCalls.push({ url: String(url), headers: init.headers, body: JSON.parse(init.body) });
    return new Response(FAKE_WAV, { status: 200, headers: { "Content-Type": "audio/wav" } });
  }
  return realFetch(url, init);
};

let t;
let explanationSpeech;
before(async () => {
  t = await boot();
  ({ explanationSpeech } = await import("../src/voice.js"));
});
after(async () => {
  delete process.env.VOICELAB_API_KEY;
  delete process.env.VOICELAB_VOICE_UZ;
  globalThis.fetch = realFetch;
  await t?.stop();
});

const explain = (token, sessionId, index) =>
  realFetch(`${t.base}/api/quiz/${sessionId}/explain`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ index }) });

test("tushuntirish matni: to‘g‘ri javob + izoh, matematik belgilar so‘z bilan", () => {
  assert.equal(explanationSpeech("54", "6 × 9 = 54."), "Keling, birga ko‘rib chiqamiz. To‘g‘ri javob: 54. 6 karra 9 teng 54.");
  assert.equal(explanationSpeech("12", "To‘g‘ri javob: 12"), "Keling, birga ko‘rib chiqamiz. To‘g‘ri javob: 12", "takrorlanmaydi");
});

test("kalit berilmasa o‘chiq: features.voiceExplain=false, so‘rov 503", async () => {
  delete process.env.VOICELAB_API_KEY;
  const { token, user } = await t.signup("voff");
  assert.equal(user.features.voiceExplain, false);
  const s = (await t.start(token)).body;
  await t.call("POST", `/api/quiz/${s.sessionId}/answer`, { token, body: { index: 0, answer: 0 } });
  assert.equal((await explain(token, s.sessionId, 0)).status, 503);
  assert.equal(ttsCalls.length, 0);
});

test("kalit bilan: faqat javob berilgan savol uchun audio; matn serverda quriladi; kesh qayta ishlatiladi; begona sessiya 404", async () => {
  process.env.VOICELAB_API_KEY = "vlk_test_not_real";
  process.env.VOICELAB_VOICE_UZ = "voice_test";
  const { token, user } = await t.signup("von");
  assert.equal(user.features.voiceExplain, true);
  const s = (await t.start(token)).body;

  assert.equal((await explain(token, s.sessionId, 0)).status, 409, "javobdan oldin to‘g‘ri javobni bilib bo‘lmaydi");
  assert.equal(ttsCalls.length, 0);

  const right = await t.correctIndexFor(s.sessionId, s.question);
  await t.call("POST", `/api/quiz/${s.sessionId}/answer`, { token, body: { index: 0, answer: (right + 1) % s.question.options.length } });
  const r = await explain(token, s.sessionId, 0);
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("content-type"), "audio/wav");
  assert.deepEqual(Buffer.from(await r.arrayBuffer()), FAKE_WAV);

  const call = ttsCalls.at(-1);
  assert.equal(call.headers.Authorization, "Bearer vlk_test_not_real");
  assert.equal(call.body.voice_id, "voice_test");
  assert.equal(call.body.language, "uz");
  const { rows } = await t.db.pool.query("SELECT options, correct_index FROM questions WHERE id = $1", [s.question.id]);
  assert.match(call.body.text, /^Keling, birga ko‘rib chiqamiz\. To‘g‘ri javob/);
  assert.ok(call.body.text.includes(rows[0].options.uz[rows[0].correct_index]), "to‘g‘ri javob aytiladi");

  const callsBefore = ttsCalls.length;
  assert.equal((await explain(token, s.sessionId, 0)).status, 200);
  assert.equal(ttsCalls.length, callsBefore, "ikkinchi marta keshdan — VoiceLab chaqirilmaydi");

  const other = await t.signup("vother");
  assert.equal((await explain(other.token, s.sessionId, 0)).status, 404);
});
