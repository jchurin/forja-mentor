export const metadata = { title: "Política de privacidad", alternates: { canonical: "/privacidad" } };

export default function Privacidad() {
  return (
    <div className="prose-forja mx-auto px-4 py-12 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold">Política de privacidad</h1>
      <p>Guardamos solo lo necesario para que Forja funcione: tu email, tu nombre e imagen si entras con Google, tu progreso, tus planes de carrera, tus evaluaciones, tu zona horaria (para contar bien tu racha) y las opiniones que dejes sobre las lecciones.</p>
      <h2>Cómo usamos tus datos</h2>
      <ul>
        <li>Para identificarte al iniciar sesión.</li>
        <li>Para mostrarte tu progreso, recomendaciones y reportes.</li>
        <li>No vendemos ni compartimos tus datos con terceros con fines publicitarios.</li>
      </ul>
      <h2>Cookies</h2>
      <p>Usamos una cookie de sesión estrictamente necesaria (httpOnly, segura) y una cookie de preferencia de tema. No usamos cookies de seguimiento.</p>
      <h2>Estadísticas de uso</h2>
      <p>
        Para saber qué lecciones se entienden y dónde se traba la gente, contamos cuántas veces se abre cada lección y
        cuántas se leen hasta el final. Solo guardamos el total por día y por lección: no usamos cookies para esto, no
        guardamos tu IP ni tu usuario, y no hay servicios de terceros. Si tu navegador pide no ser rastreado (DNT o GPC),
        no contamos tus visitas.
      </p>
      <h2>Perfil público</h2>
      <p>Es opcional y lo activas tú desde tu perfil. Muestra tu nombre y tus insignias a quien tenga el enlace; puedes desactivarlo cuando quieras.</p>
      <h2>Copias de seguridad</h2>
      <p>Hacemos copias diarias de la base de datos, cifradas, que se guardan aparte y se borran a las dos semanas.</p>
      <h2>Tus derechos</h2>
      <p>Puedes descargar o eliminar tu cuenta y todos tus datos en cualquier momento desde tu perfil.</p>
    </div>
  );
}
