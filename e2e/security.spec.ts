import { test, expect } from "@playwright/test";
import { alert, login, PASSWORD, register, signIn } from "./helpers";

test.describe("Seguridad", () => {
  test("headers de seguridad y CSP con nonce", async ({ request }) => {
    const res = await request.get("/");
    const h = res.headers();
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["permissions-policy"]).toContain("camera=()");
    expect(h["cross-origin-opener-policy"]).toBe("same-origin");
    expect(h["x-powered-by"]).toBeUndefined();
    const csp = h["content-security-policy"]!;
    expect(csp).toMatch(/script-src 'self' 'nonce-[A-Za-z0-9+/=]+' 'strict-dynamic'/);
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toContain("unsafe-eval");
  });

  test("el nonce cambia en cada request y todos los scripts lo llevan", async ({ page, request }) => {
    const a = (await request.get("/")).headers()["content-security-policy"];
    const b = (await request.get("/")).headers()["content-security-policy"];
    expect(a).not.toEqual(b);
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && /Content Security Policy/i.test(m.text()) && errors.push(m.text()));
    await page.goto("/mentor");
    await page.getByRole("button", { name: /Nunca programé/ }).click(); // hidrata: JS funciona bajo CSP
    await expect(page.getByText("2. ¿Qué te gustaría construir?")).toBeVisible();
    const withoutNonce = await page.$$eval("script:not([type='application/ld+json'])", (s) => (s as HTMLScriptElement[]).filter((x) => !x.nonce && !x.src).length);
    expect(withoutNonce).toBe(0);
    expect(errors).toEqual([]);
  });

  test("rutas privadas exigen sesión", async ({ page, request }) => {
    for (const p of ["/app", "/app/plan", "/app/evaluaciones", "/app/reportes", "/app/perfil"]) {
      await page.goto(p);
      await page.waitForURL(/\/login/);
      expect(page.url()).toContain(`/login?next=${encodeURIComponent(p)}`);
    }
    const api = await request.get("/api/me/export");
    expect(api.status()).toBe(401);
  });

  test("cookie de sesión falsa no da acceso", async ({ context, page }) => {
    await context.addCookies([{ name: "forja_session", value: "x".repeat(43), url: "http://localhost:3100" }]);
    await page.goto("/app");
    await expect(page).toHaveURL(/\/login/);
  });

  test("cookie de sesión es httpOnly y SameSite=Lax", async ({ page, context }) => {
    await login(page);
    const cookie = (await context.cookies()).find((c) => c.name.endsWith("forja_session"));
    expect(cookie?.httpOnly).toBe(true);
    expect(cookie?.sameSite).toBe("Lax");
    expect(await page.evaluate(() => document.cookie)).not.toContain("forja_session");
  });

  test("sin open redirect en el parámetro next", async ({ page }) => {
    const email = await register(page);
    for (const evil of ["//evil.example", "https://evil.example", "/\\evil.example"]) {
      await page.getByRole("button", { name: "Salir" }).click();
      await signIn(page, email, PASSWORD, evil);
      await page.waitForURL("**/app");
      expect(new URL(page.url()).host).toBe("localhost:3100");
    }
  });

  test("rate limit de intentos de login por email", async ({ page }) => {
    const email = await register(page);
    await page.getByRole("button", { name: "Salir" }).click();
    for (let i = 0; i < 10; i++) {
      await signIn(page, email, `clave-incorrecta-${i}`);
      await expect(alert(page)).toContainText("no son correctos");
    }
    // Ni siquiera la contraseña correcta entra mientras dura el bloqueo.
    await signIn(page, email, PASSWORD);
    await expect(alert(page)).toContainText("Demasiados intentos");
  });

  test("el hash de la contraseña nunca llega al navegador", async ({ page }) => {
    await login(page);
    for (const path of ["/app", "/app/perfil"]) {
      await page.goto(path);
      const html = await page.content();
      expect(html).not.toContain("scrypt$");
      expect(html).not.toMatch(/passwordHash|password_hash/);
    }
    const res = await page.request.get("/api/me/export");
    expect(await res.text()).not.toMatch(/scrypt\$|passwordHash|password_hash/);
  });

  test("una evaluación ajena no es accesible (IDOR) y las respuestas no viajan al cliente", async ({ browser }) => {
    const a = await browser.newPage();
    await login(a);
    await a.goto("/app/evaluaciones?skill=git");
    await a.getByLabel("Tecnología o habilidad").selectOption("git");
    await a.locator('input[name="selfLevel"][value="3"]').check();
    await a.getByRole("button", { name: "Empezar evaluación" }).click();
    await a.waitForURL(/\/app\/evaluaciones\/[A-Za-z0-9_-]+$/);
    const html = await a.content();
    expect(html).not.toMatch(/"answer"\s*:/);
    expect(html).not.toContain("explanation");
    const attemptUrl = a.url();

    const b = await browser.newPage();
    await login(b);
    const res = await b.goto(attemptUrl);
    expect(res?.status()).toBe(404);
    await a.close();
    await b.close();
  });

  test("contenido de usuario se escapa (sin XSS almacenado)", async ({ page }) => {
    await login(page);
    await page.goto("/app/perfil");
    const payload = `<img src=x onerror="window.__xss=1">`;
    await page.getByLabel("Nombre").fill(payload);
    await page.getByRole("button", { name: "Guardar cambios" }).click();
    await expect(page.getByText("Cambios guardados")).toBeVisible();
    await page.goto("/app");
    expect(await page.evaluate(() => (window as unknown as { __xss?: number }).__xss)).toBeUndefined();
    await expect(page.locator("img[src='x']")).toHaveCount(0);
  });
});

test.describe("Seguridad: superficie adicional", () => {
  test("headers extra y security.txt", async ({ request }) => {
    const h = (await request.get("/")).headers();
    expect(h["x-permitted-cross-domain-policies"]).toBe("none");
    expect(h["origin-agent-cluster"]).toBe("?1");
    expect(h["content-security-policy"]).toContain("frame-src 'none'");
    const txt = await request.get("/.well-known/security.txt");
    expect(txt.ok()).toBeTruthy();
    expect(await txt.text()).toContain("Contact:");
  });

  test("la exportación de datos requiere sesión y no incluye secretos de sesión", async ({ page }) => {
    await login(page);
    const res = await page.request.get("/api/me/export");
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).not.toMatch(/token|session|ipHash/i);
  });
});
