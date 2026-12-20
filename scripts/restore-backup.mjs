// Descifra una copia bajada del bucket: BACKUP_KEY=... node scripts/restore-backup.mjs forja-2026-12-20.db.gz.enc forja.db
import { createDecipheriv } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const [, , input, output] = process.argv;
if (!input || !output || !process.env.BACKUP_KEY) {
  console.error("Uso: BACKUP_KEY=<clave en base64> node scripts/restore-backup.mjs <copia.gz.enc> <salida.db>");
  process.exit(1);
}
const key = Buffer.from(process.env.BACKUP_KEY, "base64");
const data = readFileSync(input);
if (data.subarray(0, 6).toString() !== "FORJA1") throw new Error("No es una copia de Forja");
const iv = data.subarray(6, 18);
const tag = data.subarray(data.length - 16);
const d = createDecipheriv("aes-256-gcm", key, iv);
d.setAuthTag(tag);
const plain = Buffer.concat([d.update(data.subarray(18, data.length - 16)), d.final()]);
writeFileSync(output, gunzipSync(plain), { mode: 0o600 });
console.log(`Listo: ${output}`);
