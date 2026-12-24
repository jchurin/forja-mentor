import { expect, type Page } from "@playwright/test";
import { randomBytes } from "node:crypto";

export const PASSWORD = "forja-e2e-clave-segura";

export function uniqueEmail(prefix = "user") {
  return `${prefix}-${randomBytes(5).toString("hex")}@example.com`;
}

export async function fillCredentials(page: Page, email: string, password: string) {
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Contraseña", { exact: true }).fill(password);
}

/** Crea una cuenta nueva desde /registro y deja la sesión iniciada. Devuelve el email. */
/** Las celebraciones (racha, logros) tapan la página: en los tests se cierran solas salvo que se quiten con `keepCelebrations`. */
export async function autoDismissCelebrations(page: Page) {
  await page.addLocatorHandler(page.getByTestId("celebration"), async (overlay) => {
    // Puede haber varias en fila (racha, desafío, logro): se cierran todas.
    for (let i = 0; i < 10 && (await overlay.isVisible()); i++) {
      await page.keyboard.press("Escape");
      await page.waitForTimeout(50);
    }
  });
}
export const keepCelebrations = (page: Page) => page.removeLocatorHandler(page.getByTestId("celebration"));

export async function register(page: Page, email = uniqueEmail(), password = PASSWORD, next?: string) {
  await autoDismissCelebrations(page);
  await page.goto(next ? `/registro?next=${encodeURIComponent(next)}` : "/registro");
  await fillCredentials(page, email, password);
  await page.getByRole("button", { name: "Crear cuenta" }).click();
  await page.waitForURL(next ? `**${next}` : "**/app");
  return email;
}

/** Entra con una cuenta existente desde /login. */
export async function signIn(page: Page, email: string, password = PASSWORD, next?: string) {
  await page.goto(next ? `/login?next=${encodeURIComponent(next)}` : "/login");
  await fillCredentials(page, email, password);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
}

/** Atajo para los tests que solo necesitan un usuario con sesión iniciada. */
export const login = (page: Page, email = uniqueEmail()) => register(page, email);

export const alert = (page: Page) => page.locator('[role="alert"]:not(#__next-route-announcer__)');

/** Comprueba que la página no tiene scroll horizontal (layout responsive). */
export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, "la página no debe desbordar horizontalmente").toBeLessThanOrEqual(1);
}
