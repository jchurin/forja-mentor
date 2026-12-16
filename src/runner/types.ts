export type TestStatus = "ok" | "wrong" | "error" | "timeout" | "compile_error" | "unavailable";

export interface TestResult {
  name: string;
  hidden: boolean;
  passed: boolean;
  status: TestStatus;
  /** Solo para tests visibles: nunca se exponen datos de tests ocultos */
  input?: string;
  expected?: string;
  actual?: string;
  stdout?: string;
  error?: string;
  timeMs?: number;
}

export interface RunResult {
  passed: number;
  total: number;
  results: TestResult[];
  compileError?: string;
  /** El entorno de ejecución de este lenguaje no está disponible (p.ej. Docker apagado) */
  unavailable?: string;
}

export const MAX_CODE_BYTES = 64 * 1024;
