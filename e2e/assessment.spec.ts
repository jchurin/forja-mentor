import { test, expect, type Page } from "@playwright/test";
import gitQuestions from "../src/content/quizzes/git";
import { login } from "./helpers";

const answerFor = new Map(gitQuestions.map((q) => [q.id, q.answer]));

async function start(page: Page, selfLevel: number) {
  await page.goto("/app/evaluaciones?skill=git");
  await expect(page.getByLabel("Tecnología o habilidad")).toHaveValue("git");
  await page.locator(`input[name="selfLevel"][value="${selfLevel}"]`).check();
  await page.getByRole("button", { name: "Empezar evaluación" }).click();
  await page.waitForURL(/\/app\/evaluaciones\/[A-Za-z0-9_-]+$/);
}

async function answerAll(page: Page, correct: boolean) {
  const names = await page.$$eval('input[type="radio"][name^="q_"]', (els) => [...new Set(els.map((e) => (e as HTMLInputElement).name))]);
  expect(names.length).toBe(10);
  for (const name of names) {
    const right = answerFor.get(name.slice(2))!;
    const pick = correct ? right : (right + 1) % 4;
    await page.locator(`input[name="${name}"][value="${pick}"]`).check();
  }
  await page.getByRole("button", { name: "Enviar respuestas" }).click();
  await expect(page.getByTestId("assessment-result")).toBeVisible();
}

test.describe("Autoevaluaciones validadas", () => {
  test("todo correcto con autoevaluación baja → subestimada, nivel 5", async ({ page }) => {
    await login(page);
    await start(page, 2);
    await answerAll(page, true);
    const r = page.getByTestId("assessment-result");
    await expect(r).toContainText("100%");
    await expect(r).toContainText("Experto");
    await expect(page.getByText("Subestimada", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Evaluaciones", exact: true }).first().click();
    await expect(page.getByRole("row", { name: /^Git\b/ })).toContainText("100%");
  });

  test("todo incorrecto con autoevaluación alta → sobreestimada y el mentor sugiere repasar", async ({ page }) => {
    await login(page);
    await start(page, 5);
    await answerAll(page, false);
    await expect(page.getByTestId("assessment-result")).toContainText("0%");
    await expect(page.getByText("Sobreestimada", { exact: true })).toBeVisible();
    await expect(page.getByText("✗").first()).toBeVisible();
    await page.goto("/app");
    await expect(page.getByTestId("recommendations")).toContainText("Repasa Git");
  });

  test("no se puede reenviar un intento terminado", async ({ page }) => {
    await login(page);
    await start(page, 3);
    await answerAll(page, true);
    const url = page.url();
    await page.goto(url);
    await expect(page.getByRole("button", { name: "Enviar respuestas" })).toHaveCount(0);
  });

  test("reabrir una evaluación en curso devuelve las mismas preguntas", async ({ page }) => {
    await login(page);
    await start(page, 3);
    const first = page.url();
    const q1 = await page.locator('input[name^="q_"]').first().getAttribute("name");
    await start(page, 4);
    expect(page.url()).toBe(first);
    expect(await page.locator('input[name^="q_"]').first().getAttribute("name")).toBe(q1);
  });

  test("sin elegir nivel, el formulario no avanza", async ({ page }) => {
    await login(page);
    await page.goto("/app/evaluaciones?skill=git");
    await page.getByRole("button", { name: "Empezar evaluación" }).click();
    await expect(page).toHaveURL(/\/app\/evaluaciones\?skill=git/);
  });
});
