import { test, expect, type Page } from "@playwright/test";
import { loginViaApi } from "./helpers";

const ORACLE = "http://localhost:4101";

/** Duel savoliga to‘g‘ri javob beradi (oracle orqali). */
async function answerRight(page: Page) {
  const h2 = page.locator("main h2").filter({ hasNotText: /Raqib|Vaqt|Savollar tugadi/ }).first();
  await expect(h2).toBeVisible({ timeout: 15_000 });
  const prompt = ((await h2.textContent()) ?? "").trim();
  const q = new URLSearchParams({ prompt, grade: "3", subject: "mathematics" });
  const { correct } = (await (await fetch(`${ORACLE}/answer?${q}`)).json()) as { correct: string[] };
  const opts = page.locator("main button").filter({ has: page.locator("span", { hasText: /^[A-D]$/ }) });
  const texts = await opts.allTextContents();
  const idx = texts.findIndex((x) => correct.includes(x.trim().slice(1).trim()));
  expect(idx, `to‘g‘ri variant topilmadi: ${prompt} :: ${correct} / ${texts}`).toBeGreaterThanOrEqual(0);
  await opts.nth(idx).click();
  await expect(h2).not.toHaveText(prompt, { timeout: 5000 });
}

test("duel: ikki begona o‘quvchi juftlanadi, jonli hisob, reaksiya; robot bilan o‘yin", async ({ browser }) => {
  const ctxA = await browser.newContext();
  const ctxB = await browser.newContext();
  const a = await ctxA.newPage();
  const b = await ctxB.newPage();
  await loginViaApi(a, ctxA.request);
  await loginViaApi(b, ctxB.request);

  for (const p of [a, b]) {
    await p.goto("/duel");
    await expect(p.getByText("Duel reytingi")).toBeVisible();
    await p.getByRole("radio", { name: /Matematika/ }).click();
  }
  await a.getByRole("button", { name: /Raqib topish/ }).click();
  await expect(a.getByRole("heading", { name: "Raqib qidirilmoqda…" })).toBeVisible();
  await b.getByRole("button", { name: /Raqib topish/ }).click();
  // Ikkalasi ham 3-2-1 sanog‘ini ko‘radi
  await expect(b.getByText("Raqib topildi!")).toBeVisible();
  await expect(a.getByText("Raqib topildi!")).toBeVisible({ timeout: 5000 });
  await a.screenshot({ path: "shots/duel-countdown.png" });

  await answerRight(a);
  await answerRight(a);
  await a.screenshot({ path: "shots/duel-play.png" });
  // B raqibning balini jonli ko‘radi
  await expect(b.locator("main").getByText("20", { exact: true })).toBeVisible({ timeout: 5000 });
  await b.getByRole("button", { name: "Reaksiya: 🔥" }).click();
  await expect(a.locator("main").getByText("🔥").first()).toBeVisible({ timeout: 5000 });
  await b.screenshot({ path: "shots/duel-opponent.png" });
  await ctxA.close();
  await ctxB.close();
});

test("duel: robot bilan o‘ynash, sahifa yangilansa davom etadi; do‘st kodi bilan xona", async ({ page, request }) => {
  await loginViaApi(page, request);
  await page.goto("/duel");
  await page.getByRole("radio", { name: /Matematika/ }).click();
  await page.getByRole("button", { name: /^Robot bilan$/ }).click();
  await expect(page.getByText("Raqib: robot")).toBeVisible();
  await answerRight(page);
  await expect(page.getByText("Robot Bilimdon").first()).toBeVisible();

  // Sahifa yangilansa — o‘yin davom etadi
  await page.reload();
  await expect(page.getByText("Robot Bilimdon").first()).toBeVisible();
  await page.screenshot({ path: "shots/duel-robot.png" });
});

test("duel: do‘st bilan — kod orqali xonaga qo‘shilish", async ({ browser }) => {
  const ctxA = await browser.newContext();
  const ctxB = await browser.newContext();
  const a = await ctxA.newPage();
  const b = await ctxB.newPage();
  await loginViaApi(a, ctxA.request);
  await loginViaApi(b, ctxB.request);
  await a.goto("/duel");
  await a.getByRole("button", { name: /^Do‘st bilan$/ }).click();
  await expect(a.getByRole("heading", { name: "Do‘stingizga shu kodni ayting" })).toBeVisible();
  const code = ((await a.locator("main p").filter({ hasText: /^\d{5}$/ }).textContent()) ?? "").trim();
  expect(code).toMatch(/^\d{5}$/);
  await a.screenshot({ path: "shots/duel-room.png" });
  await b.goto("/duel");
  await b.getByPlaceholder("12345").fill(code);
  await b.getByRole("button", { name: /Qo‘shilish/ }).click();
  await expect(b.getByText("Raqib topildi!")).toBeVisible();
  await expect(a.getByText("Raqib topildi!")).toBeVisible({ timeout: 5000 });
  await ctxA.close();
  await ctxB.close();
});
