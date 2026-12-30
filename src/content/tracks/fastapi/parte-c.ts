import type { Lesson } from "../../types";

/** FastAPI (formato guiado): lecciones 17–24. Ver docs/curriculum/fastapi.md */
const lessons: Lesson[] = [
  {
    slug: "fastapi-migraciones-con-alembic",
    title: "Cambiar la base sin romper nada: migraciones con Alembic",
    summary: "Versiona los cambios de tu base de datos con Alembic, revisa lo que genera y aplica migraciones como un paso del despliegue.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 8,
    module: "Guardar datos",
    objective: "crear y aplicar una migración con Alembic, revisar lo que genera y planear un cambio de columna sin cortar el servicio.",
    blocks: [
      {
        type: "p",
        text: "Agregas la columna `tiempo_entrega` a la tabla de restaurantes. En tu compu borras la base y la creas de nuevo. Pero en producción hay miles de restaurantes y pedidos reales: no puedes borrar nada. ¿Cómo llevas el cambio a esa base, y a la de cada compañero, sin perder datos?",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un archivo con los pasos para cambiar la estructura de la base (crear una tabla, agregar una columna) y, si hace falta, para deshacerlo. Se guarda en Git junto al código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los planos numerados de la remodelación de una casa: «obra 1: agregar baño», «obra 2: ampliar cocina». Cualquier constructor que llegue sabe qué obras se hicieron y cuáles faltan. Alembic lleva ese registro de obras para tu base de datos.",
      },
      { type: "h2", text: "El ciclo de una migración" },
      {
        type: "code",
        lang: "bash",
        code: `pip install alembic
alembic init -t async migrations      # una vez: crea la carpeta y la config
# en migrations/env.py: target_metadata = Base.metadata

alembic revision --autogenerate -m "agrega tiempo_entrega"   # genera el archivo
alembic upgrade head                  # aplica lo pendiente
alembic downgrade -1                  # deshace la última (si hace falta)`,
      },
      {
        type: "p",
        text: "`--autogenerate` compara tus clases de SQLAlchemy con la base real y escribe un archivo con funciones `upgrade()` y `downgrade()`. `upgrade head` aplica todas las migraciones pendientes, en orden. Alembic guarda en una tabla propia cuál fue la última aplicada, así sabe qué falta.",
      },
      {
        type: "diagram",
        caption: "Cada cambio del modelo se convierte en una migración revisada que viaja con el código hasta producción.",
        layout: "flow",
        nodes: [
          { label: "Cambias el modelo", sub: "nueva columna en la clase" },
          { label: "autogenerate", sub: "crea el archivo" },
          { label: "Lo revisas", sub: "y lo subes a Git", highlight: true },
          { label: "upgrade head", sub: "en cada entorno" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Revisa siempre el archivo generado. Si renombras una columna, `--autogenerate` suele verlo como «borrar una columna y crear otra», y aplicarlo tal cual borra los datos. Corrígelo a mano con `op.alter_column`.",
      },
      {
        type: "check",
        question: "Renombras `telefono` a `celular` en el modelo y generas la migración. El archivo dice `drop_column(\"telefono\")` y `add_column(\"celular\")`. ¿Qué haces?",
        options: [
          "La aplico tal cual: Alembic detecta los renombres y copia los datos de `telefono` a `celular` antes de borrar.",
          "La corrijo para que renombre la columna; tal como está, borraría todos los teléfonos guardados.",
          "Borro la base de producción y la creo de nuevo con el modelo actualizado.",
        ],
        answer: 1,
        explanation: "Alembic adivina, y en los renombres se equivoca. La migración es código: se revisa en el pull request como cualquier otro archivo.",
      },
      { type: "h2", text: "Migraciones en producción" },
      {
        type: "p",
        text: "Las migraciones se aplican como un **paso del despliegue**, una sola vez, antes de levantar la versión nueva. No dentro del arranque de la app: si tienes cuatro copias corriendo, las cuatro intentarían migrar a la vez.",
      },
      {
        type: "p",
        text: "Hay otro detalle: durante el despliegue conviven la versión vieja y la nueva de tu API. Por eso los cambios grandes se hacen en pasos. Para agregar una columna obligatoria, primero la agregas como opcional, después llenas los datos y, en otra migración, la vuelves obligatoria.",
      },
      {
        type: "try",
        prompt: "Quieres agregar `tiempo_entrega` como columna obligatoria (`NOT NULL`) en una tabla con miles de filas, sin cortar el servicio. ¿Qué migraciones harías?",
        answer: "1) Agregar la columna como opcional (o con un valor por defecto). 2) Desplegar el código que la completa y llenar las filas existentes. 3) Otra migración que la vuelve `NOT NULL`. Si la agregas obligatoria de una, la migración falla con filas sin valor o la versión vieja de la API se rompe al insertar.",
      },
      {
        type: "callout",
        tone: "info",
        text: "`Base.metadata.create_all()` crea las tablas que faltan, pero no modifica las existentes ni guarda historial. Úsalo, como mucho, en tests. En los entornos reales, solo migraciones.",
      },
      {
        type: "check",
        question: "Tu plataforma levanta 3 copias de la API. Pones `alembic upgrade head` dentro del `lifespan`. ¿Qué puede pasar?",
        options: [
          "Nada malo: Alembic aplica cada migración una vez por copia, y cada copia guarda su propio historial en memoria.",
          "Las tres copias intentan migrar a la vez y pueden chocar; mejor un paso único de despliegue antes de levantarlas.",
          "La API arranca más rápido, porque las migraciones se reparten entre las tres copias y cada una aplica una parte.",
        ],
        answer: 1,
        explanation: "Migrar es una tarea única por despliegue. Hacerla en cada arranque multiplica los intentos y los riesgos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la base lista, ya puedes guardar usuarios. En el próximo módulo vas a construir el login: contraseñas guardadas como se debe, tokens y permisos.",
      },
    ],
    keyTakeaways: [
      "Una migración es un cambio de estructura de la base, versionado en Git.",
      "`alembic revision --autogenerate` propone el cambio; tú lo revisas antes de aplicarlo.",
      "Las migraciones corren una vez como paso del despliegue, no en cada arranque.",
      "Los cambios grandes se hacen en pasos para que convivan la versión vieja y la nueva.",
    ],
  },
  {
    slug: "fastapi-contrasenas-y-login",
    title: "Contraseñas y login con OAuth2",
    summary: "Guarda contraseñas con Argon2 usando pwdlib y arma el endpoint de login con OAuth2PasswordRequestForm, conectado a /docs.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Usuarios y permisos",
    objective: "guardar contraseñas con un hash Argon2 y escribir un endpoint `/token` que verifique credenciales sin dar pistas a un atacante.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery necesita cuentas: cada cliente ve solo sus pedidos. Lo primero es guardar contraseñas. Si las guardas tal cual y un día alguien copia tu base de datos, tiene la contraseña de cada usuario, que probablemente es la misma de su correo y su banco.",
      },
      {
        type: "term",
        term: "Hash de contraseña",
        definition: "el resultado de pasar la contraseña por una función que no se puede revertir. Guardas el hash; al iniciar sesión, calculas el hash de lo que escribió el usuario y comparas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una licuadora: de una fruta sale un licuado, pero del licuado no puedes reconstruir la fruta. Lo que sí puedes hacer es licuar otra fruta igual y comparar si el resultado coincide.",
      },
      { type: "h2", text: "Guardar contraseñas con Argon2" },
      {
        type: "p",
        text: "No sirve cualquier hash. Los rápidos, como SHA-256, permiten a un atacante probar miles de millones de contraseñas por segundo. Para contraseñas se usan algoritmos **lentos a propósito**, como **Argon2**. La documentación de FastAPI recomienda la librería `pwdlib` para esto: `pip install \"pwdlib[argon2]\"`.",
      },
      {
        type: "code",
        lang: "python",
        code: `from pwdlib import PasswordHash

password_hash = PasswordHash.recommended()        # Argon2 con buenos ajustes

# al registrarse
usuario.password_hash = password_hash.hash(datos.password)

# al iniciar sesión
es_correcta = password_hash.verify(form.password, usuario.password_hash)`,
      },
      {
        type: "p",
        text: "`hash()` agrega por su cuenta una **sal** aleatoria, así dos usuarios con la misma contraseña tienen hashes distintos. `verify()` hace el cálculo y la comparación por ti. Nunca compares hashes a mano ni inventes tu propio esquema.",
      },
      {
        type: "check",
        question: "Un compañero propone guardar `sha256(password)` porque «igual no se puede revertir». ¿Qué le dices?",
        options: [
          "Está bien: cualquier hash sirve, porque sin la contraseña original nadie puede calcular el mismo resultado.",
          "No alcanza: SHA-256 es tan rápido que, con la base robada, se prueban miles de millones de claves por segundo. Argon2 es lento a propósito.",
          "Mejor guardar la contraseña cifrada con una clave secreta del servidor, así se puede recuperar si el usuario la olvida.",
        ],
        answer: 1,
        explanation: "La lentitud es la defensa: a ti te cuesta milisegundos por login, a un atacante le multiplica el tiempo de cada intento. Y una contraseña que se puede «recuperar» es una contraseña expuesta.",
      },
      { type: "h2", text: "El endpoint de login" },
      {
        type: "term",
        term: "OAuth2",
        definition: "un estándar para pedir y usar permisos de acceso. Su variante más simple: el cliente envía usuario y contraseña a `/token` y recibe una credencial temporal para los siguientes pedidos.",
      },
      {
        type: "code",
        lang: "python",
        code: `from fastapi.security import OAuth2PasswordRequestForm

@app.post("/token")
async def login(form: Annotated[OAuth2PasswordRequestForm, Depends()],
                session: SessionDep):
    usuario = await buscar_por_email(session, form.username)
    if not usuario or not password_hash.verify(form.password, usuario.password_hash):
        raise HTTPException(401, "Email o contraseña incorrectos",
                            headers={"WWW-Authenticate": "Bearer"})
    return {"access_token": crear_token(usuario.id), "token_type": "bearer"}`,
      },
      {
        type: "p",
        text: "`OAuth2PasswordRequestForm` lee un formulario con `username` y `password`, como pide el estándar; el `username` puede ser el email. Si todo está bien, respondes un **token** (lo arma `crear_token`, que verás en la próxima lección). Como sigue el estándar, el botón **Authorize** de `/docs` funciona solo.",
      },
      {
        type: "try",
        prompt: "¿Por qué el mensaje dice «Email o contraseña incorrectos» y no «Ese email no existe» cuando no encuentra al usuario?",
        answer: "Para no dar pistas. Si el mensaje distingue los casos, un atacante puede probar emails y descubrir cuáles tienen cuenta, y después concentrarse en esas. Con un mensaje único, no sabe cuál de los dos datos falló.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El endpoint de login es el blanco favorito de los ataques de fuerza bruta. Limita los intentos por IP y por cuenta (rate limiting) en el proxy o con una librería como slowapi. Lo vas a ver en la lección de seguridad en producción.",
      },
      {
        type: "check",
        question: "Ves en los logs miles de pedidos a `/token` desde la misma IP, cada uno con una contraseña distinta para `ana@example.com`. ¿Qué medida ayuda más?",
        options: [
          "Cambiar el mensaje de error.",
          "Limitar los intentos de login por IP y por cuenta.",
          "Pasar de Argon2 a SHA-256 para responder más rápido.",
        ],
        answer: 1,
        explanation: "Es un ataque de fuerza bruta. Limitar intentos lo frena; acelerar el hash lo ayudaría.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El login devuelve un token, pero ¿qué tiene adentro y cómo sabe tu API, en el pedido siguiente, que no lo inventó alguien? En la próxima lección vas a crear y verificar tokens JWT.",
      },
    ],
    keyTakeaways: [
      "Nunca guardes contraseñas: guarda un hash lento como Argon2, con `pwdlib`.",
      "`hash()` agrega sal aleatoria y `verify()` compara por ti.",
      "`OAuth2PasswordRequestForm` lee el login estándar y conecta el botón Authorize de `/docs`.",
      "Un único mensaje de error y límites de intentos protegen el login.",
    ],
  },
  {
    slug: "fastapi-tokens-jwt",
    title: "Tokens JWT: quién eres en cada pedido",
    summary: "Crea y verifica tokens JWT con PyJWT, arma la dependencia del usuario actual y responde 401 cuando el token falta o venció.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Usuarios y permisos",
    objective: "emitir un JWT de vida corta, verificarlo en una dependencia de usuario actual y explicar qué se puede y qué no se puede guardar en él.",
    blocks: [
      {
        type: "p",
        text: "Ana inició sesión. En el pedido siguiente, `GET /mis-pedidos`, tu API no recuerda nada: cada pedido HTTP llega solo. Pedirle la contraseña cada vez sería absurdo. Necesitas algo que Ana muestre en cada pedido y que pruebe quién es.",
      },
      {
        type: "term",
        term: "JWT",
        definition: "un token de texto con tres partes separadas por puntos: una cabecera con el algoritmo, los datos (como el id del usuario y el vencimiento) y una firma hecha con una clave secreta del servidor. Si alguien cambia los datos, la firma deja de coincidir.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la pulsera de un festival: dice tu tipo de entrada y el día, y tiene un sello que solo la organización sabe hacer. Cualquiera puede leer la pulsera, pero nadie puede fabricar una nueva sin el sello. Ojo: leerla sí puede cualquiera.",
      },
      { type: "h2", text: "Crear y verificar el token" },
      {
        type: "code",
        lang: "python",
        code: `from datetime import UTC, datetime, timedelta
import jwt                                       # pip install pyjwt

def crear_token(usuario_id: int, minutos: int = 15) -> str:
    ahora = datetime.now(UTC)
    datos = {"sub": str(usuario_id), "iat": ahora, "exp": ahora + timedelta(minutes=minutos)}
    return jwt.encode(datos, SECRET, algorithm="HS256")

def leer_token(token: str) -> int:
    try:
        datos = jwt.decode(token, SECRET, algorithms=["HS256"])   # firma y vencimiento
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Token inválido o vencido",
                            headers={"WWW-Authenticate": "Bearer"})
    return int(datos["sub"])`,
      },
      {
        type: "p",
        text: "`sub` (sujeto) es a quién pertenece el token, `iat` cuándo se emitió y `exp` cuándo vence. `jwt.encode` firma esos datos con `SECRET`, que sale de tu configuración. `jwt.decode` revisa la firma y el vencimiento: si algo no cuadra, lanza `InvalidTokenError` y respondes 401.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Pasa siempre `algorithms=[\"HS256\"]` a `jwt.decode`. Si aceptas el algoritmo que dice el propio token, un atacante puede elegir uno que no verifica nada. Y recuerda la pulsera: los datos del JWT se leen sin la clave, así que nunca guardes ahí contraseñas ni datos privados.",
      },
      {
        type: "check",
        question: "Alguien decodifica el token de Ana en una web pública, cambia `sub` de `7` a `1` (el admin) y lo envía. ¿Qué pasa?",
        options: [
          "Entra como admin, porque la API confía en lo que dice `sub` dentro del token.",
          "401: los datos cambiaron, la firma ya no coincide y `jwt.decode` lo rechaza.",
          "Entra como Ana, porque la API ignora `sub` y usa el correo guardado en el token.",
        ],
        answer: 1,
        explanation: "La firma depende de los datos y de la clave secreta. Sin la clave, nadie puede firmar datos nuevos. Leer sí; falsificar no.",
      },
      { type: "h2", text: "La dependencia del usuario actual" },
      {
        type: "code",
        lang: "python",
        code: `from fastapi.security import OAuth2PasswordBearer

oauth2 = OAuth2PasswordBearer(tokenUrl="token")   # lee "Authorization: Bearer ..."

async def usuario_actual(token: Annotated[str, Depends(oauth2)],
                         session: SessionDep) -> Usuario:
    usuario = await session.get(Usuario, leer_token(token))
    if usuario is None or not usuario.activo:
        raise HTTPException(401, "Usuario no válido",
                            headers={"WWW-Authenticate": "Bearer"})
    return usuario

UsuarioActual = Annotated[Usuario, Depends(usuario_actual)]`,
      },
      {
        type: "p",
        text: "`OAuth2PasswordBearer` busca la cabecera `Authorization: Bearer <token>` y, si falta, responde 401 solo. Tu dependencia verifica el token y busca al usuario. Ahora cualquier endpoint que declare `yo: UsuarioActual` exige sesión iniciada.",
      },
      {
        type: "diagram",
        caption: "En cada pedido, el token viaja en la cabecera y la dependencia lo convierte en un usuario o en un 401.",
        layout: "flow",
        nodes: [
          { label: "App", sub: "Authorization: Bearer ..." },
          { label: "OAuth2PasswordBearer", sub: "extrae el token" },
          { label: "leer_token", sub: "firma y vencimiento", highlight: true },
          { label: "usuario_actual", sub: "busca y valida" },
          { label: "Endpoint", sub: "recibe al usuario" },
        ],
      },
      {
        type: "term",
        term: "Refresh token",
        definition: "un segundo token, de vida larga y guardado en el servidor, que solo sirve para pedir un token de acceso nuevo. Si lo roban, se puede revocar.",
      },
      {
        type: "try",
        prompt: "¿Por qué el token de acceso dura 15 minutos y no 30 días? ¿Qué problema trae un JWT de 30 días si se lo roban?",
        answer: "Un JWT es válido hasta que vence: tu API no guarda una lista de tokens, así que no puede «cerrarlo» fácilmente. Si dura 30 días, el ladrón tiene 30 días de acceso. Con 15 minutos el daño es corto, y la app pide uno nuevo con un refresh token, que sí se puede revocar.",
      },
      {
        type: "check",
        question: "Un usuario fue dado de baja hace 5 minutos, pero su token vence en 10. ¿Qué protege tu dependencia `usuario_actual`?",
        options: [
          "Nada: el token sigue siendo válido hasta que vence, así que entra sin problemas.",
          "Busca al usuario en la base en cada pedido y, como ya no está activo, responde 401.",
          "El token se borra solo al dar de baja al usuario, porque está guardado en la base.",
        ],
        answer: 1,
        explanation: "La firma solo prueba que el token es auténtico. Revisar `usuario.activo` en la base cubre las bajas sin esperar a que el token venza.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes **quién** es cada usuario. Falta decidir **qué puede hacer**: un cliente no debería borrar cupones ni ver los pedidos de otro. Eso es autorización, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un JWT lleva datos firmados: se pueden leer, pero no falsificar sin la clave.",
      "Fija siempre `algorithms=[...]` al verificar y usa vencimientos cortos.",
      "`OAuth2PasswordBearer` extrae el token; tu dependencia lo convierte en usuario o en 401.",
      "Nunca guardes datos sensibles en el JWT; para sesiones largas usa refresh tokens revocables.",
    ],
  },
  {
    slug: "fastapi-autorizacion-con-scopes",
    title: "Autorización: permisos con scopes y por recurso",
    summary: "Decide qué puede hacer cada usuario con scopes y Security, responde 403 cuando faltan permisos y evita ver datos ajenos.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Usuarios y permisos",
    objective: "exigir permisos por endpoint con `Security` y scopes, y comprobar que cada recurso pertenezca al usuario que lo pide.",
    blocks: [
      {
        type: "p",
        text: "Ana es clienta; Luis trabaja en soporte y puede ver pedidos de cualquiera; Marta es administradora y crea cupones. Los tres inician sesión igual. Si tu API solo revisa «tiene token válido», Ana podría crear cupones de 100 % de descuento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las tarjetas de un hotel. Todas abren la puerta principal, pero la tuya abre solo tu habitación, la del personal de limpieza abre un piso entero y la del gerente, todo. Estar adentro del hotel (autenticado) no te deja entrar a cualquier cuarto (autorizado).",
      },
      {
        type: "term",
        term: "Scope",
        definition: "un permiso con nombre que viaja dentro del token, como `pedidos:leer` o `cupones:admin`. Cada endpoint declara cuáles exige.",
      },
      { type: "h2", text: "Exigir scopes con Security" },
      {
        type: "code",
        lang: "python",
        code: `from fastapi import Security
from fastapi.security import SecurityScopes

async def autorizado(requeridos: SecurityScopes,
                     token: Annotated[str, Depends(oauth2)]) -> dict:
    datos = leer_datos_token(token)            # firma o vencimiento mal: 401
    faltan = set(requeridos.scopes) - set(datos.get("scopes", []))
    if faltan:
        raise HTTPException(403, "Permisos insuficientes")
    return datos

@app.post("/cupones", status_code=201)
async def crear_cupon(cupon: CuponIn,
                      datos: Annotated[dict, Security(autorizado, scopes=["cupones:admin"])]):
    ...`,
      },
      {
        type: "p",
        text: "`Security` es como `Depends`, pero acepta `scopes`. FastAPI junta en `SecurityScopes` todos los scopes pedidos en la cadena: si un router exige `pedidos:leer` y un endpoint suma `pedidos:editar`, la dependencia recibe los dos. El token lleva los scopes que le diste al usuario en el login, y `leer_datos_token` es como `leer_token` de la lección anterior, pero devuelve todos los datos del token.",
      },
      {
        type: "compare",
        caption: "401 y 403 no son lo mismo",
        columns: ["Significa", "Ejemplo"],
        rows: [
          { label: "401", values: ["no sé quién eres", "sin token, token vencido o firma inválida"] },
          { label: "403", values: ["sé quién eres, pero no puedes", "Ana con token válido intenta crear un cupón"] },
        ],
      },
      {
        type: "check",
        question: "El token de Luis tiene `pedidos:leer`. Llama a un endpoint que exige `pedidos:leer` y `pedidos:editar`. ¿Qué responde la API?",
        options: [
          "200: tiene uno de los dos scopes que pide el endpoint.",
          "403: el token es válido, pero falta `pedidos:editar`.",
          "401: el token no sirve porque le falta un scope.",
        ],
        answer: 1,
        explanation: "Se exigen todos los scopes declarados. El token es auténtico, así que no es 401: es un problema de permisos, 403.",
      },
      { type: "h2", text: "Autorización por recurso" },
      {
        type: "p",
        text: "Los scopes dicen qué **tipo** de acción puedes hacer. No alcanzan para la pregunta más común: ¿este pedido es tuyo? Ana tiene `pedidos:leer`, pero solo para los suyos. Si tu endpoint busca por id sin más, Ana cambia `/pedidos/42` por `/pedidos/43` y ve el pedido de otra persona.",
      },
      {
        type: "term",
        term: "IDOR",
        definition: "la falla de seguridad de entregar un recurso solo porque alguien sabe su id, sin revisar que le pertenezca. Es de las más comunes en APIs.",
      },
      {
        type: "code",
        lang: "python",
        code: `@app.get("/pedidos/{pedido_id}")
async def ver_pedido(pedido_id: int, yo: UsuarioActual, session: SessionDep) -> PedidoOut:
    pedido = await session.get(Pedido, pedido_id)
    if pedido is None or (pedido.cliente_id != yo.id and not yo.es_soporte):
        raise HTTPException(404, "Pedido no encontrado")   # no confirmes que existe
    return pedido`,
      },
      {
        type: "try",
        prompt: "¿Por qué el código de arriba responde 404 y no 403 cuando el pedido es de otra persona?",
        answer: "Con 403, un atacante aprendería que el pedido 43 existe aunque no pueda verlo, y podría recorrer ids para mapear tu base. Con 404 no revela nada. Para tus propios recursos, «no es tuyo» y «no existe» se ven igual desde afuera.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los ids correlativos (1, 2, 3…) invitan a probar el siguiente. Usar UUID ayuda, pero no reemplaza el control: la revisión de dueño tiene que estar en cada endpoint que devuelve o modifica algo de un usuario.",
      },
      {
        type: "check",
        question: "Haces una prueba: inicias sesión como Ana y pides `/pedidos/43`, que es de Pedro. Recibes el pedido completo. ¿Qué falla tienes?",
        options: [
          "Ninguna: Ana tiene `pedidos:leer`, que le permite leer ese pedido.",
          "Un IDOR: falta comprobar que el pedido pertenezca a quien lo pide.",
          "Un problema de CORS: el navegador debería haber bloqueado el pedido.",
        ],
        answer: 1,
        explanation: "El scope permite leer pedidos en general; no dice cuáles. Sin revisar el dueño, cualquier cliente lee los pedidos de todos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una API con datos, usuarios y permisos. ¿Cómo sabes que todo eso sigue funcionando después de cada cambio? En el próximo módulo empiezas con lo que piden los equipos reales: tests.",
      },
    ],
    keyTakeaways: [
      "Autenticar es saber quién eres; autorizar es decidir qué puedes hacer.",
      "`Security(dep, scopes=[...])` exige permisos y FastAPI los acumula en `SecurityScopes`.",
      "Responde 401 si el token no sirve y 403 si faltan permisos.",
      "Revisa en cada endpoint que el recurso pertenezca al usuario: así evitas el IDOR.",
    ],
    practice: ["fastapi-scopes-oauth2"],
  },
  {
    slug: "fastapi-testing-con-testclient",
    title: "Tests con TestClient y pytest",
    summary: "Prueba tu API en memoria con TestClient y pytest, reemplaza dependencias con dependency_overrides y cubre los casos de seguridad.",
    skillId: "fastapi",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests de endpoints con `TestClient`, reemplazar dependencias en una fixture y probar los errores 401, 403 y 422.",
    blocks: [
      {
        type: "p",
        text: "Cambias la validación de pedidos y, sin querer, rompes el login. Nadie lo nota hasta que los usuarios se quejan el sábado. En un equipo, cada cambio necesita una red de seguridad que revise sola, en segundos, que lo importante sigue funcionando.",
      },
      {
        type: "term",
        term: "TestClient",
        definition: "un cliente de FastAPI que envía pedidos a tu app directamente en memoria, sin servidor ni red, y te devuelve la respuesta para revisarla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un simulador de vuelo: el piloto practica despegues, tormentas y fallas de motor sin subir a un avión real. Con `TestClient` tu API recibe pedidos reales, buenos y malos, sin internet ni usuarios de verdad.",
      },
      { type: "h2", text: "Tu primer test" },
      {
        type: "code",
        lang: "python",
        code: `# tests/test_restaurantes.py
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    r = client.get("/health")
    assert r.status_code == 200

def test_id_invalido_da_422():
    r = client.get("/api/v1/restaurantes/abc")
    assert r.status_code == 422
    assert r.json()["detail"][0]["type"] == "int_parsing"`,
      },
      {
        type: "p",
        text: "Con **pytest**, cada función que empieza con `test_` es un test y `assert` revisa una condición. `client.get`, `client.post(url, json=...)` y `headers=...` funcionan igual que en la librería httpx. Fíjate que el segundo test revisa el `type` del error, no el texto: el texto puede cambiar entre versiones.",
      },
      {
        type: "check",
        question: "Un test revisa `r.json()[\"detail\"][0][\"msg\"] == \"Input should be a valid integer...\"`. Al actualizar Pydantic, falla aunque la API funciona bien. ¿Qué cambiarías?",
        options: [
          "Nada: hay que actualizar el texto del mensaje en el test cada vez que cambia la versión de Pydantic.",
          "Revisar `type` (por ejemplo `int_parsing`), que es un código estable, en lugar del mensaje.",
          "Borrar el test, porque los errores de validación ya los prueba Pydantic.",
        ],
        answer: 1,
        explanation: "Un buen test se rompe cuando cambia el comportamiento, no cuando cambia la redacción de un mensaje.",
      },
      { type: "h2", text: "Reemplazar dependencias" },
      {
        type: "term",
        term: "Fixture",
        definition: "una función de pytest que prepara algo que los tests necesitan (un cliente, datos, un usuario) y lo limpia al terminar.",
      },
      {
        type: "code",
        lang: "python",
        code: `# tests/conftest.py
import pytest

@pytest.fixture
def client_como_ana():
    ana = Usuario(id=1, email="ana@example.com", activo=True)
    app.dependency_overrides[usuario_actual] = lambda: ana
    with TestClient(app) as c:              # "with" ejecuta el lifespan
        yield c
    app.dependency_overrides.clear()        # no contamines otros tests

def test_mis_pedidos(client_como_ana):
    r = client_como_ana.get("/api/v1/pedidos")
    assert r.status_code == 200`,
      },
      {
        type: "p",
        text: "`app.dependency_overrides` reemplaza una dependencia por otra durante el test: aquí, `usuario_actual` devuelve a Ana sin token. Es el premio de haber usado dependencias: puedes cambiar la base de datos, la configuración o el usuario sin tocar el código de la API.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si olvidas `dependency_overrides.clear()`, el reemplazo se filtra a los tests siguientes y tendrás tests que pasan o fallan según el orden. Límpialo siempre al final de la fixture.",
      },
      {
        type: "try",
        prompt: "Con todo tan cómodo reemplazando `usuario_actual`, ¿qué tests de seguridad te faltarían? Piensa en tres casos.",
        answer: "Tests **sin** el reemplazo, con tokens reales: sin token → 401; con token vencido → 401; con token válido sin el scope necesario → 403. Y uno de recurso ajeno: Ana pide un pedido de Pedro → 404. La seguridad es justo lo que no puede quedar sin probar.",
      },
      { type: "h2", text: "Base de datos y tests async" },
      {
        type: "p",
        text: "Los mocks de la base esconden errores reales, como un email duplicado o una consulta mal escrita. Lo más confiable es probar contra el mismo motor que en producción, por ejemplo PostgreSQL levantado en Docker, y deshacer los cambios de cada test con una transacción que se revierte al final.",
      },
      {
        type: "p",
        text: "Si un test necesita `await`, usa `httpx.AsyncClient(transport=ASGITransport(app=app), base_url=\"http://test\")` con el plugin de AnyIO (`@pytest.mark.anyio`). Ojo: ese transporte no ejecuta el `lifespan` por sí solo.",
      },
      {
        type: "check",
        question: "Tu suite pasa siempre en tu compu, pero en CI falla una de cada cinco veces, según el orden de los tests. ¿Qué sospechas primero?",
        options: [
          "Que CI es más lento que tu compu y algunos tests se pasan del tiempo máximo.",
          "Que un test deja estado colgado, como un `dependency_overrides` sin limpiar o datos sin revertir.",
          "Que pytest tiene un bug con el orden aleatorio y hay que fijar una versión anterior.",
        ],
        answer: 1,
        explanation: "Los tests que dependen del orden casi siempre comparten estado. Un test inestable es un bug: investígalo en lugar de reintentarlo hasta que pase.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests en verde ya casi puedes publicar. Antes, repasa la lista de seguridad que toda API expuesta a internet necesita: CORS, límites, documentación y más.",
      },
    ],
    keyTakeaways: [
      "`TestClient` prueba la API en memoria con la misma forma de uso que httpx.",
      "Revisa códigos de estado y `type` de error, no textos que pueden cambiar.",
      "`dependency_overrides` reemplaza dependencias; límpialo siempre al terminar.",
      "Prueba también la seguridad real: 401, 403 y recursos ajenos, sin reemplazos.",
    ],
  },
  {
    slug: "fastapi-seguridad-en-produccion",
    title: "Seguridad en producción: la lista que no puede faltar",
    summary: "Configura CORS y hosts permitidos, oculta la documentación si no es pública, limita tamaños e intentos y audita dependencias.",
    skillId: "fastapi",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "configurar CORS, hosts confiables y documentación según el entorno, y revisar una API contra las fallas de seguridad más comunes.",
    blocks: [
      {
        type: "p",
        text: "Tu API sale a internet. A los pocos minutos llegan bots probando rutas como `/admin`, enviando cuerpos gigantes y probando contraseñas. Nada de eso es personal: le pasa a cualquier API pública. La pregunta es si la tuya está preparada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una casa con puerta blindada y una ventana abierta no es segura. En una API, el login con Argon2 y JWT es la puerta. Esta lección revisa las ventanas: navegador, tamaños, documentación, intentos y librerías.",
      },
      { type: "h2", text: "CORS: qué webs pueden llamar a tu API" },
      {
        type: "term",
        term: "CORS",
        definition: "reglas con las que tu API le dice al navegador qué sitios web pueden llamarla desde su código JavaScript. Por defecto, el navegador bloquea las llamadas desde otros dominios.",
      },
      {
        type: "code",
        lang: "python",
        code: `from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

settings = get_settings()
app = FastAPI(docs_url="/docs" if settings.docs_publicas else None,
              redoc_url=None,
              openapi_url="/openapi.json" if settings.docs_publicas else None)
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["api.delivery.example"])
app.add_middleware(CORSMiddleware,
                   allow_origins=settings.cors_origins,   # lista explícita
                   allow_credentials=True,
                   allow_methods=["GET", "POST", "PATCH", "DELETE"],
                   allow_headers=["Authorization", "Content-Type"])`,
      },
      {
        type: "p",
        text: "`allow_origins` lista los sitios exactos de tu frontend, como `https://delivery.example`. `TrustedHostMiddleware` rechaza pedidos dirigidos a un dominio que no es el tuyo. Y si la API no es pública, apagar `/docs` y `/openapi.json` en producción evita entregar el mapa completo de tus endpoints.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "CORS **no** es autenticación. Lo aplica el navegador; un script con `curl` o una app móvil lo ignoran por completo. Protege tu API con tokens y permisos; CORS solo decide qué webs pueden usarla desde el navegador de un usuario.",
      },
      {
        type: "check",
        question: "Un compañero configura `allow_origins=[\"*\"]` porque «el frontend no anda». ¿Qué riesgo hay con `allow_credentials=True`?",
        options: [
          "Ninguno: `*` es lo recomendado cuando el frontend y la API están en dominios distintos.",
          "Que cualquier web podría hacer pedidos con las cookies del usuario; hay que listar los orígenes reales.",
          "Que la API se vuelve más lenta, porque el navegador manda una verificación extra antes de cada pedido con cookies.",
        ],
        answer: 1,
        explanation: "El estándar no admite el comodín junto con credenciales, y algunos servidores lo «resuelven» devolviendo el origen de quien pregunte: en la práctica, cualquier sitio queda habilitado. La solución es poner el origen exacto del frontend en la lista.",
      },
      { type: "h2", text: "La lista de revisión" },
      {
        type: "compare",
        caption: "Amenazas comunes y cómo se frenan en una API FastAPI",
        columns: ["Cómo se ve", "Defensa"],
        rows: [
          { label: "Fuerza bruta en el login", values: ["miles de contraseñas por minuto", "rate limiting por IP y cuenta (proxy o slowapi)"] },
          { label: "Cuerpos gigantes", values: ["agotar memoria con un JSON enorme", "tamaño máximo en el proxy y `max_length` en Pydantic"] },
          { label: "Datos ajenos (IDOR)", values: ["cambiar el id en la URL", "revisar el dueño en cada endpoint"] },
          { label: "Campos sensibles", values: ["`password_hash` en la respuesta", "modelos de salida en todos los endpoints"] },
          { label: "Inyección SQL", values: ["texto del usuario dentro del SQL", "consultas de SQLAlchemy o parámetros"] },
          { label: "Librerías con fallas", values: ["una versión vieja vulnerable", "`pip-audit` en CI y versiones fijadas"] },
        ],
      },
      {
        type: "term",
        term: "Rate limiting",
        definition: "limitar cuántos pedidos puede hacer un cliente en un período, por ejemplo 5 intentos de login por minuto. Los que se pasan reciben 429.",
      },
      {
        type: "p",
        text: "Para las dependencias de Python, fija las versiones con un archivo de bloqueo (por ejemplo, el que genera uv) y corre `pip-audit` en cada pipeline: revisa tus librerías contra una base pública de vulnerabilidades conocidas.",
      },
      {
        type: "try",
        prompt: "Revisa esta API imaginaria: `/docs` abierto en producción, `allow_origins=[\"*\"]`, sin límite en `/token`, `GET /facturas/{id}` sin revisar el dueño. ¿Qué arreglas primero y por qué?",
        answer: "Primero el IDOR de `/facturas/{id}`: hoy cualquier usuario puede leer facturas ajenas, es una filtración activa. Después el rate limiting en `/token`, porque frena el robo de cuentas. Luego CORS con orígenes reales y, si la API no es pública, apagar `/docs`. Ordena por daño posible.",
      },
      {
        type: "check",
        question: "¿Cuál de estas medidas **no** protege contra un atacante que usa `curl` desde su compu?",
        options: [
          "Rate limiting en el login.",
          "Revisar el dueño de cada recurso.",
          "Restringir CORS a tu frontend.",
          "Límite de tamaño del cuerpo en el proxy.",
        ],
        answer: 2,
        explanation: "CORS lo aplica el navegador. `curl` no lo consulta. Las otras tres medidas viven en el servidor y valen para cualquier cliente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API está probada y protegida. Falta ponerla a correr en un servidor de verdad: procesos, contenedores, proxies y health checks. Es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "CORS decide qué webs pueden llamar a tu API desde el navegador; no es autenticación.",
      "Lista los orígenes y hosts reales, y apaga `/docs` si la API no es pública.",
      "Rate limiting, límites de tamaño, control de dueño y modelos de salida cierran las fallas más comunes.",
      "Fija versiones y corre `pip-audit` en CI para detectar librerías vulnerables.",
    ],
  },
  {
    slug: "fastapi-despliegue-con-uvicorn-y-docker",
    title: "Desplegar con Uvicorn y Docker",
    summary: "Corre FastAPI en producción con fastapi run, elige workers o réplicas, arma un Dockerfile y configura proxy y health checks.",
    skillId: "fastapi",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "armar una imagen de Docker para tu API, elegir entre workers y réplicas y configurar proxy, apagado ordenado y health checks.",
    blocks: [
      {
        type: "p",
        text: "En tu compu, `fastapi dev` levanta todo. En producción necesitas más: que la API aproveche los núcleos del servidor, que se reinicie si se cae, que una versión nueva no corte pedidos a la mitad y que el balanceador sepa si cada copia está sana.",
      },
      {
        type: "term",
        term: "Uvicorn",
        definition: "el servidor que recibe las conexiones HTTP y se las pasa a tu app FastAPI. `fastapi dev` y `fastapi run` lo usan por dentro.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las cajas de un supermercado. Una caja es un proceso que atiende pedidos. Con más clientes abres más cajas (workers) o abres otra sucursal (réplicas). El recepcionista de la entrada, que reparte a la gente entre cajas, es el proxy o balanceador.",
      },
      { type: "h2", text: "Workers o réplicas" },
      {
        type: "code",
        lang: "bash",
        code: `# Desarrollo: recarga al guardar. Nunca en producción.
fastapi dev app/main.py

# Un servidor sin orquestador: varios procesos en la misma máquina
fastapi run app/main.py --port 8000 --workers 4

# Detrás de un proxy, con uvicorn directo
uvicorn app.main:app --host 0.0.0.0 --port 8000 \\
  --proxy-headers --forwarded-allow-ips="10.0.0.5"`,
      },
      {
        type: "term",
        term: "Worker",
        definition: "un proceso independiente que corre tu app, con su propio event loop y su propia memoria. Varios workers aprovechan varios núcleos.",
      },
      {
        type: "p",
        text: "En una máquina sola, varios workers aprovechan los núcleos. En plataformas que manejan contenedores, como Kubernetes, Cloud Run o Railway, la recomendación es **un proceso por contenedor** y escalar sumando réplicas: la plataforma ya reinicia, balancea y mide cada copia.",
      },
      {
        type: "check",
        question: "Despliegas en Kubernetes con 3 réplicas, cada una con `--workers 4`. Tu compañero dice que es «el doble de seguro». ¿Qué opinas?",
        options: [
          "Tiene razón: más procesos siempre dan más seguridad, porque si un worker se cae quedan otros once atendiendo a los usuarios.",
          "Lo habitual es un proceso por contenedor y escalar con réplicas: la plataforma ve y reinicia cada proceso, y la memoria es predecible.",
          "Que Kubernetes no permite workers: cada contenedor solo puede tener un proceso y los demás se cortan al arrancar.",
        ],
        answer: 1,
        explanation: "Funciona, pero esconde procesos detrás de cada réplica y multiplica conexiones a la base. Con un proceso por contenedor, escalar es solo cambiar el número de réplicas.",
      },
      { type: "h2", text: "La imagen de Docker" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app ./app
RUN useradd --create-home appuser
USER appuser
EXPOSE 8000
CMD ["fastapi", "run", "app/main.py", "--port", "8000"]`,
      },
      {
        type: "p",
        text: "Primero se copian los requisitos y se instalan, después el código: así Docker reutiliza la capa de librerías si solo cambiaste código. La app corre con un usuario sin privilegios. El `CMD` en forma de lista hace que el proceso reciba la señal de apagado directamente.",
      },
      {
        type: "p",
        text: "Esa señal importa: al recibir SIGTERM, Uvicorn deja de aceptar conexiones, termina los pedidos en curso y ejecuta el cierre del `lifespan`. Así un despliegue no corta a nadie a la mitad.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Detrás de un proxy, Uvicorn ve la IP del proxy, no la del usuario. `--proxy-headers` hace que lea `X-Forwarded-For`, pero solo confía en las IP de `--forwarded-allow-ips`. No pongas `*` sin saber quién está adelante: cualquiera podría inventarse una IP y saltar tu rate limiting.",
      },
      { type: "h2", text: "Health checks" },
      {
        type: "try",
        prompt: "La plataforma pregunta cada 10 segundos si tu API está sana. ¿Qué diferencia habría entre `/health/live` y `/health/ready`, y qué revisaría cada uno?",
        answer: "`/health/live` (liveness) solo confirma que el proceso responde; si falla, la plataforma reinicia la copia. `/health/ready` (readiness) revisa también la base y servicios críticos; si falla, deja de mandarle tráfico sin reiniciarla. Si live revisara la base, una caída de la base reiniciaría todas las copias en cascada.",
      },
      {
        type: "check",
        question: "¿Dónde corres `alembic upgrade head` en este despliegue?",
        options: [
          "En el `CMD` del Dockerfile, antes de `fastapi run`, para que cada réplica migre al arrancar.",
          "Como un paso único del pipeline o un job de la plataforma, antes de levantar las réplicas nuevas.",
          "A mano, desde tu compu, cuando termines el despliegue y veas que la versión nueva ya responde.",
        ],
        answer: 1,
        explanation: "Como viste en migraciones: una vez por despliegue, de forma automática y antes de que la versión nueva reciba tráfico.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API está en producción. La última lección es la que más vas a agradecer con tráfico real: cómo medir el rendimiento y los errores comunes que la vuelven lenta.",
      },
    ],
    keyTakeaways: [
      "`fastapi dev` es para desarrollo; en producción usa `fastapi run` o `uvicorn` sin recarga.",
      "En una máquina, varios workers; con contenedores, un proceso por contenedor y réplicas.",
      "El `CMD` en forma de lista permite un apagado ordenado con SIGTERM.",
      "Confía en las cabeceras del proxy solo desde sus IP y separa liveness de readiness.",
    ],
  },
  {
    slug: "fastapi-rendimiento-y-errores-comunes",
    title: "Rendimiento y errores comunes",
    summary: "Mide antes de optimizar, haz llamadas en paralelo, responde antes con tareas en segundo plano y evita los errores que frenan una API.",
    skillId: "fastapi",
    level: "avanzado",
    minutes: 10,
    module: "En producción",
    objective: "medir la latencia de tu API, paralelizar llamadas independientes, mover trabajo después de la respuesta y reconocer los errores de rendimiento más comunes.",
    blocks: [
      {
        type: "p",
        text: "El panel de un restaurante tarda cuatro segundos en cargar. Alguien propone «subir a un servidor más grande». Otra propone «reescribir en otro lenguaje». Antes de gastar dinero o meses, hay que saber **dónde** se van esos cuatro segundos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un buen médico no receta antes de medir la fiebre y pedir análisis. Optimizar sin medir es recetar a ciegas: puedes pasar una semana acelerando algo que tardaba un milisegundo.",
      },
      {
        type: "term",
        term: "Latencia p95",
        definition: "el tiempo por debajo del cual responde el 95 % de los pedidos. Muestra lo que viven los usuarios con peor suerte, que el promedio esconde.",
      },
      { type: "h2", text: "Primero, medir" },
      {
        type: "p",
        text: "El middleware de tiempos que viste en la lección de lifespan te da la duración de cada pedido. Con métricas (Prometheus u OpenTelemetry) ves la p95 por endpoint. Una prueba de carga con Locust o k6 te muestra cómo se comporta con mucha gente a la vez. Casi siempre el culpable es uno o dos endpoints, no la API entera.",
      },
      { type: "h2", text: "Llamadas en paralelo" },
      {
        type: "code",
        lang: "python",
        code: `import asyncio

@app.get("/panel/{rid}")
async def panel(rid: int, request: Request):
    http = request.state.http                    # cliente creado en lifespan
    async with asyncio.timeout(3):               # nunca esperes para siempre
        async with asyncio.TaskGroup() as tg:
            ventas = tg.create_task(http.get(f"/ventas/{rid}"))
            resenas = tg.create_task(http.get(f"/resenas/{rid}"))
            stock = tg.create_task(http.get(f"/stock/{rid}"))
    return {"ventas": ventas.result().json(), "resenas": resenas.result().json(),
            "stock": stock.result().json()}`,
      },
      {
        type: "p",
        text: "Si el panel pide tres datos independientes uno tras otro, los tiempos se suman. `asyncio.TaskGroup` los lanza a la vez: tardas lo que tarda el más lento. Si uno falla, cancela los demás. `asyncio.timeout(3)` corta todo si pasan tres segundos, para no dejar al usuario esperando.",
      },
      {
        type: "check",
        question: "Ventas tarda 1 s, reseñas 1,5 s y stock 0,5 s. ¿Cuánto tarda el panel con llamadas en serie y cuánto con `TaskGroup`?",
        options: [
          "3 s en serie y 3 s en paralelo, porque el trabajo total es el mismo.",
          "3 s en serie y unos 1,5 s en paralelo, lo que tarda la más lenta.",
          "1,5 s en serie y 0,5 s en paralelo, lo que tarda la más rápida.",
        ],
        answer: 1,
        explanation: "En serie se suman (1 + 1,5 + 0,5). En paralelo esperas a la más lenta. Solo sirve si las llamadas no dependen unas de otras.",
      },
      { type: "h2", text: "Responder antes: tareas en segundo plano" },
      {
        type: "term",
        term: "BackgroundTasks",
        definition: "una herramienta de FastAPI para ejecutar una función **después** de enviar la respuesta, en el mismo proceso. El cliente no espera a que termine.",
      },
      {
        type: "code",
        lang: "python",
        code: `from fastapi import BackgroundTasks

@app.post("/pedidos", status_code=201)
async def crear_pedido(datos: NuevoPedido, tareas: BackgroundTasks,
                       yo: UsuarioActual) -> PedidoOut:
    pedido = await servicio.crear(datos, yo)
    tareas.add_task(enviar_email_confirmacion, yo.email, pedido.id)
    return pedido                       # el email se envía después de responder`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`BackgroundTasks` no es una cola: si el proceso se reinicia, la tarea se pierde, y no hay reintentos. Sirve para cosas cortas que pueden fallar sin drama, como un email de bienvenida. Para cobros, facturas o procesar video, usa una cola de tareas con workers aparte, como Celery, ARQ o un servicio gestionado.",
      },
      { type: "h2", text: "Los errores más comunes" },
      {
        type: "compare",
        caption: "Errores que frenan o rompen una API FastAPI, y su arreglo",
        columns: ["Síntoma", "Arreglo"],
        rows: [
          { label: "Llamada bloqueante en `async def`", values: ["todo se congela con carga", "librería async, `def` o `run_in_threadpool`"] },
          { label: "Consultas N+1", values: ["cientos de consultas por pedido", "`selectinload` o `joinedload`"] },
          { label: "Cliente o engine por pedido", values: ["lento y conexiones agotadas", "crearlos una vez en `lifespan`"] },
          { label: "Listados sin límite", values: ["respuestas enormes y memoria al tope", "paginación con máximo"] },
          { label: "Pool sin dimensionar", values: ["la base rechaza conexiones", "réplicas × pool menor que el máximo de la base"] },
          { label: "`--reload` en producción", values: ["consumo extra y reinicios raros", "`fastapi run` sin recarga"] },
        ],
      },
      {
        type: "p",
        text: "El pool merece un cálculo: si tienes 4 réplicas y cada engine abre hasta 15 conexiones, puedes llegar a 60. Si tu PostgreSQL acepta menos, las réplicas nuevas fallan justo cuando más tráfico hay. Ajusta `pool_size` y `max_overflow` en `create_async_engine`, o pon un intermediario como PgBouncer.",
      },
      {
        type: "try",
        prompt: "Mides y ves que `GET /restaurantes` tiene p95 de 2 s; el resto de los endpoints, menos de 100 ms. Los logs de la base muestran 51 consultas por pedido. ¿Qué haces y qué no haces?",
        answer: "Arreglas el N+1 de ese endpoint cargando la relación con `selectinload` y vuelves a medir. No agregas réplicas ni cambias de servidor: el problema está en un endpoint concreto y más hardware solo lo escondería pagando más.",
      },
      {
        type: "check",
        question: "Al registrarse, el endpoint genera un PDF de bienvenida que tarda 8 s y es importante que llegue. ¿Qué harías?",
        options: [
          "Generarlo dentro del endpoint antes de responder, así el usuario sabe que se creó.",
          "Usar `BackgroundTasks`, que reintenta solo si falla y sobrevive a reinicios del proceso.",
          "Encolarlo en una cola de tareas con workers aparte y responder enseguida.",
        ],
        answer: 2,
        explanation: "Es pesado e importante: necesita reintentos y no debe ocupar el proceso web. `BackgroundTasks` no reintenta y se pierde si el proceso se reinicia.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes construir, organizar, proteger, probar, desplegar y medir una API con FastAPI. Practica con los ejercicios de la ruta y, si quieres ir más hondo, sigue con PostgreSQL, Docker o diseño de sistemas en Forja.",
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: la latencia p95 por endpoint muestra dónde está el problema.",
      "`TaskGroup` con `timeout` paraleliza llamadas independientes y evita esperas eternas.",
      "`BackgroundTasks` sirve para trabajo corto tras la respuesta; lo importante va a una cola.",
      "Los clásicos: bloquear el loop, N+1, recursos por pedido, listados sin límite y pool sin dimensionar.",
    ],
  },
];

export default lessons;
