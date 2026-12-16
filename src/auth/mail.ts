import "server-only";
import { db, schema } from "@/db";
import { devMailboxEnabled, env } from "@/lib/env";

export async function sendMagicLinkEmail(to: string, url: string) {
  const subject = "Tu enlace para entrar a Forja";
  const text = `Hola,\n\nUsa este enlace para entrar a Forja. Vence en 15 minutos y solo se puede usar una vez:\n\n${url}\n\nSi no lo pediste, ignora este correo.`;

  if (env.SMTP_URL) {
    const nodemailer = await import("nodemailer");
    const transport = nodemailer.createTransport(env.SMTP_URL);
    await transport.sendMail({ from: env.EMAIL_FROM, to, subject, text, html: htmlEmail(url) });
    return;
  }

  if (!devMailboxEnabled) {
    throw new Error("SMTP_URL no configurado: no se pueden enviar magic links en producción.");
  }

  // Desarrollo: bandeja local visible en /dev/mailbox y en consola.
  await db.insert(schema.devMail).values({ to, subject, url, createdAt: new Date() }).run();
  console.info(`\n[forja] Magic link para ${to}:\n${url}\n`);
}

function htmlEmail(url: string) {
  const safe = url.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return `<!doctype html><html lang="es"><body style="font-family:system-ui,sans-serif;background:#f6f7f9;padding:24px">
<table role="presentation" style="max-width:480px;margin:auto;background:#fff;border-radius:12px;padding:32px">
<tr><td><h1 style="font-size:20px;margin:0 0 16px">Entra a Forja</h1>
<p style="color:#374151">Haz clic en el botón para iniciar sesión. El enlace vence en 15 minutos y es de un solo uso.</p>
<p style="margin:24px 0"><a href="${safe}" style="background:#4f46e5;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600">Iniciar sesión</a></p>
<p style="color:#6b7280;font-size:13px">Si no lo pediste, puedes ignorar este correo.</p></td></tr></table></body></html>`;
}
