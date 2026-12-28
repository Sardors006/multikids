import { test, expect } from "@playwright/test";

// Kompyuter va planshetda ro‘yxatdan o‘tish/kirish sahifasi to‘liq ko‘rinadi: aylantirish yo‘q, panel va forma bir balandlikda,
// bosh sahifadan (yon panelli) o‘tilganda ham o‘ngga surilmaydi.
for (const [width, height] of [[1534, 729], [1366, 630], [1280, 600], [1024, 640], [1180, 820], [820, 1180], [768, 1024]] as const) {
  for (const theme of ["light", "dark"]) {
    test(`kirish sahifalari ${width}x${height} (${theme}) ekranga sig‘adi`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript((th) => localStorage.setItem("multikids-appearance", JSON.stringify({ theme: th })), theme);
      await page.goto("/");
      await page.locator("main").getByRole("link", { name: "Bepul ro‘yxatdan o‘tish" }).first().click();
      await page.waitForURL("**/register");
      for (const path of ["/register", "/login"]) {
        if (path === "/login") await page.goto(path);
        await expect(page.locator("main form:visible")).toBeVisible();
        const measure = () => page.evaluate(() => {
          const form = [...document.querySelectorAll("main form")].find((f) => (f as HTMLElement).offsetParent)!;
          const card = form.closest(".rounded-3xl")!.getBoundingClientRect();
          const intro = form.closest("main")!.querySelector("section")!.getBoundingClientRect();
          return { scroll: document.documentElement.scrollHeight - window.innerHeight, pad: getComputedStyle(document.body).paddingLeft, top: Math.abs(card.top - intro.top), bottom: Math.abs(card.bottom - intro.bottom), cardBottom: card.bottom };
        });
        // Kirish animatsiyasi tugashini kutamiz: panel va forma tekislanadi
        await expect.poll(async () => { const x = await measure(); return Math.max(x.top, x.bottom); }).toBeLessThanOrEqual(2);
        const m = await measure();
        await page.screenshot({ path: `shots/auth${path.replace("/", "-")}-${width}-${theme}.png` });
        expect(m.scroll, `${path}: ${JSON.stringify(m)}`).toBeLessThanOrEqual(0);
        expect(m.pad).toBe("0px");
      }
    });
  }
}

// Telefonda (tik va yonboshlatilgan) tanishtiruv paneli ko‘rinmaydi — faqat forma.
for (const [width, height] of [[360, 740], [412, 915], [740, 360], [956, 440]] as const) {
  test(`telefon ${width}x${height}: tanishtiruv paneli yo‘q`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const path of ["/register", "/login"]) {
      await page.goto(path);
      await expect(page.locator("main form")).toBeVisible();
      await page.waitForTimeout(800);
      await page.screenshot({ path: `shots/auth${path.replace("/", "-")}-phone-${width}.png` });
      await expect(page.locator("main section")).toBeHidden();
      await expect(page.getByText("1–4-sinf o‘quvchilari uchun")).toBeHidden();
    }
  });
}

test("parol ko‘zi: ikonka parolni ko‘rsatadi va yashiradi", async ({ page }) => {
  await page.setViewportSize({ width: 1534, height: 729 });
  await page.goto("/register");
  const pwd = page.getByLabel("Parol", { exact: true });
  await pwd.fill("secret123");
  await expect(pwd).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Parolni ko‘rsatish" }).click();
  await expect(pwd).toHaveAttribute("type", "text");
  await page.waitForTimeout(600);
  await page.screenshot({ path: "shots/auth-eye-open.png" });
  await page.getByRole("button", { name: "Parolni yashirish" }).click();
  await expect(pwd).toHaveAttribute("type", "password");
});

test("parolni tiklash: bitta parol maydoni, tasdiqlashsiz yangilanadi", async ({ page }) => {
  let body: unknown;
  await page.route("**/api/auth/reset", async (route) => {
    if (route.request().method() !== "POST") return route.continue();
    body = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true }, headers: { "Access-Control-Allow-Origin": "http://localhost:3100", "Access-Control-Allow-Credentials": "true" } });
  });
  await page.goto("/reset?token=sinov-token");
  await expect(page.locator('main form input')).toHaveCount(1);
  const submit = page.getByRole("button", { name: "Parolni yangilash" });
  await page.getByLabel("Yangi parol", { exact: true }).fill("123");
  await submit.click();
  await expect(page.getByText("Parol kamida 6 belgidan iborat bo‘lsin")).toBeVisible();
  await page.getByLabel("Yangi parol", { exact: true }).fill("yangi123");
  await page.screenshot({ path: "shots/auth-reset.png" });
  await submit.click();
  await expect(page.getByText("Parol yangilandi.", { exact: false })).toBeVisible();
  expect(body).toEqual({ token: "sinov-token", password: "yangi123" });
});
