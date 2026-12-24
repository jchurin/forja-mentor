import { test, expect, type Page } from "@playwright/test";
import { createServer, type Server } from "node:http";
import { login } from "./helpers";

// API de Google Play simulada (GOOGLE_PLAY_API_BASE apunta acá en el servidor de pruebas).
const PORT = 3198;
const purchases = new Map<string, { orderId: string; purchaseState: number; consumptionState: number }>();
let server: Server;

test.describe.configure({ mode: "serial" });

test.beforeAll(async ({}, info) => {
  if (info.project.name !== "desktop") return;
  server = createServer((req, res) => {
    const m = req.url!.match(/\/purchases\/products\/([a-z0-9_]+)\/tokens\/([^/:?]+)(:consume)?$/);
    const p = m ? purchases.get(decodeURIComponent(m[2]!)) : undefined;
    if (!m || !p) {
      res.writeHead(404);
      return res.end();
    }
    if (m[3]) {
      p.consumptionState = 1;
      res.writeHead(200);
      return res.end();
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(p));
  });
  await new Promise<void>((r) => server.listen(PORT, "127.0.0.1", r));
});
test.afterAll(() => new Promise<void>((r) => (server ? server.close(() => r()) : r())));

/** Simula estar dentro de la app: cookie de la app + Digital Goods API y Payment Request de Play. */
async function asAndroidApp(page: Page, token: string) {
  const url = new URL(page.url() === "about:blank" ? "http://localhost:3100" : page.url());
  await page.context().addCookies([{ name: "forja_app", value: "android", domain: url.hostname, path: "/" }]);
  await page.addInitScript((tok) => {
    (window as unknown as Record<string, unknown>).getDigitalGoodsService = async () => ({
      getDetails: async (ids: string[]) => ids.map((itemId) => ({ itemId, title: itemId, price: { currency: "ARS", value: "1999" } })),
      listPurchases: async () => [],
    });
    (window as unknown as Record<string, unknown>).PaymentRequest = class {
      async show() {
        return { details: { purchaseToken: tok }, complete: async () => {} };
      }
    };
  }, token);
}

test.describe("App de Android (Trusted Web Activity)", () => {
  test.beforeEach(() => test.skip(test.info().project.name !== "desktop", "la API simulada usa un puerto fijo: un solo proyecto"));

  test("assetlinks.json y manifiesto con íconos para Android", async ({ request }) => {
    const links = await (await request.get("/.well-known/assetlinks.json")).json();
    expect(links[0].target.package_name).toBe("app.forja.mentor");
    expect(links[0].target.sha256_cert_fingerprints[0]).toMatch(/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/);
    const manifest = await (await request.get("/manifest.webmanifest")).json();
    expect(manifest.icons.some((i: { purpose?: string; sizes: string }) => i.purpose === "maskable" && i.sizes === "512x512")).toBe(true);
    expect((await request.get("/sw.js")).status()).toBe(200);
  });

  test("en la app se paga con Google Play: acredita una vez, consume y no se reusa en otra cuenta", async ({ page, browser }) => {
    const token = `tok-${Date.now()}-abcdefghijklmnopqrstuvwxyz`;
    purchases.set(token, { orderId: `GPA.${Date.now()}`, purchaseState: 0, consumptionState: 0 });
    await login(page);
    await asAndroidApp(page, token);
    await page.goto("/app/tienda");
    const store = page.getByTestId("play-store");
    await expect(store).toBeVisible();
    await expect(page.getByText("Mercado Pago")).toHaveCount(0);
    await expect(page.getByText("botón de arrepentimiento")).toHaveCount(0);
    await expect(store.getByTestId("gem-packs").locator("li").first()).toContainText("1.999");
    await store.getByTestId("gem-packs").locator("li").filter({ hasText: "300 gemas" }).getByRole("button", { name: "Comprar" }).click();
    await expect(store.getByRole("status")).toContainText("Sumaste 300 gemas");
    await expect(page.getByTestId("gem-balance")).toContainText("300");
    expect(purchases.get(token)!.consumptionState).toBe(1);

    // Repetir el aviso no acredita de nuevo.
    const again = await page.request.post("/api/pagos/google", { headers: { Origin: new URL(page.url()).origin }, data: { sku: "gemas_300", purchaseToken: token } });
    expect((await again.json()).credited).toBe(false);

    // El mismo pedido no se puede acreditar a otra cuenta.
    const ctx = await browser.newContext();
    const other = await ctx.newPage();
    await login(other);
    const stolen = await other.request.post("/api/pagos/google", { headers: { Origin: new URL(other.url()).origin }, data: { sku: "gemas_300", purchaseToken: token } });
    expect(stolen.status()).toBe(400);
    expect((await stolen.json()).reason).toBe("other-account");
    await ctx.close();

    // Un pago pendiente no acredita nada todavía.
    const pendingToken = `${token}-pend`;
    purchases.set(pendingToken, { orderId: `GPA.p${Date.now()}`, purchaseState: 2, consumptionState: 0 });
    const pending = await page.request.post("/api/pagos/google", { headers: { Origin: new URL(page.url()).origin }, data: { sku: "gemas_300", purchaseToken: pendingToken } });
    expect(pending.status()).toBe(202);
    await page.reload();
    await expect(page.getByTestId("gem-balance")).toContainText("300");
  });

  test("en la app no se ofrecen donaciones externas; en la web sí", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("donate").first()).toBeVisible();
    await asAndroidApp(page, "x".repeat(30));
    await page.goto("/");
    await expect(page.getByTestId("donate")).toHaveCount(0);
  });
});
