/** Valida una zona horaria IANA que manda el navegador. Devuelve null si no sirve. */
export function cleanTimeZone(input: unknown): string | null {
  if (typeof input !== "string" || input.length === 0 || input.length > 64 || !/^[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+){0,2}$/.test(input)) return null;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: input });
    return input;
  } catch {
    return null;
  }
}

/** Fecha YYYY-MM-DD de un instante en la zona dada (UTC si no hay zona). */
export function dayIn(date: Date, timeZone: string | null | undefined): string {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: timeZone ?? "UTC", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}
