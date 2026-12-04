import crypto from "node:crypto";
import { pool } from "./db.js";
import { ApiError } from "./errors.js";
import { limit } from "./rateLimit.js";
import { loc } from "./store.js";

// Ovozli tushuntirish (ElevenLabs TTS): xato javobdan keyin qahramon to‘g‘ri javobni va izohni gapirib beradi.
// Faqat javob berilgan savol uchun (oldindan javobni bilib olib bo‘lmaydi). Matn serverda savoldan quriladi — mijoz
// ixtiyoriy matn yubora olmaydi. Yaratilgan audio bazada keshlanadi: keyingi o‘quvchilar uchun darhol, kredit qayta sarflanmaydi.
// Kalit (ELEVENLABS_API_KEY) berilmasa — funksiya o‘chiq. Ovoz — qahramon iboralari bilan bir xil (Charlie).

export const voiceEnabled = () => Boolean(process.env.ELEVENLABS_API_KEY);

const voiceId = () => process.env.ELEVENLABS_VOICE_ID || "IKne3meq5aSn9XLyUdCD";
const model = () => process.env.ELEVENLABS_MODEL || "eleven_v4";
const dailyLimit = () => Number(process.env.VOICE_DAILY_LIMIT) || 150;
const MAX_CHARS = 600;

// Matematik belgilar ovozda so‘z bilan o‘qilsin.
const SPOKEN = [
  [/×/g, " karra "],
  [/÷/g, " bo‘lingan "],
  [/(\d)\s*:\s*(\d)/g, "$1 bo‘lingan $2"],
  [/(\d)\s*\/\s*(\d)/g, "$1 bo‘lingan $2"],
  [/\s[−-]\s/g, " minus "],
  [/\+/g, " plyus "],
  [/=/g, " teng "],
  [/\s+/g, " "],
];

/** O‘quvchiga gapiriladigan matn: to‘g‘ri javob va nega shunday ekani. */
export function explanationSpeech(correct, explanation) {
  const e = String(explanation ?? "").trim();
  const body = /^to‘g‘ri javob/i.test(e) ? e : `To‘g‘ri javob: ${correct}. ${e}`;
  let text = `Keling, birga ko‘rib chiqamiz. ${body}`;
  for (const [re, to] of SPOKEN) text = text.replace(re, to);
  return text.trim().slice(0, MAX_CHARS);
}

async function synthesize(text) {
  const fail = (why) => {
    console.error(`ElevenLabs xatosi: ${why}`); // kalit va matn jurnalga yozilmaydi
    return new ApiError(502, "Ovozli tushuntirish hozir mavjud emas. Birozdan keyin urinib ko‘ring.");
  };
  let res;
  try {
    res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId()}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY, "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({ text, model_id: model(), language_code: "uz" }),
      signal: AbortSignal.timeout(25_000),
    });
  } catch {
    throw fail("tarmoq");
  }
  if (!res.ok) throw fail(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Javob berilgan savol uchun ovozli tushuntirish (audio/wav). */
export async function getExplanationAudio(child, sessionId, index) {
  if (!voiceEnabled()) throw new ApiError(503, "Ovozli tushuntirish o‘chirilgan.");
  if (!/^[0-9a-f-]{36}$/i.test(String(sessionId))) throw new ApiError(404, "Test sessiyasi topilmadi.");
  const { rows } = await pool.query("SELECT * FROM quiz_sessions WHERE id = $1 AND child_id = $2", [sessionId, child.id]);
  const s = rows[0];
  if (!s) throw new ApiError(404, "Test sessiyasi topilmadi.");
  if (!Number.isInteger(index) || index < 0 || index >= s.total) throw new ApiError(400, "Noto‘g‘ri savol raqami");
  const answered = await pool.query("SELECT 1 FROM quiz_answers WHERE session_id = $1 AND position = $2", [s.id, index]);
  if (!answered.rowCount) throw new ApiError(409, "Avval savolga javob bering.");
  const q = (await pool.query("SELECT * FROM questions WHERE id = $1", [s.question_ids[index]])).rows[0];
  if (!q) throw new ApiError(404, "Savol topilmadi.");

  const options = loc(q.options, "uz");
  const text = explanationSpeech(options[q.correct_index], loc(q.explanation, "uz"));
  const hash = crypto.createHash("sha256").update(`elevenlabs|${voiceId()}|${model()}|${text}`).digest("hex");
  const cached = await pool.query("SELECT audio FROM tts_cache WHERE hash = $1", [hash]);
  if (cached.rows[0]) return cached.rows[0].audio;

  await limit(`voice:day:${child.id}`, dailyLimit(), 86400, "Bugungi ovozli tushuntirishlar tugadi. Ertaga yana eshitasiz!");
  const audio = await synthesize(text);
  await pool.query("INSERT INTO tts_cache (hash, audio) VALUES ($1, $2) ON CONFLICT (hash) DO NOTHING", [hash, audio]);
  return audio;
}
