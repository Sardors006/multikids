// Duel: ikki o‘quvchi bir xil savollarni bir vaqtda yechadi (60 soniya). Kim ko‘proq ball to‘plasa — g‘olib.
// Raqib: navbatdagi begona o‘quvchi (bir sinfdan), do‘st (5 xonali kod) yoki robot (hech kim topilmasa).
// Holat bazada — serverless nusxalari orasida umumiy; mijoz har ~1 soniyada holatni so‘raydi.
import crypto from "node:crypto";
import { pool, tx } from "./db.js";
import { ApiError } from "./errors.js";
import { loc } from "./store.js";
import { arrangeOptions, seededRandom, dayInZone } from "./quizEngine.js";
import { grantPoints } from "./rewards.js";
import { subjectsForGrade, isOffered } from "./curriculum.js";
import { publicQuestion, getQuestion } from "./quizService.js";

export const DUEL_SECONDS = 60;
export const START_DELAY_MS = 4000; // 3-2-1 sanog‘i uchun
const ANSWER_GRACE_MS = 1500; // tarmoq kechikishi
const QUEUE_TTL_SEC = 60; // ochiq navbatda kutish
const ROOM_TTL_MIN = 10; // do‘st xonasi
const SEEN_FRESH_SEC = 8; // navbatdagi o‘yinchi shuncha soniya ichida so‘rov yuborgan bo‘lishi kerak
const QUESTION_COUNT = 40;
export const POINTS_CORRECT = 10;
export const COMBO_FROM = 3; // ketma-ket 3-to‘g‘ri javobdan boshlab har biriga bonus
export const COMBO_BONUS = 5;
export const DAILY_REWARDED = 15; // kuniga shuncha duel uchun ball beriladi (ko‘paytirib yig‘ib olinmasin)
export const REACTIONS = ["👍", "🔥", "😮", "😅", "🎉", "💪"];
const REWARDS = { human: { win: 30, draw: 15, loss: 10 }, bot: { win: 15, draw: 8, loss: 5 } };
const ELO_K = 32;
export const RANKS = [
  { id: "bronze", min: 0, title: { uz: "Bronza", ru: "Бронза" } },
  { id: "silver", min: 1100, title: { uz: "Kumush", ru: "Серебро" } },
  { id: "gold", min: 1250, title: { uz: "Oltin", ru: "Золото" } },
  { id: "diamond", min: 1400, title: { uz: "Olmos", ru: "Алмаз" } },
];
// Robot: aniqligi va bitta savolga sarflaydigan o‘rtacha vaqti (soniya)
export const BOT_LEVELS = { 1: { accuracy: 0.55, pace: 6.5 }, 2: { accuracy: 0.72, pace: 5 }, 3: { accuracy: 0.86, pace: 3.8 } };
const BOT_NAME = { uz: "Robot Bilimdon", ru: "Робот Знайка" };

export const rankFor = (rating) => [...RANKS].reverse().find((r) => rating >= r.min);
const firstName = (name) => String(name ?? "").trim().split(/\s+/)[0].slice(0, 16) || "?";
const UUID = /^[0-9a-f-]{36}$/i;

/** Javobdan keyingi ball: to‘g‘ri — 10, ketma-ket 3-dan boshlab +5 bonus. */
export function scoreStep(state, correct) {
  if (!correct) return { ...state, answered: state.answered + 1, combo: 0 };
  const combo = state.combo + 1;
  return {
    answered: state.answered + 1,
    correct: state.correct + 1,
    combo,
    bestCombo: Math.max(state.bestCombo, combo),
    score: state.score + POINTS_CORRECT + (combo >= COMBO_FROM ? COMBO_BONUS : 0),
  };
}
const EMPTY = { answered: 0, correct: 0, combo: 0, bestCombo: 0, score: 0 };

/** Robot shu daqiqagacha nechta savolga javob berganini hisoblaydi (urug‘ bo‘yicha — har safar bir xil natija). */
export function botState(duelId, level, elapsedSec, total = QUESTION_COUNT) {
  const cfg = BOT_LEVELS[level] ?? BOT_LEVELS[2];
  const rand = seededRandom(`bot:${duelId}`);
  let t = 0;
  let s = EMPTY;
  for (let i = 0; i < total; i++) {
    t += cfg.pace * (0.6 + rand() * 0.8);
    const correct = rand() < cfg.accuracy;
    if (t > Math.min(elapsedSec, DUEL_SECONDS)) break;
    s = scoreStep(s, correct);
  }
  return s;
}

/** Elo: g‘alaba ehtimoliga qarab reyting o‘zgarishi. */
export function eloDelta(mine, theirs, outcome) {
  const expected = 1 / (1 + 10 ** ((theirs - mine) / 400));
  return Math.round(ELO_K * (outcome - expected));
}

export function decide(a, b) {
  if (a.score !== b.score) return a.score > b.score ? ["win", "loss"] : ["loss", "win"];
  if (a.correct !== b.correct) return a.correct > b.correct ? ["win", "loss"] : ["loss", "win"];
  return ["draw", "draw"];
}

// ---------- Savollar ----------

async function pickQuestions(c, grade, subject, hidden = []) {
  const subjects = subject ? [subject] : subjectsForGrade(grade).filter((s) => !hidden.includes(s));
  const { rows } = await c.query(
    "SELECT id, difficulty FROM questions WHERE active AND grade = $1 AND subject = ANY($2::text[]) ORDER BY random() LIMIT $3",
    [grade, subjects, QUESTION_COUNT],
  );
  if (rows.length < 10) throw new ApiError(409, "Bu fanda duel uchun savollar hali yetarli emas. Boshqa fanni tanlang.");
  // Boshida osonroq, keyin qiyinroq (biroz aralash)
  return rows
    .map((r) => ({ id: r.id, key: r.difficulty + Math.random() * 1.5 }))
    .sort((x, y) => x.key - y.key)
    .map((r) => r.id);
}

// ---------- Yordamchilar ----------

async function lockDuel(c, id) {
  if (!UUID.test(String(id))) throw new ApiError(404, "Duel topilmadi");
  const { rows } = await c.query("SELECT * FROM duels WHERE id = $1 FOR UPDATE", [id]);
  if (!rows[0]) throw new ApiError(404, "Duel topilmadi");
  return rows[0];
}

async function playersOf(c, duelId) {
  return (await c.query("SELECT * FROM duel_players WHERE duel_id = $1 ORDER BY seat", [duelId])).rows;
}

function seatOf(players, child) {
  const me = players.find((p) => p.child_id === child.id);
  if (!me) throw new ApiError(404, "Duel topilmadi");
  return me;
}

async function addPlayer(c, duelId, seat, child) {
  await c.query(
    "INSERT INTO duel_players (duel_id, seat, child_id, parent_id, name, mascot, rating) VALUES ($1,$2,$3,$4,$5,$6,$7)",
    [duelId, seat, child.id, child.parent_id, firstName(child.name), child.mascot, child.duel_rating ?? 1000],
  );
}

async function addBot(c, duel, child) {
  const rating = child.duel_rating ?? 1000;
  // Robot darajasi o‘quvchi reytingiga mos: yangi o‘yinchiga osonroq raqib
  const level = rating < 1080 ? 1 : rating < 1250 ? 2 : 3;
  await c.query("UPDATE duels SET bot_level = $2 WHERE id = $1", [duel.id, level]);
  await c.query("INSERT INTO duel_players (duel_id, seat, child_id, name, mascot, rating) VALUES ($1, 1, NULL, $2, 'robot', $3)", [
    duel.id,
    loc(BOT_NAME, child.locale),
    900 + level * 150,
  ]);
  duel.bot_level = level;
}

async function activate(c, duelId) {
  await c.query(
    `UPDATE duels SET status = 'active', starts_at = now() + make_interval(secs => $2::float / 1000),
       ends_at = now() + make_interval(secs => ($2::float / 1000) + $3) WHERE id = $1`,
    [duelId, START_DELAY_MS, DUEL_SECONDS],
  );
}

async function openDuelOf(c, child) {
  const { rows } = await c.query(
    `SELECT d.id FROM duels d JOIN duel_players p ON p.duel_id = d.id AND p.child_id = $1
      WHERE (d.status = 'waiting' AND d.created_at > now() - make_interval(mins => $2))
         OR (d.status = 'active' AND d.ends_at > now())
      ORDER BY d.created_at DESC LIMIT 1`,
    [child.id, ROOM_TTL_MIN],
  );
  return rows[0]?.id ?? null;
}

async function createDuel(c, child, { subject, code = null }) {
  const ids = await pickQuestions(c, child.grade, subject, child.hidden_subjects ?? []);
  const { rows } = await c.query("INSERT INTO duels (code, grade, subject, question_ids, duration_sec, created_by) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *", [
    code,
    child.grade,
    subject,
    ids,
    DUEL_SECONDS,
    child.id,
  ]);
  await addPlayer(c, rows[0].id, 0, child);
  return rows[0];
}

function validateSubject(child, subject) {
  if (!child.grade) throw new ApiError(400, "Avval sinfni tanlang");
  if (subject == null) return null;
  if (!isOffered(child.grade, subject)) throw new ApiError(400, "Bu sinfda bunday fan yo‘q");
  return subject;
}

// ---------- Tugatish ----------

async function rewardedToday(c, childId) {
  const { rows } = await c.query("SELECT count(*)::int AS n FROM point_ledger WHERE child_id = $1 AND reason = 'duel' AND created_at > now() - interval '24 hours'", [childId]);
  return rows[0].n;
}

/** Vaqt tugagan duelni yakunlaydi: natija, reyting, ball. Bir marta (qulf ostida). */
async function finalize(c, duel) {
  const players = await playersOf(c, duel.id);
  if (duel.bot_level && players[1] && !players[1].child_id) {
    const b = botState(duel.id, duel.bot_level, DUEL_SECONDS, duel.question_ids.length);
    await c.query("UPDATE duel_players SET score=$2, correct=$3, answered=$4, best_combo=$5 WHERE duel_id=$1 AND seat=1", [duel.id, b.score, b.correct, b.answered, b.bestCombo]);
    Object.assign(players[1], { score: b.score, correct: b.correct, answered: b.answered, best_combo: b.bestCombo });
  }
  const [a, b] = players;
  if (!b) {
    await c.query("UPDATE duels SET status = 'cancelled', finished_at = now() WHERE id = $1", [duel.id]);
    return;
  }
  const results = decide(a, b);
  const vsBot = !!duel.bot_level;
  for (const [i, p] of players.entries()) {
    if (!p.child_id) continue;
    const other = players[1 - i];
    const result = results[i];
    const outcome = result === "win" ? 1 : result === "draw" ? 0.5 : 0;
    const delta = vsBot ? 0 : eloDelta(p.rating, other.rating, outcome);
    let points = 0;
    if (p.answered > 0 && (await rewardedToday(c, p.child_id)) < DAILY_REWARDED) {
      points = REWARDS[vsBot ? "bot" : "human"][result];
      const g = await grantPoints(c, p.child_id, { points, xp: p.correct * 2, reason: "duel", refId: duel.id });
      if (!g.granted) points = 0;
    }
    await c.query("UPDATE duel_players SET result = $3, rating_delta = $4, points = $5 WHERE duel_id = $1 AND seat = $2", [duel.id, p.seat, result, delta, points]);
    await c.query(
      `UPDATE children SET duel_rating = greatest(100, duel_rating + $2),
         duel_wins = duel_wins + ($3 = 'win')::int, duel_losses = duel_losses + ($3 = 'loss')::int, duel_draws = duel_draws + ($3 = 'draw')::int,
         duel_streak = CASE WHEN $3 = 'win' THEN duel_streak + 1 WHEN $3 = 'loss' THEN 0 ELSE duel_streak END,
         duel_best_streak = greatest(duel_best_streak, CASE WHEN $3 = 'win' THEN duel_streak + 1 ELSE 0 END)
       WHERE id = $1`,
      [p.child_id, delta, result],
    );
    // Ota-ona kunlik vaqt chegarasi duelni ham hisobga oladi
    const { rows } = await c.query("SELECT timezone FROM children WHERE id = $1", [p.child_id]);
    await c.query(
      `INSERT INTO daily_activity (child_id, day, quizzes, correct, duration_sec, goal_met) VALUES ($1, $2, 0, $3, $4, false)
       ON CONFLICT (child_id, day) DO UPDATE SET correct = daily_activity.correct + $3, duration_sec = daily_activity.duration_sec + $4`,
      [p.child_id, dayInZone(new Date(), rows[0]?.timezone ?? "Asia/Tashkent"), p.correct, DUEL_SECONDS],
    );
  }
  await c.query("UPDATE duels SET status = 'finished', finished_at = now() WHERE id = $1", [duel.id]);
  duel.status = "finished";
}

/** Muddati o‘tgan navbat/xonani bekor qiladi, vaqti tugagan duelni yakunlaydi. */
async function settle(c, duel) {
  const now = Date.now();
  if (duel.status === "waiting") {
    const ttl = duel.code ? ROOM_TTL_MIN * 60_000 : QUEUE_TTL_SEC * 1000;
    if (now - new Date(duel.created_at).getTime() > ttl) {
      await c.query("UPDATE duels SET status = 'cancelled', finished_at = now() WHERE id = $1", [duel.id]);
      duel.status = "cancelled";
    }
  } else if (duel.status === "active" && now > new Date(duel.ends_at).getTime() + ANSWER_GRACE_MS) {
    await finalize(c, duel);
  }
}

// ---------- Ko‘rinish ----------

function playerView(p, duel, locale) {
  if (!p) return null;
  const bot = !p.child_id;
  let live = { score: p.score, correct: p.correct, answered: p.answered, combo: p.combo, bestCombo: p.best_combo };
  if (bot && duel.status === "active" && duel.starts_at) {
    const elapsed = (Date.now() - new Date(duel.starts_at).getTime()) / 1000;
    live = elapsed > 0 ? botState(duel.id, duel.bot_level, elapsed, duel.question_ids.length) : EMPTY;
  }
  const fresh = p.reaction_at && Date.now() - new Date(p.reaction_at).getTime() < 4000;
  return {
    seat: p.seat,
    name: p.name,
    mascot: p.mascot,
    bot,
    rating: p.rating,
    rank: { id: rankFor(p.rating).id, title: loc(rankFor(p.rating).title, locale) },
    ...live,
    reaction: fresh ? p.reaction : null,
    result: p.result,
    ratingDelta: p.rating_delta,
    points: p.points,
  };
}

async function view(c, duel, child) {
  const players = await playersOf(c, duel.id);
  const me = seatOf(players, child);
  const opp = players.find((p) => p.seat !== me.seat) ?? null;
  const now = Date.now();
  const started = duel.status === "active" && now >= new Date(duel.starts_at).getTime();
  const running = started && now < new Date(duel.ends_at).getTime();
  let question = null;
  if (running && me.answered < duel.question_ids.length) {
    const q = await getQuestion(c, duel.question_ids[me.answered]);
    question = { ...publicQuestion(q, duel.id, child.locale), index: me.answered };
  }
  return {
    id: duel.id,
    status: duel.status,
    kind: duel.bot_level ? "bot" : duel.code ? "friend" : "random",
    code: duel.status === "waiting" && me.seat === 0 ? duel.code : null,
    grade: duel.grade,
    subject: duel.subject,
    durationSec: duel.duration_sec,
    serverNow: new Date().toISOString(),
    createdAt: new Date(duel.created_at).toISOString(),
    startsAt: duel.starts_at ? new Date(duel.starts_at).toISOString() : null,
    endsAt: duel.ends_at ? new Date(duel.ends_at).toISOString() : null,
    me: playerView(me, duel, child.locale),
    opponent: playerView(opp, duel, child.locale),
    question,
    total: duel.question_ids.length,
  };
}

// ---------- Amallar ----------

/** Ochiq navbat: o‘sha sinfda kutayotgan begona o‘quvchi bo‘lsa — qo‘shiladi, bo‘lmasa yangi duel ochib kutadi. */
export async function findDuel(child, { subject = null, bot = false } = {}) {
  subject = validateSubject(child, subject);
  return tx(async (c) => {
    await c.query("SELECT id FROM children WHERE id = $1 FOR UPDATE", [child.id]);
    const open = await openDuelOf(c, child);
    if (open) {
      const d = await lockDuel(c, open);
      await settle(c, d);
      if (d.status === "waiting" || d.status === "active") {
        if (bot && d.status === "waiting" && !d.code) {
          await addBot(c, d, child);
          await activate(c, d.id);
          return view(c, await lockDuel(c, d.id), child);
        }
        return view(c, d, child);
      }
    }
    if (bot) {
      const d = await createDuel(c, child, { subject });
      await addBot(c, d, child);
      await activate(c, d.id);
      return view(c, await lockDuel(c, d.id), child);
    }
    const { rows } = await c.query(
      `SELECT d.id FROM duels d JOIN duel_players p ON p.duel_id = d.id AND p.seat = 0
        WHERE d.status = 'waiting' AND d.code IS NULL AND d.bot_level IS NULL AND d.grade = $1
          AND d.subject IS NOT DISTINCT FROM $2 AND d.created_at > now() - make_interval(secs => $4)
          AND p.seen_at > now() - make_interval(secs => $5) AND p.parent_id IS DISTINCT FROM $3
        ORDER BY d.created_at LIMIT 1 FOR UPDATE OF d SKIP LOCKED`,
      [child.grade, subject, child.parent_id, QUEUE_TTL_SEC, SEEN_FRESH_SEC],
    );
    if (rows[0]) {
      await addPlayer(c, rows[0].id, 1, child);
      await activate(c, rows[0].id);
      return view(c, await lockDuel(c, rows[0].id), child);
    }
    return view(c, await createDuel(c, child, { subject }), child);
  });
}

/** Do‘st bilan: 5 xonali kodli xona ochiladi (10 daqiqa kutadi). */
export async function createRoom(child, { subject = null } = {}) {
  subject = validateSubject(child, subject);
  return tx(async (c) => {
    await c.query("SELECT id FROM children WHERE id = $1 FOR UPDATE", [child.id]);
    const open = await openDuelOf(c, child);
    if (open) {
      const d = await lockDuel(c, open);
      await settle(c, d);
      if (d.status === "active") return view(c, d, child);
      if (d.status === "waiting") await c.query("UPDATE duels SET status = 'cancelled', finished_at = now() WHERE id = $1", [d.id]);
    }
    for (let attempt = 0; attempt < 5; attempt++) {
      const code = String(crypto.randomInt(10000, 100000));
      const taken = await c.query("SELECT 1 FROM duels WHERE code = $1 AND status = 'waiting'", [code]);
      if (taken.rowCount) continue;
      return view(c, await createDuel(c, child, { subject, code }), child);
    }
    throw new ApiError(503, "Xona ochib bo‘lmadi, qayta urinib ko‘ring");
  });
}

export async function joinRoom(child, code) {
  if (!/^\d{5}$/.test(String(code ?? ""))) throw new ApiError(400, "Kod 5 ta raqamdan iborat");
  return tx(async (c) => {
    const { rows } = await c.query("SELECT id FROM duels WHERE code = $1 AND status = 'waiting' FOR UPDATE", [code]);
    if (!rows[0]) throw new ApiError(404, "Bunday xona topilmadi yoki o‘yin boshlanib bo‘lgan");
    const d = await lockDuel(c, rows[0].id);
    await settle(c, d);
    if (d.status !== "waiting") throw new ApiError(404, "Bunday xona topilmadi yoki o‘yin boshlanib bo‘lgan");
    const players = await playersOf(c, d.id);
    if (players.some((p) => p.child_id === child.id)) return view(c, d, child);
    if (d.subject) {
      const hidden = child.hidden_subjects ?? [];
      if (hidden.includes(d.subject)) throw new ApiError(403, "Bu fan hozircha ota-ona tomonidan yopilgan", "subject-hidden");
    }
    await addPlayer(c, d.id, 1, child);
    await activate(c, d.id);
    return view(c, await lockDuel(c, d.id), child);
  });
}

/**
 * Ikki o‘quvchi bir vaqtda "Raqib topish"ni bossa, har biri o‘z duelini ochib kutib qolishi mumkin.
 * Shuning uchun kutayotgan o‘yinchi har so‘rovda eskiroq kutayotgan begona duelni qidiradi va unga o‘tadi.
 */
async function mergeWaiting(c, d, child) {
  if (d.status !== "waiting" || d.code || d.bot_level) return null;
  const { rows } = await c.query(
    `SELECT d.id FROM duels d JOIN duel_players p ON p.duel_id = d.id AND p.seat = 0
      WHERE d.id <> $1 AND d.status = 'waiting' AND d.code IS NULL AND d.bot_level IS NULL AND d.grade = $2
        AND d.subject IS NOT DISTINCT FROM $3 AND d.created_at <= $4 AND d.created_at > now() - make_interval(secs => $6)
        AND p.seen_at > now() - make_interval(secs => $7) AND p.parent_id IS DISTINCT FROM $5
      ORDER BY d.created_at LIMIT 1 FOR UPDATE OF d SKIP LOCKED`,
    [d.id, d.grade, d.subject, d.created_at, child.parent_id, QUEUE_TTL_SEC, SEEN_FRESH_SEC],
  );
  if (!rows[0]) return null;
  await addPlayer(c, rows[0].id, 1, child);
  await activate(c, rows[0].id);
  await c.query("UPDATE duels SET status = 'cancelled', finished_at = now(), redirect_to = $2 WHERE id = $1", [d.id, rows[0].id]);
  return lockDuel(c, rows[0].id);
}

export async function getDuel(child, id) {
  return tx(async (c) => {
    let d = await lockDuel(c, id);
    // Birlashtirilgan duel — yangisiga o‘tamiz
    if (d.redirect_to) d = await lockDuel(c, d.redirect_to);
    await settle(c, d);
    d = (await mergeWaiting(c, d, child)) ?? d;
    await c.query("UPDATE duel_players SET seen_at = now() WHERE duel_id = $1 AND child_id = $2", [d.id, child.id]);
    return view(c, d, child);
  });
}

export async function answerDuel(child, id, { index, answer }) {
  return tx(async (c) => {
    const d = await lockDuel(c, id);
    const players = await playersOf(c, d.id);
    const me = seatOf(players, child);
    const now = Date.now();
    if (d.status !== "active" || now < new Date(d.starts_at).getTime()) throw new ApiError(409, "Duel hali boshlanmadi");
    if (now > new Date(d.ends_at).getTime() + ANSWER_GRACE_MS) {
      await settle(c, d);
      throw new ApiError(409, "Vaqt tugadi", "duel-over");
    }
    if (!Number.isInteger(index) || index !== me.answered) throw new ApiError(409, "Bu savolga allaqachon javob berilgan", "stale");
    const qid = d.question_ids[index];
    if (!qid) throw new ApiError(409, "Savollar tugadi");
    const q = await getQuestion(c, qid);
    const arranged = arrangeOptions(d.id, q.id, loc(q.options, child.locale), q.correct_index);
    if (!Number.isInteger(answer) || answer < 0 || answer >= arranged.options.length) throw new ApiError(400, "Noto‘g‘ri javob varianti");
    const correct = answer === arranged.correctIndex;
    const next = scoreStep({ answered: me.answered, correct: me.correct, combo: me.combo, bestCombo: me.best_combo, score: me.score }, correct);
    await c.query("INSERT INTO duel_answers (duel_id, seat, position, question_id, chosen_index, is_correct) VALUES ($1,$2,$3,$4,$5,$6)", [d.id, me.seat, index, qid, answer, correct]);
    await c.query("UPDATE duel_players SET score=$3, correct=$4, answered=$5, combo=$6, best_combo=$7, seen_at=now() WHERE duel_id=$1 AND seat=$2", [
      d.id, me.seat, next.score, next.correct, next.answered, next.combo, next.bestCombo,
    ]);
    const state = await view(c, d, child);
    return { ...state, last: { correct, correctIndex: arranged.correctIndex, gained: next.score - me.score, combo: next.combo } };
  });
}

export async function reactDuel(child, id, emoji) {
  if (!REACTIONS.includes(emoji)) throw new ApiError(400, "Bunday reaksiya yo‘q");
  const { rowCount } = await pool.query(
    `UPDATE duel_players SET reaction = $3, reaction_at = now()
      WHERE duel_id = $1 AND child_id = $2 AND (reaction_at IS NULL OR reaction_at < now() - interval '2 seconds')`,
    [UUID.test(String(id)) ? id : "00000000-0000-0000-0000-000000000000", child.id, emoji],
  );
  return { ok: rowCount > 0 };
}

export async function leaveDuel(child, id) {
  return tx(async (c) => {
    const d = await lockDuel(c, id);
    seatOf(await playersOf(c, d.id), child);
    if (d.status === "waiting") await c.query("UPDATE duels SET status = 'cancelled', finished_at = now() WHERE id = $1", [d.id]);
    return { ok: true };
  });
}

/** Duel bo‘limi: o‘z statistikasi, sinf reytingi, oxirgi duellar va hozir navbatda kutayotganlar soni. */
export async function duelLobby(child) {
  const [stats, board, history, live, rewarded] = await Promise.all([
    pool.query("SELECT duel_rating, duel_wins, duel_losses, duel_draws, duel_streak, duel_best_streak FROM children WHERE id = $1", [child.id]),
    pool.query(
      `SELECT id, name, mascot, duel_rating AS rating, duel_wins AS wins FROM children
        WHERE grade = $1 AND (duel_wins + duel_losses + duel_draws) > 0 ORDER BY duel_rating DESC, duel_wins DESC, id LIMIT 10`,
      [child.grade],
    ),
    pool.query(
      `SELECT d.id, d.bot_level, d.code IS NOT NULL AS friend, d.finished_at, me.score, me.result, me.rating_delta, me.points, op.name AS opp_name, op.mascot AS opp_mascot, op.score AS opp_score
         FROM duel_players me JOIN duels d ON d.id = me.duel_id
         LEFT JOIN duel_players op ON op.duel_id = d.id AND op.seat <> me.seat
        WHERE me.child_id = $1 AND d.status = 'finished' ORDER BY d.finished_at DESC LIMIT 8`,
      [child.id],
    ),
    pool.query(
      `SELECT count(*) FILTER (WHERE d.status = 'waiting' AND d.code IS NULL AND d.created_at > now() - make_interval(secs => $2) AND p.seen_at > now() - make_interval(secs => $3))::int AS waiting,
              count(*) FILTER (WHERE d.status = 'active' AND d.ends_at > now() AND d.bot_level IS NULL)::int AS playing
         FROM duels d JOIN duel_players p ON p.duel_id = d.id AND p.seat = 0 WHERE d.grade = $1 AND d.created_at > now() - interval '15 minutes'`,
      [child.grade, QUEUE_TTL_SEC, SEEN_FRESH_SEC],
    ),
    pool.query("SELECT count(*)::int AS n FROM point_ledger WHERE child_id = $1 AND reason = 'duel' AND created_at > now() - interval '24 hours'", [child.id]),
  ]);
  const s = stats.rows[0];
  const rank = rankFor(s.duel_rating);
  const nextRank = RANKS.find((r) => r.min > s.duel_rating) ?? null;
  return {
    stats: {
      rating: s.duel_rating,
      rank: { id: rank.id, title: loc(rank.title, child.locale) },
      nextRank: nextRank ? { id: nextRank.id, title: loc(nextRank.title, child.locale), at: nextRank.min } : null,
      wins: s.duel_wins,
      losses: s.duel_losses,
      draws: s.duel_draws,
      streak: s.duel_streak,
      bestStreak: s.duel_best_streak,
    },
    leaderboard: board.rows.map((r, i) => ({ place: i + 1, name: firstName(r.name), mascot: r.mascot, rating: r.rating, wins: r.wins, rank: rankFor(r.rating).id, me: r.id === child.id })),
    history: history.rows.map((r) => ({
      id: r.id,
      kind: r.bot_level ? "bot" : r.friend ? "friend" : "random",
      opponent: { name: r.opp_name, mascot: r.opp_mascot },
      score: r.score,
      opponentScore: r.opp_score,
      result: r.result,
      ratingDelta: r.rating_delta,
      points: r.points,
      at: r.finished_at ? new Date(r.finished_at).toISOString() : null,
    })),
    live: live.rows[0],
    rewardsLeft: Math.max(0, DAILY_REWARDED - rewarded.rows[0].n),
    reactions: REACTIONS,
    rules: { seconds: DUEL_SECONDS, pointsCorrect: POINTS_CORRECT, comboFrom: COMBO_FROM, comboBonus: COMBO_BONUS, rewards: REWARDS },
  };
}
