import type { Exercise } from "../exercise-types";

// ── Utilidades defensivas para los chequeos ──
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown): string => (typeof v === "string" ? v : "");
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Une líneas con continuación `\` y devuelve comandos sin comentarios. */
function commands(raw: string): string[] {
  return raw
    .replace(/\r\n?/g, "\n")
    .replace(/[\\`]\s*\n/g, " ")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
}

/** Todos los objetos anidados de un valor JSON. */
function allObjects(v: unknown, out: Obj[] = [], depth = 0): Obj[] {
  if (depth > 40) return out;
  if (Array.isArray(v)) for (const x of v) allObjects(x, out, depth + 1);
  else if (isObj(v)) {
    out.push(v);
    for (const x of Object.values(v)) allObjects(x, out, depth + 1);
  }
  return out;
}

function armResources(data: unknown): Obj[] {
  return isObj(data) ? arr(data.resources).filter(isObj) : [];
}
function findSite(data: unknown): Obj | undefined {
  return armResources(data).find((r) => str(r.type).toLowerCase() === "microsoft.web/sites");
}

/** Texto Bicep sin comentarios de línea. */
function bicep(lines: string[]): string {
  return lines.join("\n");
}

const exercises: Exercise[] = [
  // 1 ─────────────────────────────────────────────────────────────
  {
    id: "azure-cli-storage-seguro",
    skillId: "azure",
    kind: "config",
    language: "text",
    title: "Cuenta de almacenamiento segura con la CLI az",
    difficulty: 1,
    minutes: 12,
    prompt: [
      { type: "p", text: "Tu equipo necesita una cuenta de almacenamiento para guardar facturas en producción. Escribe los comandos `az` (uno por línea; puedes partirlos con `\\` al final de línea) que:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Creen el grupo de recursos `rg-facturas-prod` con `az group create`, indicando `--name` y `--location`.",
          "Creen la cuenta `stfacturasprod01` con `az storage account create` de tipo `--kind StorageV2`, con redundancia por zona o geográfica (`Standard_ZRS`, `Standard_GZRS`, `Standard_GRS` o `Standard_RAGZRS`/`Standard_RAGRS`).",
          "Exijan HTTPS (`--https-only true`) y TLS 1.2 como mínimo (`--min-tls-version TLS1_2`).",
          "Prohíban el acceso público anónimo a blobs (`--allow-blob-public-access false`) y deshabiliten las claves de cuenta (`--allow-shared-key-access false`).",
          "Den a la identidad administrada de la app (`$PRINCIPAL_ID`) el rol `Storage Blob Data Contributor` con `az role assignment create`, con `--scope` limitado a la cuenta de almacenamiento (un id que contenga `/providers/Microsoft.Storage/storageAccounts/`). No uses `Owner` ni `Contributor`.",
        ],
      },
      { type: "code", lang: "bash", code: `az group create --name rg-ejemplo --location eastus2` },
      { type: "callout", tone: "tip", text: "Las líneas que empiezan con `#` se ignoran, así que puedes comentar tus comandos." },
    ],
    hints: [
      "Puedes obtener el id de la cuenta con `$(az storage account show -n stfacturasprod01 -g rg-facturas-prod --query id -o tsv)` o escribirlo completo.",
      "El rol de datos se pasa entre comillas: `--role \"Storage Blob Data Contributor\"`.",
    ],
    starterCode: `# Grupo de recursos
az group create --name rg-facturas-prod --location eastus2

# Cuenta de almacenamiento
az storage account create --name stfacturasprod01 --resource-group rg-facturas-prod --sku Standard_LRS

# Permisos para la app
az role assignment create --assignee "$PRINCIPAL_ID" --role "Contributor" --scope "/subscriptions/$SUB_ID"
`,
    solution: `# Grupo de recursos
az group create --name rg-facturas-prod --location eastus2 --tags entorno=prod equipo=finanzas

# Cuenta de almacenamiento con valores seguros
az storage account create \\
  --name stfacturasprod01 \\
  --resource-group rg-facturas-prod \\
  --location eastus2 \\
  --kind StorageV2 \\
  --sku Standard_ZRS \\
  --https-only true \\
  --min-tls-version TLS1_2 \\
  --allow-blob-public-access false \\
  --allow-shared-key-access false

# Rol de datos mínimo, solo sobre esta cuenta
az role assignment create \\
  --assignee-object-id "$PRINCIPAL_ID" \\
  --assignee-principal-type ServicePrincipal \\
  --role "Storage Blob Data Contributor" \\
  --scope "/subscriptions/$SUB_ID/resourceGroups/rg-facturas-prod/providers/Microsoft.Storage/storageAccounts/stfacturasprod01"
`,
    checks: [
      {
        name: "crea el grupo de recursos con nombre y región",
        test: ({ raw }) => {
          const c = commands(raw).find((l) => /^az\s+group\s+create\b/.test(l));
          if (!c) return "Falta `az group create`.";
          if (!/(--name|-n)(\s+|=)["']?rg-facturas-prod\b/.test(c)) return "El grupo debe llamarse `rg-facturas-prod` (`--name rg-facturas-prod`).";
          return /(--location|-l)(\s+|=)\S+/.test(c) || "Indica la región del grupo con `--location`.";
        },
      },
      {
        name: "la cuenta exige HTTPS y TLS 1.2",
        test: ({ raw }) => {
          const c = commands(raw).find((l) => /^az\s+storage\s+account\s+create\b/.test(l));
          if (!c) return "Falta `az storage account create`.";
          if (!/--https-only(\s+|=)true\b/i.test(c)) return "Agrega `--https-only true` para rechazar tráfico HTTP.";
          return /--min-tls-version(\s+|=)TLS1_[23]\b/.test(c) || "Agrega `--min-tls-version TLS1_2`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "sin acceso público anónimo a blobs",
        test: ({ raw }) => {
          const c = commands(raw).find((l) => /^az\s+storage\s+account\s+create\b/.test(l)) ?? "";
          return /--allow-blob-public-access(\s+|=)false\b/i.test(c) || "Agrega `--allow-blob-public-access false` a la creación de la cuenta.";
        },
      },
      {
        name: "claves de cuenta deshabilitadas",
        test: ({ raw }) => {
          const c = commands(raw).find((l) => /^az\s+storage\s+account\s+create\b/.test(l)) ?? "";
          return /--allow-shared-key-access(\s+|=)false\b/i.test(c) || "Deshabilita las claves de cuenta con `--allow-shared-key-access false`: la app usará Entra ID.";
        },
      },
      {
        name: "StorageV2 con redundancia zonal o geográfica",
        test: ({ raw }) => {
          const c = commands(raw).find((l) => /^az\s+storage\s+account\s+create\b/.test(l)) ?? "";
          if (!/(--name|-n)(\s+|=)["']?stfacturasprod01\b/.test(c)) return "La cuenta debe llamarse `stfacturasprod01`.";
          if (!/--kind(\s+|=)StorageV2\b/.test(c)) return "Usa `--kind StorageV2`.";
          return /--sku(\s+|=)Standard_(ZRS|GZRS|GRS|RAGRS|RAGZRS)\b/.test(c) || "En producción usa redundancia por zona o geográfica, p.ej. `--sku Standard_ZRS`.";
        },
      },
      {
        name: "rol de datos mínimo para la identidad de la app",
        test: ({ raw }) => {
          const cs = commands(raw).filter((l) => /^az\s+role\s+assignment\s+create\b/.test(l));
          if (!cs.length) return "Falta `az role assignment create` para la identidad administrada.";
          if (cs.some((c) => /--role(\s+|=)["']?(Owner|Contributor)["']?(\s|$)/i.test(c))) return "No asignes `Owner` ni `Contributor` a la aplicación.";
          const ok = cs.find((c) => /Storage Blob Data Contributor/.test(c) && /PRINCIPAL_ID/.test(c));
          return ok ? true : "Asigna `Storage Blob Data Contributor` a `$PRINCIPAL_ID`.";
        },
      },
      {
        name: "alcance limitado a la cuenta de almacenamiento",
        test: ({ raw }) => {
          const c = commands(raw).find((l) => /^az\s+role\s+assignment\s+create\b/.test(l) && /Storage Blob Data Contributor/.test(l)) ?? "";
          const m = c.match(/--scope(\s+|=)["']?([^\s"']+)/);
          if (!m) return "Indica `--scope` con el id de la cuenta de almacenamiento.";
          return /\/providers\/Microsoft\.Storage\/storageAccounts\/[A-Za-z0-9$]+/.test(m[2]!) || /\$\(az storage account show/.test(c)
            ? true
            : "El `--scope` debe ser el id de la cuenta (`.../providers/Microsoft.Storage/storageAccounts/stfacturasprod01`), no la suscripción ni el grupo.";
        },
      },
    ],
  },

  // 2 ─────────────────────────────────────────────────────────────
  {
    id: "azure-rol-personalizado-minimo",
    skillId: "azure",
    kind: "config",
    language: "json",
    title: "Rol personalizado de mínimo privilegio",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "El equipo de guardias necesita un rol para **ver y reiniciar** Web Apps y leer sus métricas, sin poder modificarlas ni borrarlas. Escribe la definición JSON del rol personalizado (el formato de `az role definition create --role-definition rol.json`) que cumpla:" },
      {
        type: "list",
        items: [
          "`Name` no vacío, `IsCustom: true` y una `Description` no vacía.",
          "`Actions` incluye exactamente lo necesario: `Microsoft.Web/sites/read`, `Microsoft.Web/sites/restart/action` y `Microsoft.Insights/metrics/read`. Puedes añadir otras acciones de lectura (que terminen en `/read`).",
          "Ninguna acción con comodín `*` salvo las que terminan en `/read` (por ejemplo `Microsoft.Web/sites/*/read`).",
          "Ninguna acción de escritura o borrado sobre los sitios (`Microsoft.Web/sites/write`, `Microsoft.Web/sites/delete`) ni sobre `Microsoft.Authorization` (solo lectura).",
          "Sin `DataActions` (o vacío).",
          "`AssignableScopes` con al menos un alcance y todos de la forma `/subscriptions/<guid>` o `/subscriptions/<guid>/resourceGroups/<nombre>`; nunca `/`.",
        ],
      },
      { type: "callout", tone: "warning", text: "Un rol con `Microsoft.Authorization/*` permite asignarse roles a uno mismo: es la vía clásica de escalada de privilegios." },
    ],
    hints: [
      "Un GUID tiene la forma `00000000-0000-0000-0000-000000000000`.",
      "No necesitas `NotActions` si tu lista de `Actions` ya es mínima.",
    ],
    starterCode: `{
  "Name": "Operador de guardias de Web Apps",
  "IsCustom": true,
  "Description": "",
  "Actions": ["*"],
  "NotActions": [],
  "DataActions": [],
  "NotDataActions": [],
  "AssignableScopes": ["/"]
}
`,
    solution: `{
  "Name": "Operador de guardias de Web Apps",
  "IsCustom": true,
  "Description": "Puede ver y reiniciar Web Apps y leer sus métricas, sin modificarlas ni borrarlas.",
  "Actions": [
    "Microsoft.Web/sites/read",
    "Microsoft.Web/sites/restart/action",
    "Microsoft.Web/sites/*/read",
    "Microsoft.Insights/metrics/read",
    "Microsoft.Resources/subscriptions/resourceGroups/read"
  ],
  "NotActions": [],
  "DataActions": [],
  "NotDataActions": [],
  "AssignableScopes": [
    "/subscriptions/3f2b8c1e-7a4d-4e9b-9c21-5d6e7f8a9b0c"
  ]
}
`,
    checks: [
      {
        name: "sin comodines peligrosos",
        test: ({ data }) => {
          if (!isObj(data)) return "El JSON debe ser un objeto con la definición del rol.";
          const acts = arr(data.Actions).map(str);
          if (!acts.length) return "`Actions` debe ser una lista no vacía.";
          const bad = acts.find((a) => a.includes("*") && !/\/read$/i.test(a));
          return bad === undefined || `La acción \`${bad}\` es demasiado amplia: solo se permiten comodines en acciones que terminen en /read.`;
        },
      },
      {
        name: "incluye las acciones necesarias",
        test: ({ data }) => {
          const acts = isObj(data) ? arr(data.Actions).map((a) => str(a).toLowerCase()) : [];
          const need = ["Microsoft.Web/sites/read", "Microsoft.Web/sites/restart/action", "Microsoft.Insights/metrics/read"];
          const miss = need.filter((n) => !acts.includes(n.toLowerCase()));
          return miss.length === 0 || `Faltan acciones en \`Actions\`: ${miss.join(", ")}.`;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "alcances asignables acotados",
        test: ({ data }) => {
          const scopes = isObj(data) ? arr(data.AssignableScopes).map(str) : [];
          if (!scopes.length) return "`AssignableScopes` necesita al menos un alcance.";
          const re = /^\/subscriptions\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(\/resourceGroups\/[A-Za-z0-9._()-]+)?$/i;
          const bad = scopes.find((s) => !re.test(s));
          return bad === undefined || `El alcance \`${bad}\` no es válido: usa /subscriptions/<guid> o /subscriptions/<guid>/resourceGroups/<nombre>, nunca "/".`;
        },
      },
      {
        name: "nombre, descripción e IsCustom",
        test: ({ data }) => {
          if (!isObj(data)) return "El JSON debe ser un objeto.";
          if (!str(data.Name).trim()) return "Define un `Name` para el rol.";
          if (data.IsCustom !== true) return "`IsCustom` debe ser `true`.";
          return str(data.Description).trim().length > 0 || "Escribe una `Description` que explique para qué sirve el rol.";
        },
      },
      {
        name: "sin escritura en Microsoft.Authorization",
        test: ({ data }) => {
          const acts = isObj(data) ? arr(data.Actions).map(str) : [];
          const bad = acts.find((a) => /^microsoft\.authorization\//i.test(a) && !/\/read$/i.test(a));
          return bad === undefined || `Quita \`${bad}\`: permitiría escalar privilegios.`;
        },
      },
      {
        name: "no puede modificar ni borrar sitios",
        test: ({ data }) => {
          const acts = isObj(data) ? arr(data.Actions).map((a) => str(a).toLowerCase()) : [];
          const bad = acts.find((a) => /^microsoft\.web\/sites\/(write|delete)$/.test(a) || /^microsoft\.web\/sites\/.*\/(write|delete)$/.test(a));
          return bad === undefined || `Quita \`${bad}\`: el rol solo debe ver y reiniciar.`;
        },
      },
      {
        name: "sin permisos del plano de datos",
        test: ({ data }) => {
          if (!isObj(data)) return "El JSON debe ser un objeto.";
          return arr(data.DataActions).length === 0 || "Este rol no necesita `DataActions`; déjalo vacío.";
        },
      },
    ],
  },

  // 3 ─────────────────────────────────────────────────────────────
  {
    id: "azure-arm-app-service-segura",
    skillId: "azure",
    kind: "config",
    language: "json",
    title: "Plantilla ARM de una Web App segura por defecto",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Esta plantilla ARM despliega un plan y una Web App, pero tiene varios problemas de seguridad. Corrígela para que el recurso `Microsoft.Web/sites`:" },
      {
        type: "list",
        items: [
          "Tenga `properties.httpsOnly: true`.",
          "Tenga `properties.siteConfig.minTlsVersion` igual a `\"1.2\"` o `\"1.3\"`.",
          "Tenga `properties.siteConfig.ftpsState: \"Disabled\"`.",
          "Use una identidad administrada: `identity.type` con `SystemAssigned` (o `UserAssigned`).",
          "No contenga secretos en `appSettings`: ningún valor con `AccountKey=`, `SharedAccessKey=` o `Password=`. Usa en su lugar la URL del servicio (la app se autenticará con la identidad).",
        ],
      },
      { type: "p", text: "Además, agrega un recurso `Microsoft.Insights/diagnosticSettings` que apunte a la Web App (con `scope` o `dependsOn` que la referencien), con `properties.workspaceId` no vacío y al menos un elemento en `logs` con `enabled: true`." },
      { type: "callout", tone: "info", text: "Puedes recibir el id del área de trabajo como parámetro: `\"[parameters('logAnalyticsWorkspaceId')]\"`." },
    ],
    hints: [
      "La configuración de diagnóstico es un recurso de extensión: `\"scope\": \"[format('Microsoft.Web/sites/{0}', 'app-pedidos-prod')]\"`.",
      "Con identidad administrada, el SDK solo necesita algo como `STORAGE_ACCOUNT_URL = https://stpedidos.blob.core.windows.net`.",
    ],
    starterCode: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "location": { "type": "string", "defaultValue": "[resourceGroup().location]" }
  },
  "resources": [
    {
      "type": "Microsoft.Web/serverfarms",
      "apiVersion": "2023-12-01",
      "name": "plan-pedidos-prod",
      "location": "[parameters('location')]",
      "sku": { "name": "P1v3" },
      "kind": "linux",
      "properties": { "reserved": true }
    },
    {
      "type": "Microsoft.Web/sites",
      "apiVersion": "2023-12-01",
      "name": "app-pedidos-prod",
      "location": "[parameters('location')]",
      "dependsOn": ["[resourceId('Microsoft.Web/serverfarms', 'plan-pedidos-prod')]"],
      "properties": {
        "serverFarmId": "[resourceId('Microsoft.Web/serverfarms', 'plan-pedidos-prod')]",
        "siteConfig": {
          "linuxFxVersion": "NODE|22-lts",
          "ftpsState": "AllAllowed",
          "appSettings": [
            { "name": "STORAGE_CONNECTION", "value": "DefaultEndpointsProtocol=https;AccountName=stpedidos;AccountKey=bm8tdXNlcy1lc3RvCg==" }
          ]
        }
      }
    }
  ]
}
`,
    solution: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "location": { "type": "string", "defaultValue": "[resourceGroup().location]" },
    "logAnalyticsWorkspaceId": { "type": "string" }
  },
  "resources": [
    {
      "type": "Microsoft.Web/serverfarms",
      "apiVersion": "2023-12-01",
      "name": "plan-pedidos-prod",
      "location": "[parameters('location')]",
      "sku": { "name": "P1v3" },
      "kind": "linux",
      "properties": { "reserved": true }
    },
    {
      "type": "Microsoft.Web/sites",
      "apiVersion": "2023-12-01",
      "name": "app-pedidos-prod",
      "location": "[parameters('location')]",
      "dependsOn": ["[resourceId('Microsoft.Web/serverfarms', 'plan-pedidos-prod')]"],
      "identity": { "type": "SystemAssigned" },
      "properties": {
        "serverFarmId": "[resourceId('Microsoft.Web/serverfarms', 'plan-pedidos-prod')]",
        "httpsOnly": true,
        "siteConfig": {
          "linuxFxVersion": "NODE|22-lts",
          "minTlsVersion": "1.2",
          "ftpsState": "Disabled",
          "http20Enabled": true,
          "appSettings": [
            { "name": "STORAGE_ACCOUNT_URL", "value": "https://stpedidos.blob.core.windows.net" }
          ]
        }
      }
    },
    {
      "type": "Microsoft.Insights/diagnosticSettings",
      "apiVersion": "2021-05-01-preview",
      "name": "diag-app-pedidos-prod",
      "scope": "[format('Microsoft.Web/sites/{0}', 'app-pedidos-prod')]",
      "dependsOn": ["[resourceId('Microsoft.Web/sites', 'app-pedidos-prod')]"],
      "properties": {
        "workspaceId": "[parameters('logAnalyticsWorkspaceId')]",
        "logs": [
          { "category": "AppServiceHTTPLogs", "enabled": true },
          { "category": "AppServiceConsoleLogs", "enabled": true }
        ],
        "metrics": [{ "category": "AllMetrics", "enabled": true }]
      }
    }
  ]
}
`,
    checks: [
      {
        name: "solo HTTPS",
        test: ({ data }) => {
          const site = findSite(data);
          if (!site) return "No encuentro el recurso `Microsoft.Web/sites` en `resources`.";
          return (isObj(site.properties) && site.properties.httpsOnly === true) || "Agrega `\"httpsOnly\": true` en `properties` de la Web App.";
        },
      },
      {
        name: "TLS 1.2 como mínimo",
        test: ({ data }) => {
          const site = findSite(data);
          const sc = isObj(site?.properties) && isObj((site!.properties as Obj).siteConfig) ? ((site!.properties as Obj).siteConfig as Obj) : undefined;
          return ["1.2", "1.3"].includes(str(sc?.minTlsVersion)) || "Define `siteConfig.minTlsVersion` como \"1.2\" o \"1.3\".";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "FTP deshabilitado",
        test: ({ data }) => {
          const site = findSite(data);
          const sc = isObj(site?.properties) && isObj((site!.properties as Obj).siteConfig) ? ((site!.properties as Obj).siteConfig as Obj) : undefined;
          return str(sc?.ftpsState) === "Disabled" || "Pon `siteConfig.ftpsState` en \"Disabled\": despliega con Entra ID, no por FTP.";
        },
      },
      {
        name: "identidad administrada",
        test: ({ data }) => {
          const site = findSite(data);
          const t = isObj(site?.identity) ? str((site!.identity as Obj).type) : "";
          return /(SystemAssigned|UserAssigned)/.test(t) || "Agrega `\"identity\": { \"type\": \"SystemAssigned\" }` a la Web App.";
        },
      },
      {
        name: "sin secretos en appSettings",
        test: ({ data }) => {
          const site = findSite(data);
          if (!site) return "No encuentro la Web App.";
          const texts = allObjects(site).flatMap((o) => Object.values(o).filter((v): v is string => typeof v === "string"));
          const bad = texts.find((t) => /(AccountKey|SharedAccessKey|Password|Pwd)\s*=/i.test(t));
          return bad === undefined || "Quita las cadenas de conexión con claves o contraseñas; usa la URL del servicio y la identidad administrada.";
        },
      },
      {
        name: "configuración de diagnóstico de la Web App",
        test: ({ data }) => {
          const d = armResources(data).find((r) => /diagnosticSettings$/i.test(str(r.type)));
          if (!d) return "Agrega un recurso `Microsoft.Insights/diagnosticSettings`.";
          const ref = JSON.stringify([d.scope ?? "", d.dependsOn ?? "", d.name ?? ""]);
          if (!/Microsoft\.Web\/sites|app-pedidos-prod/i.test(ref)) return "La configuración de diagnóstico debe apuntar a la Web App con `scope` o `dependsOn`.";
          const p = isObj(d.properties) ? d.properties : {};
          if (!str(p.workspaceId).trim()) return "Define `properties.workspaceId` con el área de trabajo de Log Analytics.";
          return arr(p.logs).some((l) => isObj(l) && l.enabled === true) || "Habilita al menos una categoría en `logs` con `\"enabled\": true`.";
        },
      },
      {
        name: "plantilla ARM válida",
        test: ({ data }) => {
          if (!isObj(data)) return "El JSON debe ser un objeto.";
          if (!/deploymentTemplate\.json/.test(str(data.$schema))) return "Conserva el `$schema` de la plantilla de despliegue.";
          return armResources(data).every((r) => str(r.type) && str(r.apiVersion) && str(r.name)) || "Cada recurso necesita `type`, `apiVersion` y `name`.";
        },
      },
    ],
  },

  // 4 ─────────────────────────────────────────────────────────────
  {
    id: "azure-bicep-storage-private-endpoint",
    skillId: "azure",
    kind: "config",
    language: "text",
    title: "Bicep: almacenamiento privado con Private Endpoint y diagnóstico",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "Escribe un archivo Bicep para el almacenamiento de facturas de producción. Debe declarar:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Una cuenta `Microsoft.Storage/storageAccounts@...` con `supportsHttpsTrafficOnly: true`, `minimumTlsVersion: 'TLS1_2'`, `allowBlobPublicAccess: false`, `allowSharedKeyAccess: false` y `publicNetworkAccess: 'Disabled'`.",
          "Un `Microsoft.Network/privateEndpoints@...` cuyo `privateLinkServiceId` sea el `.id` del símbolo de la cuenta y con `groupIds: [ 'blob' ]`, en una subred recibida por parámetro.",
          "Un `Microsoft.Insights/diagnosticSettings@...` con `scope:` (por ejemplo el servicio de blobs de la cuenta) y `workspaceId:` recibido por parámetro.",
          "Sin `listKeys(` ni ninguna referencia a claves de cuenta.",
        ],
      },
      { type: "code", lang: "bicep", code: `param location string = resourceGroup().location
param subnetId string
param workspaceId string

resource st 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  // ...
}` },
      { type: "callout", tone: "tip", text: "Los logs de lectura y escritura de blobs se configuran en el recurso hijo `blobServices` (nombre `default`), no en la cuenta: usa ese símbolo como `scope` de la configuración de diagnóstico." },
    ],
    hints: [
      "Un recurso hijo se declara con `parent: st` y `name: 'default'`.",
      "Las líneas que empiezan con `//` se ignoran en los chequeos.",
    ],
    starterCode: `param location string = resourceGroup().location
param subnetId string
param workspaceId string

resource st 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: 'stfacturasprod01'
  location: location
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
  properties: {
    supportsHttpsTrafficOnly: false
    minimumTlsVersion: 'TLS1_0'
    allowBlobPublicAccess: true
  }
}

output connectionString string = 'DefaultEndpointsProtocol=https;AccountName=\${st.name};AccountKey=\${st.listKeys().keys[0].value}'
`,
    solution: `param location string = resourceGroup().location
param subnetId string
param workspaceId string

resource st 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: 'stfacturasprod01'
  location: location
  sku: { name: 'Standard_ZRS' }
  kind: 'StorageV2'
  properties: {
    supportsHttpsTrafficOnly: true
    minimumTlsVersion: 'TLS1_2'
    allowBlobPublicAccess: false
    allowSharedKeyAccess: false
    publicNetworkAccess: 'Disabled'
    networkAcls: {
      defaultAction: 'Deny'
      bypass: 'AzureServices'
    }
  }
}

resource blobService 'Microsoft.Storage/storageAccounts/blobServices@2023-05-01' = {
  parent: st
  name: 'default'
  properties: {
    isVersioningEnabled: true
    deleteRetentionPolicy: { enabled: true, days: 14 }
  }
}

resource pe 'Microsoft.Network/privateEndpoints@2024-05-01' = {
  name: 'pe-stfacturasprod01-blob'
  location: location
  properties: {
    subnet: { id: subnetId }
    privateLinkServiceConnections: [
      {
        name: 'blob'
        properties: {
          privateLinkServiceId: st.id
          groupIds: [ 'blob' ]
        }
      }
    ]
  }
}

resource diag 'Microsoft.Insights/diagnosticSettings@2021-05-01-preview' = {
  name: 'diag-blob'
  scope: blobService
  properties: {
    workspaceId: workspaceId
    logs: [ { categoryGroup: 'allLogs', enabled: true } ]
    metrics: [ { category: 'Transaction', enabled: true } ]
  }
}

output blobEndpoint string = st.properties.primaryEndpoints.blob
`,
    checks: [
      {
        name: "HTTPS obligatorio y TLS 1.2+",
        test: ({ lines }) => {
          const b = bicep(lines);
          if (!/'Microsoft\.Storage\/storageAccounts@[\w-]+'/.test(b)) return "Declara la cuenta `Microsoft.Storage/storageAccounts@<apiVersion>`.";
          if (!/supportsHttpsTrafficOnly\s*:\s*true\b/.test(b)) return "Pon `supportsHttpsTrafficOnly: true`.";
          return /minimumTlsVersion\s*:\s*'TLS1_[23]'/.test(b) || "Pon `minimumTlsVersion: 'TLS1_2'`.";
        },
      },
      {
        name: "sin acceso público anónimo a blobs",
        test: ({ lines }) => /allowBlobPublicAccess\s*:\s*false\b/.test(bicep(lines)) || "Pon `allowBlobPublicAccess: false`.",
      },
    ],
    hiddenChecks: [
      {
        name: "red pública deshabilitada",
        test: ({ lines }) => {
          const b = bicep(lines);
          if (/publicNetworkAccess\s*:\s*'Enabled'/.test(b)) return "No habilites el acceso de red público.";
          return /publicNetworkAccess\s*:\s*'Disabled'/.test(b) || "Agrega `publicNetworkAccess: 'Disabled'` a la cuenta.";
        },
      },
      {
        name: "claves de cuenta deshabilitadas y sin listKeys",
        test: ({ lines }) => {
          const b = bicep(lines);
          if (/listKeys\s*\(/.test(b) || /AccountKey\s*=/.test(b)) return "Elimina el uso de `listKeys()` y de cadenas con `AccountKey`: usa identidades administradas.";
          return /allowSharedKeyAccess\s*:\s*false\b/.test(b) || "Agrega `allowSharedKeyAccess: false`.";
        },
      },
      {
        name: "Private Endpoint al subrecurso blob",
        test: ({ lines }) => {
          const b = bicep(lines);
          if (!/'Microsoft\.Network\/privateEndpoints@[\w-]+'/.test(b)) return "Declara un recurso `Microsoft.Network/privateEndpoints`.";
          if (!/groupIds\s*:\s*\[\s*'blob'\s*\]/.test(b)) return "El Private Endpoint debe tener `groupIds: [ 'blob' ]`.";
          if (!/privateLinkServiceId\s*:\s*[A-Za-z_]\w*\.id\b/.test(b)) return "Usa `privateLinkServiceId: st.id` (el símbolo de la cuenta).";
          return /subnet\s*:\s*\{\s*id\s*:\s*subnetId\s*\}/.test(b) || "Conecta el Private Endpoint a la subred con `subnet: { id: subnetId }`.";
        },
      },
      {
        name: "configuración de diagnóstico",
        test: ({ lines }) => {
          const b = bicep(lines);
          const i = b.search(/'Microsoft\.Insights\/diagnosticSettings@[\w-]+'/);
          if (i < 0) return "Declara un recurso `Microsoft.Insights/diagnosticSettings`.";
          const block = b.slice(i);
          if (!/scope\s*:\s*[A-Za-z_]\w*/.test(block)) return "Indica `scope:` en la configuración de diagnóstico (p.ej. `scope: blobService`).";
          return /workspaceId\s*:\s*workspaceId\b/.test(block) || "Envía los logs al área de trabajo: `workspaceId: workspaceId`.";
        },
      },
      {
        name: "parámetros declarados",
        test: ({ lines }) => {
          const b = bicep(lines);
          return (/^param\s+subnetId\s+string/m.test(b) && /^param\s+workspaceId\s+string/m.test(b)) || "Declara `param subnetId string` y `param workspaceId string`.";
        },
      },
    ],
  },

  // 5 ─────────────────────────────────────────────────────────────
  {
    id: "azure-policy-storage-https-tls",
    skillId: "azure",
    kind: "config",
    language: "json",
    title: "Azure Policy: denegar almacenamiento sin HTTPS o con TLS antiguo",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "Escribe una definición de Azure Policy (objeto con `properties`) que impida crear o modificar cuentas de almacenamiento inseguras. Requisitos:" },
      {
        type: "list",
        items: [
          "`properties.displayName` no vacío, `policyType: \"Custom\"` y `mode` `\"Indexed\"` o `\"All\"`.",
          "La regla `policyRule.if` debe limitarse al tipo `Microsoft.Storage/storageAccounts` (`{ \"field\": \"type\", \"equals\": ... }`) combinada con `allOf`.",
          "Debe marcar como no conformes las cuentas donde `Microsoft.Storage/storageAccounts/supportsHttpsTrafficOnly` no sea `true` (usa `notEquals: true` o `equals: false`)...",
          "...**o** donde `Microsoft.Storage/storageAccounts/minimumTlsVersion` no esté en `[\"TLS1_2\", \"TLS1_3\"]` (usa `notIn`, o `notEquals: \"TLS1_2\"`). Ambas condiciones dentro de un `anyOf`.",
          "El efecto debe ser parametrizable: `then.effect` igual a `\"[parameters('effect')]\"`, con un parámetro `effect` cuyo `allowedValues` incluya `Audit` y `Deny` y cuyo `defaultValue` sea `Deny`.",
        ],
      },
      { type: "callout", tone: "tip", text: "Parametrizar el efecto te permite asignar la misma definición en modo `Audit` para medir y luego cambiar a `Deny` sin tocar la regla." },
    ],
    hints: [
      "Estructura: `allOf: [ {tipo}, { anyOf: [ {https}, {tls} ] } ]`.",
      "Los parámetros se declaran en `properties.parameters` con `type`, `allowedValues` y `defaultValue`.",
    ],
    starterCode: `{
  "properties": {
    "displayName": "",
    "policyType": "Custom",
    "mode": "All",
    "parameters": {},
    "policyRule": {
      "if": { "field": "type", "equals": "Microsoft.Storage/storageAccounts" },
      "then": { "effect": "audit" }
    }
  }
}
`,
    solution: `{
  "properties": {
    "displayName": "Las cuentas de almacenamiento deben exigir HTTPS y TLS 1.2 o superior",
    "description": "Deniega cuentas que acepten HTTP o versiones de TLS anteriores a 1.2.",
    "policyType": "Custom",
    "mode": "Indexed",
    "metadata": { "category": "Storage", "version": "1.0.0" },
    "parameters": {
      "effect": {
        "type": "String",
        "metadata": { "displayName": "Efecto", "description": "Audit, Deny o Disabled" },
        "allowedValues": ["Audit", "Deny", "Disabled"],
        "defaultValue": "Deny"
      }
    },
    "policyRule": {
      "if": {
        "allOf": [
          { "field": "type", "equals": "Microsoft.Storage/storageAccounts" },
          {
            "anyOf": [
              { "field": "Microsoft.Storage/storageAccounts/supportsHttpsTrafficOnly", "notEquals": true },
              { "field": "Microsoft.Storage/storageAccounts/minimumTlsVersion", "notIn": ["TLS1_2", "TLS1_3"] }
            ]
          }
        ]
      },
      "then": { "effect": "[parameters('effect')]" }
    }
  }
}
`,
    checks: [
      {
        name: "la regla apunta a cuentas de almacenamiento",
        test: ({ data }) => {
          const props = isObj(data) && isObj(data.properties) ? data.properties : undefined;
          const rule = props && isObj(props.policyRule) ? props.policyRule : undefined;
          if (!rule || !isObj(rule.if)) return "Define `properties.policyRule.if`.";
          const ok = allObjects(rule.if).some((o) => str(o.field).toLowerCase() === "type" && str(o.equals).toLowerCase() === "microsoft.storage/storageaccounts");
          return ok || "Limita la regla con `{ \"field\": \"type\", \"equals\": \"Microsoft.Storage/storageAccounts\" }`.";
        },
      },
      {
        name: "evalúa HTTPS obligatorio",
        test: ({ data }) => {
          const rule = isObj(data) && isObj(data.properties) ? (data.properties as Obj).policyRule : undefined;
          const c = allObjects(rule).find((o) => /storageAccounts\/supportsHttpsTrafficOnly$/i.test(str(o.field)));
          if (!c) return "Añade una condición sobre `Microsoft.Storage/storageAccounts/supportsHttpsTrafficOnly`.";
          const ok = (("notEquals" in c) && (c.notEquals === true || c.notEquals === "true")) || (("equals" in c) && (c.equals === false || c.equals === "false"));
          return ok || "La condición debe detectar cuentas sin HTTPS: `\"notEquals\": true`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "evalúa la versión mínima de TLS",
        test: ({ data }) => {
          const rule = isObj(data) && isObj(data.properties) ? (data.properties as Obj).policyRule : undefined;
          const c = allObjects(rule).find((o) => /storageAccounts\/minimumTlsVersion$/i.test(str(o.field)));
          if (!c) return "Añade una condición sobre `Microsoft.Storage/storageAccounts/minimumTlsVersion`.";
          if (Array.isArray(c.notIn)) {
            const vals = c.notIn.map(str);
            return (vals.includes("TLS1_2") && !vals.includes("TLS1_0") && !vals.includes("TLS1_1")) || "La lista `notIn` debe contener solo versiones seguras (TLS1_2, TLS1_3).";
          }
          return str(c.notEquals) === "TLS1_2" || "Usa `\"notIn\": [\"TLS1_2\", \"TLS1_3\"]` para la versión mínima de TLS.";
        },
      },
      {
        name: "HTTPS y TLS combinados con anyOf dentro de allOf",
        test: ({ data }) => {
          const rule = isObj(data) && isObj(data.properties) ? (data.properties as Obj).policyRule : undefined;
          const iff = isObj(rule) && isObj(rule.if) ? rule.if : undefined;
          if (!iff || !Array.isArray(iff.allOf)) return "La raíz de `if` debe ser un `allOf`.";
          const any = allObjects(iff.allOf).find((o) => Array.isArray(o.anyOf));
          if (!any) return "Agrupa las condiciones de HTTPS y TLS en un `anyOf`.";
          const fields = arr(any.anyOf).filter(isObj).map((o) => str(o.field));
          return (fields.some((f) => /supportsHttpsTrafficOnly$/i.test(f)) && fields.some((f) => /minimumTlsVersion$/i.test(f))) || "El `anyOf` debe contener la condición de HTTPS y la de TLS.";
        },
      },
      {
        name: "efecto parametrizado con Deny por defecto",
        test: ({ data }) => {
          const props = isObj(data) && isObj(data.properties) ? data.properties : undefined;
          const rule = props && isObj(props.policyRule) ? props.policyRule : undefined;
          const eff = rule && isObj(rule.then) ? str(rule.then.effect) : "";
          const m = eff.match(/^\[parameters\('([^']+)'\)\]$/);
          if (!m) return "Usa `\"effect\": \"[parameters('effect')]\"` en `then`.";
          const p = props && isObj(props.parameters) && isObj(props.parameters[m[1]!]) ? (props.parameters[m[1]!] as Obj) : undefined;
          if (!p) return `Declara el parámetro \`${m[1]}\` en \`properties.parameters\`.`;
          const allowed = arr(p.allowedValues).map((v) => str(v).toLowerCase());
          if (!allowed.includes("deny") || !allowed.includes("audit")) return "`allowedValues` debe incluir Audit y Deny.";
          return str(p.defaultValue).toLowerCase() === "deny" || "El `defaultValue` del efecto debe ser Deny.";
        },
      },
      {
        name: "metadatos de la definición",
        test: ({ data }) => {
          const props = isObj(data) && isObj(data.properties) ? data.properties : undefined;
          if (!props) return "La definición debe estar dentro de `properties`.";
          if (!str(props.displayName).trim()) return "Escribe un `displayName` descriptivo.";
          if (str(props.policyType) !== "Custom") return "`policyType` debe ser \"Custom\".";
          return ["Indexed", "All"].includes(str(props.mode)) || "`mode` debe ser \"Indexed\" o \"All\".";
        },
      },
    ],
  },
];

export default exercises;
