import { test, expect } from "@playwright/test";
import gitQuestions from "../src/content/quizzes/git";
import { login } from "./helpers";

test("dashboard y reportes muestran gráficos y métricas con datos reales", async ({ page }) => {
  await login(page);
  await page.goto("/app/reportes");
  await expect(page.getByText("Sin evaluaciones todavía").first()).toBeVisible();
  await expect(page.getByRole("img", { name: "Experiencia por semana" })).toBeVisible();

  // generar actividad: una lección y una evaluación
  await page.goto("/aprender/testing");
  await page.getByRole("link", { name: "Empezar la ruta" }).click();
  await page.getByRole("button", { name: "Marcar como completada" }).click();
  await expect(page.getByRole("button", { name: "Marcar como pendiente" })).toBeVisible();

  await page.goto("/app/evaluaciones?skill=git");
  await page.locator('input[name="selfLevel"][value="3"]').check();
  await page.getByRole("button", { name: "Empezar evaluación" }).click();
  await page.waitForURL(/\/app\/evaluaciones\/[A-Za-z0-9_-]+$/);
  const answers = new Map(gitQuestions.map((q) => [q.id, q.answer]));
  const names = await page.$$eval('input[name^="q_"]', (els) => [...new Set(els.map((e) => (e as HTMLInputElement).name))]);
  for (const n of names) await page.locator(`input[name="${n}"][value="${answers.get(n.slice(2))}"]`).check();
  await page.getByRole("button", { name: "Enviar respuestas" }).click();
  await expect(page.getByTestId("assessment-result")).toBeVisible();

  await page.goto("/app/reportes");
  await expect(page.getByLabel("Autoevaluación frente a nivel validado").first()).toBeVisible();
  await expect(page.getByText("Puntaje promedio").locator("..")).toContainText("100%");
  await expect(page.getByRole("figure", { name: "Último puntaje por habilidad" })).toContainText("Git");
  await expect(page.getByRole("figure", { name: "Lecciones completadas por ruta" })).toContainText(/\(1\/\d+\)/);

  // tabla accesible de datos del gráfico
  await page.getByText("Ver datos en tabla").first().click();
  await expect(page.locator("table").first()).toBeVisible();

  // dashboard: radar y XP
  await page.goto("/app");
  await expect(page.getByRole("img", { name: "Nivel actual frente a meta por habilidad" })).toBeVisible();
  const xp = await page.getByText("Experiencia").locator("..").innerText();
  expect(Number(xp.match(/(\d+) XP/)?.[1])).toBeGreaterThan(0);

  // exportar datos
  const res = await page.request.get("/api/me/export");
  expect(res.status()).toBe(200);
  const data = await res.json();
  expect(data.lessons).toHaveLength(1);
  expect(data.assessments[0]).toMatchObject({ skillId: "git", score: 100 });
  expect(JSON.stringify(data)).not.toContain("questionIds");
});
