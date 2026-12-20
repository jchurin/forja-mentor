import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { expectNoHorizontalOverflow, login } from "./helpers";

const publicPages = ["/", "/aprender", "/aprender/react", "/aprender/javascript/javascript-scope-y-closures", "/aprender/llm-apps", "/aprender/aws/aws-regiones-y-zonas-de-disponibilidad", "/roadmap", "/mentor", "/login", "/registro", "/recuperar"];
const privatePages = ["/app", "/app/plan", "/app/evaluaciones", "/app/reportes", "/app/perfil"];

async function axe(page: import("@playwright/test").Page) {
  // Espera a que termine la animación de entrada del hero antes de medir contraste.
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running"));
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`)).toEqual([]);
}

test.describe("Accesibilidad (WCAG 2.2 AA) y responsive", () => {
  for (const p of publicPages) {
    test(`público ${p}`, async ({ page }) => {
      await page.goto(p);
      await expectNoHorizontalOverflow(page);
      await axe(page);
    });
  }

  test("privado: panel, plan, evaluaciones, reportes y perfil", async ({ page }) => {
    await login(page);
    for (const p of privatePages) {
      await page.goto(p);
      await expectNoHorizontalOverflow(page);
      await axe(page);
    }
  });

  test("modo oscuro también cumple contraste", async ({ page, context }) => {
    await context.addCookies([{ name: "theme", value: "dark", url: "http://localhost:3100" }]);
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await axe(page);
  });

  test("navegación: menú móvil o barra lateral según el tamaño", async ({ page, isMobile }) => {
    await page.goto("/");
    const vw = page.viewportSize()!.width;
    if (vw < 768) {
      await page.getByRole("button", { name: "Abrir menú" }).click();
      await page.getByRole("navigation", { name: "Menú principal" }).getByRole("link", { name: "Roadmap" }).click();
      await expect(page).toHaveURL(/\/roadmap/);
    } else {
      await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Roadmap" }).click();
      await expect(page).toHaveURL(/\/roadmap/);
    }
    await login(page);
    const panelNavs = page.getByRole("navigation", { name: "Panel" });
    if (vw < 1024) {
      // barra inferior en móvil/tablet
      await panelNavs.last().getByRole("link", { name: "Reportes" }).click();
    } else {
      await panelNavs.first().getByRole("link", { name: "Reportes" }).click();
    }
    await expect(page).toHaveURL(/\/app\/reportes/);
    expect(typeof isMobile).toBe("boolean");
  });

  test("saltar al contenido funciona con teclado", async ({ page, isMobile }) => {
    test.skip(isMobile, "sin teclado físico en móvil");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Saltar al contenido" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#contenido/);
  });

  test("el cambio de tema persiste", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: /Tema del sistema/ });
    await toggle.click();
    await expect(page.locator("html")).toHaveClass(/light/);
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/light/);
  });
});

test.describe("Responsive: evaluación con código largo", () => {
  test("ni las preguntas ni el repaso desbordan la pantalla", async ({ page }) => {
    await login(page);
    await page.goto("/app/evaluaciones?skill=javascript");
    await page.locator('input[name="selfLevel"][value="2"]').check();
    await page.getByRole("button", { name: "Empezar evaluación" }).click();
    await page.waitForURL(/\/app\/evaluaciones\/[A-Za-z0-9_-]+$/);
    await expectNoHorizontalOverflow(page);
    for (const r of await page.locator('input[type="radio"][value="0"]').all()) await r.check();
    await page.getByRole("button", { name: "Enviar respuestas" }).click();
    await page.getByTestId("assessment-result").waitFor();
    await expectNoHorizontalOverflow(page);
    // Cada título del repaso queda dentro de su tarjeta.
    const escapes = await page.locator("ol > li").evaluateAll((items) =>
      items.filter((li) => {
        const box = li.getBoundingClientRect();
        return [...li.querySelectorAll("*")].some((el) => el.getBoundingClientRect().right > box.right + 1);
      }).length,
    );
    expect(escapes).toBe(0);
  });
});
