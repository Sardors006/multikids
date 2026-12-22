// Internetdagi backend uchun bir marta: webhook, buyruqlar menyusi va bot tavsifini o‘rnatadi.
// Ishlatish: npm run bot:setup -- https://backend-manzilingiz.vercel.app
import "dotenv/config";
import { setupBot } from "../src/telegram.js";

const url = process.argv[2];
if (!/^https:\/\//.test(url ?? "")) {
  console.error("Backend manzilini bering: npm run bot:setup -- https://...");
  process.exit(1);
}
const r = await setupBot(url);
console.log(`Tayyor: @${r.username} webhook → ${url}/api/telegram/webhook`);
process.exit(0);
