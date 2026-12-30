import { test, expect } from "@playwright/test";
import { createClient } from "@libsql/client";
import { login } from "./helpers";

// Misma base que el servidor de pruebas (ver playwright.config.ts).
const run = async (sql: string, args: (string | number)[] = []) => {
  const c = createClient({ url: "file:./data/e2e.db" });
  const r = await c.execute({ sql, args });
  c.close();
  return r.rows;
};
const userRow = async (email: string) =>
  (await run("SELECT id, time_zone AS tz, streak_freezes AS freezes FROM users WHERE email = ?", [email]))[0]!;

const TZ = "America/Argentina/Buenos_Aires"; // UTC-3 todo el año
const artDay = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

test.use({ timezoneId: TZ });

test.describe("El día de la racha es el de la zona horaria de la persona", () => {
  test("la zona del navegador se guarda sola, y sin zona no se gastan protectores", async ({ page, context }) => {
    const email = await login(page);
    const { id } = await userRow(email);
    // Cuenta vieja: sin zona guardada y sin el cookie del navegador.
    await run("UPDATE users SET time_zone = NULL, streak_freezes = 1 WHERE id = ?", [String(id)]);
    await run("INSERT INTO activity (user_id, type, ref, xp, created_at) VALUES (?, 'lesson', 'tz-a', 15, ?)", [String(id), Date.now() - 2 * 86_400_000]);
    await context.clearCookies({ name: "forja_tz" });

    await page.goto("/app");
    await expect(page.getByTestId("freeze-used")).toHaveCount(0);
    expect((await userRow(email)).freezes).toBe(1);
    // El navegador deja el cookie con su zona y el próximo pedido la guarda.
    await expect.poll(async () => (await context.cookies()).find((c) => c.name === "forja_tz")?.value).toMatch(/Buenos_Aires$/);
    await page.reload();
    await expect.poll(async () => (await userRow(email)).tz).toMatch(/^America\/(Argentina\/)?Buenos_Aires$/);
  });

  test("al corregir la zona se devuelven los protectores que se gastaron de más", async ({ page }) => {
    const email = await login(page);
    const { id } = await userRow(email);
    const today = artDay(new Date());
    const y = new Date(`${today}T12:00:00Z`);
    y.setUTCDate(y.getUTCDate() - 3);
    const lessonDay = y.toISOString().slice(0, 10);
    // Lección a las 22:00 de Argentina: en UTC ya es el día siguiente, así que con la zona UTC
    // ese día quedaba vacío y un protector lo cubrió. También se había gastado uno para hoy.
    const at = Date.parse(`${lessonDay}T22:00:00-03:00`);
    await run("UPDATE users SET time_zone = 'UTC', streak_freezes = 0 WHERE id = ?", [String(id)]);
    await run("INSERT INTO activity (user_id, type, ref, xp, created_at) VALUES (?, 'lesson', 'tz-b', 15, ?)", [String(id), at]);
    await run("INSERT INTO streak_freeze_days (user_id, day, created_at) VALUES (?, ?, ?), (?, ?, ?)", [String(id), lessonDay, Date.now(), String(id), today, Date.now()]);

    await page.goto("/app/tienda"); // el cookie del navegador dice Argentina
    await expect.poll(async () => (await userRow(email)).tz).toMatch(/^America\/(Argentina\/)?Buenos_Aires$/);
    expect((await userRow(email)).freezes).toBe(2);
    const left = await run("SELECT day FROM streak_freeze_days WHERE user_id = ?", [String(id)]);
    expect(left).toHaveLength(0);
    await page.reload();
    await expect(page.getByTestId("freeze-count")).toContainText("2 / 2");
  });
});
