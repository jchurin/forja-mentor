import { test, expect } from "@playwright/test";

test.describe("Landing y SEO", () => {
  test("la landing presenta la propuesta y lleva a crear cuenta", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Forja/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("ingeniería de software");
    await expect(page.getByRole("list", { name: "Etapas del roadmap del ingeniero" }).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Cómo funciona" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Preguntas frecuentes" })).toBeVisible();
    await page.getByRole("link", { name: "Crear mi roadmap gratis" }).click();
    await expect(page).toHaveURL(/\/registro/);
    await expect(page.getByRole("heading", { name: "Crea tu cuenta" })).toBeVisible();
  });

  test("FAQ se expande con teclado", async ({ page }) => {
    await page.goto("/");
    const summary = page.locator("summary", { hasText: "¿Forja es gratis?" });
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("Todas las lecciones, el roadmap")).toBeVisible();
  });

  test("metadatos: description, canonical, Open Graph y lang", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    expect(desc && desc.length).toBeGreaterThan(80);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https?:\/\/[^/]+\/?$/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Forja/);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index/);
  });

  test("JSON-LD válido en landing, ruta y lección", async ({ page }) => {
    for (const [path, type] of [["/", "FAQPage"], ["/aprender/javascript", "Course"], ["/roadmap", "ItemList"]] as const) {
      await page.goto(path);
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      const types = blocks.flatMap((b) => {
        const d = JSON.parse(b);
        return (Array.isArray(d) ? d : [d]).map((x: { "@type": string }) => x["@type"]);
      });
      expect(types).toContain(type);
    }
  });

  test("cada lección tiene título, descripción y canonical propios", async ({ page }) => {
    await page.goto("/aprender/javascript");
    await page.getByTestId("lesson-list").locator("a").first().click();
    await page.waitForURL(/\/aprender\/javascript\/.+/);
    const title = await page.title();
    expect(title).toMatch(/JavaScript/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toContain("/aprender/javascript/");
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(JSON.parse(ld!)).toEqual(expect.arrayContaining([expect.objectContaining({ "@type": "LearningResource" })]));
  });

  test("robots.txt bloquea áreas privadas y apunta al sitemap", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.ok()).toBeTruthy();
    const body = await res.text();
    expect(body).toContain("Disallow: /app");
    expect(body).toContain("Disallow: /api");
    expect(body).toMatch(/Sitemap: .*\/sitemap\.xml/);
  });

  test("sitemap incluye rutas y todas las lecciones", async ({ request }) => {
    const body = await (await request.get("/sitemap.xml")).text();
    expect(body).toContain("/aprender/diseno-de-sistemas");
    expect((body.match(/<loc>/g) ?? []).length).toBeGreaterThan(50);
    expect(body).not.toContain("/app");
  });

  test("imagen Open Graph se genera", async ({ request }) => {
    const res = await request.get("/opengraph-image");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/png");
  });

  test("404 útil para rutas inexistentes", async ({ page }) => {
    const res = await page.goto("/aprender/no-existe");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Esta página no existe" })).toBeVisible();
  });
});
