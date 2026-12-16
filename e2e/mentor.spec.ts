import { test, expect } from "@playwright/test";
import { login } from "./helpers";

test.describe("Mentor", () => {
  test("el asistente recomienda una ruta ordenada con estimación", async ({ page }) => {
    await page.goto("/mentor");
    await page.getByRole("button", { name: /Nunca programé/ }).click();
    await page.getByRole("button", { name: /Frontend Developer \(React\)/ }).click();
    await page.getByRole("button", { name: "5 h", exact: true }).click();
    const result = page.getByTestId("mentor-result");
    await expect(result).toBeVisible();
    await expect(result).toContainText("semanas");
    const items = result.locator("ol li");
    await expect(items.first()).toContainText("Fundamentos de programación");
    expect(await items.count()).toBeGreaterThan(4);
    await expect(page.getByRole("button", { name: /Nunca programé/ })).toHaveAttribute("aria-pressed", "true");
  });

  test("la ruta del mentor se convierte en plan de carrera", async ({ page }) => {
    await login(page);
    await page.goto("/mentor");
    await page.getByRole("button", { name: /Ya trabajo programando/ }).click();
    await page.getByRole("button", { name: /Backend Developer \(Node\.js\)/ }).click();
    await page.getByRole("button", { name: "10 h", exact: true }).click();
    await page.getByRole("link", { name: "Convertir en mi plan de carrera" }).click();
    await expect(page).toHaveURL(/\/app\/plan\?role=backend-node/);
    await expect(page.getByRole("radio", { name: /Backend Developer \(Node\.js\)/ })).toBeChecked();
    await page.getByRole("button", { name: "Crear plan" }).click();
    await expect(page.getByRole("heading", { name: "Camino a Backend Developer (Node.js)" })).toBeVisible();
  });

  test("el panel muestra recomendaciones del mentor", async ({ page }) => {
    await login(page);
    const recs = page.getByTestId("recommendations");
    await expect(recs).toContainText("Define tu plan de carrera");
    await expect(recs.getByRole("link").first()).toBeVisible();
  });
});
