import "server-only";
import { createCipheriv, randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { gzipSync } from "node:zlib";

/** Formato: "FORJA1" | iv (12 bytes) | datos cifrados con AES-256-GCM | tag (16 bytes). Ver scripts/restore-backup.mjs. */
export const MAGIC = Buffer.from("FORJA1");

export function offsiteConfig() {
  const endpoint = process.env.BACKUP_S3_ENDPOINT;
  const bucket = process.env.BACKUP_S3_BUCKET;
  const accessKeyId = process.env.BACKUP_S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.BACKUP_S3_SECRET_ACCESS_KEY;
  const keyB64 = process.env.BACKUP_KEY;
  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey || !keyB64) return null;
  const key = Buffer.from(keyB64, "base64");
  if (key.length !== 32) {
    console.error("[forja] BACKUP_KEY debe ser 32 bytes en base64: no se suben copias");
    return null;
  }
  return { endpoint, bucket, accessKeyId, secretAccessKey, key, region: process.env.BACKUP_S3_REGION || "auto", keep: Number(process.env.BACKUP_OFFSITE_KEEP ?? 14) };
}

export function encrypt(plain: Buffer, key: Buffer) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key, iv);
  const body = Buffer.concat([c.update(plain), c.final()]);
  return Buffer.concat([MAGIC, iv, body, c.getAuthTag()]);
}

/** Sube la copia (comprimida y cifrada) al bucket y borra las que pasan del límite. */
export async function uploadOffsite(file: string) {
  const cfg = offsiteConfig();
  if (!cfg) return false;
  const { S3Client, PutObjectCommand, ListObjectsV2Command, DeleteObjectsCommand } = await import("@aws-sdk/client-s3");
  const s3 = new S3Client({
    endpoint: cfg.endpoint,
    region: cfg.region,
    forcePathStyle: process.env.BACKUP_S3_PATH_STYLE === "1",
    credentials: { accessKeyId: cfg.accessKeyId, secretAccessKey: cfg.secretAccessKey },
  });
  const data = encrypt(gzipSync(await readFile(file)), cfg.key);
  const name = `backups/${basename(file)}.gz.enc`;
  await s3.send(new PutObjectCommand({ Bucket: cfg.bucket, Key: name, Body: data, ContentType: "application/octet-stream" }));
  const listed = await s3.send(new ListObjectsV2Command({ Bucket: cfg.bucket, Prefix: "backups/" }));
  const keys = (listed.Contents ?? []).map((o) => o.Key!).filter((k) => /^backups\/forja-\d{4}-\d{2}-\d{2}\.db\.gz\.enc$/.test(k)).sort();
  const old = keys.slice(0, Math.max(0, keys.length - cfg.keep));
  if (old.length) await s3.send(new DeleteObjectsCommand({ Bucket: cfg.bucket, Delete: { Objects: old.map((Key) => ({ Key })) } }));
  console.info(`[forja] copia fuera del volumen: ${name} (${Math.round(data.length / 1024)} KB)`);
  return true;
}
