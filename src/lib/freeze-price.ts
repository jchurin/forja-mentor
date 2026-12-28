/**
 * Precio del protector de racha según la racha actual: casi gratis al empezar,
 * y más caro a medida que la racha vale más. Se cobra el precio del momento de la compra.
 */
export const FREEZE_TIERS = [
  { from: 0, price: 10 },
  { from: 7, price: 25 },
  { from: 30, price: 60 },
  { from: 100, price: 120 },
  { from: 200, price: 200 },
  { from: 365, price: 400 },
] as const;

export function freezePrice(streak: number): number {
  let price: number = FREEZE_TIERS[0].price;
  for (const t of FREEZE_TIERS) if (streak >= t.from) price = t.price;
  return price;
}

/** El próximo escalón, para avisar cuándo sube el precio. */
export function nextFreezeTier(streak: number) {
  return FREEZE_TIERS.find((t) => t.from > streak) ?? null;
}
