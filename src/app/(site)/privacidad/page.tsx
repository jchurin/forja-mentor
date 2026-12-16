export const metadata = { title: "Política de privacidad", alternates: { canonical: "/privacidad" } };

export default function Privacidad() {
  return (
    <div className="prose-forja mx-auto px-4 py-12 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold">Política de privacidad</h1>
      <p>Guardamos solo lo necesario para que Forja funcione: tu email, tu nombre e imagen si entras con Google, tu progreso, tus planes de carrera y tus evaluaciones.</p>
      <h2>Cómo usamos tus datos</h2>
      <ul>
        <li>Para identificarte al iniciar sesión.</li>
        <li>Para mostrarte tu progreso, recomendaciones y reportes.</li>
        <li>No vendemos ni compartimos tus datos con terceros con fines publicitarios.</li>
      </ul>
      <h2>Cookies</h2>
      <p>Usamos una cookie de sesión estrictamente necesaria (httpOnly, segura) y una cookie de preferencia de tema. No usamos cookies de seguimiento.</p>
      <h2>Tus derechos</h2>
      <p>Puedes descargar o eliminar tu cuenta y todos tus datos en cualquier momento desde tu perfil.</p>
    </div>
  );
}
