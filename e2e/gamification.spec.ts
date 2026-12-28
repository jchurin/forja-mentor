import { test, expect, type Page } from "@playwright/test";
import { createServer, type Server } from "node:http";
import { createHmac, randomUUID } from "node:crypto";
import { createClient } from "@libsql/client";
import { keepCelebrations, login } from "./helpers";

// Misma base que el servidor de pruebas (ver playwright.config.ts).
const db = () => createClient({ url: "file:./data/e2e.db" });
const userId = async (email: string) => {
  const c = db();
  const r = await c.execute({ sql: "SELECT id FROM users WHERE email = ?", args: [email] });
  c.close();
  return String(r.rows[0]!.id);
};
const exec = async (sql: string, args: (string | number)[]) => {
  const c = db();
  await c.execute({ sql, args });
  c.close();
};

async function firstLesson(page: Page, track = "python") {
  await page.goto(`/aprender/${track}`);
  const href = await page.locator(`main a[href^="/aprender/${track}/"]`).filter({ hasNotText: "Práctica" }).first().getAttribute("href");
  return href!;
}

test.describe("Inicio: continuar donde dejaste", () => {
  test("sugiere retomar la última lección abierta y después la siguiente", async ({ page }) => {
    await login(page);
    const href = await firstLesson(page);
    await page.goto(href);
    const title = (await page.getByRole("heading", { level: 1 }).innerText()).trim();
    await page.goto("/app");
    const card = page.getByTestId("continue-card");
    await expect(card).toContainText("Continúa donde dejaste");
    await expect(card).toContainText(title);
    await expect(card.getByRole("link", { name: "Retomar la lección" })).toHaveAttribute("href", href);
    // El mentor también lo pone primero.
    await expect(page.getByTestId("recommendations").locator("li").first()).toContainText(title);

    await page.goto(href);
    await page.getByRole("button", { name: "Marcar como completada" }).click();
    await expect(page.getByRole("button", { name: "Marcar como pendiente" })).toBeVisible();
    await page.goto("/app");
    await expect(card.getByRole("link", { name: "Siguiente lección" })).toBeVisible();
    await expect(card).not.toContainText(title);
    await expect(card).toContainText("Lección 2 de");
  });
});

test.describe("Meta diaria, racha y protectores", () => {
  test("cumplir la meta celebra la racha y completa el desafío del día", async ({ page }) => {
    await login(page);
    await keepCelebrations(page);
    await page.goto("/app");
    await page.getByRole("button", { name: "20 XP" }).click();
    await expect(page.getByRole("button", { name: "20 XP" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "10 XP" }).click();
    await expect(page.getByRole("button", { name: "10 XP" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("goal-status")).toContainText("Te faltan 10 XP");
    await page.goto(await firstLesson(page, "git-colaboracion"));
    await page.getByRole("button", { name: "Marcar como completada" }).click();
    const party = page.getByTestId("celebration");
    await expect(party).toBeVisible({ timeout: 10_000 });
    await expect(party.getByRole("dialog")).toContainText("¡Empezaste una racha!");
    await expect(party).toContainText("meta de 10 XP");
    // Después pueden venir el desafío y el logro: se cierran uno por uno.
    for (let i = 0; i < 6 && (await party.isVisible()); i++) await party.getByRole("button").click();
    await expect(page.getByTestId("header-streak")).toContainText("1");
    await page.goto("/app");
    await expect(page.getByTestId("goal-status")).toContainText("Meta de hoy cumplida");
    const meta = page.getByTestId("challenges").locator("li").filter({ hasText: "Cumple tu meta diaria" });
    await expect(meta).toContainText("ganaste 10 gemas");
    await page.goto("/app/tienda");
    await expect(page.getByTestId("ledger")).toContainText("Desafío diario");
  });

  test("un protector cubre el día sin meta y la racha sigue", async ({ page }) => {
    const email = await login(page);
    const id = await userId(email);
    const twoDaysAgo = Date.now() - 2 * 86_400_000;
    await exec("INSERT INTO activity (user_id, type, ref, xp, created_at) VALUES (?, 'lesson', 'x', 50, ?)", [id, twoDaysAgo]);
    await exec("UPDATE users SET streak_freezes = 1, time_zone = 'UTC' WHERE id = ?", [id]);
    await page.goto("/app");
    await expect(page.getByTestId("freeze-used")).toBeVisible();
    await expect(page.getByTestId("streak-count")).toContainText("2");
    await page.goto("/app/tienda");
    await expect(page.getByTestId("freeze-count")).toContainText("0 / 2");
  });

  test("canjear XP por gemas y comprar un protector", async ({ page }) => {
    const email = await login(page);
    const id = await userId(email);
    await exec("INSERT INTO activity (user_id, type, ref, xp, created_at) VALUES (?, 'lesson', 'x', 2000, ?)", [id, Date.now() - 3 * 86_400_000]);
    await page.goto("/app/tienda");
    await expect(page.getByTestId("xp-available")).toHaveText("2000");
    await page.getByLabel("Canjes").fill("20");
    await page.getByRole("button", { name: /Canjear 2000 XP/ }).click();
    await expect(page.getByTestId("redeem-ok")).toContainText("200 gemas");
    await page.reload();
    await expect(page.getByTestId("gem-balance")).toContainText("200");
    await expect(page.getByTestId("xp-available")).toHaveText("0");
    // Sin racha, el protector cuesta 10 gemas.
    await expect(page.getByTestId("freeze-price-note")).toContainText("cuesta 10 gemas");
    await page.getByRole("button", { name: /Comprar por 10/ }).click();
    await expect(page.getByTestId("freeze-ok")).toContainText("10 gemas");
    await page.reload();
    await expect(page.getByTestId("freeze-count")).toContainText("1 / 2");
    await expect(page.getByTestId("gem-balance")).toContainText("190");
  });

  test("con una racha larga el protector cuesta más", async ({ page }) => {
    const email = await login(page);
    const id = await userId(email);
    await exec("UPDATE users SET time_zone = 'UTC' WHERE id = ?", [id]);
    // 40 días seguidos con la meta cumplida, terminando ayer.
    const days = Array.from({ length: 40 }, (_, i) => i + 1);
    await exec(
      `INSERT INTO activity (user_id, type, ref, xp, created_at) VALUES ${days.map(() => "(?, 'lesson', ?, 15, ?)").join(", ")}`,
      days.flatMap((i) => [id, `d${i}`, Date.now() - i * 86_400_000]),
    );
    await exec("INSERT INTO gem_ledger (id, user_id, delta, reason, ref, created_at) VALUES (?, ?, 100, 'canje', 'e2e', ?)", [`e2e-${Date.now()}`, id, Date.now()]);
    await page.goto("/app/tienda");
    await expect(page.getByTestId("freeze-price-note")).toContainText("con 40 días cuesta 60 gemas");
    await expect(page.getByTestId("freeze-price-note")).toContainText("Desde los 100 días cuesta 120");
    await page.getByText("Ver precios según la racha").click();
    await expect(page.getByTestId("freeze-tiers").locator('[aria-current="true"]')).toContainText("30 a 99 días");
    await page.getByRole("button", { name: /Comprar por 60/ }).click();
    await expect(page.getByTestId("freeze-ok")).toContainText("60 gemas");
    await page.reload();
    await expect(page.getByTestId("gem-balance")).toContainText("40");
    // Con 40 gemas ya no alcanza para otro.
    await expect(page.getByRole("button", { name: /Comprar por 60/ })).toBeDisabled();
    await expect(page.getByText("Te faltan 20 gemas")).toBeVisible();
  });
});

test.describe("Ligas y logros", () => {
  test("con la primera actividad entras a una liga; los logros muestran su progreso", async ({ page }) => {
    await login(page);
    await page.goto("/app/liga");
    await expect(page.getByText("Entras con tu primera actividad")).toBeVisible();
    await page.goto(await firstLesson(page, "testing"));
    await page.getByRole("button", { name: "Marcar como completada" }).click();
    await expect(page.getByRole("button", { name: "Marcar como pendiente" })).toBeVisible();
    await page.goto("/app/liga");
    await expect(page.getByRole("heading", { name: /^Liga Bronce/ })).toBeVisible();
    await expect(page.getByTestId("league-table")).toContainText("(tú)");
    await page.goto("/app/logros");
    await expect(page.getByTestId("achievements").locator("li")).toHaveCount(7);
    await expect(page.getByTestId("achievements")).toContainText("1 de 5 lecciones");
  });
});

test.describe("Compra de gemas con Mercado Pago (API simulada)", () => {
  // Servidor que imita la API de Mercado Pago (MP_API_BASE apunta acá en el servidor de pruebas).
  let server: Server;
  const prefs = new Map<string, { ref: string; amount: number }>();
  const payments = new Map<string, { status: string; ref: string; amount: number }>();
  const SECRET = "e2e-webhook-secret";
  const PORT = 3199;

  test.beforeAll(async () => {
    server = createServer((req, res) => {
      const url = new URL(req.url!, `http://127.0.0.1:${PORT}`);
      if (req.method === "POST" && url.pathname === "/checkout/preferences") {
        let body = "";
        req.on("data", (c) => (body += c));
        req.on("end", () => {
          const b = JSON.parse(body);
          const id = randomUUID();
          prefs.set(id, { ref: b.external_reference, amount: b.items[0].unit_price });
          res.writeHead(201, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ id, init_point: `http://127.0.0.1:${PORT}/pagar?pref=${id}&back=${encodeURIComponent(b.back_urls.success)}` }));
        });
        return;
      }
      if (url.pathname === "/pagar") {
        const pref = prefs.get(url.searchParams.get("pref")!)!;
        const pid = String(Math.floor(Math.random() * 1e12));
        payments.set(pid, { status: "approved", ref: pref.ref, amount: pref.amount });
        res.writeHead(302, { Location: `${url.searchParams.get("back")}&payment_id=${pid}&status=approved` });
        res.end();
        return;
      }
      const m = url.pathname.match(/^\/v1\/payments\/(\d+)$/);
      if (m && payments.has(m[1]!)) {
        const p = payments.get(m[1]!)!;
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ id: Number(m[1]), status: p.status, external_reference: p.ref, transaction_amount: p.amount, currency_id: "ARS" }));
        return;
      }
      res.writeHead(404);
      res.end();
    });
    await new Promise<void>((r) => server.listen(PORT, "127.0.0.1", r));
  });
  test.afterAll(() => new Promise<void>((r) => server.close(() => r())));

  const signed = (dataId: string, ts = Math.floor(Date.now() / 1000)) => {
    const requestId = randomUUID();
    const v1 = createHmac("sha256", SECRET).update(`id:${dataId};request-id:${requestId};ts:${ts};`).digest("hex");
    return { "x-signature": `ts=${ts},v1=${v1}`, "x-request-id": requestId, "Content-Type": "application/json" };
  };

  test("pago aprobado acredita una sola vez; firma inválida se rechaza; la devolución descuenta", async ({ page, request }) => {
    test.skip(test.info().project.name !== "desktop", "el servidor simulado usa un puerto fijo: un solo proyecto");
    await login(page);
    await page.goto("/app/tienda");
    await page.getByTestId("gem-packs").locator("li").filter({ hasText: "300 gemas" }).getByRole("button", { name: "Comprar" }).click();
    await page.waitForURL(/\/app\/tienda\?pago=ok/);
    await expect(page.getByTestId("shop-notice")).toContainText("Gracias");
    await expect(page.getByTestId("gem-balance")).toContainText("300");
    const pid = new URL(page.url()).searchParams.get("payment_id")!;

    // La misma notificación repetida (o un reintento) no acredita dos veces.
    const hook = `/api/pagos/mercadopago?data.id=${pid}&type=payment`;
    expect((await request.post(hook, { headers: signed(pid), data: { type: "payment", data: { id: pid } } })).status()).toBe(200);
    expect((await request.post(hook, { headers: signed(pid), data: { type: "payment", data: { id: pid } } })).status()).toBe(200);
    await page.reload();
    await expect(page.getByTestId("gem-balance")).toContainText("300");

    // Firma falsa o vieja: 401.
    const bad = { ...signed(pid), "x-signature": `ts=${Math.floor(Date.now() / 1000)},v1=${"0".repeat(64)}` };
    expect((await request.post(hook, { headers: bad, data: {} })).status()).toBe(401);
    expect((await request.post(hook, { headers: signed(pid, Math.floor(Date.now() / 1000) - 3600), data: {} })).status()).toBe(401);

    // Devolución: Mercado Pago avisa y Forja descuenta las gemas.
    payments.get(pid)!.status = "refunded";
    expect((await request.post(hook, { headers: signed(pid), data: { type: "payment", data: { id: pid } } })).status()).toBe(200);
    await page.reload();
    await expect(page.getByTestId("gem-balance")).toContainText("0");
    await expect(page.getByTestId("ledger")).toContainText("Devolución de una compra");

    // Botón de arrepentimiento visible en el pie y funcional con sesión.
    await page.goto("/");
    await page.getByRole("link", { name: "Botón de arrepentimiento" }).click();
    await page.getByRole("button", { name: "Revocar la compra" }).click();
    await expect(page.getByTestId("withdrawal-ok")).toContainText("Recibimos tu pedido");
  });
});
