import type { Lesson } from "../../types";

/** FastAPI (formato guiado): lecciones 9–16. Ver docs/curriculum/fastapi.md */
const lessons: Lesson[] = [
  {
    slug: "fastapi-dependencias-con-depends",
    title: "Dependencias: preparar lo que cada endpoint necesita",
    summary: "Usa Depends para que FastAPI prepare paginación, usuario o configuración antes de tu endpoint, sin repetir código en cada uno.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 8,
    module: "Organizar el código",
    objective: "escribir una dependencia con `Depends`, reutilizarla en varios endpoints con un alias de `Annotated` y explicar cuándo la ejecuta FastAPI.",
    blocks: [
      {
        type: "p",
        text: "Tu API tiene cinco listados: restaurantes, platos, pedidos, reseñas y cupones. Los cinco copian los mismos parámetros `skip` y `limit` con los mismos límites. El día que cambies el máximo de 100 a 50 vas a tener que acordarte de los cinco, y te vas a olvidar de uno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la cocina de un restaurante. El cocinero no corta cebolla cada vez que llega un pedido: un ayudante deja preparados los ingredientes antes de que empiece. Una dependencia es ese ayudante: prepara lo que tu endpoint necesita y se lo entrega listo.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "una función (o clase) que FastAPI ejecuta antes de tu endpoint para preparar algo que este necesita. Lo que devuelve llega como argumento al endpoint.",
      },
      { type: "h2", text: "Tu primera dependencia" },
      {
        type: "code",
        lang: "python",
        code: `from typing import Annotated
from fastapi import Depends, Query

def paginacion(
    skip: Annotated[int, Query(ge=0)] = 0,
    limit: Annotated[int, Query(ge=1, le=100)] = 20,
) -> dict[str, int]:
    return {"skip": skip, "limit": limit}

Paginacion = Annotated[dict[str, int], Depends(paginacion)]

@app.get("/restaurantes")
def restaurantes(pag: Paginacion):
    return listar_restaurantes(skip=pag["skip"], limit=pag["limit"])`,
      },
      {
        type: "p",
        text: "`paginacion` es una función normal, con los mismos parámetros que antes estaban repetidos. `Depends(paginacion)` le dice a FastAPI: «antes de este endpoint, ejecuta esa función y pásame lo que devuelva». El alias `Paginacion` guarda esa receta para usarla en una sola palabra.",
      },
      {
        type: "p",
        text: "Lo mejor: la dependencia lee sus parámetros igual que un endpoint. `skip` y `limit` siguen saliendo de la query string, se validan igual y aparecen en `/docs` de cada endpoint que la use.",
      },
      {
        type: "diagram",
        caption: "FastAPI ejecuta primero la dependencia y entrega su resultado al endpoint.",
        layout: "flow",
        nodes: [
          { label: "Pedido", sub: "GET /restaurantes?limit=10" },
          { label: "paginacion()", sub: "valida skip y limit", highlight: true },
          { label: "Endpoint", sub: "recibe pag listo" },
          { label: "Respuesta", sub: "200 + lista" },
        ],
      },
      {
        type: "check",
        question: "Un compañero escribe `pag: Annotated[dict, Depends(paginacion())]`, con paréntesis después de `paginacion`. ¿Qué problema hay?",
        options: [
          "Ninguno: con o sin paréntesis es lo mismo, porque `Depends` detecta si le pasaste la función o su resultado y se adapta.",
          "Ejecuta `paginacion` una vez al cargar el archivo y le pasa a `Depends` el resultado; FastAPI necesita la función para llamarla en cada pedido.",
          "Que con paréntesis FastAPI llama a `paginacion` dos veces por pedido, una al resolver la ruta y otra al ejecutar el endpoint.",
        ],
        answer: 1,
        explanation: "`Depends` recibe la función sin llamarla. FastAPI es quien la llama, en cada pedido, con los datos de ese pedido.",
      },
      { type: "h2", text: "Inyección de dependencias" },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "una forma de organizar el código en la que una función no fabrica lo que necesita, sino que lo recibe ya armado desde afuera.",
      },
      {
        type: "p",
        text: "Tu endpoint no sabe cómo se calcula la paginación: solo declara que la necesita. Esa separación es la que más vas a aprovechar: el mismo mecanismo te va a dar la sesión de base de datos, la configuración y el usuario que inició sesión.",
      },
      {
        type: "p",
        text: "Una dependencia también puede ser una **clase**, como `class Pagina` con `skip` y `limit` en su constructor. Con `Annotated[Pagina, Depends()]`, sin argumentos, FastAPI usa la propia clase: la crea con los parámetros del pedido y te entrega el objeto, con autocompletado de `pag.skip` y `pag.limit`.",
      },
      {
        type: "try",
        prompt: "Necesitas que tres endpoints lean el idioma preferido desde la cabecera `Accept-Language` y usen `\"es\"` si no llega. ¿Cómo lo armarías?",
        answer: "Una dependencia `def idioma(accept_language: Annotated[str | None, Header()] = None) -> str` que devuelva `accept_language or \"es\"` (o la primera parte del valor), un alias `Idioma = Annotated[str, Depends(idioma)]` y en cada endpoint un argumento `lang: Idioma`. Si cambias la regla, la cambias en un solo lugar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las dependencias son para conseguir contexto (paginación, usuario, sesión, configuración). No metas ahí tus reglas de negocio, como calcular el precio de un pedido: eso va en funciones o servicios propios que puedas probar sin FastAPI.",
      },
      {
        type: "check",
        question: "Cambias el máximo de `limit` de 100 a 50 dentro de `paginacion`. ¿Qué endpoints se enteran?",
        options: [
          "Solo el primero que la usa, porque FastAPI guarda una copia de la dependencia en cada endpoint.",
          "Todos los que declaran `Paginacion`, y `/docs` muestra el nuevo límite en cada uno.",
          "Ninguno hasta que reinicies cada endpoint por separado desde `/docs`.",
        ],
        answer: 1,
        explanation: "La regla vive en un solo lugar. Todos los endpoints que dependen de ella usan la versión nueva, incluida la documentación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Algunas cosas hay que abrirlas y también cerrarlas: una conexión a la base de datos, un archivo. Y a veces una dependencia necesita otra. En la próxima lección vas a ver dependencias con `yield` y cómo FastAPI arma el árbol completo.",
      },
    ],
    keyTakeaways: [
      "Una dependencia es una función que FastAPI ejecuta antes del endpoint para prepararle algo.",
      "Se declara con `Depends(funcion)`, sin llamar a la función.",
      "Un alias como `Paginacion = Annotated[..., Depends(...)]` deja las firmas cortas y la regla en un solo lugar.",
      "Las dependencias leen query, cabeceras y body igual que un endpoint, y se documentan solas.",
    ],
  },
  {
    slug: "fastapi-dependencias-con-yield-y-cache",
    title: "Dependencias con yield, subdependencias y caché",
    summary: "Abre y cierra recursos con dependencias yield, encadena dependencias en un árbol y entiende por qué cada una se ejecuta una vez por petición.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Organizar el código",
    objective: "escribir una dependencia que abre y cierra un recurso, predecir en qué orden se ejecuta un árbol de dependencias y proteger un grupo de rutas.",
    blocks: [
      {
        type: "p",
        text: "Cada pedido a tu API necesita una conexión a la base de datos. Abrirla es fácil. El problema es cerrarla siempre: cuando todo sale bien, cuando el endpoint lanza un 404 y cuando explota un error. Si una sola vez te olvidas, las conexiones se acumulan hasta que la base deja de aceptar nuevas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una biblioteca. El bibliotecario te presta un libro (antes), tú lo usas en la sala (tu endpoint) y, pase lo que pase, al cerrar la sala lo recoge y lo devuelve al estante (después). Una dependencia con `yield` es ese bibliotecario.",
      },
      { type: "h2", text: "Antes y después con yield" },
      {
        type: "code",
        lang: "python",
        code: `def get_conexion():
    conexion = abrir_conexion()     # ANTES: corre antes del endpoint
    try:
        yield conexion              # el endpoint usa la conexión
    finally:
        conexion.close()            # DESPUÉS: siempre, aunque haya error

DB = Annotated[Conexion, Depends(get_conexion)]

@app.get("/platos/{plato_id}")
def ver_plato(plato_id: int, db: DB):
    return db.buscar_plato(plato_id)`,
      },
      {
        type: "p",
        text: "Si la dependencia usa `yield` en lugar de `return`, FastAPI ejecuta lo de arriba del `yield`, entrega el valor al endpoint y, cuando el pedido termina, vuelve para ejecutar lo de abajo. El `try/finally` garantiza que el cierre ocurra incluso si el endpoint lanzó una excepción. `abrir_conexion` y `Conexion` representan cualquier recurso; en el módulo de base de datos vas a usar una sesión real.",
      },
      {
        type: "diagram",
        caption: "Una dependencia con yield envuelve al endpoint: abre antes y cierra después, también si hubo error.",
        layout: "flow",
        nodes: [
          { label: "Antes del yield", sub: "abre la conexión" },
          { label: "Endpoint", sub: "usa la conexión", highlight: true },
          { label: "Termina el pedido", sub: "bien o con error" },
          { label: "Después del yield", sub: "cierra la conexión" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si capturas una excepción con `except` para limpiar, vuelve a lanzarla con `raise`. Si te la tragas, FastAPI no se entera del error real y el cliente recibe una respuesta engañosa.",
      },
      {
        type: "check",
        question: "El endpoint `ver_plato` lanza `HTTPException(404)`. ¿Se cierra la conexión?",
        options: [
          "No: como hubo error, FastAPI salta el código después del `yield`.",
          "Sí: el `finally` corre siempre, haya error o no.",
          "Solo si el error es un 500.",
        ],
        answer: 1,
        explanation: "Para eso está `try/finally`: el bloque `finally` se ejecuta pase lo que pase. Sin él, un error podría saltarse el cierre.",
      },
      { type: "h2", text: "Un árbol de dependencias" },
      {
        type: "term",
        term: "Subdependencia",
        definition: "una dependencia que a su vez depende de otra. Por ejemplo, «usuario actual» necesita la conexión a la base para buscar al usuario.",
      },
      {
        type: "p",
        text: "FastAPI arma el árbol completo: primero resuelve las dependencias más profundas y después las que las usan. Si la misma dependencia aparece varias veces en el árbol de **un** pedido, la ejecuta **una sola vez** y reutiliza el valor. Así el endpoint y la dependencia del usuario comparten la misma conexión.",
      },
      {
        type: "term",
        term: "Caché por petición",
        definition: "el valor de cada dependencia se guarda mientras dura un pedido y se reutiliza dentro de él. En el pedido siguiente se calcula de nuevo.",
      },
      {
        type: "code",
        lang: "python",
        code: `def usuario_actual(db: DB, authorization: Annotated[str, Header()]) -> Usuario:
    return db.usuario_por_token(authorization)

UsuarioActual = Annotated[Usuario, Depends(usuario_actual)]

@app.post("/resenas")
def crear_resena(datos: ResenaIn, yo: UsuarioActual, db: DB):
    # get_conexion corrió UNA vez: "yo" y "db" usan la misma conexión
    return db.guardar_resena(datos, autor=yo.id)`,
      },
      {
        type: "try",
        prompt: "Para el pedido de arriba, ordena: abrir conexión, cerrar conexión, `usuario_actual`, `crear_resena`. Ten en cuenta que `get_conexion` aparece dos veces en el árbol.",
        answer: "Abrir conexión (una sola vez) → `usuario_actual` → `crear_resena` → cerrar conexión. Si necesitaras dos valores distintos, `Depends(get_conexion, use_cache=False)` la ejecuta cada vez. Cuando hay varias dependencias con `yield`, los cierres corren en orden inverso a las aperturas, como una pila.",
      },
      { type: "h2", text: "Proteger un grupo completo" },
      {
        type: "p",
        text: "Algunas dependencias no devuelven nada útil: solo verifican, como «¿trae una clave de administrador?». Esas se declaran en el decorador con `dependencies=[Depends(verificar_admin)]`, o en un grupo de rutas entero, como vas a ver en la lección de routers.",
      },
      {
        type: "check",
        question: "Declaras `verificar_admin` en todo el grupo de rutas `/admin`. Mañana alguien agrega `DELETE /admin/cupones/{id}` y no recuerda la seguridad. ¿Qué pasa?",
        options: [
          "El endpoint nuevo queda abierto hasta que alguien agregue la verificación.",
          "Queda protegido igual: la dependencia del grupo vale para todas sus rutas, también las nuevas.",
          "FastAPI no deja crear el endpoint hasta que declares la dependencia de seguridad en él.",
        ],
        answer: 1,
        explanation: "Por eso conviene proteger a nivel de grupo: la seguridad no depende de que cada persona se acuerde en cada endpoint.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con dependencias y modelos, tu `main.py` ya debe tener cientos de líneas. En la próxima lección vas a dividirlo con routers y una estructura de carpetas que aguanta un equipo entero.",
      },
    ],
    keyTakeaways: [
      "Con `yield`, la dependencia abre un recurso antes del endpoint y lo cierra al terminar el pedido.",
      "Usa `try/finally` para cerrar siempre y relanza cualquier excepción que captures.",
      "FastAPI resuelve el árbol de dependencias y ejecuta cada una una vez por pedido.",
      "`use_cache=False` fuerza una ejecución nueva; `dependencies=[...]` protege grupos enteros.",
    ],
    practice: ["fastapi-grafo-de-dependencias"],
  },
  {
    slug: "fastapi-routers-y-estructura",
    title: "Routers y una estructura que escala",
    summary: "Divide la API con APIRouter, versiónala con prefijos, ordena el proyecto por dominio y documenta los endpoints con tags.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Organizar el código",
    objective: "repartir los endpoints en routers por dominio, montarlos con prefijo de versión y separar las reglas de negocio de HTTP.",
    blocks: [
      {
        type: "p",
        text: "Tu `main.py` tiene 1.200 líneas: restaurantes, platos, pedidos, usuarios y cupones mezclados. Dos personas del equipo editan el mismo archivo a la vez y Git marca conflictos todos los días. Encontrar un endpoint es una búsqueda del tesoro.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un supermercado grande: hay secciones (lácteos, limpieza, verdulería), cada una con su encargado y sus carteles. La entrada es una sola, pero adentro todo está agrupado. Cada router es una sección; la app es el edificio que las junta.",
      },
      {
        type: "term",
        term: "APIRouter",
        definition: "un grupo de endpoints que se declara aparte, con su prefijo de ruta, sus etiquetas y sus dependencias, y que después se suma a la aplicación.",
      },
      { type: "h2", text: "Un router por dominio" },
      {
        type: "code",
        lang: "python",
        code: `# app/pedidos/router.py
from fastapi import APIRouter, Depends

router = APIRouter(prefix="/pedidos", tags=["pedidos"],
                   dependencies=[Depends(usuario_activo)])

@router.get("/{pedido_id}")
def ver_pedido(pedido_id: int, servicio: ServicioPedidos) -> PedidoOut:
    return servicio.obtener(pedido_id)

# app/main.py
from app.pedidos.router import router as pedidos_router

app = FastAPI()
app.include_router(pedidos_router, prefix="/api/v1")   # -> /api/v1/pedidos/...`,
      },
      {
        type: "p",
        text: "Un router se usa igual que `app`: `@router.get`, `@router.post`. Su `prefix` se suma a todas sus rutas, `tags` las agrupa en `/docs` y `dependencies` se aplica a todos sus endpoints. En `main.py`, `include_router` lo suma a la app, y puede agregar otro prefijo.",
      },
      {
        type: "term",
        term: "Versionado",
        definition: "poner un número de versión en la ruta, como `/api/v1`, para poder publicar cambios incompatibles en `/api/v2` sin romper a las apps que siguen usando la versión anterior.",
      },
      {
        type: "check",
        question: "Con el código de arriba, ¿qué dirección atiende `ver_pedido`?",
        options: [
          "`/pedidos/{pedido_id}`",
          "`/api/v1/pedidos/{pedido_id}`",
          "`/api/v1/pedidos/pedidos/{pedido_id}`",
        ],
        answer: 1,
        explanation: "Los prefijos se suman: el de `include_router` (`/api/v1`), el del router (`/pedidos`) y la ruta del endpoint.",
      },
      { type: "h2", text: "Carpetas por dominio y capas" },
      {
        type: "code",
        lang: "text",
        code: `app/
  main.py            # crea la app e incluye los routers
  core/              # configuración, base de datos, seguridad
  pedidos/
    router.py        # endpoints: delgados, solo HTTP
    schemas.py       # modelos Pydantic de entrada y salida
    models.py        # tablas de la base de datos
    service.py       # reglas de negocio, sin FastAPI
  usuarios/
    ...
tests/`,
      },
      {
        type: "p",
        text: "Cada dominio tiene su carpeta con todo lo suyo. Dentro, el **router** solo traduce HTTP: lee el pedido, llama al servicio y devuelve la respuesta. El **servicio** tiene las reglas («un pedido cancelado no puede volver a prepararse») y no importa nada de FastAPI, así puedes usarlo desde un script o un test sin levantar la API.",
      },
      {
        type: "diagram",
        caption: "La app junta los routers; cada router es delgado y delega las reglas en su servicio.",
        layout: "nested",
        root: {
          label: "app (main.py)",
          sub: "include_router de cada dominio",
          children: [
            { label: "router pedidos", sub: "/api/v1/pedidos", children: [{ label: "servicio pedidos", sub: "reglas de negocio", highlight: true }] },
            { label: "router usuarios", sub: "/api/v1/usuarios", children: [{ label: "servicio usuarios" }] },
          ],
        },
      },
      {
        type: "try",
        prompt: "Tienes que agregar la regla «no se aceptan pedidos después de las 23 h». ¿En qué archivo la escribes y por qué no en el router?",
        answer: "En `pedidos/service.py`. Es una regla de negocio: si la pones en el router, un script que cargue pedidos por la noche o una cola de mensajes se la saltaría. En el servicio vale para todos los caminos y se prueba sin HTTP.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los `tags`, un `summary` en el decorador y el docstring de la función mejoran `/docs`. Con un esquema OpenAPI prolijo, el equipo de la app puede generar un cliente tipado en TypeScript o Kotlin automáticamente.",
      },
      {
        type: "check",
        question: "¿Cuál es la señal más clara de que la estructura no acompaña a tu producto?",
        options: [
          "Que hay más de cinco carpetas: a partir de ahí cuesta encontrar dónde está cada endpoint.",
          "Que para cambiar una regla de negocio tienes que tocar archivos en muchas carpetas distintas.",
          "Que cada router tiene su propio prefijo, porque obliga a repetir la versión de la API en todos lados.",
        ],
        answer: 1,
        explanation: "Una buena estructura agrupa lo que cambia junto. Si un cambio chico te obliga a saltar por todo el proyecto, la división no sigue cómo evoluciona tu producto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En `core/` falta algo importante: la configuración. La URL de la base, la clave para firmar tokens y los orígenes permitidos cambian entre tu compu y producción. En la próxima lección vas a leerlos de forma segura.",
      },
    ],
    keyTakeaways: [
      "`APIRouter` agrupa endpoints con prefijo, tags y dependencias comunes.",
      "`include_router(router, prefix=\"/api/v1\")` suma el router a la app y facilita el versionado.",
      "Organiza por dominio: router delgado, esquemas, modelos y servicio en la misma carpeta.",
      "Las reglas de negocio viven en servicios que no importan FastAPI.",
    ],
  },
  {
    slug: "fastapi-configuracion-con-pydantic-settings",
    title: "Configuración y secretos con pydantic-settings",
    summary: "Lee la configuración desde variables de entorno con tipos, falla al arrancar si falta algo y protege los secretos con SecretStr.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 7,
    module: "Organizar el código",
    objective: "definir la configuración de la API con `BaseSettings`, leerla desde variables de entorno y usar secretos sin filtrarlos en logs.",
    blocks: [
      {
        type: "p",
        text: "En tu compu la base de datos está en `localhost`; en producción, en otro servidor. La clave para firmar tokens no puede estar escrita en el código, porque el repositorio lo ve todo el equipo. Y cuando alguien se olvida de configurar algo, la API arranca igual y explota recién con el primer pedido.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor con nombre que el sistema operativo le pasa a tu programa al arrancar, como `APP_DATABASE_URL`. Cambia entre máquinas sin tocar el código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista que revisa quien abre un local por la mañana: luz, caja, alarma, llaves. Si falta algo, no abre. `BaseSettings` es esa lista: revisa toda la configuración al arrancar y, si falta algo, la API no levanta.",
      },
      { type: "h2", text: "Una clase para toda la configuración" },
      {
        type: "code",
        lang: "python",
        code: `from functools import lru_cache
from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="APP_", env_file=".env")

    entorno: str = "desarrollo"
    database_url: str                 # obligatoria: lee APP_DATABASE_URL
    jwt_secret: SecretStr             # obligatoria y secreta
    cors_origins: list[str] = []      # APP_CORS_ORIGINS='["https://..."]'

@lru_cache
def get_settings() -> Settings:
    return Settings()                 # falla al arrancar si falta algo`,
      },
      {
        type: "p",
        text: "`BaseSettings` funciona como un modelo de Pydantic, pero llena los campos desde variables de entorno: `database_url` lee `APP_DATABASE_URL` por el `env_prefix`. Valida los tipos igual que siempre. En desarrollo también lee un archivo `.env`. Es un paquete aparte de Pydantic: las versiones recientes de `fastapi[standard]` ya lo incluyen, y si instalaste FastAPI sin extras lo agregas con `pip install pydantic-settings`.",
      },
      {
        type: "p",
        text: "`@lru_cache` hace que `Settings()` se cree una sola vez y se reutilice. Como `get_settings` es una función, puedes usarla como dependencia: `Config = Annotated[Settings, Depends(get_settings)]`.",
      },
      {
        type: "check",
        question: "Despliegas sin definir `APP_JWT_SECRET`. ¿Qué pasa con la configuración de arriba, si llamas a `get_settings()` al crear la app?",
        options: [
          "La API arranca y usa un secreto vacío, que Pydantic completa con una cadena en blanco.",
          "La API no arranca: Pydantic lanza un error de validación que dice qué variable falta.",
          "La API arranca normalmente y falla recién en el login, cuando se intenta firmar el token.",
        ],
        answer: 1,
        explanation: "Un campo sin valor por defecto es obligatorio. Fallar al arrancar es lo mejor que puede pasar: te enteras en el despliegue, no con un usuario esperando.",
      },
      { type: "h2", text: "Secretos que no se filtran" },
      {
        type: "term",
        term: "SecretStr",
        definition: "un tipo de Pydantic para textos secretos: al imprimirlo muestra `**********`. Para usar el valor real hay que pedirlo con `.get_secret_value()`.",
      },
      {
        type: "p",
        text: "Si alguien hace `print(settings)` o un error vuelca la configuración en los logs, el secreto no aparece. Usarlo exige escribir `settings.jwt_secret.get_secret_value()`, que deja claro en el código dónde se toca un secreto.",
      },
      {
        type: "check",
        question: "Un error en producción vuelca el objeto `settings` completo en los logs. ¿Qué se ve de `jwt_secret`?",
        options: [
          "El valor real, porque los logs guardan todo el objeto tal cual.",
          "`**********`: `SecretStr` oculta el valor al imprimirse.",
          "Nada: Pydantic borra la línea del log.",
        ],
        answer: 1,
        explanation: "Ese es el trabajo de `SecretStr`. El resto de la configuración sí se ve, por eso solo los datos secretos llevan ese tipo.",
      },
      {
        type: "compare",
        caption: "Dónde vive cada cosa",
        columns: ["Desarrollo", "Producción"],
        rows: [
          { label: "Valores comunes", values: ["`.env` en tu compu", "variables de entorno de la plataforma"] },
          { label: "Secretos", values: ["`.env`, fuera de Git", "gestor de secretos o variables protegidas"] },
          { label: "En el repositorio", values: ["`.env.example` con nombres, sin valores reales", "nada secreto, nunca"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Agrega `.env` al `.gitignore` desde el primer día. Un secreto que llegó a Git hay que darlo por filtrado: aunque borres el archivo, sigue en el historial. Si pasa, cambia el secreto.",
      },
      {
        type: "try",
        prompt: "En los tests quieres usar otra base de datos sin tocar variables de entorno. Si `get_settings` es una dependencia, ¿qué podrías hacer?",
        answer: "Reemplazarla en los tests: `app.dependency_overrides[get_settings] = lambda: Settings(database_url=\"sqlite+aiosqlite://\", jwt_secret=\"test\")`. Los endpoints reciben esa configuración sin enterarse. Lo vas a ver en la lección de testing.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Antes de conectar la base de datos falta entender una palabra que vas a ver en todos lados: `async`. En la próxima lección vas a ver qué cambia entre `def` y `async def` y el error que puede congelar tu API entera.",
      },
    ],
    keyTakeaways: [
      "`BaseSettings` llena y valida la configuración desde variables de entorno.",
      "Un campo sin valor por defecto es obligatorio: si falta, la API no arranca.",
      "`SecretStr` oculta secretos en logs; el valor real se pide con `.get_secret_value()`.",
      "`.env` nunca va a Git; en producción los secretos los da la plataforma.",
    ],
  },
  {
    slug: "fastapi-async-def-o-def",
    title: "async def o def: no congeles tu API",
    summary: "Entiende el event loop, cuándo usar async def o def, por qué una llamada bloqueante congela la API y cómo evitarlo.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Async por dentro",
    objective: "decidir si un endpoint va con `def` o `async def` según lo que llama adentro y detectar código que bloquea el event loop.",
    blocks: [
      {
        type: "p",
        text: "Tu API anda bien en pruebas. El viernes a la noche llegan muchos pedidos y todo se pone lentísimo, aunque el servidor casi no usa CPU. El culpable: un endpoint `async def` que llama a una librería que se queda esperando la respuesta de otro servicio y, mientras espera, no deja que nadie más avance.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mozo con varias mesas. Toma el pedido de la mesa 1, lo pasa a la cocina y, mientras se cocina, atiende la mesa 2. Eso es `async`: aprovechar las esperas. Bloquear es que el mozo se quede parado mirando el horno: todas las mesas esperan.",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una línea de ejecución dentro de tu programa. Un programa puede tener varios hilos, y cada uno puede quedarse esperando algo sin frenar a los demás.",
      },
      {
        type: "term",
        term: "Event loop",
        definition: "el «mozo» de Python asíncrono: un único hilo que va alternando entre tareas. Cada vez que una tarea dice `await`, el loop atiende otra mientras la primera espera.",
      },
      { type: "h2", text: "Cómo ejecuta FastAPI cada tipo" },
      {
        type: "p",
        text: "FastAPI acepta las dos formas y las trata distinto. Las funciones `async def` corren **dentro** del event loop: deben ceder el turno con `await` cada vez que esperan algo. Las funciones `def` corren en un **grupo de hilos** aparte, así que si esperan, no traban al loop.",
      },
      {
        type: "term",
        term: "Bloquear",
        definition: "quedarse esperando sin ceder el turno, por ejemplo con `time.sleep` o con una librería que no usa `await`. Dentro del event loop, frena todas las peticiones.",
      },
      {
        type: "code",
        lang: "python",
        code: `import httpx, requests

@app.get("/malo")
async def malo():
    r = requests.get("https://api.clima.example/hoy")  # bloquea: todo se congela
    return r.json()
@app.get("/bien-async")
async def bien_async():
    async with httpx.AsyncClient() as client:
        r = await client.get("https://api.clima.example/hoy")  # cede el turno
    return r.json()
@app.get("/bien-sync")
def bien_sync():
    return requests.get("https://api.clima.example/hoy").json()  # corre en un hilo`,
      },
      {
        type: "p",
        text: "`malo` usa `requests`, la librería clásica para pedir datos a otra web, que no sabe de `await`: dentro de `async def` congela el loop mientras espera. `bien_async` usa `httpx.AsyncClient`, un cliente HTTP que sí funciona con `await`: mientras llega la respuesta, el loop atiende a otros. `bien_sync` usa `requests` en un `def` común: FastAPI lo corre en un hilo y el loop sigue libre.",
      },
      {
        type: "compare",
        caption: "La regla para elegir",
        columns: ["Usa", "Ejemplos"],
        rows: [
          { label: "Todo lo que llamas tiene `await`", values: ["`async def`", "`httpx.AsyncClient`, SQLAlchemy async, `asyncio.sleep`"] },
          { label: "Usas librerías sin `await`", values: ["`def`", "`requests`, un SDK viejo, SQLAlchemy síncrono"] },
          { label: "Mezcla obligada", values: ["`async def` + `run_in_threadpool`", "un SDK bloqueante dentro de un flujo async"] },
        ],
      },
      {
        type: "check",
        question: "Un endpoint `async def` llama a `time.sleep(2)` para «esperar a que el pago se confirme». Llegan 10 pedidos a la vez. ¿Qué pasa?",
        options: [
          "Los 10 esperan 2 segundos en paralelo y responden todos juntos, porque `async def` corre cada pedido aparte.",
          "Se atienden de a uno: el último espera unos 20 segundos, porque `time.sleep` no cede el turno.",
          "FastAPI detecta `time.sleep` dentro de `async def` y lo convierte en `asyncio.sleep` automáticamente.",
        ],
        answer: 1,
        explanation: "`time.sleep` bloquea el loop. Con `await asyncio.sleep(2)` los 10 esperarían a la vez. FastAPI no reescribe tu código: la responsabilidad de no bloquear es tuya.",
      },
      { type: "h2", text: "Cuando no puedes evitar algo bloqueante" },
      {
        type: "p",
        text: "A veces tu endpoint es `async` y tienes que usar un SDK que no lo es. Puedes mandar esa llamada a un hilo con `await run_in_threadpool(sdk.descargar, \"reporte\")`, de `fastapi.concurrency`. El loop sigue libre mientras el hilo espera.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El trabajo pesado de CPU (redimensionar imágenes, cálculos largos) tampoco debe ir en el loop, y los hilos no lo aceleran en Python. Para eso usa procesos aparte o una cola de tareas con workers propios.",
      },
      {
        type: "try",
        prompt: "Tu endpoint consulta la base con un driver síncrono y además llama a otro servicio con `httpx.AsyncClient`. ¿Qué harías?",
        answer: "Lo ideal es ser consistente: pasar la base a un driver async y dejar el endpoint en `async def`. Si no se puede todavía, deja `async def` y envuelve la consulta síncrona con `run_in_threadpool`, o convierte todo a `def` y usa `httpx.Client` síncrono. Lo que no puede pasar es una consulta síncrona directa dentro de `async def`.",
      },
      {
        type: "check",
        question: "Tienes un endpoint simple que solo lee de un diccionario en memoria y devuelve el resultado. ¿`def` o `async def`?",
        options: [
          "Solo `async def`: siempre es más rápido, aunque la función no espere nada.",
          "Cualquiera funciona: no espera nada, así que no bloquea. `async def` evita el salto a un hilo.",
          "Solo `def`: `async def` no puede devolver diccionarios sin convertirlos antes a un modelo.",
        ],
        answer: 1,
        explanation: "El problema no es `async def` en sí, sino esperar sin `await` dentro de él. Leer memoria es instantáneo, así que no traba a nadie.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes no bloquear. El siguiente paso: crear recursos caros, como un cliente HTTP o el pool de la base, una sola vez al arrancar, y agregar código que envuelva a todas las peticiones. Eso es `lifespan` y middleware.",
      },
    ],
    keyTakeaways: [
      "`async def` corre en el event loop; `def` corre en un grupo de hilos aparte.",
      "Usa `async def` solo si todo lo que esperas adentro usa `await`.",
      "Una llamada bloqueante en `async def` frena todas las peticiones del proceso.",
      "Para un SDK bloqueante usa `run_in_threadpool`; para CPU pesada, procesos o una cola.",
    ],
  },
  {
    slug: "fastapi-lifespan-y-middleware",
    title: "Al arrancar y en cada pedido: lifespan y middleware",
    summary: "Crea recursos compartidos una vez con lifespan, envuelve cada pedido con un middleware y evita el estado global mutable.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Async por dentro",
    objective: "crear un recurso compartido al arrancar con `lifespan` y escribir un middleware que mida y marque cada pedido.",
    blocks: [
      {
        type: "p",
        text: "Tu API consulta el clima en otro servicio para estimar demoras. Cada pedido crea un cliente HTTP nuevo, abre una conexión desde cero y la tira. Con tráfico, eso es lento y agota conexiones. Además, quieres registrar cuánto tarda **cada** pedido, incluidos los que dan 404, sin tocar cien endpoints.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cafetería. La máquina de café se prende una vez al abrir y se apaga al cerrar, no por cada cliente: eso es `lifespan`. Y en la puerta hay alguien que saluda a cada persona que entra y la despide al salir: eso es el middleware.",
      },
      { type: "h2", text: "Una vez al arrancar: lifespan" },
      {
        type: "term",
        term: "Lifespan",
        definition: "una función que FastAPI ejecuta al arrancar la aplicación (antes de su `yield`) y al apagarla (después del `yield`). Sirve para recursos que duran toda la vida del proceso.",
      },
      {
        type: "code",
        lang: "python",
        code: `from contextlib import asynccontextmanager
import httpx
from fastapi import FastAPI, Request

@asynccontextmanager
async def lifespan(app: FastAPI):
    clima = httpx.AsyncClient(base_url="https://api.clima.example", timeout=5)
    yield {"clima": clima}          # la app atiende pedidos aquí
    await clima.aclose()            # al apagar: cierre ordenado

app = FastAPI(lifespan=lifespan)
@app.get("/demora")
async def demora(request: Request):
    r = await request.state.clima.get("/hoy")
    return {"lluvia": r.json()["lluvia"]}`,
      },
      {
        type: "p",
        text: "Lo de antes del `yield` corre una vez al arrancar. El diccionario que entregas en el `yield` queda disponible en `request.state` de cada pedido. Lo de después corre al apagar: ahí cierras conexiones para no cortar a nadie a la mitad.",
      },
      {
        type: "check",
        question: "¿Qué diferencia hay entre una dependencia con `yield` y `lifespan`?",
        options: [
          "Ninguna: son dos nombres para lo mismo, y FastAPI usa uno u otro según la versión.",
          "La dependencia abre y cierra algo en cada pedido; `lifespan` lo hace una vez para toda la vida de la app.",
          "`lifespan` corre al principio y al final de cada pedido, y la dependencia una sola vez al arrancar la app.",
        ],
        answer: 1,
        explanation: "Una sesión de base de datos dura un pedido: dependencia. Un cliente HTTP o el pool de conexiones duran todo el proceso: `lifespan`.",
      },
      { type: "h2", text: "Alrededor de cada pedido: middleware" },
      {
        type: "term",
        term: "Middleware",
        definition: "código que envuelve a todas las peticiones: corre antes de que lleguen a su endpoint y después de que salga la respuesta, incluso si la ruta no existe.",
      },
      {
        type: "code",
        lang: "python",
        code: `import logging, time, uuid
logger = logging.getLogger("api")

@app.middleware("http")
async def contexto(request: Request, call_next):
    request_id = request.headers.get("x-request-id") or str(uuid.uuid4())
    inicio = time.perf_counter()
    response = await call_next(request)          # sigue hacia el endpoint
    ms = (time.perf_counter() - inicio) * 1000
    response.headers["X-Request-Id"] = request_id
    logger.info("%s %s %s %.1fms", request.method, request.url.path,
                response.status_code, ms)
    return response`,
      },
      {
        type: "p",
        text: "`call_next(request)` pasa el pedido al resto de la app y te devuelve la respuesta. Lo de antes corre en la ida y lo de después en la vuelta. Aquí cada pedido recibe un id para rastrearlo en los logs y queda registrado cuánto tardó.",
      },
      {
        type: "diagram",
        caption: "El middleware envuelve a todo: el pedido entra por él y la respuesta sale por él.",
        layout: "nested",
        root: {
          label: "Middleware",
          sub: "id del pedido y tiempo",
          highlight: true,
          children: [{ label: "Dependencias", sub: "sesión, usuario", children: [{ label: "Endpoint", sub: "tu función" }] }],
        },
      },
      {
        type: "callout",
        tone: "tip",
        text: "Middleware para lo que vale para **todo** (ids, tiempos, cabeceras). Dependencia para lo que depende del endpoint, como saber qué usuario está autenticado o qué permisos exige esa ruta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No guardes datos que cambian en variables globales, como un contador de pedidos en un diccionario del módulo. Lo comparten todas las peticiones a la vez y, si corres varios procesos, cada uno tiene su copia distinta. Para estado compartido real usa la base de datos o Redis.",
      },
      {
        type: "try",
        prompt: "Quieres rechazar con 503 todos los pedidos mientras la API está en mantenimiento, salvo `/health`. ¿Middleware, dependencia o lifespan?",
        answer: "Middleware: tiene que valer para todas las rutas, incluidas las que no existen, y decidir antes de llegar a cualquier endpoint. Revisa `request.url.path`; si no es `/health` y hay mantenimiento, devuelve un `JSONResponse` 503 sin llamar a `call_next`.",
      },
      {
        type: "check",
        question: "Creas `httpx.AsyncClient()` dentro de cada endpoint y lo cierras al final. ¿Cuál es el problema?",
        options: [
          "Ninguno: es la forma recomendada, porque así cada pedido tiene su propio cliente limpio y no comparte estado con otros.",
          "Cada pedido abre conexiones nuevas: con tráfico es lento y puede agotarlas. Conviene un cliente compartido creado en `lifespan`.",
          "Que `httpx` no funciona dentro de endpoints `async`, y hay que llamarlo desde un hilo aparte con `run_in_threadpool`.",
        ],
        answer: 1,
        explanation: "Un cliente compartido reutiliza conexiones abiertas. Crearlo por pedido tira ese trabajo cada vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El recurso compartido más importante de casi toda API es la base de datos. En el próximo módulo vas a conectar FastAPI con PostgreSQL usando SQLAlchemy.",
      },
    ],
    keyTakeaways: [
      "`lifespan` crea recursos al arrancar y los cierra al apagar; lo del `yield` llega a `request.state`.",
      "Un middleware envuelve a todas las peticiones, incluidas las que dan 404.",
      "Middleware para lo transversal; dependencias para lo que depende del endpoint.",
      "Evita el estado global mutable: usa la base de datos o Redis para compartir datos.",
    ],
  },
  {
    slug: "fastapi-sqlalchemy-modelos-y-sesiones",
    title: "Conectar una base de datos con SQLAlchemy",
    summary: "Define tablas con SQLAlchemy 2 y Mapped, abre una sesión por pedido con una dependencia y guarda datos con commit.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Guardar datos",
    objective: "definir una tabla con SQLAlchemy 2, inyectar una sesión por pedido y guardar un registro nuevo desde un endpoint.",
    blocks: [
      {
        type: "p",
        text: "Hasta ahora tus restaurantes vivían en un diccionario. Cada vez que reinicias la API, desaparecen. Necesitas guardarlos en una base de datos de verdad, como PostgreSQL, sin escribir SQL a mano en cada endpoint.",
      },
      {
        type: "term",
        term: "ORM",
        definition: "una librería que traduce entre clases de Python y tablas de la base de datos: tú trabajas con objetos y ella escribe el SQL.",
      },
      {
        type: "p",
        text: "FastAPI no trae base de datos propia: eliges la herramienta. La más usada con FastAPI es **SQLAlchemy 2**, que es un ORM con tipos. También existe SQLModel, del mismo autor de FastAPI, que junta Pydantic y SQLAlchemy en una clase; es cómodo para empezar, pero aquí vas a ver SQLAlchemy directo, que es lo que más vas a encontrar en equipos.",
      },
      { type: "h2", text: "El motor y las tablas" },
      {
        type: "code",
        lang: "python",
        code: `from sqlalchemy import String
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

engine = create_async_engine(settings.database_url)   # postgresql+asyncpg://...
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)

class Base(DeclarativeBase):
    pass

class Restaurante(Base):
    __tablename__ = "restaurantes"
    id: Mapped[int] = mapped_column(primary_key=True)
    nombre: Mapped[str] = mapped_column(String(120))
    telefono: Mapped[str | None]                      # admite NULL`,
      },
      {
        type: "term",
        term: "Engine (motor)",
        definition: "el objeto que sabe conectarse a tu base y mantiene un grupo de conexiones abiertas para reutilizarlas. Se crea uno solo por proceso.",
      },
      {
        type: "p",
        text: "Cada clase que hereda de `Base` es una tabla. `Mapped[int]` dice el tipo de la columna y `mapped_column` agrega detalles, como clave primaria o largo máximo. `Mapped[str | None]` permite valores vacíos (`NULL`); `Mapped[str]` los prohíbe. La URL con `asyncpg` indica un driver async, que encaja con endpoints `async def`.",
      },
      {
        type: "check",
        question: "Declaras `email: Mapped[str]` en la tabla de usuarios. Un registro llega sin email. ¿Qué pasa al guardar?",
        options: [
          "Se guarda con el email vacío, porque SQLAlchemy convierte el `None` en una cadena en blanco.",
          "La base lo rechaza: `Mapped[str]` crea una columna `NOT NULL`, que no admite valores vacíos.",
          "SQLAlchemy completa el campo con un valor por defecto generado a partir del id del usuario.",
        ],
        answer: 1,
        explanation: "El tipo de `Mapped` decide si la columna admite `NULL`. Para que sea opcional, tendrías que declarar `Mapped[str | None]`.",
      },
      { type: "h2", text: "Una sesión por pedido" },
      {
        type: "term",
        term: "Sesión",
        definition: "una conversación con la base durante un pedido: vas sumando cambios y, al hacer `commit`, se guardan todos juntos. Si algo falla antes, no se guarda nada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La sesión es como un carrito de compras: vas agregando productos (`session.add`), pero nada es tuyo hasta que pasas por la caja (`commit`). Si te vas sin pagar, el carrito se vacía y no se cobra nada.",
      },
      {
        type: "code",
        lang: "python",
        code: `from sqlalchemy.ext.asyncio import AsyncSession

async def get_session():
    async with SessionLocal() as session:   # abre al empezar el pedido
        yield session                       # se cierra sola al salir del with

SessionDep = Annotated[AsyncSession, Depends(get_session)]

@app.post("/restaurantes", status_code=201)
async def crear(datos: RestauranteIn, session: SessionDep) -> RestauranteOut:
    restaurante = Restaurante(**datos.model_dump())
    session.add(restaurante)
    await session.commit()                  # recién aquí se guarda
    return restaurante`,
      },
      {
        type: "p",
        text: "Es la dependencia con `yield` que ya conoces: abre una sesión por pedido y `async with` la cierra siempre. El endpoint arma el objeto, lo agrega y hace `commit`. `expire_on_commit=False` permite leer `restaurante.id` después del commit sin otra consulta. `RestauranteOut` necesita `model_config = ConfigDict(from_attributes=True)` para leer desde el objeto.",
      },
      {
        type: "try",
        prompt: "¿Por qué no conviene usar la clase `Restaurante` de SQLAlchemy directamente como modelo de respuesta, en lugar de `RestauranteOut`?",
        answer: "Porque la tabla cambia por necesidades de almacenamiento: mañana agregas `comision_interna` y saldría en la API. Con un `RestauranteOut` de Pydantic separado, decides qué es público y una columna nueva no se filtra por accidente.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un solo `engine` por proceso, creado al arrancar, y una sesión por pedido. Crear un engine en cada pedido abre conexiones nuevas cada vez; compartir una sesión entre pedidos mezcla los cambios de distintos usuarios.",
      },
      {
        type: "check",
        question: "Un endpoint hace `session.add(pedido)` pero se olvida de `await session.commit()`. ¿Qué pasa?",
        options: [
          "El pedido se guarda igual al terminar, porque la sesión hace `commit` sola al cerrarse.",
          "El pedido no se guarda: al cerrarse la sesión sin commit, los cambios se descartan.",
          "FastAPI hace el commit automáticamente cuando el endpoint responde 201.",
        ],
        answer: 1,
        explanation: "Como el carrito sin pagar: sin `commit` no hay cambios guardados. Es un error típico cuando la API responde 201 y el dato nunca aparece.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Guardar es la mitad. En la próxima lección vas a leer: filtrar, ordenar, traer relaciones como «los platos de un restaurante» y esquivar el error de rendimiento más común con bases de datos.",
      },
    ],
    keyTakeaways: [
      "Un ORM traduce entre clases de Python y tablas; SQLAlchemy 2 tipa columnas con `Mapped`.",
      "Un `engine` por proceso y una sesión por pedido, inyectada con una dependencia `yield`.",
      "Los cambios se guardan recién con `commit`; sin él se descartan.",
      "Separa la tabla de SQLAlchemy del modelo de respuesta de Pydantic.",
    ],
  },
  {
    slug: "fastapi-consultas-y-relaciones",
    title: "Consultas, relaciones y el problema N+1",
    summary: "Consulta con select, carga relaciones con selectinload para evitar N+1 y convierte errores de la base en respuestas 404 o 409.",
    skillId: "fastapi",
    level: "intermedio",
    minutes: 9,
    module: "Guardar datos",
    objective: "escribir consultas con `select`, cargar relaciones sin caer en N+1 y responder 404 o 409 según lo que diga la base.",
    blocks: [
      {
        type: "p",
        text: "La pantalla de inicio muestra 50 restaurantes con sus platos destacados. Funciona, pero tarda tres segundos. Miras los logs de la base y ves 51 consultas por cada visita: una para los restaurantes y una más por cada restaurante para traer sus platos.",
      },
      {
        type: "term",
        term: "Problema N+1",
        definition: "hacer una consulta para traer una lista y después una consulta más por cada elemento. Con 50 elementos son 51 consultas, cuando bastaban dos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ir al supermercado una vez por cada ingrediente de la receta: sales, compras harina, vuelves, sales, compras huevos… Lo razonable es ir una vez con la lista completa.",
      },
      { type: "h2", text: "Consultas con select" },
      {
        type: "code",
        lang: "python",
        code: `from sqlalchemy import select

@app.get("/restaurantes/{rid}")
async def ver(rid: int, session: SessionDep) -> RestauranteOut:
    restaurante = await session.get(Restaurante, rid)   # por clave primaria
    if restaurante is None:
        raise HTTPException(404, "Restaurante no encontrado")
    return restaurante

@app.get("/restaurantes")
async def listar(session: SessionDep, pag: Paginacion) -> list[RestauranteOut]:
    stmt = (select(Restaurante).where(Restaurante.abierto)
            .order_by(Restaurante.nombre).offset(pag["skip"]).limit(pag["limit"]))
    return list(await session.scalars(stmt))`,
      },
      {
        type: "p",
        text: "`session.get` busca por clave primaria y devuelve `None` si no existe: el momento de lanzar el 404. Para todo lo demás armas una consulta con `select(...)` y la encadenas con `where` (filtro), `order_by` (orden), `offset` y `limit` (paginación). `session.scalars` la ejecuta y devuelve los objetos.",
      },
      {
        type: "check",
        question: "Un compañero arma el filtro con un f-string: `text(f\"SELECT * FROM restaurantes WHERE nombre = '{nombre}'\")`. ¿Qué riesgo hay?",
        options: [
          "Ninguno: `text()` limpia el contenido y escapa las comillas antes de mandarlo a la base, así que un f-string ahí es seguro.",
          "Inyección SQL: si `nombre` trae comillas y SQL, se ejecuta. Con `select().where(Restaurante.nombre == nombre)` el valor viaja aparte.",
          "Solo que es más lento: la base no puede reutilizar el plan de la consulta porque el texto cambia en cada pedido.",
        ],
        answer: 1,
        explanation: "Meter datos del usuario dentro del texto SQL permite que alguien escriba su propio SQL. Las consultas de SQLAlchemy, o `text()` con parámetros, envían los valores aparte.",
      },
      { type: "h2", text: "Relaciones sin N+1" },
      {
        type: "code",
        lang: "python",
        code: `from sqlalchemy import ForeignKey
from sqlalchemy.orm import relationship, selectinload

class Plato(Base):
    __tablename__ = "platos"
    id: Mapped[int] = mapped_column(primary_key=True)
    restaurante_id: Mapped[int] = mapped_column(ForeignKey("restaurantes.id"))

# en Restaurante: platos: Mapped[list["Plato"]] = relationship()

stmt = select(Restaurante).options(selectinload(Restaurante.platos))
restaurantes = list(await session.scalars(stmt))   # 2 consultas en total`,
      },
      {
        type: "p",
        text: "`ForeignKey` conecta cada plato con su restaurante, y `relationship()` te deja escribir `restaurante.platos`. `selectinload` le pide a SQLAlchemy que traiga todos los platos de esos restaurantes en **una** consulta extra, en lugar de una por restaurante.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En modo async, leer `restaurante.platos` sin haberlo cargado no hace una consulta escondida: lanza un error (`MissingGreenlet`). Es molesto al principio, pero te obliga a cargar las relaciones a propósito, con `selectinload` o `joinedload`.",
      },
      {
        type: "diagram",
        caption: "Con selectinload, 50 restaurantes y sus platos se traen en dos consultas, no en 51.",
        layout: "flow",
        nodes: [
          { label: "Consulta 1", sub: "50 restaurantes" },
          { label: "Consulta 2", sub: "platos de esos 50", highlight: true },
          { label: "Respuesta", sub: "cada uno con sus platos" },
        ],
      },
      { type: "h2", text: "Errores de la base como respuestas claras" },
      {
        type: "p",
        text: "Si declaras `email` como único y alguien se registra con uno repetido, la base lanza `IntegrityError` al guardar. Atrápala alrededor del `commit` y responde 409: el pedido choca con un dato existente. Sin eso, el cliente recibe un 500 que no explica nada.",
      },
      {
        type: "try",
        prompt: "Escribe mentalmente el bloque que guarda un usuario y responde 409 si el email ya existe. ¿Qué haces con la sesión antes de responder?",
        answer: "`try: await session.commit()` y `except IntegrityError: await session.rollback()` seguido de `raise HTTPException(409, \"El email ya está registrado\")`. El `rollback` deja la sesión limpia, porque después de un error de la base no se puede seguir usando sin revertir.",
      },
      {
        type: "check",
        question: "Una lista de pedidos muestra el nombre del cliente de cada uno. Con 100 pedidos, la página tarda mucho y ves 101 consultas. ¿Qué haces?",
        options: [
          "Agregar más servidores y más memoria a la base, porque 101 consultas es una carga normal que hay que absorber.",
          "Cargar la relación del cliente en la misma consulta de pedidos con `selectinload` o `joinedload`.",
          "Pedir los clientes desde la app, uno por uno, después de mostrar la lista de pedidos.",
        ],
        answer: 1,
        explanation: "Es un N+1 de libro. Cargar la relación de forma explícita lo reduce a una o dos consultas, sin gastar en hardware.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tablas existen en tu compu, pero ¿cómo llegan iguales a producción? ¿Y qué pasa cuando agregas una columna con la app ya en uso? Para eso están las migraciones, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`session.get` busca por clave primaria; `select().where().order_by()` arma el resto de las consultas.",
      "Nunca metas datos del usuario en texto SQL: usa las consultas de SQLAlchemy o parámetros.",
      "Carga relaciones con `selectinload` o `joinedload` para evitar el problema N+1.",
      "Convierte `IntegrityError` en un 409 claro, con `rollback` antes de responder.",
    ],
  },
];

export default lessons;
