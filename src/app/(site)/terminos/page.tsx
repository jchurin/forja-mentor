export const metadata = { title: "Términos de uso", alternates: { canonical: "/terminos" } };

export default function Terminos() {
  return (
    <div className="prose-forja mx-auto px-4 py-12 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold">Términos de uso</h1>
      <p>Forja es una plataforma educativa gratuita. El contenido se ofrece tal cual, con fines formativos.</p>
      <h2>Uso aceptable</h2>
      <ul>
        <li>No intentes acceder a cuentas ajenas ni afectar la disponibilidad del servicio.</li>
        <li>Las evaluaciones son personales: compartir respuestas desvirtúa tu propia medición.</li>
      </ul>
      <h2>Cuenta</h2>
      <p>Eres responsable del acceso a tu email y a tu cuenta de Google, que son tus llaves de entrada.</p>
    </div>
  );
}
