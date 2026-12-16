#!/usr/bin/env bash
# Arranque local de Forja: instala/actualiza dependencias, prepara la base y levanta el servidor.
set -euo pipefail
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Necesitas Node.js 22 o superior (https://nodejs.org o 'nvm install 22')." >&2
  exit 1
fi
npm install --no-audit --no-fund
npm run setup
if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then
  if ! docker image inspect forja-runner-python:1 >/dev/null 2>&1; then
    echo ""
    echo "ℹ Para ejecutar ejercicios de Python, Java, C#, Go, Rust y demás lenguajes compilados,"
    echo "  construye los entornos aislados una vez (en otra terminal):  npm run runner:build"
    echo "  JavaScript, TypeScript, SQL y los ejercicios de configuración funcionan sin eso."
    echo ""
  fi
else
  echo "ℹ Docker no está corriendo: los ejercicios de lenguajes compilados mostrarán 'entorno no disponible'."
fi
echo "→ Abriendo http://localhost:3000"
( sleep 6 && (open http://localhost:3000 2>/dev/null || xdg-open http://localhost:3000 2>/dev/null || true) ) &
npm run dev
