import { test, expect } from "@playwright/test";
import { login } from "./helpers";

test.describe("Planes de carrera", () => {
  test("crear, marcar metas, activar otro y eliminar", async ({ page }) => {
    await login(page);
    await page.goto("/app/plan");
    await expect(page.getByRole("heading", { name: "Crea tu primer plan" })).toBeVisible();

    // validación: sin rol, el navegador exige selección
    await page.getByRole("radio", { name: /Frontend Developer \(React\)/ }).check();
    await page.getByLabel(/Nombre del plan/).fill("Mi primer trabajo");
    const future = new Date(Date.now() + 180 * 86400000).toISOString().slice(0, 10);
    await page.getByLabel(/Fecha objetivo/).fill(future);
    await page.getByRole("button", { name: "Crear plan" }).click();

    const plan = page.getByRole("article").filter({ hasText: "Mi primer trabajo" });
    await expect(plan).toBeVisible();
    await expect(plan.getByText("Activo")).toBeVisible();
    await expect(plan.getByText(/^0 de 9 metas cumplidas$/)).toBeVisible();

    await plan.getByRole("button", { name: /Marcar JavaScript como cumplida/ }).click();
    await expect(plan.getByText(/^1 de 9 metas cumplidas$/)).toBeVisible();
    await expect(plan.getByRole("button", { name: /Desmarcar JavaScript/ })).toHaveAttribute("aria-pressed", "true");

    // segundo plan pasa a ser el activo
    await page.getByRole("link", { name: "Nuevo plan" }).click();
    await page.getByRole("radio", { name: /DevOps/ }).check();
    await page.getByRole("button", { name: "Crear plan" }).click();
    const devops = page.getByRole("article").filter({ hasText: "Camino a DevOps" });
    await expect(devops.getByText("Activo")).toBeVisible();
    await expect(plan.getByText("Activo")).toHaveCount(0);

    // reactivar el primero
    await plan.getByRole("button", { name: "Activar" }).click();
    await expect(plan.getByText("Activo")).toBeVisible();

    // el panel refleja el plan activo
    await page.goto("/app");
    await expect(page.getByText("Mi primer trabajo · Frontend Developer (React)")).toBeVisible();

    // eliminar con confirmación
    await page.goto("/app/plan");
    await devops.getByText("Eliminar", { exact: true }).click();
    await devops.getByRole("button", { name: "Sí, eliminar plan" }).click();
    await expect(page.getByRole("article").filter({ hasText: "Camino a DevOps" })).toHaveCount(0);
  });
});
