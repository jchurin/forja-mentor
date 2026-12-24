export const metadata = { title: "Términos de uso", alternates: { canonical: "/terminos" } };

export default function Terminos() {
  return (
    <div className="prose-forja mx-auto px-4 py-12 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold">Términos de uso</h1>
      <p>Forja es una plataforma educativa gratuita: todas las lecciones, ejercicios y evaluaciones se pueden usar sin pagar. El contenido se ofrece tal cual, con fines formativos.</p>
      <h2>Uso aceptable</h2>
      <ul>
        <li>No intentes acceder a cuentas ajenas ni afectar la disponibilidad del servicio.</li>
        <li>Las evaluaciones son personales: compartir respuestas desvirtúa tu propia medición.</li>
      </ul>
      <h2>Cuenta</h2>
      <p>Eres responsable de tu contraseña y de tus códigos de recuperación, que son tus llaves de entrada.</p>
      <h2>Gemas, protectores y ligas</h2>
      <ul>
        <li>Las gemas son un bien digital para usar dentro de Forja (por ejemplo, en protectores de racha). No son dinero, no se pueden transferir ni cambiar por dinero, y no tienen valor fuera de la plataforma.</li>
        <li>Se ganan aprendiendo (canje de XP, desafíos, logros y ligas) o se compran con Mercado Pago. Los precios están en pesos argentinos e incluyen impuestos.</li>
        <li>Puedes revocar una compra dentro de los 10 días corridos desde que la hiciste con el <a href="/arrepentimiento">botón de arrepentimiento</a>: te devolvemos el dinero por el mismo medio y descontamos esas gemas.</li>
        <li>Si un pago se devuelve o se desconoce ante el banco, descontamos las gemas de esa compra, aunque el saldo quede negativo.</li>
        <li>Las ligas muestran tu nombre corto (nombre e inicial) a otras personas de tu grupo. Puedes dejar de participar desde tu perfil.</li>
        <li>Podemos ajustar premios y precios a futuro; lo que ya compraste o ganaste se respeta.</li>
      </ul>
    </div>
  );
}
