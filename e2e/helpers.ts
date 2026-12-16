import { expect, type Page } from "@playwright/test";
import Database from "better-sqlite3";
import { randomBytes } from "node:crypto";

export function uniqueEmail(prefix = "user") {
  return `${prefix}-${randomBytes(5).toString("hex")}@example.com`;
}

function openDb() {
  return new Database("data/e2e.db", { readonly: true, fileMustExist: true });
}

/** Lee el último magic link enviado a un email desde la bandeja de desarrollo. */
export async function latestMagicLink(email: string): Promise<string> {
  for (let i = 0; i < 30; i++) {
    const db = openDb();
    const row = db.prepare('SELECT url FROM dev_mail WHERE "to" = ? ORDER BY id DESC LIMIT 1').get(email) as { url: string } | undefined;
    db.close();
    if (row) return row.url;
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`No llegó el magic link para ${email}`);
}

export function magicLinkCount(email: string): number {
  const db = openDb();
  const row = db.prepare('SELECT COUNT(*) c FROM dev_mail WHERE "to" = ?').get(email) as { c: number };
  db.close();
  return row.c;
}

export async function requestLink(page: Page, email: string, next?: string) {
  await page.goto(next ? `/login?next=${encodeURIComponent(next)}` : "/login");
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Enviarme un enlace mágico" }).click();
  await expect(page.getByText("Revisa tu email")).toBeVisible();
}

/** Flujo completo de login por magic link. Devuelve el email usado. */
export async function login(page: Page, email = uniqueEmail()) {
  await requestLink(page, email);
  const url = await latestMagicLink(email);
  await page.goto(new URL(url).pathname + new URL(url).search);
  await page.getByRole("button", { name: "Entrar a Forja" }).click();
  await page.waitForURL("**/app");
  return email;
}

/** Comprueba que la página no tiene scroll horizontal (layout responsive). */
export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, "la página no debe desbordar horizontalmente").toBeLessThanOrEqual(1);
}
