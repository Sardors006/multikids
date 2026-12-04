// Qahramon iboralarini VoiceLab (https://voicelab.uz) orqali audio faylga aylantiradi: node scripts/make-voice.mjs [--force] [--list]
// Kalit: frontend/.env.voicelab (Git'ga tushmaydi):
//   VOICELAB_API_KEY=vlk_...
//   VOICELAB_VOICE_UZ=voice_...   (ixtiyoriy; berilmasa — o‘zbek tilidagi birinchi ovoz)
//   VOICELAB_VOICE_RU=voice_...   (ixtiyoriy)
//   VOICELAB_MODEL=lison           (ixtiyoriy)
// Natija: public/voice/<uz|ru>/<turi>-<n>.wav — sayt ularni oddiy statik fayl sifatida ijro etadi, kalit brauzerga tushmaydi.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { VOICE_LINES } from "../lib/voice-lines.ts";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const envFile = path.join(root, ".env.voicelab");
const env = Object.fromEntries(
  (fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "")
    .split(/\r?\n/)
    .map((l) => l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2]]),
);
const KEY = env.VOICELAB_API_KEY ?? process.env.VOICELAB_API_KEY;
if (!KEY) {
  console.error("VOICELAB_API_KEY topilmadi. frontend/.env.voicelab fayliga yozing: VOICELAB_API_KEY=vlk_...");
  process.exit(1);
}
const API = "https://api.voicelab.uz";
const MODEL = env.VOICELAB_MODEL || "lison";
const force = process.argv.includes("--force");
const headers = { Authorization: `Bearer ${KEY}` };

async function call(url, init = {}) {
  const res = await fetch(url.startsWith("http") ? url : `${API}${url}`, { ...init, headers: { ...headers, ...init.headers } });
  if (!res.ok && res.status !== 202) throw new Error(`${init.method ?? "GET"} ${url}: ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res;
}
const firstArray = (j) => (Array.isArray(j) ? j : Object.values(j ?? {}).find(Array.isArray) ?? []);

async function voices(language) {
  const j = await (await call(`/v1/voices?language=${language}&model_id=${MODEL}`)).json();
  return firstArray(j).map((v) => ({ id: v.id ?? v.voice_id, name: v.name ?? v.display_name ?? "", info: [v.gender, v.age, v.description].filter(Boolean).join(", ") }));
}

async function synth(text, language, voiceId, key) {
  const res = await call("/v1/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify({ text, language, voice_id: voiceId, model_id: MODEL, speed: 1 }),
  });
  if (res.status === 200) return Buffer.from(await res.arrayBuffer());
  // 202: navbatga qo‘yildi — tayyor bo‘lguncha kutamiz va audio havolasini yuklaymiz.
  const job = await res.json();
  const statusUrl = job.status_url ?? `/v1/tts/generations/${job.id}`;
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 1500));
    const s = await (await call(statusUrl)).json();
    const url = s.audio_url ?? s.url ?? s.output_url ?? s.result?.audio_url ?? s.result?.url;
    if (url) return Buffer.from(await (await fetch(url)).arrayBuffer());
    if (/fail|error|cancel/i.test(s.status ?? "")) throw new Error(`generatsiya muvaffaqiyatsiz: ${JSON.stringify(s).slice(0, 300)}`);
  }
  throw new Error("generatsiya juda uzoq davom etdi");
}

for (const lang of ["uz", "ru"]) {
  const list = await voices(lang);
  if (process.argv.includes("--list")) {
    console.log(`\n${lang} ovozlari:`);
    for (const v of list) console.log(`  ${v.id}  ${v.name}  ${v.info}`);
    continue;
  }
  const voiceId = env[`VOICELAB_VOICE_${lang.toUpperCase()}`] || list[0]?.id;
  if (!voiceId) {
    console.warn(`${lang}: ovoz topilmadi — o‘tkazib yuborildi`);
    continue;
  }
  console.log(`${lang}: ovoz ${voiceId}`);
  const dir = path.join(root, "public", "voice", lang);
  fs.mkdirSync(dir, { recursive: true });
  for (const [kind, lines] of Object.entries(VOICE_LINES[lang])) {
    for (const [i, text] of lines.entries()) {
      const file = path.join(dir, `${kind}-${i}.wav`);
      if (fs.existsSync(file) && !force) continue;
      fs.writeFileSync(file, await synth(text, lang, voiceId, `multikids-${lang}-${kind}-${i}-${voiceId}`));
      console.log(`  ✓ ${lang}/${kind}-${i}.wav  ${text}`);
    }
  }
}
