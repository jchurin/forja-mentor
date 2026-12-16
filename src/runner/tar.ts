/** Escritor mínimo de archivos tar (ustar) en memoria, para enviar código al contenedor por stdin. */
export function makeTar(files: { name: string; content: string | Buffer; mode?: number }[]): Buffer {
  const blocks: Buffer[] = [];
  for (const f of files) {
    const data = Buffer.isBuffer(f.content) ? f.content : Buffer.from(f.content, "utf8");
    if (!/^[A-Za-z0-9._/-]{1,99}$/.test(f.name) || f.name.includes("..")) throw new Error("Nombre de archivo inválido");
    const h = Buffer.alloc(512, 0);
    h.write(f.name, 0, 100, "utf8");
    h.write(((f.mode ?? 0o644).toString(8).padStart(7, "0")) + "\0", 100, 8, "ascii");
    h.write("0000000\0", 108, 8, "ascii"); // uid
    h.write("0000000\0", 116, 8, "ascii"); // gid
    h.write(data.length.toString(8).padStart(11, "0") + "\0", 124, 12, "ascii");
    h.write(Math.floor(Date.now() / 1000).toString(8).padStart(11, "0") + "\0", 136, 12, "ascii");
    h.write("        ", 148, 8, "ascii"); // checksum placeholder
    h.write("0", 156, 1, "ascii"); // archivo regular
    h.write("ustar\0", 257, 6, "ascii");
    h.write("00", 263, 2, "ascii");
    let sum = 0;
    for (const b of h) sum += b;
    h.write(sum.toString(8).padStart(6, "0") + "\0 ", 148, 8, "ascii");
    blocks.push(h, data);
    const pad = (512 - (data.length % 512)) % 512;
    if (pad) blocks.push(Buffer.alloc(pad, 0));
  }
  blocks.push(Buffer.alloc(1024, 0));
  return Buffer.concat(blocks);
}
