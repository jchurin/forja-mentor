import type { Lesson, Track } from "../types";
import modelo from "./aws/modelo";
import parteA from "./aws/parte-a";
import parteB from "./aws/parte-b";
import parteC from "./aws/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./aws/. */
const order = [
  // Primeros pasos
  "aws-que-es-la-nube",
  "aws-que-es-aws-y-como-se-paga",
  "aws-regiones-y-zonas-de-disponibilidad",
  "aws-tu-cuenta-segura-desde-el-dia-uno",
  // Quién puede hacer qué: IAM
  "aws-iam-usuarios-grupos-y-politicas",
  "aws-iam-leer-una-politica",
  "aws-iam-roles-permisos-prestados",
  "aws-iam-minimo-privilegio",
  // Guardar archivos: S3
  "aws-s3-buckets-y-objetos",
  "aws-s3-privado-por-defecto",
  "aws-s3-clases-y-ciclo-de-vida",
  // Servidores y redes
  "aws-ec2-tu-primer-servidor",
  "aws-security-groups-el-firewall",
  "aws-vpc-tu-red-privada",
  "aws-subredes-publicas-y-privadas",
  "aws-balanceador-y-auto-scaling",
  // Bases de datos
  "aws-rds-bases-relacionales-gestionadas",
  "aws-dynamodb-y-cuando-elegirla",
  // Serverless y contenedores
  "aws-lambda-codigo-sin-servidores",
  "aws-api-gateway-tu-primera-api",
  "aws-colas-y-eventos",
  "aws-contenedores-ecs-y-fargate",
  // En producción
  "aws-observabilidad-cloudwatch-y-cloudtrail",
  "aws-secretos-y-cifrado",
  "aws-infraestructura-como-codigo",
  "aws-costos-sin-sorpresas",
  "aws-arquitectura-de-una-app-completa",
];

const bySlug = new Map<string, Lesson>([...modelo, ...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "aws",
  title: "AWS desde cero",
  description:
    "Aprende AWS sin experiencia previa: qué es la nube, cómo se organiza AWS y cómo construir una app segura y escalable, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "☁️",
  skillIds: ["aws"],
  fastTrack: {
    fromSlug: "aws-iam-minimo-privilegio",
    note: "Si ya usaste la consola de AWS y entiendes regiones, cuentas y usuarios de IAM, puedes empezar directamente por permisos de mínimo privilegio.",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
