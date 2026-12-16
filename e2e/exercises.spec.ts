import { test, expect, type Page } from "@playwright/test";
import type { Exercise } from "../src/content/exercise-types";
import { login } from "./helpers";

// Los ejercicios se toman del contenido real: la solución de referencia debe ser aceptada.
async function pick(skill: string, kind?: Exercise["kind"]) {
  const m = await import(`../src/content/exercises/${skill}.ts`);
  const list = (m.default?.default ?? m.default) as Exercise[];
  const e = list.find((x) => !kind || x.kind === kind);
  if (!e) throw new Error(`sin ejercicio ${kind ?? ""} para ${skill}`);
  return e;
}
async function trackSlugFor(skill: string) {
  const m = await import(`../src/content/tracks/${skill === "sql" ? "sql-bases-de-datos" : skill === "git" ? "git-colaboracion" : skill}.ts`);
  const t = m.default?.default ?? m.default;
  return t.slug as string;
}

async function setCode(page: Page, code: string) {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  const editor = page.locator(".cm-content");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.evaluate((c) => navigator.clipboard.writeText(c), code);
  await page.keyboard.press("ControlOrMeta+v");
  await expect(page.locator(".cm-content")).toContainText(code.split("\n").find((l) => l.trim().length > 3)!.trim().slice(0, 20));
}

test.describe("Ejercicios de código", () => {
  test("enunciado y tests visibles son públicos; ejecutar requiere cuenta", async ({ page }) => {
    const ex = await pick("javascript");
    const slug = await trackSlugFor("javascript");
    await page.goto(`/aprender/${slug}/practica/${ex.id}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(ex.title);
    await expect(page.getByTestId("code-editor")).toBeVisible();
    await expect(page.getByRole("link", { name: "Entrar para ejecutar" })).toBeVisible();
    const html = await page.content();
    expect(html).not.toContain("hiddenTests");
    expect(html).not.toContain(JSON.stringify(ex.solution).slice(1, 40));
  });

  test("la ruta lista sus ejercicios", async ({ page }) => {
    const slug = await trackSlugFor("python");
    await page.goto(`/aprender/${slug}`);
    await expect(page.getByTestId("exercise-list").getByRole("link").first()).toBeVisible();
  });

  test("JS: ejecutar tests muestra fallos, la solución pasa y al enviar se acepta", async ({ page }) => {
    const ex = await pick("javascript", "function");
    const slug = await trackSlugFor("javascript");
    await login(page);
    await page.goto(`/aprender/${slug}/practica/${ex.id}`);
    await page.getByRole("button", { name: "Ejecutar tests" }).click();
    await expect(page.getByTestId("run-summary")).toContainText(/de \d+ tests correctos/);
    await expect(page.getByTestId("run-results")).toContainText("✗");

    await setCode(page, ex.solution);
    await page.getByRole("button", { name: "Ejecutar tests" }).click();
    const n = ex.kind === "config" ? ex.checks.length : ex.tests.length;
    await expect(page.getByTestId("run-summary")).toHaveText(`${n} de ${n} tests correctos`);

    await page.getByRole("button", { name: "Enviar solución" }).click();
    await expect(page.getByTestId("submit-verdict")).toContainText("¡Solución aceptada!");
    await expect(page.getByTestId("submit-verdict")).toContainText("XP");
    await expect(page.getByText("Resuelto", { exact: true })).toBeVisible();

    await page.goto(`/aprender/${slug}`);
    await expect(page.getByTestId("exercise-list")).toContainText("Resuelto");
    await page.goto("/app/reportes");
    await expect(page.getByRole("figure", { name: "Ejercicios resueltos por tecnología" })).toContainText("JavaScript");
  });

  test("SQL: la consulta correcta es aceptada", async ({ page }) => {
    const ex = await pick("sql", "sql");
    await login(page);
    await page.goto(`/aprender/${await trackSlugFor("sql")}/practica/${ex.id}`);
    await setCode(page, ex.solution);
    await page.getByRole("button", { name: "Enviar solución" }).click();
    await expect(page.getByTestId("submit-verdict")).toContainText("¡Solución aceptada!");
  });

  test("Config: chequeos con mensajes accionables", async ({ page }) => {
    const ex = await pick("docker", "config");
    await login(page);
    await page.goto(`/aprender/${await trackSlugFor("docker")}/practica/${ex.id}`);
    await page.getByRole("button", { name: "Ejecutar tests" }).click();
    await expect(page.getByTestId("run-results")).toContainText("✗");
    await setCode(page, ex.solution);
    await page.getByRole("button", { name: "Enviar solución" }).click();
    await expect(page.getByTestId("submit-verdict")).toContainText("¡Solución aceptada!");
  });

  test("Python en contenedor aislado (si el runner está instalado)", async ({ page }) => {
    const ex = await pick("python", "io");
    await login(page);
    await page.goto(`/aprender/${await trackSlugFor("python")}/practica/${ex.id}`);
    await setCode(page, ex.solution);
    await page.getByRole("button", { name: "Enviar solución" }).click();
    const results = page.getByTestId("run-results");
    await expect(results).toContainText(/Solución aceptada|no está instalado|versión online/, { timeout: 60_000 });
    const text = await results.innerText();
    test.skip(text.includes("no está instalado") || text.includes("versión online"), "Runner de Python no disponible en este entorno");
    await expect(page.getByTestId("submit-verdict")).toContainText("¡Solución aceptada!");
  });

  test("el borrador se conserva al recargar", async ({ page }) => {
    const ex = await pick("javascript", "function");
    await login(page);
    await page.goto(`/aprender/${await trackSlugFor("javascript")}/practica/${ex.id}`);
    await setCode(page, "// mi borrador 12345\n" + ex.starterCode);
    await page.waitForTimeout(700);
    await page.reload();
    await expect(page.locator(".cm-content")).toContainText("mi borrador 12345");
    await page.getByRole("button", { name: "Restablecer código" }).click();
    await page.getByRole("button", { name: "Sí, restablecer" }).click();
    await expect(page.locator(".cm-content")).not.toContainText("mi borrador 12345");
  });
});

test.describe("Seguridad del ejecutor", () => {
  async function api(page: Page, id: string, mode: "run" | "submit", body: unknown, headers: Record<string, string> = {}) {
    return page.evaluate(
      async ({ id, mode, body, headers }) => {
        const r = await fetch(`/api/exercises/${id}/${mode}`, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
        return { status: r.status, json: await r.json().catch(() => null) };
      },
      { id, mode, body, headers },
    );
  }

  test("sin sesión → 401; ejercicio inexistente → 404; código enorme → 400", async ({ page }) => {
    const ex = await pick("javascript", "function");
    await page.goto("/");
    expect((await api(page, ex.id, "run", { code: "1" })).status).toBe(401);
    await login(page);
    expect((await api(page, "no-existe", "run", { code: "1" })).status).toBe(404);
    expect((await api(page, ex.id, "run", { code: "x".repeat(70 * 1024) })).status).toBe(400);
    expect((await api(page, ex.id, "run", "{no es json")).status).toBe(400);
  });

  test("CSRF: Origin ajeno o content-type de formulario → 403", async ({ page, request }) => {
    const ex = await pick("javascript", "function");
    await login(page);
    const cookies = await page.context().cookies();
    const cookie = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const evil = await request.post(`/api/exercises/${ex.id}/run`, { headers: { Origin: "https://evil.example", "Content-Type": "application/json", Cookie: cookie }, data: { code: "1" } });
    expect(evil.status()).toBe(403);
    const form = await request.post(`/api/exercises/${ex.id}/run`, { headers: { Origin: new URL(page.url()).origin, "Content-Type": "text/plain", Cookie: cookie }, data: JSON.stringify({ code: "1" }) });
    expect(form.status()).toBe(403);
  });

  test("el sandbox de JS no expone Node y corta bucles infinitos", async ({ page }) => {
    const ex = await pick("javascript", "function");
    await login(page);
    const probe = `${ex.starterCode}\nconsole.log(typeof require, typeof process, typeof fetch, typeof globalThis.std, typeof globalThis.os);`;
    const r1 = await api(page, ex.id, "run", { code: probe });
    expect(r1.status).toBe(200);
    expect(r1.json.results[0].stdout ?? "").toContain("undefined undefined undefined undefined undefined");
    const r2 = await api(page, ex.id, "run", { code: "while(true){}" });
    expect(r2.json.results[0].status).toBe("timeout");
  });

  test("los tests ocultos no filtran entradas, esperados ni errores", async ({ page }) => {
    const ex = await pick("javascript", "function");
    await login(page);
    const leak = `throw new Error("LEAK:" + JSON.stringify(typeof input === "string" ? input : "x"));`;
    const r = await api(page, ex.id, "submit", { code: leak });
    expect(r.status).toBe(200);
    const hidden = r.json.results.filter((x: { hidden: boolean }) => x.hidden);
    expect(hidden.length).toBeGreaterThanOrEqual(3);
    for (const h of hidden) {
      expect(Object.keys(h).sort()).toEqual(["hidden", "name", "passed", "status", "timeMs"].filter((k) => k in h).sort());
      expect(JSON.stringify(h)).not.toContain("LEAK");
    }
    expect(r.json.accepted).toBe(false);
  });

  test("rate limit de ejecuciones por usuario", async ({ page }) => {
    const ex = await pick("docker", "config");
    await login(page);
    const statuses: number[] = [];
    for (let i = 0; i < 22; i++) statuses.push((await api(page, ex.id, "run", { code: "FROM x" })).status);
    expect(statuses.filter((s) => s === 200).length).toBe(20);
    expect(statuses.at(-1)).toBe(429);
  });
});
