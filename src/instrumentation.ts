export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { ensureDb } = await import("./db");
    await ensureDb();
    // Reembolsos de Google Play: se revisan cada 6 horas (Voided Purchases API).
    const { syncVoidedPurchases, playBillingEnabled } = await import("./server/google-play");
    if (playBillingEnabled()) {
      const run = () => syncVoidedPurchases().then((n) => n && console.info(`[forja] ${n} compras de Play devueltas`)).catch((e) => console.error("[forja] reembolsos de Play", e));
      setTimeout(run, 90_000).unref();
      setInterval(run, 6 * 3_600_000).unref();
    }
  }
}
