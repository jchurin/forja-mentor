export const metadata = { title: "Seguridad", description: "Cómo protege Forja tu cuenta, tus datos y la ejecución de código.", alternates: { canonical: "/seguridad" } };

export default function Seguridad() {
  return (
    <div className="prose-forja mx-auto px-4 py-12 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold">Seguridad en Forja</h1>
      <p>Resumen de cómo protegemos tu cuenta, tus datos y la plataforma. Si encuentras una vulnerabilidad, escríbenos a <code>security@forja.dev</code>: respondemos en 72 horas y no tomamos acciones contra investigaciones de buena fe.</p>
      <h2>Tu cuenta</h2>
      <ul>
        <li>Contraseñas guardadas con scrypt (función lenta y que consume memoria, resistente a ataques por fuerza bruta), nunca en texto plano. Mismo mensaje y mismo tiempo de respuesta exista o no la cuenta, y límite de intentos por conexión y por email.</li>
        <li>Las sesiones se guardan cifradas con hash; puedes cerrar sesión en todos tus dispositivos.</li>
        <li>Límites de intentos para frenar ataques automatizados.</li>
      </ul>
      <h2>Ejecución de código</h2>
      <ul>
        <li>Tu código corre aislado: JavaScript, TypeScript y SQL en WebAssembly; el resto en contenedores sin red, sin privilegios y con límites de tiempo, memoria y procesos.</li>
        <li>Los tests ocultos y las soluciones nunca se envían al navegador.</li>
      </ul>
      <h2>Tus datos</h2>
      <ul>
        <li>Puedes descargar todos tus datos o eliminar tu cuenta desde tu perfil.</li>
        <li>No usamos cookies de seguimiento ni vendemos datos.</li>
      </ul>
    </div>
  );
}
