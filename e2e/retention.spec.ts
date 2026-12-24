import { test, expect, type Page } from "@playwright/test";
import { createClient } from "@libsql/client";
import gitQuestions from "../src/content/quizzes/git";
import { alert, fillCredentials, login, PASSWORD, register, uniqueEmail } from "./helpers";

const answerFor = new Map(gitQuestions.map((q) => [q.id, q.answer]));
// Los tests leen y ajustan la misma base que usa el servidor de pruebas.
const db = () => createClient({ url: "file:./data/e2e.db" });

async function logout(page: Page) {
  await page.getByRole("button", { name: "Salir" }).click();
  await page.waitForURL((u) => !u.pathname.startsWith("/app"));
}

test.describe("Recuperación de cuenta sin email", () => {
  test("generar códigos, recuperar la cuenta con uno y no poder reusarlo", async ({ page }) => {
    const email = await register(page);
    await expect(page.getByTestId("recovery-banner")).toBeVisible();
    await page.goto("/app/perfil#recuperacion");
    await expect(page.getByTestId("recovery-remaining")).toContainText("Todavía no tienes");
    // Sin la contraseña correcta no se generan.
    await page.getByLabel("Tu contraseña actual").fill("no-es-la-clave");
    await page.getByRole("button", { name: "Generar mis códigos" }).click();
    await expect(page.getByText("La contraseña no es correcta.")).toBeVisible();
    await page.getByLabel("Tu contraseña actual").fill(PASSWORD);
    await page.getByRole("button", { name: "Generar mis códigos" }).click();
    const codes = page.getByTestId("recovery-codes").locator("li");
    await expect(codes).toHaveCount(10);
    const code = (await codes.first().innerText()).trim();
    expect(code).toMatch(/^[2-9A-Z]{4}(-[2-9A-Z]{4}){3}$/);
    await page.goto("/app");
    await expect(page.getByTestId("recovery-banner")).toHaveCount(0);
    await logout(page);

    await page.goto("/login");
    await page.getByRole("link", { name: "¿Olvidaste tu contraseña?" }).click();
    await expect(page).toHaveURL(/\/recuperar$/);
    const newPassword = "una-clave-nueva-larga-2026";
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Código de recuperación").fill(code.toLowerCase().replace(/-/g, " "));
    await page.getByLabel("Contraseña nueva").fill(newPassword);
    await page.getByRole("button", { name: "Cambiar contraseña y entrar" }).click();
    await page.waitForURL(/\/app\/perfil\?recuperada=1/);
    await expect(page.getByTestId("recovery-remaining")).toContainText("Te quedan 9");
    await logout(page);

    // El mismo código no sirve dos veces, y el mensaje no revela si el email existe.
    await page.goto("/recuperar");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Código de recuperación").fill(code);
    await page.getByLabel("Contraseña nueva").fill("otra-clave-larga-distinta");
    await page.getByRole("button", { name: "Cambiar contraseña y entrar" }).click();
    await expect(alert(page)).toContainText("El email o el código no son correctos");
    await page.getByLabel("Email").fill(uniqueEmail("nadie"));
    await page.getByLabel("Código de recuperación").fill(code);
    await page.getByLabel("Contraseña nueva").fill("otra-clave-larga-distinta");
    await page.getByRole("button", { name: "Cambiar contraseña y entrar" }).click();
    await expect(alert(page)).toContainText("El email o el código no son correctos");

    // La contraseña nueva funciona.
    await page.goto("/login");
    await fillCredentials(page, email, newPassword);
    await page.getByRole("button", { name: "Entrar", exact: true }).click();
    await page.waitForURL("**/app");
  });
});

test.describe("Opiniones y analítica anónima", () => {
  test("votar una lección y verla en el panel interno; el panel no existe para el resto", async ({ page, browser }) => {
    const comment = `comentario-e2e-${Date.now()}`;
    await page.goto("/aprender/python");
    await page.getByRole("link", { name: "Empezar la ruta" }).click();
    const fb = page.getByTestId("lesson-feedback");
    await fb.getByText("No del todo").click();
    await fb.getByLabel(/Qué parte no se entendió/).fill(comment);
    await fb.getByRole("button", { name: "Enviar" }).click();
    await expect(page.getByTestId("feedback-thanks")).toBeVisible();

    await login(page);
    expect((await page.goto("/app/admin"))?.status()).toBe(404);

    // Cuenta de admin fija: se crea una vez (o se reutiliza si ya existe).
    const ctx2 = await browser.newContext();
    const p2 = await ctx2.newPage();
    // Cuenta de admin fija (ADMIN_EMAILS del servidor de pruebas): se crea la primera vez y luego se reutiliza.
    await p2.goto("/registro");
    await fillCredentials(p2, "admin-e2e@example.com", PASSWORD);
    await p2.getByRole("button", { name: "Crear cuenta" }).click();
    const created = await Promise.race([
      p2.waitForURL("**/app").then(() => true),
      alert(p2).filter({ hasText: "Ya existe una cuenta" }).waitFor().then(() => false),
    ]);
    if (!created) {
      await p2.goto("/login");
      await fillCredentials(p2, "admin-e2e@example.com", PASSWORD);
      await p2.getByRole("button", { name: "Entrar", exact: true }).click();
      await p2.waitForURL("**/app");
    }
    await p2.goto("/app/admin");
    await expect(p2.getByRole("heading", { name: "Panel interno" })).toBeVisible();
    await expect(p2.getByText(comment)).toBeVisible();
    await p2.getByRole("link", { name: /Python desde cero|Python/ }).first().click();
    await expect(p2.getByRole("heading", { name: /Embudo de/ })).toBeVisible();
    await ctx2.close();
  });

  test("el contador de visitas acepta solo pedidos del mismo sitio y eventos válidos", async ({ page, request }) => {
    await page.goto("/");
    const origin = new URL(page.url()).origin;
    const ok = await request.post("/api/evento", { headers: { Origin: origin, "Content-Type": "application/json" }, data: { name: "track_view", ref: "python" } });
    expect(ok.status()).toBe(204);
    const evil = await request.post("/api/evento", { headers: { Origin: "https://evil.example", "Content-Type": "application/json" }, data: { name: "track_view", ref: "python" } });
    expect(evil.status()).toBe(403);
    const junk = await request.post("/api/evento", { headers: { Origin: origin, "Content-Type": "application/json" }, data: { name: "x", ref: "<script>" } });
    expect(junk.status()).toBe(204);
    const c = db();
    const bad = await c.execute("SELECT count(*) AS n FROM event_counts WHERE ref = '<script>' OR name = 'x'");
    expect(Number(bad.rows[0]!.n)).toBe(0);
    c.close();
  });
});

test.describe("Repaso espaciado, racha e insignias", () => {
  test("lo fallado vuelve al repaso; acertar lo agenda más adelante", async ({ page }) => {
    const email = await login(page);
    await page.goto("/app/evaluaciones?skill=git");
    await page.locator('input[name="selfLevel"][value="3"]').check();
    await page.getByRole("button", { name: "Empezar evaluación" }).click();
    await page.waitForURL(/\/app\/evaluaciones\/[A-Za-z0-9_-]+$/);
    const names = await page.$$eval('input[type="radio"][name^="q_"]', (els) => [...new Set(els.map((e) => (e as HTMLInputElement).name))]);
    for (const n of names) await page.locator(`input[name="${n}"][value="${(answerFor.get(n.slice(2))! + 1) % 4}"]`).check();
    await page.getByRole("button", { name: "Enviar respuestas" }).click();
    await expect(page.getByTestId("assessment-result")).toBeVisible();

    await page.goto("/app/repaso");
    await expect(page.getByTestId("review-empty")).toContainText(`${names.length} preguntas agendadas`);

    // Simula que pasó un día.
    const c = db();
    await c.execute({ sql: "UPDATE review_items SET due_at = ? WHERE user_id = (SELECT id FROM users WHERE email = ?)", args: [Date.now() - 1000, email] });
    c.close();
    await page.goto("/app");
    await expect(page.getByTestId("review-due")).toContainText(`${names.length} preguntas`);
    await page.getByRole("link", { name: "Repasar ahora" }).click();
    await page.waitForURL("**/app/repaso");
    await expect(page.getByRole("button", { name: "Corregir" })).toBeVisible();
    const qs = await page.$$eval('input[type="radio"][name^="q_"]', (els) => [...new Set(els.map((e) => (e as HTMLInputElement).name))]);
    expect(qs.length).toBe(Math.min(10, names.length)); // tandas de 10
    // Acierta la primera, deja el resto sin responder.
    await page.locator(`input[name="${qs[0]}"][value="${answerFor.get(qs[0]!.slice(2))}"]`).check();
    await page.getByRole("button", { name: "Corregir" }).click();
    const res = page.getByTestId("review-results");
    await expect(res).toContainText(`Acertaste 1 de ${qs.length}`);
    await expect(res).toContainText("Vuelve en 3 días");
    await expect(res).toContainText("Vuelve en 1 día");
    // La tanda corregida ya no está vencida: vuelve otra (si quedaban) sin repetir ninguna de esas.
    await page.goto("/app/repaso");
    const rest = names.length - qs.length;
    if (rest > 0) {
      const next = await page.$$eval('input[type="radio"][name^="q_"]', (els) => [...new Set(els.map((e) => (e as HTMLInputElement).name))]);
      expect(next.length).toBe(Math.min(10, rest));
      expect(next.some((n) => qs.includes(n))).toBe(false);
    } else {
      await expect(page.getByTestId("review-empty")).toBeVisible();
    }
  });

  test("insignias, racha y perfil público opcional", async ({ page, browser }) => {
    await login(page);
    await page.goto("/aprender/git-colaboracion");
    await page.getByRole("link", { name: "Empezar la ruta" }).click();
    await page.getByRole("button", { name: "Marcar como completada" }).click();
    await expect(page.getByRole("button", { name: "Marcar como pendiente" })).toBeVisible();
    await page.goto("/app");
    await expect(page.getByTestId("streak-count")).toContainText("1");
    await expect(page.getByTestId("goal-status")).toContainText("Meta de hoy cumplida");
    await expect(page.getByTestId("badges")).toContainText("Primera lección");

    await page.goto("/app/perfil#publico");
    await page.getByRole("button", { name: "Crear mi enlace público" }).click();
    const link = await page.getByTestId("public-link").inputValue();
    expect(link).toMatch(/\/p\/[A-Za-z0-9_-]{16,32}$/);
    const ctx = await browser.newContext();
    const anon = await ctx.newPage();
    await anon.goto(new URL(link).pathname);
    await expect(anon.getByRole("heading", { name: /^Insignias de/ })).toBeVisible();
    await expect(anon.getByTestId("badges")).toContainText("Primera lección");
    expect(await anon.content()).not.toContain("@example.com");

    await page.getByRole("button", { name: "Hacer privado" }).click();
    await expect(page.getByRole("button", { name: "Crear mi enlace público" })).toBeVisible();
    expect((await anon.goto(new URL(link).pathname))?.status()).toBe(404);
    await ctx.close();
  });
});

test.describe("Donaciones", () => {
  test("solo se muestran enlaces https de los sitios esperados", async ({ page }) => {
    await page.goto("/");
    const d = page.getByTestId("donate").first();
    await expect(d.getByRole("link", { name: /Invitar un cafecito/ })).toHaveAttribute("href", "https://cafecito.app/forja-e2e");
    await expect(page.locator('a[href*="evil.example"]')).toHaveCount(0);
  });
});
