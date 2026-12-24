import type { NextConfig } from "next";
import { resolveAppUrl } from "./src/lib/app-url.mjs";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { serverActions: { bodySizeLimit: "256kb" } },
  serverExternalPackages: ["@libsql/client", "libsql", "quickjs-emscripten", "sql.js", "sucrase", "yaml", "node-html-parser", "@aws-sdk/client-s3", "pyodide"],
  // El sandbox de JS/TS/SQL corre en un proceso Node aparte que carga estos archivos por ruta:
  // hay que incluirlos explícitamente en el bundle de las funciones serverless.
  outputFileTracingIncludes: {
    "/api/exercises/**": [
      "./runner/*.mjs",
      "./node_modules/quickjs-emscripten/**/*",
      "./node_modules/quickjs-emscripten-core/**/*",
      "./node_modules/@jitl/quickjs-ffi-types/**/*",
      "./node_modules/@jitl/quickjs-wasmfile-release-sync/**/*",
      "./node_modules/@jitl/quickjs-wasmfile-release-asyncify/**/*",
      "./node_modules/@jitl/quickjs-wasmfile-debug-sync/**/*",
      "./node_modules/@jitl/quickjs-wasmfile-debug-asyncify/**/*",
      "./node_modules/sql.js/dist/sql-wasm.js",
      "./node_modules/sql.js/dist/sql-wasm.wasm",
      "./node_modules/sql.js/package.json",
    ],
  },
  // Digital Asset Links para la app de Android (Trusted Web Activity).
  async rewrites() {
    return [{ source: "/.well-known/assetlinks.json", destination: "/api/assetlinks" }];
  },
  // Los headers de seguridad dinámicos (CSP con nonce) se aplican en src/proxy.ts
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
          { key: "Origin-Agent-Cluster", value: "?1" },
          ...(resolveAppUrl().startsWith("https://")
            ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
