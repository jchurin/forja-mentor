import type { IoLanguage } from "@/content/exercise-types";

export interface LangSpec {
  label: string;
  file: string;
  /** Comando de compilación (fijo, nunca contiene datos del usuario) */
  compile?: string;
  run: string;
  /** Imagen Docker construida desde runner/images/<lang>/Dockerfile */
  image: string;
  /** Tiempo por test (s). Lenguajes con JVM/arranque lento tienen más margen. */
  perTestSeconds: number;
}

const img = (l: string) => process.env[`RUNNER_IMAGE_${l.toUpperCase()}`] || process.env.RUNNER_IMAGE_ALL || `forja-runner-${l}:1`;

/** JavaScript y TypeScript corren en QuickJS (WASM) y no necesitan Docker. */
export const dockerLanguages: Partial<Record<IoLanguage, LangSpec>> = {
  python: { label: "Python 3.13", file: "main.py", run: "python3 -I -B main.py", image: img("python"), perTestSeconds: 4 },
  java: { label: "Java 21", file: "Main.java", compile: "javac -d out Main.java", run: "java -Xss64m -Xmx256m -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -cp out Main", image: img("java"), perTestSeconds: 5 },
  csharp: { label: "C# (.NET 8)", file: "Program.cs", compile: "sh /opt/forja/csc.sh", run: "dotnet App.dll", image: img("csharp"), perTestSeconds: 5 },
  cpp: { label: "C++20 (g++)", file: "main.cpp", compile: "g++ -O2 -std=c++20 -o main main.cpp", run: "./main", image: img("cpp"), perTestSeconds: 4 },
  c: { label: "C17 (gcc)", file: "main.c", compile: "gcc -O2 -std=c17 -o main main.c -lm", run: "./main", image: img("c"), perTestSeconds: 4 },
  go: { label: "Go 1.24", file: "main.go", compile: "cp -r /opt/gocache /tmp/.gocache 2>/dev/null; go build -o main main.go", run: "./main", image: img("go"), perTestSeconds: 4 },
  rust: { label: "Rust (stable)", file: "main.rs", compile: "rustc -O --edition 2021 -o main main.rs", run: "./main", image: img("rust"), perTestSeconds: 4 },
  php: { label: "PHP 8.4", file: "main.php", run: "php main.php", image: img("php"), perTestSeconds: 4 },
  ruby: { label: "Ruby 3.4", file: "main.rb", run: "ruby main.rb", image: img("ruby"), perTestSeconds: 4 },
  kotlin: { label: "Kotlin 2", file: "main.kt", compile: "kotlinc main.kt -include-runtime -d main.jar 2>&1 | grep -v '^warning' >&2; test -f main.jar", run: "java -Xss64m -Xmx256m -XX:+UseSerialGC -jar main.jar", image: img("kotlin"), perTestSeconds: 5 },
  swift: { label: "Swift 6", file: "main.swift", compile: "swiftc -O -o main main.swift", run: "./main", image: img("swift"), perTestSeconds: 4 },
  dart: { label: "Dart 3", file: "main.dart", compile: "dart compile exe -o main main.dart >/dev/null", run: "./main", image: img("dart"), perTestSeconds: 4 },
  bash: { label: "Bash 5", file: "main.sh", run: "bash main.sh", image: img("bash"), perTestSeconds: 4 },
  // Formato libre (-free): sin las columnas fijas de las tarjetas perforadas; la ruta explica el formato fijo.
  cobol: { label: "COBOL (GnuCOBOL 3)", file: "main.cob", compile: "cobc -x -free -o main main.cob", run: "./main", image: img("cobol"), perTestSeconds: 4 },
};

export const languageLabels: Record<string, string> = {
  javascript: "JavaScript (QuickJS)",
  typescript: "TypeScript",
  sql: "SQL (SQLite)",
  yaml: "YAML",
  json: "JSON",
  dockerfile: "Dockerfile",
  hcl: "HCL (Terraform)",
  html: "HTML",
  css: "CSS",
  text: "Texto",
  ...Object.fromEntries(Object.entries(dockerLanguages).map(([k, v]) => [k, v!.label])),
};

/** Script que corre dentro del contenedor. Todo su contenido lo fijamos nosotros. */
export function runScript(spec: LangSpec, count: number) {
  return `set -u
cd /tmp/w
mkdir -p out err code
${spec.compile ? `if ! ( ${spec.compile} ) > compile.log 2>&1; then echo "@@FORJA_COMPILE_ERROR@@"; head -c 8000 compile.log; exit 0; fi` : ""}
i=0
while [ "$i" -lt ${count} ]; do
  timeout -s KILL ${spec.perTestSeconds} sh -c '${spec.run}' < "in/$i" > "out/$i" 2> "err/$i"
  echo "$?" > "code/$i"
  i=$((i+1))
done
i=0
while [ "$i" -lt ${count} ]; do
  echo "@@FORJA_CASE $i $(cat code/$i)@@"
  head -c 65536 "out/$i" | base64
  echo "@@FORJA_ERR@@"
  head -c 4096 "err/$i" | base64
  echo "@@FORJA_END@@"
  i=$((i+1))
done
`;
}

export interface CaseOutput {
  exitCode: number;
  stdout: string;
  stderr: string;
}

export function parseRunOutput(raw: string, count: number): { compileError?: string; cases: CaseOutput[] } {
  const ci = raw.indexOf("@@FORJA_COMPILE_ERROR@@");
  if (ci >= 0) return { compileError: raw.slice(ci + "@@FORJA_COMPILE_ERROR@@".length).trim().slice(0, 8000), cases: [] };
  const cases: CaseOutput[] = [];
  const re = /@@FORJA_CASE (\d+) (\d+)@@\n([\s\S]*?)@@FORJA_ERR@@\n([\s\S]*?)@@FORJA_END@@/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw))) {
    const idx = Number(m[1]);
    if (idx >= count || cases[idx]) continue;
    cases[idx] = {
      exitCode: Number(m[2]),
      stdout: Buffer.from(m[3]!.replace(/\s+/g, ""), "base64").toString("utf8"),
      stderr: Buffer.from(m[4]!.replace(/\s+/g, ""), "base64").toString("utf8"),
    };
  }
  return { cases };
}
