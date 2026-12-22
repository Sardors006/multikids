// Mahalliy ishlab chiqish: webhook o‘rniga long polling (Telegram kompyuteringizga to‘g‘ridan-to‘g‘ri ulana olmaydi).
// Ishlatish: npm run bot:poll  (backend .env dagi TELEGRAM_BOT_TOKEN va mahalliy baza bilan)
// Diqqat: polling paytida internetdagi sayt webhook'i o‘chiriladi; ishlab chiqishdan keyin `npm run bot:setup -- <backend-url>` ni qayta ishga tushiring.
import "dotenv/config";
import { handleUpdate } from "../src/telegram.js";

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error("TELEGRAM_BOT_TOKEN .env faylida yo‘q");
  process.exit(1);
}
const api = (m, body) => fetch(`https://api.telegram.org/bot${token}/${m}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}) }).then((r) => r.json());

await api("deleteWebhook", { drop_pending_updates: false });
const me = await api("getMe");
console.log(`Bot ishga tushdi: @${me.result?.username} (to‘xtatish: Ctrl+C)`);
let offset = 0;
for (;;) {
  try {
    const r = await api("getUpdates", { offset, timeout: 30, allowed_updates: ["message", "callback_query"] });
    for (const u of r.result ?? []) {
      offset = u.update_id + 1;
      await handleUpdate(u).catch((e) => console.error("Xato:", e.message));
    }
  } catch (e) {
    console.error("Tarmoq xatosi:", e.message);
    await new Promise((r) => setTimeout(r, 3000));
  }
}
