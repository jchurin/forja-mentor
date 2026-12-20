import { test, expect } from "@playwright/test";
import { login } from "./helpers";

// Con sesión iniciada, la navegación del panel acompaña a las páginas de contenido.
const contentPages = ["/aprender", "/aprender/python", "/aprender/javascript/javascript-scope-y-closures", "/roadmap", "/mentor", "/"];

test.describe("Navegación persistente con sesión iniciada", () => {
  test("sidebar en desktop y barra inferior en mobile en todas las páginas", async ({ page }, info) => {
    await login(page);
    const mobile = (page.viewportSize()?.width ?? 1280) < 1024;
    for (const path of contentPages) {
      await page.goto(path);
      const nav = page.getByRole("navigation", { name: "Panel" }).filter({ visible: true });
      await expect(nav, `${path} en ${info.project.name}`).toHaveCount(1);
      await expect(nav.getByRole("link", { name: "Inicio" })).toBeVisible();
      if (mobile) {
        // La barra queda fija al pie mientras se lee.
        await page.mouse.wheel(0, 4000);
        const box = await nav.boundingBox();
        expect(box!.y + box!.height).toBeGreaterThanOrEqual(page.viewportSize()!.height - 2);
      }
    }
    await page.goto("/aprender/javascript/javascript-scope-y-closures");
    await page.getByRole("navigation", { name: "Panel" }).filter({ visible: true }).getByRole("link", { name: "Plan" }).click();
    await expect(page).toHaveURL(/\/app\/plan/);
  });

  test("en mobile, Repaso, Roadmap y Mentor están en el menú del encabezado", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 1280) >= 1024, "solo mobile y tablet");
    await login(page);
    await page.goto("/aprender");
    await page.getByRole("button", { name: "Abrir menú" }).click();
    const menu = page.getByRole("navigation", { name: "Más secciones" });
    for (const name of ["Repaso", "Roadmap", "Mentor", "Perfil y cuenta"]) await expect(menu.getByRole("link", { name })).toBeVisible();
    await menu.getByRole("link", { name: "Repaso" }).click();
    await expect(page).toHaveURL(/\/app\/repaso/);
  });
});
