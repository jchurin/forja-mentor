import type { Track } from "../types";

const track: Track = {
  slug: "fastapi",
  title: "FastAPI de cero a producción",
  description:
    "Crea APIs en Python rápidas y tipadas con FastAPI y Pydantic v2: validación, dependencias, async, SQLAlchemy 2, OAuth2 con JWT, testing y despliegue con Uvicorn.",
  kind: "tecnologia",
  icon: "⚡",
  skillIds: ["fastapi"],
  lessons: [
    // ───────────────────────────── Fundamentos ─────────────────────────────
    {
      slug: "fastapi-modelo-mental-y-primera-api",
      title: "El modelo mental de FastAPI y tu primera API",
      summary:
        "Qué es FastAPI, cómo se apoya en Starlette, Pydantic y ASGI, cómo instalarlo y por qué las anotaciones de tipo generan validación y documentación.",
      skillId: "fastapi",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "FastAPI es un framework web para Python que se ha convertido en la opción por defecto para construir APIs modernas. Su idea central es sencilla y poderosa: **las anotaciones de tipo de Python son la fuente de verdad**. A partir de la firma de tu función, FastAPI sabe qué parámetros leer de la petición, cómo validarlos y convertirlos, qué responder si son incorrectos y cómo documentar el endpoint en OpenAPI. Escribes una vez y obtienes validación, serialización, documentación y autocompletado en el editor.",
        },
        { type: "h2", text: "Las piezas sobre las que se apoya" },
        {
          type: "list",
          items: [
            "**ASGI**: la interfaz estándar entre servidores y aplicaciones Python asíncronas, sucesora de WSGI. Permite `async`/`await`, WebSockets y streaming.",
            "**Starlette**: el toolkit ASGI que aporta enrutamiento, middleware, respuestas, WebSockets y tareas en segundo plano. Una app FastAPI es una app Starlette.",
            "**Pydantic v2**: la librería de validación cuyo núcleo está escrito en Rust. Convierte JSON en objetos Python tipados y viceversa.",
            "**Uvicorn**: el servidor ASGI que ejecuta tu aplicación y habla HTTP con los clientes.",
          ],
        },
        { type: "h2", text: "Instalación y primer endpoint" },
        {
          type: "code",
          lang: "bash",
          code: `python3.13 -m venv .venv
source .venv/bin/activate
pip install "fastapi[standard]"   # incluye uvicorn, httpx y el CLI "fastapi"

fastapi dev main.py               # desarrollo: recarga automática en el puerto 8000
fastapi run main.py               # producción: sin recarga, escucha en 0.0.0.0`,
        },
        {
          type: "code",
          lang: "python",
          code: `from fastapi import FastAPI, HTTPException

app = FastAPI(title="API Biblioteca", version="1.0.0")

BOOKS = {1: {"id": 1, "title": "Cien años de soledad", "year": 1967}}


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/books/{book_id}")
def get_book(book_id: int, include_year: bool = False) -> dict:
    book = BOOKS.get(book_id)
    if book is None:
        raise HTTPException(status_code=404, detail="Libro no encontrado")
    if not include_year:
        return {"id": book["id"], "title": book["title"]}
    return book`,
          caption: "No hace falta más: un módulo de Python con una instancia de FastAPI es toda la aplicación.",
        },
        {
          type: "p",
          text: "Observa lo que ocurre sin escribir una línea de validación. `book_id` aparece en la ruta, así que es un **parámetro de ruta** y se convierte a `int`: `GET /books/abc` responde **422** con un JSON que explica qué campo falló y por qué. `include_year` no está en la ruta, así que es un **parámetro de query** opcional: `?include_year=true` (o `1`, `yes`, `on`) se convierte en `True`. Si devuelves un diccionario o un modelo, FastAPI lo serializa a JSON.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Abre `http://localhost:8000/docs` y tendrás Swagger UI interactivo generado a partir de tus tipos; en `/redoc` verás la versión ReDoc y en `/openapi.json` el esquema crudo. Esa documentación nunca se desincroniza del código porque sale del código.",
        },
        { type: "h2", text: "def o async def" },
        {
          type: "p",
          text: "Puedes declarar endpoints con `def` o con `async def`, y FastAPI los trata distinto. Las funciones `async def` se ejecutan directamente en el **event loop**; las funciones `def` se ejecutan en un **pool de hilos** para no bloquearlo. La regla práctica: usa `async def` cuando todo lo que llamas dentro es asíncrono (con `await`), como `httpx.AsyncClient` o un driver async de base de datos; usa `def` si usas librerías bloqueantes. El error grave es usar `async def` y llamar dentro a algo bloqueante como `requests.get` o `time.sleep`: congelas el servidor entero.",
        },
        { type: "h2", text: "¿Cuándo elegir FastAPI?" },
        {
          type: "p",
          text: "FastAPI destaca en APIs JSON, microservicios, servicios de machine learning (el ecosistema de datos ya está en Python) y backends para SPAs o apps móviles. Si necesitas un panel de administración, plantillas HTML y un ORM integrado desde el primer día, Django puede ahorrarte trabajo. FastAPI es deliberadamente pequeño: tú eliges ORM, migraciones, colas y estructura del proyecto. Esa libertad exige disciplina, y el resto de esta ruta te enseña los patrones que la industria ha consolidado.",
        },
        {
          type: "p",
          text: "Antes de seguir, interioriza el flujo de una petición: Uvicorn recibe la conexión y la traduce a un evento ASGI, Starlette encuentra la ruta, FastAPI resuelve dependencias y parámetros validándolos con Pydantic, ejecuta tu función y serializa el resultado. Cada lección de esta ruta profundiza en uno de esos pasos, y entender en cuál estás te ayudará a diagnosticar cualquier error: un 404 viene del enrutamiento, un 422 de la validación y un 500 de tu código.",
        },
      ],
      keyTakeaways: [
        "FastAPI usa las anotaciones de tipo como fuente de verdad para validar, convertir y documentar.",
        "Se apoya en Starlette (ASGI) y Pydantic v2; Uvicorn es el servidor que lo ejecuta.",
        "Instala con fastapi[standard] y usa fastapi dev en desarrollo y fastapi run en producción.",
        "Una entrada inválida produce automáticamente un 422 con detalles del error.",
        "async def corre en el event loop; def corre en un pool de hilos. Nunca bloquees dentro de async def.",
      ],
    },
    {
      slug: "fastapi-parametros-de-ruta-query-y-body",
      title: "Parámetros de ruta, query y body con Annotated",
      summary:
        "Declara parámetros de ruta, de query y cuerpos JSON, añade restricciones con Path, Query y Body usando Annotated y entiende el orden de las rutas.",
      skillId: "fastapi",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "FastAPI decide de dónde sale cada argumento de tu función siguiendo reglas simples. Si el nombre aparece en la ruta entre llaves, es un **parámetro de ruta**. Si su tipo es un modelo de Pydantic, es el **body**. Si es un tipo simple (`int`, `str`, `bool`, `float`, enums, listas de esos tipos) y no está en la ruta, es un **parámetro de query**. Para todo lo demás (cabeceras, cookies, formularios) usas marcadores explícitos.",
        },
        { type: "h2", text: "Annotated: tipo y metadatos juntos" },
        {
          type: "p",
          text: "La forma recomendada de añadir restricciones es `Annotated[tipo, Marcador(...)]`. El tipo sigue siendo el tipo real para tu editor y mypy; el marcador añade validación y documentación. Además, puedes definir alias reutilizables.",
        },
        {
          type: "code",
          lang: "python",
          code: `from typing import Annotated, Literal
from uuid import UUID
from fastapi import FastAPI, Path, Query, Header

app = FastAPI()

PageSize = Annotated[int, Query(ge=1, le=100, description="Elementos por página")]


@app.get("/users/{user_id}/orders")
def list_orders(
    user_id: Annotated[UUID, Path(description="Id del usuario")],
    status: Literal["pending", "paid", "shipped"] | None = None,
    limit: PageSize = 20,
    offset: Annotated[int, Query(ge=0)] = 0,
    tags: Annotated[list[str], Query()] = [],       # ?tags=a&tags=b
    q: Annotated[str | None, Query(min_length=3, max_length=50)] = None,
    x_request_id: Annotated[str | None, Header()] = None,  # cabecera X-Request-Id
):
    return {"user": user_id, "status": status, "limit": limit, "offset": offset, "tags": tags}`,
        },
        {
          type: "list",
          items: [
            "Un parámetro sin valor por defecto es **obligatorio**; con `= None` es opcional. El tipo `str | None` por sí solo no lo hace opcional: lo que importa es el valor por defecto.",
            "`Literal[...]` o un `Enum` restringen los valores aceptados y aparecen como desplegable en `/docs`.",
            "Las listas en query se escriben repitiendo la clave: `?tags=a&tags=b`. Necesitan `Query()` explícito para no confundirse con el body.",
            "`Header()` convierte guiones bajos en guiones: `x_request_id` lee `X-Request-Id`.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "El valor por defecto `[]` en una firma es normalmente un antipatrón en Python (lista mutable compartida). En parámetros de FastAPI es seguro, porque FastAPI copia los valores por defecto en cada petición.",
        },
        { type: "h2", text: "El cuerpo de la petición" },
        {
          type: "code",
          lang: "python",
          code: `from pydantic import BaseModel, Field


class OrderItem(BaseModel):
    sku: str = Field(pattern=r"^[A-Z0-9-]{3,20}$")
    quantity: int = Field(gt=0, le=1000)


class CreateOrder(BaseModel):
    items: list[OrderItem] = Field(min_length=1, max_length=50)
    note: str | None = Field(default=None, max_length=500)


@app.post("/orders", status_code=201)
def create_order(order: CreateOrder):
    total_units = sum(i.quantity for i in order.items)
    return {"items": len(order.items), "units": total_units}`,
        },
        {
          type: "p",
          text: "Con un único modelo como parámetro, FastAPI espera que el JSON del body **sea** ese modelo. Si declaras dos modelos o mezclas un modelo con valores marcados con `Body()`, el body se convierte en un objeto con una clave por parámetro. Con `Body(embed=True)` en un único modelo fuerzas ese formato anidado: `{\"order\": {...}}`. Conviene decidir el formato pronto, porque cambiarlo rompe a los clientes.",
        },
        { type: "h2", text: "Modelos para query" },
        {
          type: "p",
          text: "Cuando un endpoint tiene muchos filtros, puedes agruparlos en un modelo y declararlo como `Annotated[Filters, Query()]`. Así reutilizas la misma definición entre endpoints y puedes prohibir parámetros desconocidos con `model_config = {\"extra\": \"forbid\"}`, útil para detectar clientes que escriben mal un filtro y creen que se aplica.",
        },
        {
          type: "code",
          lang: "python",
          code: `class ProductFilters(BaseModel):
    model_config = {"extra": "forbid"}
    min_price: float | None = Field(default=None, ge=0)
    max_price: float | None = Field(default=None, ge=0)
    order_by: Literal["price", "created_at"] = "created_at"


@app.get("/products")
def search(filters: Annotated[ProductFilters, Query()]):
    return filters.model_dump(exclude_none=True)`,
        },
        { type: "h2", text: "El orden de las rutas importa" },
        {
          type: "p",
          text: "Las rutas se evalúan en el orden en que se declaran. Si defines `/users/{user_id}` antes que `/users/me`, la petición a `/users/me` encajará en la primera y fallará con 422 porque `me` no es un UUID. Declara siempre las rutas fijas antes que las parametrizadas. Si necesitas capturar rutas con barras, como rutas de archivos, usa el convertidor `{file_path:path}`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Pon límites a todo lo que viene del cliente: `max_length` en strings, `le` en números y `max_length` en listas. Una lista sin límite de un millón de elementos es una forma trivial de consumir CPU y memoria de tu servidor.",
        },
        {
          type: "p",
          text: "Un consejo final: diseña los parámetros pensando en quien consume la API. Nombres consistentes (`limit` y `offset` en todos los listados), valores por defecto sensatos y errores claros reducen el soporte que tendrás que dar. Y como todo queda en el esquema OpenAPI, los clientes generados heredarán esas decisiones, buenas o malas.",
        },
      ],
      keyTakeaways: [
        "Ruta si aparece entre llaves; body si es un modelo; query si es un tipo simple.",
        "Usa Annotated con Path, Query, Header y Body para añadir validación y documentación.",
        "Lo que hace opcional a un parámetro es su valor por defecto, no el tipo X | None.",
        "Agrupa filtros en modelos de query y prohíbe parámetros desconocidos si te conviene.",
        "Declara rutas fijas antes que rutas con parámetros y limita el tamaño de toda entrada.",
      ],
    },
    {
      slug: "fastapi-modelos-pydantic-v2",
      title: "Modelos Pydantic v2: validación, serialización y response_model",
      summary:
        "Domina BaseModel, Field, validadores, model_dump y ConfigDict, y separa modelos de entrada y salida para no filtrar datos sensibles en FastAPI.",
      skillId: "fastapi",
      level: "principiante",
      minutes: 22,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Pydantic es el sistema de tipos en tiempo de ejecución de FastAPI. Un modelo es una clase que hereda de `BaseModel` y declara campos con anotaciones. Al construirlo con datos externos, Pydantic **valida** (rechaza lo inválido) y **convierte** (acepta `\"42\"` para un `int` en modo laxo). Si algo falla, lanza un `ValidationError` con la lista de errores; FastAPI lo transforma en una respuesta 422.",
        },
        { type: "h2", text: "Campos, restricciones y tipos útiles" },
        {
          type: "code",
          lang: "python",
          code: `from datetime import datetime
from decimal import Decimal
from typing import Annotated
from pydantic import BaseModel, ConfigDict, EmailStr, Field, HttpUrl

Slug = Annotated[str, Field(pattern=r"^[a-z0-9]+(-[a-z0-9]+)*$", max_length=80)]


class ProductIn(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    name: str = Field(min_length=2, max_length=120)
    slug: Slug
    price: Decimal = Field(gt=0, max_digits=10, decimal_places=2)
    tags: list[str] = Field(default_factory=list, max_length=10)
    homepage: HttpUrl | None = None
    contact: EmailStr          # requiere: pip install "pydantic[email]"


class ProductOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)  # leer desde objetos ORM

    id: int
    name: str
    slug: str
    price: Decimal
    created_at: datetime`,
        },
        {
          type: "list",
          items: [
            "`Field(...)` añade restricciones (`gt`, `ge`, `min_length`, `pattern`) y metadatos para OpenAPI (`description`, `examples`).",
            "`default_factory=list` crea una lista nueva por instancia.",
            "`extra=\"forbid\"` rechaza campos desconocidos; por defecto se **ignoran**.",
            "`from_attributes=True` (antes `orm_mode`) permite `ProductOut.model_validate(objeto_orm)`.",
            "Usa `Decimal` para dinero: `float` no representa exactamente 0.1.",
          ],
        },
        { type: "h2", text: "Validadores personalizados" },
        {
          type: "code",
          lang: "python",
          code: `from datetime import date
from typing import Self
from pydantic import BaseModel, field_validator, model_validator


class Booking(BaseModel):
    guest: str
    check_in: date
    check_out: date

    @field_validator("guest")
    @classmethod
    def normalize_guest(cls, v: str) -> str:
        v = " ".join(v.split())
        if not v:
            raise ValueError("el nombre no puede estar vacío")
        return v.title()

    @model_validator(mode="after")
    def check_dates(self) -> Self:
        if self.check_out <= self.check_in:
            raise ValueError("check_out debe ser posterior a check_in")
        return self`,
        },
        {
          type: "p",
          text: "`field_validator` valida un campo (en modo `after` por defecto, cuando ya tiene su tipo). `model_validator(mode=\"after\")` recibe el modelo completo y es el lugar para reglas que cruzan campos. Lanza `ValueError` con un mensaje claro: Pydantic lo incluirá en el error 422. Si migras desde Pydantic v1, `@validator` y `@root_validator` están obsoletos.",
        },
        { type: "h2", text: "Serialización: model_dump y response_model" },
        {
          type: "p",
          text: "`model.model_dump()` devuelve un diccionario y `model.model_dump_json()` una cadena JSON; ambos aceptan `exclude_none`, `exclude_unset`, `include` y `exclude`. `exclude_unset=True` es clave para implementar `PATCH`: solo actualizas los campos que el cliente envió de verdad.",
        },
        {
          type: "code",
          lang: "python",
          code: `class UserIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=12)


class UserOut(BaseModel):
    id: int
    email: EmailStr


class UserPatch(BaseModel):
    email: EmailStr | None = None
    display_name: str | None = None


@app.post("/users", status_code=201)
async def create_user(data: UserIn) -> UserOut:
    user = await users.create(data.email, hash_password(data.password))
    return user          # FastAPI filtra con UserOut: el hash nunca sale


@app.patch("/users/{user_id}")
async def patch_user(user_id: int, data: UserPatch) -> UserOut:
    changes = data.model_dump(exclude_unset=True)  # {} si no envió nada
    return await users.update(user_id, **changes)`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "El tipo de retorno (o `response_model`) no es decorativo: FastAPI valida y **filtra** la respuesta con ese modelo. Si devuelves el objeto de base de datos con un `-> dict` o sin anotación, campos como `password_hash` o `is_admin` saldrán en la respuesta. Usa siempre modelos de salida explícitos.",
        },
        { type: "h2", text: "Modo laxo, modo estricto y rendimiento" },
        {
          type: "p",
          text: "Por defecto Pydantic trabaja en **modo laxo**: convierte `\"1\"` en `1` o `\"true\"` en `True`, porque los datos de query y formularios siempre llegan como texto. Con `ConfigDict(strict=True)` o `Field(strict=True)` desactivas esas conversiones, útil en APIs internas donde quieres detectar clientes descuidados. Ojo: incluso en modo laxo, Pydantic v2 **no** convierte un número en `str`, y un `float` con decimales no se acepta como `int`. El núcleo en Rust hace que la validación sea muy rápida, pero validar modelos enormes en cada petición sigue costando: no anides estructuras innecesariamente profundas.",
        },
        {
          type: "p",
          text: "Una última recomendación: trata los modelos como el **contrato público** de tu API. Cambiar el nombre de un campo de salida o volver obligatorio uno de entrada rompe a los clientes existentes. Añade campos nuevos como opcionales, marca los obsoletos con `Field(deprecated=True)` y versiona la API cuando un cambio incompatible sea inevitable. Pydantic hace que estos cambios sean explícitos y revisables en cada pull request.",
        },
      ],
      keyTakeaways: [
        "Pydantic valida y convierte datos externos; los errores se convierten en respuestas 422.",
        "Usa Field para restricciones, field_validator para un campo y model_validator para reglas cruzadas.",
        "Separa modelos de entrada, salida y patch; el tipo de retorno filtra la respuesta.",
        "model_dump(exclude_unset=True) es la base de un PATCH correcto.",
        "El modo laxo convierte texto a números o booleanos; strict=True lo desactiva.",
      ],
    },
    // ───────────────────────────── Intermedio ─────────────────────────────
    {
      slug: "fastapi-inyeccion-de-dependencias",
      title: "El sistema de dependencias de FastAPI",
      summary:
        "Usa Depends para compartir lógica, crea dependencias con yield para recursos, encadena subdependencias y entiende la caché por petición.",
      skillId: "fastapi",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El sistema de **dependencias** es probablemente la característica más potente de FastAPI. Una dependencia es cualquier *callable* (función, clase o método) cuyos parámetros FastAPI resuelve igual que los de un endpoint: puede leer query, cabeceras, body u otras dependencias. Lo que devuelve se inyecta en tu endpoint. Así compartes autenticación, sesiones de base de datos, paginación o configuración sin repetir código.",
        },
        { type: "h2", text: "Dependencias simples y reutilizables" },
        {
          type: "code",
          lang: "python",
          code: `from typing import Annotated
from fastapi import Depends, FastAPI, Query

app = FastAPI()


class Pagination:
    def __init__(
        self,
        limit: Annotated[int, Query(ge=1, le=100)] = 20,
        offset: Annotated[int, Query(ge=0)] = 0,
    ):
        self.limit = limit
        self.offset = offset


PaginationDep = Annotated[Pagination, Depends()]   # Depends() sin args usa la propia clase


@app.get("/articles")
async def list_articles(page: PaginationDep):
    return await articles.list(limit=page.limit, offset=page.offset)`,
        },
        {
          type: "p",
          text: "Definir alias como `PaginationDep` o `SessionDep` con `Annotated` es la convención moderna: las firmas quedan legibles y, si cambias la implementación, lo haces en un único sitio. Los parámetros de la dependencia (`limit`, `offset`) aparecen en la documentación OpenAPI del endpoint como si los hubieras declarado ahí.",
        },
        { type: "h2", text: "Dependencias con yield: recursos con limpieza" },
        {
          type: "p",
          text: "Si una dependencia usa `yield` en lugar de `return`, el código anterior al `yield` se ejecuta antes del endpoint y el posterior, al terminar la petición. Es el patrón para abrir y cerrar recursos como sesiones de base de datos, igual que un gestor de contexto.",
        },
        {
          type: "code",
          lang: "python",
          code: `from collections.abc import AsyncIterator
from sqlalchemy.ext.asyncio import AsyncSession


async def get_session() -> AsyncIterator[AsyncSession]:
    async with SessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise          # no te tragues la excepción: FastAPI necesita verla


SessionDep = Annotated[AsyncSession, Depends(get_session)]`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si capturas una excepción en una dependencia con `yield` y no la relanzas, ocultas el error real y el cliente puede recibir una respuesta engañosa. Captura solo para limpiar y vuelve a lanzar con `raise`.",
        },
        { type: "h2", text: "Subdependencias y caché por petición" },
        {
          type: "p",
          text: "Las dependencias pueden depender de otras, formando un **grafo** que FastAPI resuelve antes de llamar a tu endpoint. Si la misma dependencia aparece varias veces en el grafo de una petición, por defecto **se ejecuta una sola vez** y su valor se reutiliza. Esto garantiza, por ejemplo, que el endpoint y la dependencia de usuario compartan la misma sesión de base de datos. Si necesitas una ejecución nueva cada vez, usa `Depends(fn, use_cache=False)`.",
        },
        {
          type: "code",
          lang: "python",
          code: `async def get_current_user(token: TokenDep, session: SessionDep) -> User:
    user = await session.get(User, decode_token(token).sub)
    if user is None:
        raise HTTPException(status_code=401, detail="Usuario no válido")
    return user


async def require_active(user: Annotated[User, Depends(get_current_user)]) -> User:
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Cuenta desactivada")
    return user


CurrentUser = Annotated[User, Depends(require_active)]


@app.post("/articles")
async def create_article(data: ArticleIn, user: CurrentUser, session: SessionDep):
    # get_session se ejecutó UNA vez: user y session comparten sesión
    article = Article(**data.model_dump(), author_id=user.id)
    session.add(article)
    return article`,
        },
        { type: "h2", text: "Dependencias a nivel de router y de app" },
        {
          type: "p",
          text: "Cuando una dependencia no devuelve nada útil y solo verifica algo (una API key, un rol), puedes declararla en el decorador con `dependencies=[Depends(verify_key)]`, en un `APIRouter(dependencies=[...])` para todo un grupo de rutas o en `FastAPI(dependencies=[...])` para toda la aplicación. Es la forma más segura de proteger un área completa: un endpoint nuevo añadido al router queda protegido sin que nadie tenga que recordarlo.",
        },
        {
          type: "list",
          items: [
            "Las dependencias pueden ser `def` o `async def`; las síncronas se ejecutan en el pool de hilos.",
            "En tests, `app.dependency_overrides[get_session] = fake_session` sustituye cualquier dependencia sin tocar el código.",
            "Evita lógica de negocio pesada en dependencias: úsalas para obtener contexto (usuario, sesión, configuración) y deja las reglas en servicios.",
            "Para recursos que viven toda la aplicación (pools, clientes HTTP), usa `lifespan`, no una dependencia que los cree en cada petición.",
          ],
        },
        {
          type: "p",
          text: "Piensa en el grafo de dependencias como en la cadena de montaje de cada petición: cada pieza obtiene un trozo de contexto y lo pasa a la siguiente. Si un endpoint necesita cinco dependencias distintas, probablemente esté haciendo demasiado. Si dos endpoints repiten la misma combinación, crea una dependencia que las agrupe. Y recuerda que el orden de resolución es determinista: FastAPI recorre los parámetros en el orden en que aparecen, resolviendo primero las subdependencias de cada uno.",
        },
      ],
      keyTakeaways: [
        "Una dependencia es un callable cuyos parámetros FastAPI resuelve igual que los de un endpoint.",
        "Con yield, la dependencia abre un recurso antes del endpoint y lo limpia al terminar.",
        "Las dependencias forman un grafo y se cachean por petición; use_cache=False lo desactiva.",
        "Declara dependencias de verificación en routers para proteger grupos completos de rutas.",
        "dependency_overrides permite sustituir dependencias en tests.",
      ],
    },
    {
      slug: "fastapi-bases-de-datos-con-sqlalchemy-2",
      title: "Bases de datos con SQLAlchemy 2 asíncrono",
      summary:
        "Conecta FastAPI a PostgreSQL con SQLAlchemy 2: modelos con Mapped, sesiones asíncronas por petición, consultas con select y migraciones con Alembic.",
      skillId: "fastapi",
      level: "intermedio",
      minutes: 24,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "FastAPI no trae ORM, y eso es una ventaja: puedes usar el que mejor encaje. La opción más extendida es **SQLAlchemy 2**, que unificó la API de consultas, trajo tipado real con `Mapped[...]` y soporte asíncrono maduro. También existe **SQLModel**, del mismo autor que FastAPI, que combina Pydantic y SQLAlchemy en una sola clase; es cómodo para empezar, pero mezclar modelo de API y modelo de tabla tiende a complicarse en proyectos grandes.",
        },
        { type: "h2", text: "Motor, sesiones y modelos" },
        {
          type: "code",
          lang: "python",
          code: `# db.py
from datetime import datetime
from sqlalchemy import ForeignKey, String, func
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

engine = create_async_engine(
    "postgresql+asyncpg://app:secret@db:5432/app",
    pool_size=10,
    max_overflow=5,
    pool_pre_ping=True,
)
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


class Author(Base):
    __tablename__ = "authors"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    books: Mapped[list["Book"]] = relationship(back_populates="author")


class Book(Base):
    __tablename__ = "books"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200), index=True)
    isbn: Mapped[str | None] = mapped_column(String(13), unique=True)
    author_id: Mapped[int] = mapped_column(ForeignKey("authors.id"))
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())
    author: Mapped[Author] = relationship(back_populates="books")`,
        },
        {
          type: "list",
          items: [
            "`Mapped[str | None]` define una columna nullable; `Mapped[str]`, una `NOT NULL`. El tipado guía al ORM y a tu editor.",
            "`expire_on_commit=False` evita que, tras un commit, acceder a un atributo dispare una consulta implícita, que en modo async lanza error.",
            "`pool_pre_ping=True` detecta conexiones muertas antes de usarlas.",
            "Un único `engine` por proceso, creado al arrancar; una **sesión por petición**.",
          ],
        },
        { type: "h2", text: "Consultas con el estilo 2.0" },
        {
          type: "code",
          lang: "python",
          code: `from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload


@app.get("/authors/{author_id}/books")
async def author_books(author_id: int, session: SessionDep) -> list[BookOut]:
    stmt = (
        select(Book)
        .where(Book.author_id == author_id)
        .order_by(Book.created_at.desc())
        .limit(50)
    )
    return list(await session.scalars(stmt))


@app.get("/authors")
async def authors_with_books(session: SessionDep) -> list[AuthorWithBooks]:
    # selectinload evita N+1: 2 consultas en total, no 1 + N
    stmt = select(Author).options(selectinload(Author.books))
    return list(await session.scalars(stmt))


@app.post("/books", status_code=201)
async def create_book(data: BookIn, session: SessionDep) -> BookOut:
    book = Book(**data.model_dump())
    session.add(book)
    try:
        await session.flush()          # obtiene el id y detecta violaciones ya
    except IntegrityError:
        raise HTTPException(status_code=409, detail="ISBN duplicado")
    return book`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "En modo asíncrono las relaciones perezosas (lazy loading) no funcionan como en el código síncrono: acceder a `author.books` sin haberlo cargado lanza `MissingGreenlet`. Carga relaciones de forma explícita con `selectinload` o `joinedload`, que además evita el problema N+1.",
        },
        { type: "h2", text: "Migraciones con Alembic" },
        {
          type: "code",
          lang: "bash",
          code: `pip install alembic
alembic init -t async migrations       # plantilla asíncrona
# en migrations/env.py: target_metadata = Base.metadata
alembic revision --autogenerate -m "crea tablas authors y books"
alembic upgrade head`,
        },
        {
          type: "p",
          text: "Revisa siempre la migración generada: `--autogenerate` no detecta todo (por ejemplo, renombrados de columnas aparecen como borrar y crear, con pérdida de datos). Ejecuta las migraciones como un paso del despliegue, no dentro del arranque de cada réplica, para que varias instancias no intenten migrar a la vez. Nunca uses `Base.metadata.create_all` en producción salvo en tests.",
        },
        { type: "h2", text: "¿Async o sync?" },
        {
          type: "p",
          text: "SQLAlchemy asíncrono con `asyncpg` encaja de forma natural con endpoints `async def`. Pero el modo síncrono con `psycopg` y endpoints `def` también es perfectamente válido: FastAPI los ejecuta en su pool de hilos. Lo que no debes hacer es mezclar: una sesión síncrona dentro de un `async def` bloquea el event loop. Elige un modelo y sé consistente. Y dimensiona el pool: si tienes 4 réplicas con `pool_size=10` y `max_overflow=5`, puedes abrir hasta 60 conexiones; asegúrate de que PostgreSQL (o PgBouncer) las admita.",
        },
        {
          type: "p",
          text: "Por último, separa el modelo de tabla del modelo de API. Un `Book` de SQLAlchemy y un `BookOut` de Pydantic se parecen, pero evolucionan por razones distintas: la tabla cambia con las necesidades de almacenamiento y el modelo de salida con el contrato público. Mantenerlos separados, con `from_attributes=True` para convertir uno en otro, evita que una columna nueva aparezca por accidente en la respuesta de la API. Para consultas de solo lectura muy frecuentes, considera también seleccionar columnas concretas en lugar de entidades completas.",
        },
      ],
      keyTakeaways: [
        "Usa un engine por proceso y una sesión por petición inyectada con una dependencia yield.",
        "SQLAlchemy 2 tipa columnas con Mapped y consulta con select(), scalars() y session.get().",
        "En async, carga relaciones explícitamente con selectinload o joinedload para evitar errores y N+1.",
        "Gestiona el esquema con migraciones de Alembic revisadas, ejecutadas como paso de despliegue.",
        "No mezcles sesiones síncronas en endpoints async y dimensiona el pool de conexiones.",
      ],
    },
    {
      slug: "fastapi-autenticacion-oauth2-y-jwt",
      title: "Autenticación con OAuth2, JWT y scopes",
      summary:
        "Implementa login con OAuth2PasswordBearer, hashea contraseñas con Argon2, emite y valida JWT con PyJWT y autoriza endpoints con scopes.",
      skillId: "fastapi",
      level: "intermedio",
      minutes: 25,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "FastAPI incluye utilidades en `fastapi.security` que implementan los flujos de OAuth2 y se integran con la documentación: el botón **Authorize** de `/docs` funciona solo con declararlas. El flujo más común para una API propia es el **password flow** con tokens **JWT**: el cliente envía usuario y contraseña a `/token`, recibe un access token y lo adjunta en `Authorization: Bearer ...` en cada petición.",
        },
        { type: "h2", text: "Hash de contraseñas y emisión del token" },
        {
          type: "code",
          lang: "python",
          code: `from datetime import UTC, datetime, timedelta
from typing import Annotated
import jwt                                   # pip install pyjwt
from pwdlib import PasswordHash              # pip install "pwdlib[argon2]"
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm

password_hash = PasswordHash.recommended()   # Argon2id
SECRET_KEY = settings.jwt_secret              # 32+ bytes aleatorios, desde el entorno
ALGORITHM = "HS256"

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="token",
    scopes={"orders:read": "Leer pedidos", "orders:write": "Crear pedidos", "admin": "Administración"},
)


def create_access_token(sub: str, scopes: list[str], minutes: int = 15) -> str:
    now = datetime.now(UTC)
    payload = {"sub": sub, "scopes": scopes, "iat": now, "exp": now + timedelta(minutes=minutes)}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


@app.post("/token")
async def login(form: Annotated[OAuth2PasswordRequestForm, Depends()], session: SessionDep):
    user = await users.get_by_email(session, form.username)
    if not user or not password_hash.verify(form.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario o contraseña incorrectos",
            headers={"WWW-Authenticate": "Bearer"},
        )
    granted = [s for s in form.scopes if s in user.allowed_scopes]
    return {"access_token": create_access_token(str(user.id), granted), "token_type": "bearer"}`,
        },
        {
          type: "p",
          text: "`OAuth2PasswordRequestForm` lee un formulario (`application/x-www-form-urlencoded`) con `username`, `password` y `scope`, tal como exige la especificación; por eso necesitas `python-multipart`, que ya viene con `fastapi[standard]`. La documentación oficial de FastAPI recomienda hoy **PyJWT** para los tokens y **pwdlib** con Argon2 para las contraseñas, en lugar de las antiguas `python-jose` y `passlib`, que dejaron de mantenerse activamente.",
        },
        { type: "h2", text: "Validar el token y autorizar por scopes" },
        {
          type: "code",
          lang: "python",
          code: `from fastapi import Security
from fastapi.security import SecurityScopes


async def get_current_user(
    security_scopes: SecurityScopes,
    token: Annotated[str, Depends(oauth2_scheme)],
    session: SessionDep,
) -> User:
    auth_value = f'Bearer scope="{security_scopes.scope_str}"' if security_scopes.scopes else "Bearer"
    unauthorized = HTTPException(401, "No se pudo validar el token", {"WWW-Authenticate": auth_value})
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.InvalidTokenError:          # firma inválida, expirado, mal formado...
        raise unauthorized
    user = await session.get(User, int(payload["sub"]))
    if user is None or not user.is_active:
        raise unauthorized
    token_scopes = set(payload.get("scopes", []))
    missing = [s for s in security_scopes.scopes if s not in token_scopes]
    if missing:
        raise HTTPException(403, "Permisos insuficientes", {"WWW-Authenticate": auth_value})
    return user


@app.get("/orders")
async def my_orders(user: Annotated[User, Security(get_current_user, scopes=["orders:read"])]):
    return await orders.for_user(user.id)`,
        },
        {
          type: "p",
          text: "`Security` es como `Depends` pero acepta `scopes`. FastAPI **acumula** los scopes de toda la cadena: si un router exige `orders:read` y el endpoint añade `orders:write`, `SecurityScopes.scopes` contendrá ambos. El tutorial oficial responde 401 cuando faltan scopes; aquí usamos 403, que es lo que recomienda la RFC 6750 para `insufficient_scope`: el usuario está autenticado, pero no autorizado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Pasa siempre `algorithms=[...]` explícitamente a `jwt.decode`. Aceptar el algoritmo que indica el propio token permite ataques de confusión de algoritmos. Y recuerda que el payload de un JWT es legible por cualquiera: no guardes ahí datos sensibles.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Access tokens de vida corta (5–15 minutos) y refresh tokens rotativos y revocables guardados hasheados.",
            "Mismo mensaje de error si el usuario no existe o la contraseña es incorrecta, para no permitir enumerar cuentas.",
            "Rate limiting en `/token` contra fuerza bruta (en el proxy o con librerías como slowapi).",
            "Si varios servicios verifican tokens, usa claves asimétricas (RS256 o EdDSA) para que solo el emisor tenga la clave privada.",
            "Para login con Google, GitHub o un IdP corporativo, delega en OpenID Connect con una librería como Authlib en lugar de implementar el flujo a mano.",
          ],
        },
        {
          type: "p",
          text: "Recuerda que la autenticación es una de las áreas donde menos conviene improvisar. Si tu producto necesita registro social, MFA o recuperación de cuenta con todas las garantías, valora un proveedor de identidad gestionado (Auth0, Keycloak, Cognito, Entra ID) y deja que tu API solo **verifique** tokens. Tu código se reduce a validar firma, emisor, audiencia y scopes, que es justo la parte que acabas de aprender.",
        },
      ],
      keyTakeaways: [
        "OAuth2PasswordBearer extrae el token Bearer y conecta la seguridad con /docs.",
        "Hashea con Argon2 (pwdlib) y firma tokens con PyJWT, fijando siempre los algoritmos.",
        "Security con scopes acumula los permisos requeridos en toda la cadena de dependencias.",
        "Usa 401 para tokens inválidos y 403 cuando faltan permisos.",
        "Tokens cortos, refresh revocables y rate limiting en el login.",
      ],
    },
    {
      slug: "fastapi-errores-tareas-en-segundo-plano-y-openapi",
      title: "Errores, tareas en segundo plano y documentación OpenAPI",
      summary:
        "Diseña respuestas de error consistentes con HTTPException y handlers, usa BackgroundTasks con criterio y enriquece la documentación OpenAPI.",
      skillId: "fastapi",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Una API profesional se reconoce por cómo falla. Los clientes necesitan códigos de estado coherentes y un formato de error predecible para mostrar mensajes útiles o reintentar. FastAPI te da tres herramientas: `HTTPException` para errores esperados, **exception handlers** para traducir errores de dominio y el error automático de validación 422.",
        },
        { type: "h2", text: "HTTPException y errores de dominio" },
        {
          type: "code",
          lang: "python",
          code: `from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse


class DomainError(Exception):
    status_code = 400
    code = "domain_error"

    def __init__(self, message: str):
        self.message = message


class InsufficientStock(DomainError):
    status_code = 409
    code = "insufficient_stock"


app = FastAPI()


@app.exception_handler(DomainError)
async def domain_error_handler(request: Request, exc: DomainError) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": {"code": exc.code, "message": exc.message}},
    )


@app.post("/orders")
async def create_order(data: OrderIn):
    if not await inventory.reserve(data.sku, data.quantity):
        raise InsufficientStock(f"No hay {data.quantity} unidades de {data.sku}")
    ...`,
        },
        {
          type: "p",
          text: "Lanzar excepciones de dominio desde los servicios, en lugar de `HTTPException`, mantiene la lógica de negocio independiente de HTTP: el mismo servicio puede usarse desde un worker o un comando de consola. El handler registrado decide cómo se traduce a HTTP. Un handler para la clase base cubre todas sus subclases.",
        },
        { type: "h2", text: "Errores de validación" },
        {
          type: "p",
          text: "Cuando la entrada no cumple los tipos, FastAPI responde 422 con `{\"detail\": [...]}`, donde cada error tiene `loc` (dónde: `[\"body\", \"items\", 0, \"quantity\"]`), `msg` (mensaje legible) y `type` (código estable como `int_parsing` o `missing`). Si tu organización usa otro formato, sobrescribe el handler de `RequestValidationError`, pero conserva `loc` y `type`, que son lo que los clientes usan para marcar el campo erróneo en un formulario.",
        },
        {
          type: "code",
          lang: "python",
          code: `from fastapi.exceptions import RequestValidationError


@app.exception_handler(RequestValidationError)
async def validation_handler(request: Request, exc: RequestValidationError):
    errors = [
        {"field": ".".join(str(p) for p in e["loc"][1:]), "type": e["type"], "message": e["msg"]}
        for e in exc.errors()
    ]
    return JSONResponse(status_code=422, content={"error": {"code": "validation_error", "fields": errors}})`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "No registres un handler para `Exception` que devuelva `str(exc)` al cliente: filtrarías detalles internos (consultas SQL, rutas, nombres de tablas). Para errores inesperados, registra el error completo en los logs con un id de correlación y devuelve un 500 genérico con ese id.",
        },
        { type: "h2", text: "BackgroundTasks" },
        {
          type: "code",
          lang: "python",
          code: `from fastapi import BackgroundTasks


def send_welcome_email(email: str) -> None:
    mailer.send(to=email, template="welcome")


@app.post("/signup", status_code=201)
async def signup(data: SignupIn, tasks: BackgroundTasks, session: SessionDep) -> UserOut:
    user = await users.create(session, data)
    tasks.add_task(send_welcome_email, user.email)   # se ejecuta tras enviar la respuesta
    return user`,
        },
        {
          type: "p",
          text: "`BackgroundTasks` ejecuta funciones **después de enviar la respuesta**, en el mismo proceso. Es perfecto para trabajo corto y prescindible: un correo de bienvenida, invalidar una caché o registrar una métrica. No es una cola: si el proceso se reinicia, la tarea se pierde; no hay reintentos ni visibilidad. Para trabajo importante o pesado (cobros, informes, procesamiento de vídeo) usa una cola real como Celery, ARQ, Dramatiq o un servicio gestionado.",
        },
        { type: "h2", text: "Documentación OpenAPI que ayuda" },
        {
          type: "code",
          lang: "python",
          code: `app = FastAPI(
    title="API Tienda",
    version="2.3.0",
    openapi_tags=[{"name": "orders", "description": "Gestión de pedidos"}],
)


@app.get(
    "/orders/{order_id}",
    tags=["orders"],
    summary="Obtener un pedido",
    responses={404: {"description": "El pedido no existe"}},
)
async def get_order(order_id: int) -> OrderOut:
    """Devuelve el pedido si pertenece al usuario autenticado."""
    ...`,
        },
        {
          type: "p",
          text: "Las etiquetas agrupan endpoints, el docstring se convierte en la descripción y `responses` documenta errores además del caso feliz. Como el esquema `/openapi.json` es preciso, puedes **generar clientes** tipados en TypeScript o Kotlin con herramientas como openapi-generator o Hey API. Configura `generate_unique_id_function` para que los nombres de las funciones generadas sean legibles.",
        },
        {
          type: "p",
          text: "Para cerrar, define un **formato de error único** para toda la organización y documéntalo en el esquema. El estándar RFC 9457 (Problem Details for HTTP APIs) propone campos como `type`, `title`, `status` y `detail`, y cada vez más clientes y gateways lo entienden. Sea cual sea tu elección, lo importante es la consistencia: un cliente no debería necesitar tres parsers distintos para los errores de tu API.",
        },
      ],
      keyTakeaways: [
        "Lanza excepciones de dominio desde servicios y tradúcelas a HTTP con exception handlers.",
        "Los errores de validación 422 incluyen loc, msg y type; conserva loc y type si cambias el formato.",
        "Nunca devuelvas str(exc) al cliente en errores inesperados.",
        "BackgroundTasks sirve para trabajo corto tras la respuesta; no es una cola con reintentos.",
        "Enriquece OpenAPI con tags, summary y responses para generar clientes tipados.",
      ],
    },
    // ───────────────────────────── Avanzado ─────────────────────────────
    {
      slug: "fastapi-async-y-concurrencia",
      title: "Async y concurrencia en FastAPI",
      summary:
        "Entiende el event loop, el pool de hilos de def, cómo no bloquear, cómo hacer llamadas concurrentes y cómo compartir recursos con lifespan.",
      skillId: "fastapi",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "FastAPI puede atender miles de conexiones concurrentes con un solo proceso, pero solo si respetas las reglas de la programación asíncrona. La mayoría de los problemas de rendimiento en FastAPI no vienen del framework, sino de código que bloquea el event loop sin que nadie lo note hasta que llega la carga real.",
        },
        { type: "h2", text: "Cómo ejecuta FastAPI tu código" },
        {
          type: "list",
          items: [
            "Cada worker de Uvicorn tiene **un event loop** en un hilo. Las corrutinas (`async def`) se turnan en él: cada `await` cede el control para que otra petición avance.",
            "Las funciones `def` (endpoints y dependencias) se ejecutan en un **pool de hilos** de AnyIO, con 40 hilos por defecto. Mientras esperan I/O, el loop sigue libre.",
            "Si una corrutina hace trabajo bloqueante (I/O síncrono o CPU intensiva) sin `await`, **ninguna otra petición del worker avanza** hasta que termina.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `import asyncio, time
import httpx
from fastapi.concurrency import run_in_threadpool


@app.get("/malo")
async def malo():
    time.sleep(2)                 # bloquea el event loop: todo el worker se congela
    return {"ok": True}


@app.get("/bien-async")
async def bien_async():
    await asyncio.sleep(2)        # cede el control: otras peticiones avanzan
    return {"ok": True}


@app.get("/bien-sync")
def bien_sync():
    time.sleep(2)                 # corre en el pool de hilos
    return {"ok": True}


@app.get("/legacy")
async def legacy():
    # librería bloqueante dentro de async: muévela a un hilo
    data = await run_in_threadpool(legacy_sdk.fetch_report, "2026-Q4")
    return data`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Trabajo intensivo de CPU (redimensionar imágenes, inferencia de modelos, cifrado masivo) tampoco debe ir en el event loop. Por el GIL, los hilos no aceleran CPU en Python estándar; usa un `ProcessPoolExecutor`, una cola con workers separados o un servicio dedicado.",
        },
        { type: "h2", text: "Concurrencia dentro de una petición" },
        {
          type: "p",
          text: "Si un endpoint necesita datos de tres servicios independientes, llamarlos uno tras otro suma latencias. Con `asyncio.TaskGroup` (Python 3.11+) los lanzas a la vez y, si uno falla, los demás se cancelan de forma limpia. Combínalo con `asyncio.timeout` para no esperar indefinidamente.",
        },
        {
          type: "code",
          lang: "python",
          code: `@app.get("/dashboard")
async def dashboard(user: CurrentUser, request: Request):
    client: httpx.AsyncClient = request.state.http
    async with asyncio.timeout(3):
        async with asyncio.TaskGroup() as tg:
            orders = tg.create_task(client.get(f"/orders?user={user.id}"))
            points = tg.create_task(client.get(f"/loyalty/{user.id}"))
            recs = tg.create_task(client.get(f"/recommendations/{user.id}"))
    return {
        "orders": orders.result().json(),
        "points": points.result().json(),
        "recommendations": recs.result().json(),
    }`,
        },
        { type: "h2", text: "Recursos compartidos con lifespan" },
        {
          type: "p",
          text: "Crear un cliente HTTP o un pool de conexiones en cada petición es caro y agota sockets. El patrón correcto es crearlos **una vez** al arrancar y cerrarlos al apagar, con la función `lifespan`. Lo que devuelvas en el `yield` como diccionario queda accesible en `request.state`.",
        },
        {
          type: "code",
          lang: "python",
          code: `from contextlib import asynccontextmanager


@asynccontextmanager
async def lifespan(app: FastAPI):
    http = httpx.AsyncClient(base_url="http://internal-api", timeout=5.0)
    await warm_up_cache()
    yield {"http": http}          # la app atiende peticiones aquí
    await http.aclose()           # al apagar: cierre ordenado
    await engine.dispose()


app = FastAPI(lifespan=lifespan)`,
        },
        { type: "h2", text: "Errores sutiles de concurrencia" },
        {
          type: "list",
          items: [
            "**Estado global mutable**: un diccionario a nivel de módulo es compartido por todas las peticiones del worker y no por los demás workers. Para estado compartido real usa Redis o la base de datos.",
            "**Sesiones compartidas**: una `AsyncSession` no es segura para uso concurrente; no la compartas entre tareas de un `TaskGroup`.",
            "**Fire and forget**: `asyncio.create_task` sin guardar la referencia puede hacer que la tarea sea recolectada; y sus excepciones se pierden.",
            "**Pool de hilos agotado**: 40 endpoints `def` lentos simultáneos saturan el pool y el resto espera. Mide antes de subir el límite.",
            "**Cancelación**: si el cliente se desconecta o vence un timeout, tu corrutina recibe `CancelledError`; no lo captures sin relanzarlo.",
          ],
        },
        {
          type: "p",
          text: "Para detectar bloqueos, activa el modo debug de asyncio en desarrollo (`PYTHONASYNCIODEBUG=1`), que avisa de corrutinas que tardan más de 100 ms sin ceder, y usa perfiles como py-spy en entornos de prueba de carga.",
        },
        {
          type: "p",
          text: "Finalmente, mide antes de concluir que necesitas más workers o más hardware. Una prueba de carga con herramientas como Locust o k6, mirando latencia p95 y p99 por endpoint, suele revelar que el problema es un único endpoint que bloquea el loop o una consulta sin índice. Arreglar eso rinde mucho más que duplicar réplicas.",
        },
      ],
      keyTakeaways: [
        "async def corre en el event loop; def en un pool de 40 hilos de AnyIO por defecto.",
        "Nunca bloquees en async def: usa librerías async, run_in_threadpool o procesos para CPU.",
        "TaskGroup y asyncio.timeout permiten llamadas concurrentes seguras dentro de una petición.",
        "Crea clientes y pools una vez en lifespan y ciérralos al apagar.",
        "Evita estado global mutable y no compartas sesiones entre tareas concurrentes.",
      ],
    },
    {
      slug: "fastapi-arquitectura-routers-y-configuracion",
      title: "Arquitectura de proyectos: routers, configuración y middleware",
      summary:
        "Estructura una aplicación FastAPI grande con APIRouter, capas de servicio, configuración tipada con pydantic-settings y middleware propio.",
      skillId: "fastapi",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Un `main.py` de 2000 líneas funciona hasta que deja de funcionar. Como FastAPI no impone estructura, cada equipo debe elegir una. La que mejor escala en la práctica organiza el código por **dominio** y separa tres capas: rutas (HTTP), servicios (reglas de negocio) y repositorios (acceso a datos).",
        },
        { type: "h2", text: "Una estructura que escala" },
        {
          type: "code",
          lang: "text",
          code: `app/
  main.py              # crea la app, lifespan, incluye routers
  core/
    config.py          # Settings con pydantic-settings
    security.py        # tokens, hashing
    db.py              # engine, SessionLocal, get_session
  orders/
    router.py          # endpoints: delgados, solo HTTP
    schemas.py         # modelos Pydantic de entrada y salida
    models.py          # modelos SQLAlchemy
    service.py         # reglas de negocio, sin FastAPI
    repository.py      # consultas
  users/
    ...
tests/
  conftest.py
  orders/test_router.py`,
        },
        { type: "h2", text: "APIRouter" },
        {
          type: "code",
          lang: "python",
          code: `# app/orders/router.py
from fastapi import APIRouter, Security

router = APIRouter(
    prefix="/orders",
    tags=["orders"],
    dependencies=[Security(get_current_user, scopes=["orders:read"])],
    responses={401: {"description": "No autenticado"}},
)


@router.get("/{order_id}")
async def get_order(order_id: int, service: OrderServiceDep) -> OrderOut:
    return await service.get(order_id)


# app/main.py
from app.orders.router import router as orders_router

app = FastAPI(lifespan=lifespan)
app.include_router(orders_router, prefix="/api/v1")`,
        },
        {
          type: "p",
          text: "Cada router aporta prefijo, etiquetas, dependencias y respuestas comunes. `include_router` puede añadir otro prefijo, lo que facilita el **versionado** (`/api/v1`, `/api/v2`). Un detalle importante: incluye los routers después de declarar sus rutas, porque `include_router` copia las rutas existentes en ese momento.",
        },
        { type: "h2", text: "Configuración tipada con pydantic-settings" },
        {
          type: "code",
          lang: "python",
          code: `# app/core/config.py
from functools import lru_cache
from pydantic import PostgresDsn, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="APP_", extra="ignore")

    environment: str = "development"
    database_url: PostgresDsn
    jwt_secret: SecretStr
    cors_origins: list[str] = []
    docs_enabled: bool = True


@lru_cache
def get_settings() -> Settings:
    return Settings()   # falla al arrancar si falta APP_DATABASE_URL


SettingsDep = Annotated[Settings, Depends(get_settings)]`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`SecretStr` evita que el secreto aparezca en logs o en `repr`: hay que llamar a `.get_secret_value()` explícitamente. Y como `get_settings` es una dependencia, en los tests puedes sobrescribirla con `dependency_overrides` para usar otra configuración.",
        },
        { type: "h2", text: "Servicios desacoplados de HTTP" },
        {
          type: "p",
          text: "Los servicios reciben sus dependencias por constructor (una sesión, un cliente) y no importan nada de FastAPI. Así los puedes usar desde un worker, un script de migración de datos o un test unitario sin levantar la aplicación. La dependencia que los construye vive en el router: `def get_order_service(session: SessionDep) -> OrderService: return OrderService(OrderRepository(session))`.",
        },
        { type: "h2", text: "Middleware" },
        {
          type: "code",
          lang: "python",
          code: `import time, uuid, logging

logger = logging.getLogger("app")


@app.middleware("http")
async def request_context(request: Request, call_next):
    request_id = request.headers.get("x-request-id") or str(uuid.uuid4())
    start = time.perf_counter()
    response = await call_next(request)
    elapsed_ms = (time.perf_counter() - start) * 1000
    response.headers["X-Request-Id"] = request_id
    logger.info("request", extra={"id": request_id, "path": request.url.path,
                                  "status": response.status_code, "ms": round(elapsed_ms, 1)})
    return response`,
        },
        {
          type: "p",
          text: "El middleware envuelve todas las peticiones, incluidas las que fallan en validación y las rutas inexistentes. Úsalo para preocupaciones transversales: ids de correlación, métricas, cabeceras. Los middlewares se ejecutan en orden inverso al que se añaden: el último añadido es el más externo. Para lógica que necesita saber qué endpoint se ejecuta o qué usuario está autenticado, una dependencia es mejor herramienta que un middleware. Y si necesitas máximo rendimiento o soporte de streaming sin sorpresas, escribe middleware ASGI puro en lugar de `BaseHTTPMiddleware`.",
        },
        {
          type: "p",
          text: "Ninguna estructura es perfecta para todos los casos. En un microservicio pequeño con cinco endpoints, separar router, servicio y repositorio por dominio puede ser excesivo; en un monolito con veinte dominios es imprescindible. Lo importante es que las reglas sean explícitas y que el equipo las siga. Documenta la estructura en el README del proyecto, añade un linter como Ruff con reglas de importación para evitar dependencias cruzadas entre dominios y revisa estas decisiones cuando el proyecto crezca. Un buen indicador es este: si para cambiar una regla de negocio tienes que tocar archivos de cinco carpetas distintas, la estructura no está alineada con cómo evoluciona tu producto.",
        },
      ],
      keyTakeaways: [
        "Organiza por dominio con capas de router, servicio y repositorio.",
        "APIRouter agrupa prefijos, tags y dependencias; include_router facilita el versionado.",
        "pydantic-settings valida la configuración al arrancar; usa SecretStr para secretos.",
        "Los servicios no deben depender de FastAPI para poder reutilizarlos y probarlos.",
        "El middleware es para lo transversal; lo que depende del endpoint va en dependencias.",
      ],
    },
    // ───────────────────────────── En producción ─────────────────────────────
    {
      slug: "fastapi-testing-con-testclient-y-pytest",
      title: "Testing con TestClient, pytest y dependency_overrides",
      summary:
        "Prueba APIs FastAPI con TestClient y pytest, sustituye dependencias con dependency_overrides, usa fixtures y escribe tests asíncronos con httpx.",
      skillId: "fastapi",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "FastAPI es especialmente fácil de probar: `TestClient` ejecuta tu aplicación en memoria, sin servidor ni red, y te permite hacer peticiones como si fueras un cliente real. Combinado con **pytest** y sus **fixtures**, y con `dependency_overrides` para sustituir dependencias, obtienes tests rápidos que verifican el comportamiento HTTP completo: validación, autenticación, serialización y códigos de estado.",
        },
        { type: "h2", text: "Primer test" },
        {
          type: "code",
          lang: "python",
          code: `# tests/test_books.py
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_get_book_returns_404_when_missing():
    response = client.get("/books/9999")
    assert response.status_code == 404
    assert response.json() == {"detail": "Libro no encontrado"}


def test_invalid_id_is_422():
    response = client.get("/books/abc")
    assert response.status_code == 422
    error = response.json()["detail"][0]
    assert error["loc"] == ["path", "book_id"]
    assert error["type"] == "int_parsing"`,
        },
        {
          type: "p",
          text: "`TestClient` está construido sobre httpx, así que la API es la misma: `client.post(url, json=...)`, `headers=`, `params=`. Fíjate en que el test verifica el `type` del error y no el mensaje en inglés: los códigos son estables, los textos pueden cambiar entre versiones de Pydantic.",
        },
        { type: "h2", text: "Fixtures y sustitución de dependencias" },
        {
          type: "code",
          lang: "python",
          code: `# tests/conftest.py
import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.core.db import get_session
from app.core.security import get_current_user


@pytest.fixture
def fake_user():
    return User(id=1, email="ana@example.com", is_active=True, allowed_scopes=["orders:read"])


@pytest.fixture
def client(db_session, fake_user):
    app.dependency_overrides[get_session] = lambda: db_session
    app.dependency_overrides[get_current_user] = lambda: fake_user
    with TestClient(app) as c:      # "with" ejecuta el lifespan
        yield c
    app.dependency_overrides.clear()  # no contamines otros tests


def test_create_order(client):
    response = client.post("/api/v1/orders", json={"items": [{"sku": "ABC-1", "quantity": 2}]})
    assert response.status_code == 201
    assert response.json()["units"] == 2`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Olvidar `app.dependency_overrides.clear()` hace que una sustitución se filtre a los tests siguientes, y tendrás tests que pasan o fallan según el orden de ejecución. Hazlo siempre en el teardown de la fixture.",
        },
        {
          type: "p",
          text: "Sustituir `get_current_user` es ideal para probar la lógica de los endpoints sin generar tokens. Pero escribe también algunos tests **sin** esa sustitución, que generen un token real y verifiquen 401 sin token, 401 con token caducado y 403 sin el scope necesario. La seguridad es justo lo que no quieres dejar fuera de las pruebas.",
        },
        { type: "h2", text: "Base de datos real en los tests" },
        {
          type: "p",
          text: "Los mocks del ORM esconden errores reales: restricciones únicas, tipos, consultas mal escritas. Lo recomendable es probar contra el mismo motor que en producción (por ejemplo PostgreSQL con Testcontainers o un servicio en CI) y aislar cada test dentro de una transacción que se revierte al final. Así cada test empieza con la base limpia y la suite puede ejecutarse en paralelo con `pytest-xdist`, usando una base por worker.",
        },
        { type: "h2", text: "Tests asíncronos" },
        {
          type: "code",
          lang: "python",
          code: `import pytest
from httpx import ASGITransport, AsyncClient


@pytest.mark.anyio
async def test_dashboard_async():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/health")
    assert response.status_code == 200`,
        },
        {
          type: "p",
          text: "Si tus tests necesitan hacer `await` (por ejemplo, para preparar datos con una sesión asíncrona), usa `httpx.AsyncClient` con `ASGITransport` y el plugin de AnyIO o `pytest-asyncio`. Ten en cuenta que `ASGITransport` no ejecuta el lifespan por sí solo; si lo necesitas, usa una utilidad como `asgi-lifespan` o prepara los recursos en la fixture.",
        },
        {
          type: "list",
          items: [
            "Usa servicios falsos simples (una clase con la misma interfaz) en lugar de mocks profundos; son más legibles y menos frágiles.",
            "Verifica el contrato: códigos de estado, forma del JSON y cabeceras, además de los efectos en la base de datos.",
            "Ejecuta `pytest --cov` en CI y fija un mínimo razonable, pero prioriza cubrir caminos de error.",
            "Prueba el esquema OpenAPI con una prueba de snapshot para detectar cambios incompatibles en la API.",
          ],
        },
        {
          type: "p",
          text: "Una suite de tests que tarda veinte minutos deja de ejecutarse en local. Mantén los tests rápidos: crea el esquema una vez por sesión de pytest, reutiliza el engine, usa transacciones por test y reserva los escenarios lentos (por ejemplo, integraciones con servicios externos) para un job separado de CI. Un test inestable es un bug: investígalo en lugar de reintentarlo hasta que pase.",
        },
      ],
      keyTakeaways: [
        "TestClient ejecuta la app en memoria con la API de httpx; úsalo con with para activar el lifespan.",
        "dependency_overrides sustituye dependencias; límpialo siempre al terminar cada test.",
        "Prueba también la seguridad real: 401 sin token o con token caducado y 403 sin scopes.",
        "Usa la misma base de datos que en producción y aísla cada test con transacciones.",
        "Para tests async usa httpx.AsyncClient con ASGITransport.",
      ],
    },
    {
      slug: "fastapi-despliegue-y-seguridad",
      title: "Despliegue con Uvicorn y seguridad en producción",
      summary:
        "Despliega FastAPI con Uvicorn y Docker, elige workers y réplicas, configura proxies y endurece la API con CORS, límites y buenas prácticas.",
      skillId: "fastapi",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Llevar FastAPI a producción implica decisiones sobre procesos, contenedores, proxies y seguridad. Ninguna es complicada por separado, pero juntas determinan si tu servicio aguanta un pico de tráfico, se reinicia sin perder peticiones y resiste los abusos habituales en Internet.",
        },
        { type: "h2", text: "Procesos y workers" },
        {
          type: "code",
          lang: "bash",
          code: `# Un proceso con varios workers (máquina virtual o servidor sin orquestador)
fastapi run app/main.py --port 8000 --workers 4

# Equivalente con uvicorn directamente, detrás de un proxy de confianza
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4 \\
  --proxy-headers --forwarded-allow-ips="10.0.0.0/8" --timeout-graceful-shutdown 20`,
        },
        {
          type: "p",
          text: "Cada worker es un proceso independiente con su propio event loop y su propia memoria. En una máquina sin orquestador, un punto de partida razonable es un worker por núcleo. En **Kubernetes** o servicios como Cloud Run y ECS, la recomendación es distinta: **un proceso por contenedor** y escalar con réplicas, porque el orquestador ya gestiona reinicios, balanceo y métricas por réplica. Si usas Gunicorn como gestor de procesos, combínalo con el paquete `uvicorn-worker`.",
        },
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
CMD ["fastapi", "run", "app/main.py", "--port", "8000", "--proxy-headers"]`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Usa la forma exec del `CMD` (lista JSON) para que el proceso reciba SIGTERM directamente y pueda hacer un apagado ordenado: Uvicorn deja de aceptar conexiones, termina las peticiones en curso y ejecuta la parte final del lifespan.",
        },
        { type: "h2", text: "Detrás de un proxy" },
        {
          type: "p",
          text: "En producción casi siempre hay un balanceador o proxy (Nginx, Traefik, un load balancer en la nube) delante. Ese proxy termina TLS y reenvía la petición con cabeceras `X-Forwarded-For` y `X-Forwarded-Proto`. Con `--proxy-headers` y `--forwarded-allow-ips` restringido a la IP del proxy, Uvicorn usa la IP real del cliente y el esquema `https` correcto para generar URLs. Nunca confíes en esas cabeceras desde cualquier origen: un atacante podría falsificar su IP. Si sirves la API bajo un subpath, configura `root_path` para que `/docs` funcione.",
        },
        { type: "h2", text: "Endurecer la API" },
        {
          type: "code",
          lang: "python",
          code: `from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

settings = get_settings()
app = FastAPI(
    lifespan=lifespan,
    docs_url="/docs" if settings.docs_enabled else None,
    redoc_url=None,
    openapi_url="/openapi.json" if settings.docs_enabled else None,
)
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["api.tienda.example.com"])
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,      # lista explícita, nunca "*" con credenciales
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)`,
        },
        {
          type: "list",
          items: [
            "**Modelos de salida** en todos los endpoints para no filtrar campos sensibles.",
            "**Autorización por recurso**: comprueba que el pedido pertenece al usuario antes de devolverlo; los IDOR son la vulnerabilidad más común en APIs.",
            "**Límites**: tamaño máximo del body en el proxy (por ejemplo `client_max_body_size` en Nginx), longitudes en Pydantic, paginación obligatoria y timeouts en llamadas salientes.",
            "**Rate limiting** en login y endpoints caros, en el proxy o con slowapi usando Redis.",
            "**Inyección SQL**: usa siempre parámetros del ORM o `text()` con parámetros enlazados; nunca f-strings en SQL.",
            "**Secretos** desde el entorno o un gestor de secretos, nunca en el repositorio ni en la imagen.",
            "**Dependencias** auditadas con `pip-audit` y versiones fijadas con un lockfile (uv o pip-tools).",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Ejecutar `fastapi dev` o `uvicorn --reload` en producción vigila archivos, consume recursos y no está pensado para tráfico real. Ejecuta siempre `fastapi run` o `uvicorn` sin `--reload`.",
        },
        { type: "h2", text: "Observabilidad" },
        {
          type: "p",
          text: "Emite logs estructurados en JSON con un id de petición, expone métricas (latencia por endpoint, códigos de estado, tamaño del pool de conexiones) con Prometheus o OpenTelemetry e instrumenta trazas para seguir una petición a través de varios servicios. Define dos endpoints de salud: **liveness**, que solo confirma que el proceso responde, y **readiness**, que comprueba la base de datos y las dependencias críticas. Así el orquestador deja de enviar tráfico a una réplica con problemas sin reiniciar todo en cascada.",
        },
        {
          type: "p",
          text: "Por último, automatiza el camino a producción: un pipeline que ejecute lint, tests y `pip-audit`, construya la imagen, la escanee en busca de vulnerabilidades y despliegue de forma progresiva. Un despliegue que nadie teme hacer es la mejor medida de seguridad operacional que puedes tener.",
        },
      ],
      keyTakeaways: [
        "Usa varios workers en una máquina, o un proceso por contenedor y réplicas en Kubernetes.",
        "Configura --proxy-headers con forwarded-allow-ips limitado al proxy de confianza.",
        "Desactiva docs en producción si la API no es pública y usa CORS y TrustedHost con listas explícitas.",
        "Aplica autorización por recurso, límites de tamaño, rate limiting y SQL parametrizado.",
        "Nunca uses --reload en producción; emite logs JSON, métricas y health checks separados.",
      ],
    },
  ],
};

export default track;
