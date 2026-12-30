import { test, expect } from "@playwright/test";
import { login } from "./helpers";

test.describe("Aprender y progreso", () => {
  test("catálogo público → ruta → lección, sin cuenta", async ({ page }) => {
    await page.goto("/aprender");
    await expect(page.getByRole("heading", { name: "Aprender", level: 1 })).toBeVisible();
    await page.getByRole("link", { name: /Diseño de sistemas/ }).first().click();
    await expect(page).toHaveURL(/\/aprender\/diseno-de-sistemas$/);
    await page.getByRole("link", { name: "Empezar la ruta" }).click();
    await expect(page.getByRole("heading", { name: "Ideas clave" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Entra", exact: true })).toBeVisible();
    // navegación siguiente
    await page.getByRole("navigation", { name: "Lecciones" }).getByRole("link").last().click();
    await expect(page.getByText("Lección 2", { exact: true })).toBeVisible();
  });

  test("marcar lección como completada actualiza el progreso y el panel", async ({ page }) => {
    await login(page);
    await page.goto("/aprender/git-colaboracion");
    await expect(page.getByText(/^0 de \d+ lecciones completadas$/)).toBeVisible();
    await page.getByRole("link", { name: "Empezar la ruta" }).click();
    await page.getByRole("button", { name: "Marcar como completada" }).click();
    await expect(page.getByRole("button", { name: "Marcar como pendiente" })).toBeVisible();
    await expect(page.getByText("Completada", { exact: true })).toBeVisible();

    await page.goto("/aprender/git-colaboracion");
    await expect(page.getByText(/^1 de \d+ lecciones completadas$/)).toBeVisible();
    await expect(page.getByRole("link", { name: "Continuar" })).toBeVisible();

    await page.goto("/app");
    await expect(page.getByText("Lecciones completadas").locator("..")).toContainText("1");
    await expect(page.getByText(/\d+ XP/).first()).toBeVisible();

    // deshacer
    await page.goto("/aprender/git-colaboracion");
    await page.getByTestId("lesson-list").locator("a").first().click();
    await page.getByRole("button", { name: "Marcar como pendiente" }).click();
    await expect(page.getByRole("button", { name: "Marcar como completada" })).toBeVisible();
  });

  test("bloques de código se muestran accesibles y con scroll propio", async ({ page }) => {
    await page.goto("/aprender/javascript/javascript-scope-y-closures");
    const pre = page.locator("pre").first();
    await expect(pre).toBeVisible();
    await expect(pre).toHaveAttribute("tabindex", "0");
  });

  test("roadmap público y con estado del usuario", async ({ page }) => {
    await page.goto("/roadmap");
    await expect(page.getByRole("heading", { name: "Etapa 1 · Aprendiz" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Etapa 5 · Staff / Principal" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Medir mi etapa" })).toBeVisible();
    await login(page);
    await page.goto("/roadmap");
    await expect(page.getByText(/habilidades cumplidas/).first()).toBeVisible();
  });
});

test.describe("Lecciones guiadas", () => {
  test("objetivo, palabras nuevas, diagrama y preguntas intercaladas con feedback", async ({ page }) => {
    const hydration: string[] = [];
    page.on("console", (m) => { if (m.type() === "error" && /hydrat/i.test(m.text())) hydration.push(m.text()); });
    await page.goto("/aprender/aws/aws-regiones-y-zonas-de-disponibilidad");
    await expect(page.getByTestId("lesson-objective")).toContainText("Al terminar vas a poder");
    await expect(page.getByText("Palabra nueva").first()).toBeVisible();
    await expect(page.locator("figure figcaption").first()).toBeVisible();
    const check = page.getByTestId("inline-check").first();
    // Las opciones se muestran mezcladas: se elige una incorrecta por su texto, no por su lugar.
    await check.getByRole("button").filter({ hasNotText: /sigue funcionando/ }).first().click();
    await expect(check).toContainText("Casi. Prueba otra opción.");
    await check.getByRole("button", { name: /sigue funcionando/ }).click();
    await expect(check).toContainText("¡Bien!");
    await page.getByText("Ver una respuesta posible").click();
    await expect(page.getByText(/Una buena respuesta/)).toBeVisible();
    expect(hydration).toEqual([]);
  });

  test("la ruta ofrece un camino rápido para quien ya tiene experiencia", async ({ page }) => {
    await page.goto("/aprender/aws");
    const ft = page.getByTestId("fast-track");
    await expect(ft).toContainText("¿Ya tienes experiencia?");
    await ft.getByRole("link").click();
    await expect(page).toHaveURL(/aws-iam-minimo-privilegio/);
  });

  test("una lección de la versión anterior redirige a la que hoy cubre el tema", async ({ page }) => {
    const res = await page.goto("/aprender/javascript/javascript-funciones-scope-y-closures");
    expect(res?.ok()).toBeTruthy();
    await expect(page).toHaveURL(/\/aprender\/javascript\/javascript-scope-y-closures$/);
    await expect(page.getByTestId("lesson-objective")).toBeVisible();
  });

  test("todas las rutas usan el formato guiado y las de IA están en el catálogo", async ({ page }) => {
    await page.goto("/aprender");
    await page.getByRole("button", { name: "Inteligencia artificial" }).click();
    await expect(page.getByRole("link", { name: /LLMs en aplicaciones/ }).first()).toBeVisible();
    for (const t of ["llm-apps", "rag", "ai-agents", "llm-evals"]) {
      await page.goto(`/aprender/${t}`);
      await page.getByRole("link", { name: "Empezar la ruta" }).click();
      await expect(page.getByTestId("lesson-objective")).toBeVisible();
      await expect(page.getByTestId("inline-check").first()).toBeVisible();
    }
  });

  test("plan de carrera AI Software Engineer con las rutas de IA", async ({ page }) => {
    await login(page);
    await page.goto("/app/plan");
    await page.getByLabel(/AI Software Engineer/).check();
    await page.getByRole("button", { name: /Crear (mi )?plan/ }).click();
    await expect(page.getByText("LLMs en aplicaciones").first()).toBeVisible();
    await expect(page.getByText("RAG y búsqueda semántica").first()).toBeVisible();
  });

  test("COBOL: ruta guiada en el catálogo y plan Mainframe", async ({ page }) => {
    await page.goto("/aprender/cobol");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("COBOL");
    await page.getByRole("link", { name: "Empezar la ruta" }).click();
    await expect(page.getByTestId("lesson-objective")).toBeVisible();
    await expect(page.getByTestId("inline-check").first()).toBeVisible();
    await login(page);
    await page.goto("/app/plan");
    await page.getByLabel(/Mainframe \(COBOL\)/).check();
    await page.getByRole("button", { name: /Crear (mi )?plan/ }).click();
    await expect(page.getByText("COBOL").first()).toBeVisible();
  });
});
