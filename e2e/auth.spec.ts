import { test, expect } from "@playwright/test";
import { alert, fillCredentials, login, PASSWORD, register, signIn, uniqueEmail } from "./helpers";

test.describe("Autenticación", () => {
  test("registro, panel, salida y nueva entrada con contraseña", async ({ page }) => {
    const email = await register(page);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Hola");
    await page.reload();
    await expect(page).toHaveURL(/\/app$/);
    await page.getByRole("button", { name: "Salir" }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.goto("/app");
    await expect(page).toHaveURL(/\/login\?next=%2Fapp/);
    await fillCredentials(page, email, PASSWORD);
    await page.getByRole("button", { name: "Entrar", exact: true }).click();
    await page.waitForURL("**/app");
  });

  test("contraseña incorrecta y email inexistente dan el mismo mensaje", async ({ page }) => {
    const email = await register(page);
    await page.getByRole("button", { name: "Salir" }).click();
    await signIn(page, email, "otra-clave-incorrecta");
    const wrong = await alert(page).innerText();
    await signIn(page, uniqueEmail("nadie"), "otra-clave-incorrecta");
    const missing = await alert(page).innerText();
    expect(wrong).toBe("El email o la contraseña no son correctos.");
    expect(missing).toBe(wrong);
    await expect(page.getByLabel("Contraseña", { exact: true })).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("Email")).toHaveValue(/nadie-/);
  });

  test("validaciones del registro con errores accesibles", async ({ page }) => {
    await page.goto("/registro");
    await fillCredentials(page, "no-es-un-email", PASSWORD);
    await page.getByRole("button", { name: "Crear cuenta" }).click();
    await expect(alert(page)).toContainText("email válido");
    await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");

    const email = uniqueEmail();
    await fillCredentials(page, email, "corta");
    await page.getByRole("button", { name: "Crear cuenta" }).click();
    await expect(alert(page)).toContainText("al menos 10 caracteres");

    await fillCredentials(page, email, email);
    await page.getByRole("button", { name: "Crear cuenta" }).click();
    await expect(alert(page)).toContainText("no puede ser tu email");

    await fillCredentials(page, email, "1234567890");
    await page.getByRole("button", { name: "Crear cuenta" }).click();
    await expect(alert(page)).toContainText("demasiado común");
  });

  test("no se puede registrar dos veces el mismo email (ni pisar su contraseña)", async ({ page, browser }) => {
    const email = await register(page);
    const other = await browser.newPage();
    await other.goto(new URL("/registro", page.url()).toString());
    await fillCredentials(other, email, "clave-de-un-atacante");
    await other.getByRole("button", { name: "Crear cuenta" }).click();
    await expect(alert(other)).toContainText("Ya existe una cuenta");
    await signIn(other, email, "clave-de-un-atacante");
    await expect(alert(other)).toContainText("no son correctos");
    await other.close();
  });

  test("email sin distinguir mayúsculas", async ({ page }) => {
    const email = await register(page);
    await page.getByRole("button", { name: "Salir" }).click();
    await signIn(page, `  ${email.toUpperCase()} `);
    await page.waitForURL("**/app");
  });

  test("mostrar y ocultar la contraseña", async ({ page }) => {
    await page.goto("/login");
    const input = page.getByLabel("Contraseña", { exact: true });
    await expect(input).toHaveAttribute("type", "password");
    await page.getByRole("button", { name: "Mostrar" }).click();
    await expect(input).toHaveAttribute("type", "text");
    await page.getByRole("button", { name: "Ocultar" }).click();
    await expect(input).toHaveAttribute("type", "password");
  });

  test("redirige al destino pedido (next) al registrarse y al entrar", async ({ page }) => {
    const email = await register(page, uniqueEmail(), PASSWORD, "/app/reportes");
    await page.getByRole("button", { name: "Salir" }).click();
    await signIn(page, email, PASSWORD, "/app/plan");
    await page.waitForURL("**/app/plan");
  });

  test("cambiar la contraseña cierra las demás sesiones", async ({ page, browser }) => {
    const email = await register(page);
    const other = await browser.newPage();
    await signIn(other, email);
    await other.waitForURL("**/app");

    await page.goto("/app/perfil");
    await page.getByLabel("Contraseña actual", { exact: true }).fill("no-es-la-clave");
    await page.getByLabel("Contraseña nueva").fill("una-clave-nueva-larga");
    await page.getByRole("button", { name: "Cambiar contraseña" }).click();
    await expect(alert(page)).toContainText("actual no es correcta");
    await page.getByLabel("Contraseña actual", { exact: true }).fill(PASSWORD);
    await page.getByLabel("Contraseña nueva").fill("una-clave-nueva-larga");
    await page.getByRole("button", { name: "Cambiar contraseña" }).click();
    await expect(page.getByRole("status").filter({ hasText: "tu contraseña cambió" })).toBeVisible();

    await page.goto("/app");
    await expect(page).toHaveURL(/\/app$/); // esta sesión sigue
    await other.goto(new URL("/app", page.url()).toString());
    await expect(other).toHaveURL(/\/login/); // la otra se cerró
    await signIn(other, email, "una-clave-nueva-larga");
    await other.waitForURL("**/app");
    await other.close();
  });

  test("Google: oculto si no está configurado, y la ruta responde sin romper", async ({ page, request }) => {
    await page.goto("/login");
    await expect(page.getByText("Continuar con Google")).toHaveCount(0);
    const res = await request.get("/api/auth/google", { maxRedirects: 0 });
    expect(res.status()).toBe(307);
    expect(res.headers()["location"]).toContain("/login?error=google-disabled");
    await page.goto("/login?error=google-disabled");
    await expect(alert(page).first()).toContainText("Google no está configurado");
  });

  test("callback de Google sin state válido es rechazado (CSRF OAuth)", async ({ request }) => {
    const res = await request.get("/api/auth/google/callback?code=x&state=y", { maxRedirects: 0 });
    expect(res.status()).toBe(307);
    expect(res.headers()["location"]).toMatch(/\/login\?error=/);
  });

  test("usuario con sesión que visita /login o /registro va a su panel", async ({ page }) => {
    await login(page);
    await page.goto("/login");
    await expect(page).toHaveURL(/\/app$/);
    await page.goto("/registro");
    await expect(page).toHaveURL(/\/app$/);
  });
});
