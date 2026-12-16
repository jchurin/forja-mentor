import { test, expect } from "@playwright/test";
import { latestMagicLink, login, requestLink, uniqueEmail } from "./helpers";

test.describe("Autenticación", () => {
  test("magic link: registro, entrada al panel y salida", async ({ page }) => {
    const email = await login(page);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Hola");
    // la sesión persiste al recargar
    await page.reload();
    await expect(page).toHaveURL(/\/app$/);
    await page.getByRole("button", { name: "Salir" }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.goto("/app");
    await expect(page).toHaveURL(/\/login\?next=%2Fapp/);
    expect(email).toContain("@example.com");
  });

  test("email inválido muestra error accesible", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("no-es-un-email");
    await page.getByRole("button", { name: "Enviarme un enlace mágico" }).click();
    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText("email válido");
    await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");
  });

  test("abrir el enlace (GET) no lo consume: protege de escáneres de correo", async ({ page }) => {
    const email = uniqueEmail();
    await requestLink(page, email);
    const url = new URL(await latestMagicLink(email));
    await page.goto(url.pathname + url.search);
    await page.goto(url.pathname + url.search);
    await expect(page.getByText(email)).toBeVisible();
    await page.getByRole("button", { name: "Entrar a Forja" }).click();
    await page.waitForURL("**/app");
  });

  test("el enlace es de un solo uso", async ({ page, browser }) => {
    const email = uniqueEmail();
    await requestLink(page, email);
    const url = new URL(await latestMagicLink(email));
    await page.goto(url.pathname + url.search);
    await page.getByRole("button", { name: "Entrar a Forja" }).click();
    await page.waitForURL("**/app");
    const other = await browser.newPage();
    await other.goto(new URL(url.pathname + url.search, page.url()).toString());
    await expect(other.getByRole("heading", { name: "Este enlace ya no es válido" })).toBeVisible();
    await other.close();
  });

  test("token inválido o manipulado es rechazado", async ({ page }) => {
    await page.goto("/auth/verify?token=" + "A".repeat(43));
    await expect(page.getByRole("heading", { name: "Este enlace ya no es válido" })).toBeVisible();
    await page.goto("/auth/verify?token=<script>alert(1)</script>");
    await expect(page.getByRole("heading", { name: "Este enlace ya no es válido" })).toBeVisible();
  });

  test("redirige al destino pedido tras login (next)", async ({ page }) => {
    const email = uniqueEmail();
    await requestLink(page, email, "/app/reportes");
    const url = new URL(await latestMagicLink(email));
    await page.goto(url.pathname + url.search);
    await page.getByRole("button", { name: "Entrar a Forja" }).click();
    await page.waitForURL("**/app/reportes");
  });

  test("botón de Google visible; si no está configurado, informa y no rompe", async ({ page, request }) => {
    await page.goto("/login");
    await expect(page.getByText("Continuar con Google")).toBeVisible();
    const res = await request.get("/api/auth/google", { maxRedirects: 0 });
    expect(res.status()).toBe(307);
    expect(res.headers()["location"]).toContain("/login?error=google-disabled");
    await page.goto("/login?error=google-disabled");
    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText("Google no está configurado");
  });

  test("callback de Google sin state válido es rechazado (CSRF OAuth)", async ({ request }) => {
    const res = await request.get("/api/auth/google/callback?code=x&state=y", { maxRedirects: 0 });
    expect(res.status()).toBe(307);
    expect(res.headers()["location"]).toMatch(/\/login\?error=/);
  });

  test("usuario logueado que visita /login va a su panel", async ({ page }) => {
    await login(page);
    await page.goto("/login");
    await expect(page).toHaveURL(/\/app$/);
  });
});
