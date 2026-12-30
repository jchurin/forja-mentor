/** FNV-1a de 32 bits: un número estable a partir de un texto. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Generador pseudoaleatorio mulberry32. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Orden de 0..n-1 mezclado, siempre igual para la misma clave: el servidor y el navegador
 * muestran el mismo orden (sin errores de hidratación) y la respuesta correcta no queda
 * siempre en el mismo lugar en que se escribió.
 */
export function stableOrder(n: number, key: string): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  const next = rng(hash(key));
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
}
