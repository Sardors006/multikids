// Qahramon iboralarini ElevenLabs (https://elevenlabs.io) orqali audio faylga aylantiradi: node scripts/make-voice.mjs [--force]
// Kalit: frontend/.env.elevenlabs (Git'ga tushmaydi):
//   ELEVENLABS_API_KEY=sk_...
//   ELEVENLABS_VOICE_ID=...       (ixtiyoriy; standart — Charlie)
//   ELEVENLABS_MODEL=eleven_v4    (ixtiyoriy; o‘zbek tili v3/v4 modellarida bor)
// Natija: public/voice/<uz|ru>/<turi>-<n>.mp3 — sayt ularni oddiy statik fayl sifatida ijro etadi, kalit brauzerga tushmaydi.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { VOICE_LINES } from "../lib/voice-lines.ts";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const envFile = path.join(root, ".env.elevenlabs");
const env = Object.fromEntries(
  (fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "")
    .split(/\r?\n/)
    .map((l) => l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2]]),
);
const KEY = env.ELEVENLABS_API_KEY ?? process.env.ELEVENLABS_API_KEY;
if (!KEY) {
  console.error("ELEVENLABS_API_KEY topilmadi. frontend/.env.elevenlabs fayliga yozing: ELEVENLABS_API_KEY=sk_...");
  process.exit(1);
}
const VOICE = env.ELEVENLABS_VOICE_ID || "IKne3meq5aSn9XLyUdCD"; // Charlie
const MODEL = env.ELEVENLABS_MODEL || "eleven_v4";
const force = process.argv.includes("--force");

async function synth(text, language) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": KEY, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: MODEL, language_code: language }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return Buffer.from(await res.arrayBuffer());
}

console.log(`ovoz ${VOICE}, model ${MODEL}`);
for (const lang of ["uz", "ru"]) {
  const dir = path.join(root, "public", "voice", lang);
  fs.mkdirSync(dir, { recursive: true });
  for (const [kind, lines] of Object.entries(VOICE_LINES[lang])) {
    for (const [i, text] of lines.entries()) {
      const file = path.join(dir, `${kind}-${i}.mp3`);
      if (fs.existsSync(file) && !force) continue;
      fs.writeFileSync(file, await synth(text, lang));
      console.log(`  ✓ ${lang}/${kind}-${i}.mp3  ${text}`);
    }
  }
}
