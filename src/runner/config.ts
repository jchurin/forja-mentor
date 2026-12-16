import YAML from "yaml";
import { parse as parseHtml } from "node-html-parser";
import type { ConfigCheck, ConfigContext, ConfigLanguage } from "@/content/exercise-types";

/**
 * Los ejercicios de configuración NO ejecutan código del usuario: su texto solo se parsea
 * como datos (YAML con límite de alias para evitar "billion laughs", JSON, HTML) y luego
 * corren funciones de chequeo escritas por nosotros.
 */
export function buildContext(language: ConfigLanguage, raw: string): { ctx?: ConfigContext; error?: string } {
  const lines = raw
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#") && !l.startsWith("//"));
  try {
    let data: unknown = null;
    if (language === "yaml") {
      const docs = YAML.parseAllDocuments(raw, { uniqueKeys: true, prettyErrors: true });
      const errs = docs.flatMap((d) => d.errors);
      if (errs.length) return { error: `YAML inválido: ${errs[0]!.message}` };
      const values = docs.map((d) => d.toJS({ maxAliasCount: 50 }));
      data = values.length === 1 ? values[0] : values;
    } else if (language === "json") {
      data = JSON.parse(raw);
    } else if (language === "html") {
      data = parseHtml(raw, { comment: false, lowerCaseTagName: true });
    }
    return { ctx: { raw, data, lines } };
  } catch (e) {
    return { error: `${language.toUpperCase()} inválido: ${(e as Error).message.slice(0, 300)}` };
  }
}

export function runCheck(check: ConfigCheck, ctx: ConfigContext): true | string {
  try {
    const r = check.test(ctx);
    return r === true ? true : typeof r === "string" ? r : "El chequeo no pasó";
  } catch (e) {
    return `El chequeo no pudo evaluarse: ${(e as Error).message.slice(0, 200)}`;
  }
}
