import { test, expect } from "@playwright/test";
import { login, signIn } from "./helpers";

test.describe("Perfil y cuenta", () => {
  test("editar perfil y ver el saludo actualizado", async ({ page }) => {
    await login(page);
    await page.goto("/app/perfil");
    await page.getByLabel("Nombre").fill("Ada Lovelace");
    await page.getByLabel("Horas por semana para estudiar").fill("8");
    await page.getByRole("button", { name: "Guardar cambios" }).click();
    await expect(page.getByText("Cambios guardados")).toBeVisible();
    await page.goto("/app");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hola, Ada");
  });

  test("cerrar sesión en todos los dispositivos", async ({ browser }) => {
    const ctxA = await browser.newContext();
    const a = await ctxA.newPage();
    const email = await login(a);
    // segundo dispositivo con la misma cuenta
    const ctxB = await browser.newContext();
    const b = await ctxB.newPage();
    await signIn(b, email);
    await b.waitForURL("**/app");
    await a.goto("/app/perfil");
    await a.getByRole("button", { name: "Cerrar sesión en todos los dispositivos" }).click();
    await a.waitForURL(/\/login/);
    await b.goto("/app");
    await expect(b).toHaveURL(/\/login/);
    await ctxA.close();
    await ctxB.close();
  });

  test("eliminar cuenta exige confirmar el email y borra los datos", async ({ page }) => {
    const email = await login(page);
    await page.goto("/app/perfil");
    await page.getByLabel("Tu email").fill("otro@example.com");
    await page.getByRole("button", { name: "Eliminar mi cuenta" }).click();
    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText("no coincide");
    await page.getByLabel("Tu email").fill(email);
    await page.getByRole("button", { name: "Eliminar mi cuenta" }).click();
    await expect(page).toHaveURL(/\/\?cuenta=eliminada/);
    await page.goto("/app");
    await expect(page).toHaveURL(/\/login/);
  });
});
