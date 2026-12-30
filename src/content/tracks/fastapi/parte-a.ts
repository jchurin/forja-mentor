import type { Lesson } from "../../types";

/** FastAPI (formato guiado): lecciones 1–8. Ver docs/curriculum/fastapi.md */
const lessons: Lesson[] = [
  {
    slug: "fastapi-que-es-fastapi-y-primera-api",
    title: "Qué es FastAPI y tu primera API",
    summary: "Entiende qué problema resuelve FastAPI, instálalo y levanta tu primera API con documentación interactiva generada sola.",
    skillId: "fastapi",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "explicar qué hace FastAPI por ti y levantar una API con un endpoint que responde JSON y se prueba desde `/docs`.",
    blocks: [
      {
        type: "p",
        text: "Imagina que armas una app de delivery. La app del celular necesita pedirle a un servidor la lista de restaurantes, enviar un pedido nuevo y consultar si ya salió. Tú escribes ese servidor en Python. ¿Cómo hace la app para «hablar» con tu código?",
      },
      {
        type: "term",
        term: "API",
        definition: "la puerta de entrada a tu programa para otros programas: una lista de direcciones a las que se les puede pedir datos o acciones, con reglas claras de qué enviar y qué se recibe.",
      },
      {
        type: "p",
        text: "En la web, esos pedidos viajan por **HTTP**: la app envía un método (`GET` para leer, `POST` para crear) y una dirección como `/restaurantes`, y tu servidor responde con un código (200 si salió bien, 404 si no existe) y datos en formato **JSON**, que es texto con forma de diccionario.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el mostrador de una rotisería. El cliente no entra a la cocina: hace su pedido en el mostrador siguiendo un menú, y recibe una bandeja. La API es ese mostrador. FastAPI es un mostrador ya armado, con un empleado que revisa cada pedido antes de pasarlo a la cocina.",
      },
      { type: "h2", text: "Qué hace FastAPI por ti" },
      {
        type: "term",
        term: "Framework",
        definition: "un conjunto de herramientas ya armadas que resuelve las partes repetitivas de un tipo de programa, para que tú escribas solo lo propio de tu app.",
      },
      {
        type: "p",
        text: "**FastAPI** es un framework de Python para construir APIs. Su idea central: tú escribes funciones normales con **anotaciones de tipo** (como `book_id: int`) y FastAPI usa esos tipos para leer el pedido, revisarlo, convertirlo, responder con un error claro si viene mal y escribir la documentación de tu API.",
      },
      {
        type: "check",
        question: "Un compañero dice: «En FastAPI los tipos como `int` o `str` son solo comentarios para el editor». ¿Qué le responderías?",
        options: [
          "Tiene razón: Python ignora los tipos al ejecutar, así que FastAPI recibe todo como texto y tú lo conviertes a mano.",
          "No: FastAPI lee esos tipos para validar y convertir lo que llega en cada pedido, y para generar la documentación.",
          "No: los tipos hacen que Python compile la función por adelantado y la ejecute más rápido en cada pedido.",
        ],
        answer: 1,
        explanation: "Python por sí solo ignora los tipos al ejecutar, pero FastAPI los lee a propósito. Por eso un mismo `int` te da validación, conversión y documentación sin escribir nada más.",
      },
      { type: "h2", text: "Tu primera API en cinco minutos" },
      {
        type: "p",
        text: "Crea un entorno virtual en una carpeta nueva e instala FastAPI con sus extras: `pip install \"fastapi[standard]\"`. Los extras traen **Uvicorn**, el servidor que recibe las conexiones y ejecuta tu app, y el comando `fastapi`. Después crea el archivo `main.py`:",
      },
      {
        type: "code",
        lang: "python",
        code: `from fastapi import FastAPI

app = FastAPI(title="API Delivery")  # tu aplicación

@app.get("/health")                 # cuando pidan GET /health...
def health() -> dict[str, str]:     # ...se ejecuta esta función
    return {"status": "ok"}         # el diccionario sale como JSON`,
        caption: "Una app, un endpoint y una respuesta JSON.",
      },
      {
        type: "term",
        term: "Endpoint",
        definition: "una combinación de método y dirección que tu API sabe atender, como `GET /health`. Cada uno se escribe como una función.",
      },
      {
        type: "p",
        text: "Línea por línea: `FastAPI()` crea la aplicación. El **decorador** `@app.get(\"/health\")` registra la función de abajo para los pedidos `GET /health`. Lo que la función devuelve, FastAPI lo convierte en JSON. Ahora ejecuta `fastapi dev main.py` en la terminal.",
      },
      {
        type: "diagram",
        caption: "El camino de un pedido: la app pide, el servidor lo recibe, FastAPI elige tu función y devuelve su resultado como JSON.",
        layout: "flow",
        nodes: [
          { label: "App del celular", sub: "GET /health" },
          { label: "Servidor Uvicorn", sub: "recibe la conexión" },
          { label: "FastAPI", sub: "elige el endpoint", highlight: true },
          { label: "Tu función", sub: "devuelve un dict" },
          { label: "Respuesta", sub: "200 + JSON" },
        ],
      },
      {
        type: "p",
        text: "Abre `http://localhost:8000/docs` en el navegador. Vas a ver una página con tu endpoint y un botón **Try it out** para probarlo. Esa documentación interactiva sale de tu código: si agregas un endpoint, aparece solo. Nunca queda desactualizada.",
      },
      {
        type: "try",
        prompt: "Agrega un endpoint `GET /saludo` que devuelva `{\"mensaje\": \"hola\"}`. Guarda el archivo y recarga `/docs`. ¿Tuviste que reiniciar el servidor?",
        answer: "No. `fastapi dev` vigila tus archivos y reinicia solo al guardar. El endpoint nuevo aparece en `/docs` sin que toques la documentación. Ojo: ese reinicio automático es solo para desarrollo; en producción se usa `fastapi run`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: llamar al archivo `fastapi.py`. Python importaría tu propio archivo en lugar de la librería y verías errores raros. Usa nombres como `main.py` o `app.py`.",
      },
      {
        type: "check",
        question: "Tu jefe pregunta por qué elegir FastAPI para la API de la app de delivery. ¿Cuál es el mejor argumento?",
        options: [
          "Que trae un panel de administración y plantillas HTML listos para usar.",
          "Que con funciones tipadas obtienes validación, errores claros y documentación sin escribirlos a mano.",
          "Que no necesita Python instalado en el servidor, porque se compila a un binario que corre solo.",
        ],
        answer: 1,
        explanation: "FastAPI brilla en APIs JSON gracias a los tipos. El panel de administración y las plantillas son el fuerte de Django, no de FastAPI, que es pequeño a propósito.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un endpoint que siempre responde lo mismo sirve de poco. En la próxima lección vas a leer datos de la propia dirección, como el número de pedido en `/pedidos/42`, y vas a ver qué pasa cuando alguien envía algo que no es un número.",
      },
    ],
    keyTakeaways: [
      "Una API es la puerta por la que otros programas piden datos o acciones a tu código.",
      "FastAPI usa las anotaciones de tipo para validar, convertir y documentar cada endpoint.",
      "Instálalo con `fastapi[standard]` y usa `fastapi dev` mientras desarrollas.",
      "`/docs` muestra una documentación interactiva que sale del código y nunca se desactualiza.",
    ],
  },
  {
    slug: "fastapi-parametros-de-ruta",
    title: "Parámetros de ruta: datos dentro de la dirección",
    summary: "Lee valores de la URL como el id de un pedido, deja que FastAPI los convierta y entiende por qué el orden de las rutas importa.",
    skillId: "fastapi",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer un parámetro de la dirección con su tipo, distinguir un 404 de un 422 y ordenar las rutas para que no se pisen.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery muestra el estado de un pedido. El pedido 42 está en `/pedidos/42`, el 43 en `/pedidos/43`. No vas a escribir un endpoint por pedido: necesitas uno solo que lea el número desde la dirección.",
      },
      {
        type: "term",
        term: "Parámetro de ruta",
        definition: "una parte variable de la dirección, escrita entre llaves en el endpoint, como `{pedido_id}` en `/pedidos/{pedido_id}`. Suele identificar un recurso concreto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como una dirección postal: la calle `/pedidos` es fija y el número de puerta cambia. El cartero lee el número para saber a qué casa ir. Tu endpoint lee `pedido_id` para saber qué pedido buscar.",
      },
      { type: "h2", text: "Declarar y tipar el parámetro" },
      {
        type: "code",
        lang: "python",
        code: `from fastapi import FastAPI, HTTPException

app = FastAPI()
PEDIDOS = {42: {"id": 42, "estado": "en camino"}}

@app.get("/pedidos/{pedido_id}")
def ver_pedido(pedido_id: int):          # mismo nombre que en la ruta
    pedido = PEDIDOS.get(pedido_id)
    if pedido is None:
        raise HTTPException(status_code=404, detail="Pedido no encontrado")
    return pedido`,
      },
      {
        type: "p",
        text: "El nombre entre llaves y el nombre del argumento coinciden: así FastAPI sabe que `pedido_id` viene de la dirección. Como lo anotaste como `int`, el texto `\"42\"` de la URL llega a tu función ya convertido en el número `42`.",
      },
      {
        type: "p",
        text: "Si el pedido no existe, `raise HTTPException(...)` corta la función y responde con el código 404 y un mensaje. Es la forma de decir «esto no está» sin escribir la respuesta a mano.",
      },
      {
        type: "check",
        question: "Escribes `@app.get(\"/pedidos/{id}\")` y la función `def ver_pedido(pedido_id: int)`. La app pide `GET /pedidos/42` y recibe 422. ¿Por qué?",
        options: [
          "Porque 42 no es un `int` válido para FastAPI: los ids que llegan en la ruta siempre se reciben como texto y fallan la conversión.",
          "Porque los nombres no coinciden: FastAPI no relaciona `{id}` con `pedido_id` y busca `pedido_id` en la query, donde falta.",
          "Porque las rutas no pueden tener parámetros que se llamen `id`: es una palabra reservada de Python y FastAPI la rechaza con 422.",
        ],
        answer: 1,
        explanation: "El vínculo entre la ruta y el argumento es el nombre. Si no coinciden, `pedido_id` pasa a ser un parámetro obligatorio de la query string y su falta produce el 422.",
      },
      { type: "h2", text: "404 no es lo mismo que 422" },
      {
        type: "compare",
        caption: "Tres pedidos al mismo endpoint y lo que responde FastAPI",
        columns: ["Qué pasa", "Respuesta"],
        rows: [
          { label: "GET /pedidos/42", values: ["Existe y es un número válido", "200 con el pedido"] },
          { label: "GET /pedidos/99", values: ["Es un número, pero no hay pedido", "404: lo decidiste tú con HTTPException"] },
          { label: "GET /pedidos/abc", values: ["`abc` no se puede convertir a int", "422: FastAPI lo rechaza antes de tu función"] },
        ],
      },
      {
        type: "term",
        term: "422",
        definition: "el código que FastAPI responde cuando lo que llegó no cumple los tipos que declaraste. Incluye un JSON que dice qué dato falló y por qué.",
      },
      {
        type: "check",
        question: "La app envía `GET /pedidos/12.5` y recibe un 422. Un compañero propone cambiar el tipo a `str` «para que no falle». ¿Qué opinas?",
        options: [
          "Buena idea: con `str` el endpoint acepta cualquier id y nunca devuelve error, así la app no se rompe por un dato raro.",
          "Mala idea: el 422 avisa que el cliente envió un id inválido; con `str` el error se esconde y tendrías que validar a mano.",
          "Da igual: FastAPI convierte el valor al tipo de la base de datos, así que `int` y `str` terminan comportándose igual.",
        ],
        answer: 1,
        explanation: "El 422 es una ayuda, no un problema: le dice al cliente exactamente qué está mal. Cambiar a `str` deja pasar basura hasta tu código.",
      },
      { type: "h2", text: "El orden de las rutas importa" },
      {
        type: "p",
        text: "FastAPI revisa las rutas en el orden en que las escribiste y se queda con la **primera** que coincide. Si declaras `/pedidos/{pedido_id}` antes que `/pedidos/recientes`, el pedido `GET /pedidos/recientes` cae en la primera, intenta convertir `recientes` a número y responde 422.",
      },
      {
        type: "code",
        lang: "python",
        code: `@app.get("/pedidos/recientes")       # 1.º: la ruta fija
def pedidos_recientes():
    return list(PEDIDOS.values())[-5:]

@app.get("/pedidos/{pedido_id}")     # 2.º: la que tiene parámetro
def ver_pedido(pedido_id: int): ...`,
        caption: "Las rutas fijas van antes que las que tienen parámetros.",
      },
      {
        type: "try",
        prompt: "Tienes `/usuarios/{usuario_id}` (con `usuario_id: int`) y quieres agregar `/usuarios/yo` para el usuario actual. ¿Dónde lo declaras y qué pasaría si lo pones al final?",
        answer: "Hay que declarar `/usuarios/yo` antes que `/usuarios/{usuario_id}`. Si va al final, la ruta con parámetro atrapa `GET /usuarios/yo`, intenta convertir `yo` a número y responde 422: tu endpoint `yo` nunca se ejecuta.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Puedes limitar los valores con un `Enum` o con `Literal[\"pizza\", \"sushi\"]` como tipo del parámetro. Cualquier otro valor da 422 y en `/docs` aparece un desplegable con las opciones válidas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La ruta identifica **qué** recurso quieres. Pero a veces necesitas afinar el pedido: «los restaurantes abiertos, de a 20 por página». Eso no va en la ruta: va en la query string, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un parámetro de ruta va entre llaves en la dirección y como argumento con el mismo nombre.",
      "El tipo anotado convierte el texto de la URL; si no se puede, FastAPI responde 422.",
      "Un 404 lo decides tú con `HTTPException`; un 422 lo produce la validación.",
      "Las rutas fijas se declaran antes que las rutas con parámetros.",
    ],
    practice: ["fastapi-enrutamiento-parametros-de-ruta"],
  },
  {
    slug: "fastapi-parametros-de-query",
    title: "Parámetros de query: filtrar y paginar",
    summary: "Usa la query string para filtros y paginación, distingue obligatorios de opcionales y pon límites con Annotated y Query.",
    skillId: "fastapi",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "declarar filtros y paginación en la query string con valores por defecto y límites que protejan tu API.",
    blocks: [
      {
        type: "p",
        text: "La pantalla principal de tu app de delivery lista restaurantes. Hay cientos. La app quiere solo los abiertos, de pizza, y de a 20 por vez. Ninguno de esos datos identifica un recurso: son preguntas extra sobre la lista.",
      },
      {
        type: "term",
        term: "Query string",
        definition: "la parte de la dirección que va después del `?`, con pares `clave=valor` separados por `&`, como `/restaurantes?abierto=true&limit=20`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como los filtros de una tienda online: la sección «zapatillas» es la ruta; talla, color y orden son filtros opcionales que marcas a un costado. Si no marcas ninguno, igual ves la sección completa.",
      },
      { type: "h2", text: "Cómo sabe FastAPI que es query" },
      {
        type: "p",
        text: "La regla es simple: si un argumento de tu función **no** aparece entre llaves en la ruta y es de un tipo simple (`int`, `str`, `bool`…), FastAPI lo busca en la query string.",
      },
      {
        type: "code",
        lang: "python",
        code: `from typing import Annotated
from fastapi import FastAPI, Query

app = FastAPI()

@app.get("/restaurantes")
def listar(
    categoria: str | None = None,                          # opcional
    abierto: bool = False,                                 # ?abierto=true
    skip: Annotated[int, Query(ge=0)] = 0,                 # desde cuál
    limit: Annotated[int, Query(ge=1, le=100)] = 20,       # cuántos
):
    return {"categoria": categoria, "abierto": abierto, "skip": skip, "limit": limit}`,
      },
      {
        type: "p",
        text: "Lo que hace opcional a un parámetro es tener **valor por defecto**. `categoria` vale `None` si no llega. Sin `= None`, sería obligatorio y su falta daría 422. Un detalle: el tipo `str | None` por sí solo no lo vuelve opcional; lo que cuenta es el `= None`.",
      },
      {
        type: "term",
        term: "Annotated",
        definition: "una forma de Python de pegar información extra a un tipo: `Annotated[int, Query(ge=0)]` sigue siendo un `int`, pero con reglas que FastAPI aplica.",
      },
      {
        type: "p",
        text: "`Query(ge=0)` significa «mayor o igual a 0» y `le=100`, «menor o igual a 100». Para textos existen `min_length` y `max_length`. Esas reglas también aparecen en `/docs`, así que quien use tu API las ve sin preguntarte.",
      },
      {
        type: "check",
        question: "La app pide `GET /restaurantes?limit=5000`. ¿Qué responde el endpoint de arriba?",
        options: [
          "200 con 5000 restaurantes.",
          "200 con 100 restaurantes, porque FastAPI recorta el valor al máximo.",
          "422, porque `limit` debe ser como máximo 100.",
        ],
        answer: 2,
        explanation: "FastAPI no recorta valores: si no cumplen la regla, rechaza el pedido con 422 y explica qué falló. Así el cliente se entera de su error en lugar de recibir menos datos sin saber por qué.",
      },
      { type: "h2", text: "Paginar: de a pedazos" },
      {
        type: "p",
        text: "`skip` y `limit` son la forma más común de paginar: «sáltate los primeros 40 y dame 20» es la tercera página. El límite máximo no es un capricho: sin él, cualquiera podría pedir un millón de filas y dejar tu servidor sin memoria.",
      },
      {
        type: "diagram",
        caption: "Con `limit=20`, cada página pide los siguientes 20 sumando a `skip`.",
        layout: "flow",
        nodes: [
          { label: "Página 1", sub: "skip=0, limit=20" },
          { label: "Página 2", sub: "skip=20, limit=20" },
          { label: "Página 3", sub: "skip=40, limit=20", highlight: true },
        ],
      },
      {
        type: "try",
        prompt: "Quieres que la app pueda filtrar por varias categorías a la vez: `?categoria=pizza&categoria=sushi`. ¿Qué tipo le pondrías a `categoria`?",
        answer: "Una lista: `categoria: Annotated[list[str], Query()] = []`. En la query las listas se escriben repitiendo la clave. Hace falta `Query()` explícito para que FastAPI no confunda la lista con el cuerpo del pedido.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Todo lo que llega en la query es texto. FastAPI convierte `?abierto=true`, `1` o `yes` en `True`, pero si declaras `abierto: str` vas a recibir el texto `\"false\"`, que en Python es verdadero en un `if`. Declara el tipo real.",
      },
      {
        type: "check",
        question: "¿Dónde pondrías el id del restaurante y dónde el orden de la lista de platos (`por precio`)?",
        options: [
          "Ambos en la query, `/platos?restaurante=7&orden=precio`, porque la ruta debería quedar fija y todo lo variable va después del `?`.",
          "El id en la ruta (identifica el recurso) y el orden en la query (afina la lista): `/restaurantes/7/platos?orden=precio`.",
          "Ambos en la ruta, `/restaurantes/7/platos/precio`, así cada combinación tiene su propia dirección fácil de cachear.",
        ],
        answer: 1,
        explanation: "La ruta dice qué recurso quieres; la query, cómo lo quieres ver. Un orden en la ruta obligaría a crear un endpoint por cada forma de ordenar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ruta y query sirven para datos cortos. Para crear un pedido, la app necesita enviar mucho más: platos, cantidades, dirección. Eso viaja en el cuerpo del pedido, y FastAPI lo revisa con Pydantic.",
      },
    ],
    keyTakeaways: [
      "Un argumento simple que no está en la ruta se lee de la query string.",
      "Un parámetro es opcional si tiene valor por defecto; sin él es obligatorio.",
      "`Annotated[int, Query(ge=1, le=100)]` agrega límites que FastAPI aplica y documenta.",
      "Pon siempre un máximo a la paginación para que nadie pida millones de filas.",
    ],
    practice: ["fastapi-paginacion-skip-limit"],
  },
  {
    slug: "fastapi-recibir-json-con-pydantic",
    title: "Recibir JSON con modelos de Pydantic",
    summary: "Describe el JSON que esperas con una clase de Pydantic y deja que FastAPI lo valide, lo convierta y te avise con 422 si llega mal.",
    skillId: "fastapi",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "recibir el cuerpo JSON de un `POST` con un modelo de Pydantic y leer un error 422 para saber qué campo falló.",
    blocks: [
      {
        type: "p",
        text: "Llega la hora de crear pedidos. La app envía un JSON con la dirección de entrega y la lista de platos con sus cantidades. Si no revisas nada, un día te llegará una cantidad negativa, un plato sin id o un texto donde iba un número, y tu código fallará en el peor lugar.",
      },
      {
        type: "term",
        term: "Cuerpo (body)",
        definition: "los datos que el cliente envía junto con el pedido, normalmente en JSON. Se usa en `POST`, `PUT` y `PATCH`, cuando hay que mandar más que un par de valores.",
      },
      {
        type: "term",
        term: "Pydantic",
        definition: "la librería que FastAPI usa para describir datos con clases de Python y revisar que lo que llega cumpla esa descripción.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario en papel con casillas: «cantidad: solo números», «dirección: obligatoria». El modelo de Pydantic es ese formulario, y FastAPI es el empleado que lo revisa en la ventanilla y lo devuelve marcado si algo falta, antes de que llegue a la oficina de atrás.",
      },
      { type: "h2", text: "Un modelo describe el JSON" },
      {
        type: "code",
        lang: "python",
        code: `from pydantic import BaseModel

class Item(BaseModel):
    plato_id: int
    cantidad: int = 1               # con valor por defecto: opcional

class NuevoPedido(BaseModel):
    direccion: str
    items: list[Item]               # una lista de modelos anidados
    nota: str | None = None

@app.post("/pedidos", status_code=201)
def crear_pedido(pedido: NuevoPedido):
    unidades = sum(i.cantidad for i in pedido.items)
    return {"direccion": pedido.direccion, "unidades": unidades}`,
      },
      {
        type: "term",
        term: "Modelo",
        definition: "una clase que hereda de `BaseModel` y declara campos con tipos. Cada objeto del modelo es un dato ya revisado.",
      },
      {
        type: "p",
        text: "Cuando un argumento tiene como tipo un modelo de Pydantic, FastAPI entiende que viene del **cuerpo**. Lee el JSON, lo revisa contra `NuevoPedido` y te entrega un objeto: escribes `pedido.direccion` con autocompletado en el editor, no `pedido[\"direccion\"]` cruzando los dedos.",
      },
      {
        type: "p",
        text: "`status_code=201` cambia el código de éxito: 201 significa «creado», que es lo correcto al crear algo. Por defecto sería 200.",
      },
      {
        type: "check",
        question: "La app envía `{\"direccion\": \"Av. Corrientes 1234\", \"items\": [{\"plato_id\": \"7\"}]}`. ¿Qué pasa?",
        options: [
          "422, porque `plato_id` llegó como texto y Pydantic exige que los números vengan sin comillas.",
          "201: Pydantic convierte `\"7\"` en `7` y usa `cantidad=1` por defecto.",
          "500, porque falta `nota` y el modelo no puede crearse.",
        ],
        answer: 1,
        explanation: "Por defecto Pydantic trabaja en modo laxo: si un texto representa claramente un número, lo convierte. `cantidad` y `nota` tienen valor por defecto, así que pueden faltar.",
      },
      { type: "h2", text: "Leer un error 422" },
      {
        type: "p",
        text: "Si el JSON no cumple el modelo, tu función ni se ejecuta. FastAPI responde 422 con una lista de errores. Cada error dice **dónde** (`loc`), **qué pasó** (`msg`) y un código estable del tipo de error (`type`).",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "detail": [
    {
      "type": "int_parsing",
      "loc": ["body", "items", 0, "cantidad"],
      "msg": "Input should be a valid integer, unable to parse string as an integer",
      "input": "dos"
    }
  ]
}`,
        caption: "Respuesta 422 cuando el primer ítem trae `\"cantidad\": \"dos\"`.",
      },
      {
        type: "p",
        text: "`loc` se lee como un camino: en el cuerpo, en `items`, en la posición 0, el campo `cantidad`. Con eso la app puede marcar en rojo el campo exacto del formulario. Usa `type` para decidir en código, no `msg`: el mensaje puede cambiar entre versiones.",
      },
      {
        type: "try",
        prompt: "Envía desde `/docs` un pedido sin `direccion` y con `items` vacío `[]`. ¿Cuántos errores esperas y por qué?",
        answer: "Uno solo: falta `direccion` (`type: missing`). La lista vacía es válida para `list[Item]`, porque nadie dijo que deba tener al menos un elemento. En la próxima lección vas a ver cómo exigir mínimos y máximos con `Field`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Por defecto Pydantic **ignora** los campos que no declaraste: si la app envía `\"precio_total\": 1`, no da error, simplemente desaparece. Es una buena protección, pero puede esconder que el cliente escribió mal un nombre. En la próxima lección vas a ver cómo prohibirlos.",
      },
      {
        type: "check",
        question: "Un usuario malicioso envía `{\"direccion\": \"X\", \"items\": [], \"es_gratis\": true}` esperando no pagar. ¿Qué recibe tu función?",
        options: [
          "Un pedido con `es_gratis=True`, porque vino en el JSON del cliente.",
          "Un pedido sin `es_gratis`: el campo no está en el modelo y se descarta.",
          "Un error 500, porque el JSON trae un campo que el modelo no conoce.",
        ],
        answer: 1,
        explanation: "Tu función solo ve los campos del modelo. Lo que no declaraste no llega, así que un cliente no puede colar datos que tú no pediste.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya revisas tipos. Pero «es un número» no alcanza: la cantidad debe ser mayor que cero y la lista de platos no puede estar vacía. En la próxima lección vas a escribir esas reglas con `Field` y con validadores propios.",
      },
    ],
    keyTakeaways: [
      "Un argumento cuyo tipo es un modelo de Pydantic se lee del cuerpo JSON.",
      "Si el JSON no cumple el modelo, FastAPI responde 422 sin ejecutar tu función.",
      "Cada error trae `loc` (dónde), `msg` (qué) y `type` (código estable).",
      "Los campos que no declaraste se descartan: tu función solo ve lo que pediste.",
    ],
    practice: ["fastapi-validacion-estilo-pydantic"],
  },
  {
    slug: "fastapi-reglas-con-field-y-validadores",
    title: "Reglas de negocio con Field y validadores",
    summary: "Exige mínimos, máximos y formatos con Field, escribe validadores propios y rechaza campos desconocidos en tus modelos de Pydantic.",
    skillId: "fastapi",
    level: "principiante",
    minutes: 9,
    module: "Datos que entran y salen",
    objective: "agregar a un modelo límites con `Field`, una regla propia con `field_validator` y una regla entre campos con `model_validator`.",
    blocks: [
      {
        type: "p",
        text: "Tu modelo de pedido ya rechaza textos donde van números. Pero acepta una cantidad de `-3`, una lista de platos vacía y una nota de cien mil caracteres. Todo eso es «del tipo correcto» y aun así no tiene sentido para tu negocio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de una aerolínea. Primero revisan que traigas pasaporte (el tipo). Después miran que no esté vencido y que la maleta no pase de cierto peso (los límites). Al final revisan que el nombre del pasaje coincida con el del pasaporte: una regla que cruza dos documentos.",
      },
      { type: "h2", text: "Límites con Field" },
      {
        type: "code",
        lang: "python",
        code: `from pydantic import BaseModel, ConfigDict, Field

class Item(BaseModel):
    plato_id: int = Field(gt=0)                 # mayor que 0
    cantidad: int = Field(default=1, ge=1, le=50)

class NuevoPedido(BaseModel):
    model_config = ConfigDict(extra="forbid")   # campos desconocidos: 422

    direccion: str = Field(min_length=5, max_length=200)
    items: list[Item] = Field(min_length=1, max_length=30)
    nota: str | None = Field(default=None, max_length=300)`,
      },
      {
        type: "p",
        text: "`Field` agrega reglas a un campo: `gt` es «mayor que», `ge` «mayor o igual», `le` «menor o igual». En textos y listas, `min_length` y `max_length` limitan el largo. Todas aparecen en `/docs`.",
      },
      {
        type: "term",
        term: "model_config",
        definition: "la configuración de un modelo de Pydantic. Con `extra=\"forbid\"` un campo que no declaraste deja de ignorarse y produce un error.",
      },
      {
        type: "check",
        question: "Con el modelo de arriba, la app envía `\"cantida\": 2` (mal escrito) en un ítem. ¿Qué pasa?",
        options: [
          "422, porque `NuevoPedido` tiene `extra=\"forbid\"` y esa regla se hereda a todos los modelos que contiene.",
          "Se ignora en silencio y la cantidad queda en 1, porque `extra=\"forbid\"` solo está en `NuevoPedido`.",
          "500, porque Pydantic no sabe a qué campo del modelo asignar el valor de `cantida`.",
        ],
        answer: 1,
        explanation: "La configuración es por modelo. `Item` no tiene `extra=\"forbid\"`, así que ignora `cantida` y usa el valor por defecto 1. Si quieres atrapar ese error en los ítems, configura también `Item`.",
      },
      { type: "h2", text: "Reglas propias con validadores" },
      {
        type: "p",
        text: "Hay reglas que `Field` no puede expresar. Por ejemplo, limpiar espacios repetidos de la dirección, o exigir que la hora de entrega programada sea posterior a la hora del pedido. Para eso escribes **validadores**: métodos del modelo que Pydantic ejecuta solo.",
      },
      {
        type: "term",
        term: "Validador",
        definition: "una función dentro del modelo que revisa o ajusta un dato. Si el dato no sirve, lanza `ValueError` con un mensaje, y ese mensaje aparece en el 422.",
      },
      {
        type: "code",
        lang: "python",
        code: `from pydantic import BaseModel, field_validator

class Entrega(BaseModel):
    direccion: str

    @field_validator("direccion")
    @classmethod
    def limpiar(cls, v: str) -> str:
        v = " ".join(v.split())          # "Av.   Mitre  9" -> "Av. Mitre 9"
        if not v:
            raise ValueError("la dirección no puede estar vacía")
        return v`,
      },
      {
        type: "p",
        text: "`@field_validator(\"direccion\")` mira **un** campo, ya convertido a su tipo, y devuelve el valor final, que puede ser una versión limpia. Se acompaña de `@classmethod` porque corre antes de que exista el objeto.",
      },
      {
        type: "code",
        lang: "python",
        code: `from datetime import datetime
from typing import Self
from pydantic import BaseModel, model_validator

class PedidoProgramado(BaseModel):
    creado: datetime
    entregar_a: datetime

    @model_validator(mode="after")
    def entrega_futura(self) -> Self:
        if self.entregar_a <= self.creado:
            raise ValueError("la entrega debe ser posterior al pedido")
        return self`,
      },
      {
        type: "p",
        text: "`@model_validator(mode=\"after\")` recibe el modelo completo, con todos sus campos ya revisados, y es el lugar para reglas que comparan campos. Si devuelves `self`, el modelo sigue su camino; si lanzas `ValueError`, la app recibe un 422 con tu mensaje.",
      },
      {
        type: "compare",
        caption: "Qué herramienta usar para cada regla",
        columns: ["Herramienta", "Ejemplo"],
        rows: [
          { label: "Límite de número o largo", values: ["`Field(ge=..., max_length=...)`", "cantidad entre 1 y 50"] },
          { label: "Formato fijo", values: ["`Field(pattern=...)` o un tipo como `EmailStr`", "código postal, email"] },
          { label: "Ajustar o revisar un campo", values: ["`field_validator`", "quitar espacios de la dirección"] },
          { label: "Regla entre campos", values: ["`model_validator(mode=\"after\")`", "fecha de entrega posterior"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para dinero usa `Decimal`, no `float`: `0.1 + 0.2` en `float` da `0.30000000000000004`. Con `Field(max_digits=10, decimal_places=2)` además limitas los decimales.",
      },
      {
        type: "try",
        prompt: "Quieres que un cupón de descuento tenga `porcentaje` entre 1 y 90 y que `valido_hasta` sea posterior a `valido_desde`. ¿Qué usarías para cada regla?",
        answer: "Para el porcentaje, `Field(ge=1, le=90)`: es un límite simple. Para las fechas, un `model_validator(mode=\"after\")` que compare los dos campos y lance `ValueError` si `valido_hasta <= valido_desde`.",
      },
      {
        type: "check",
        question: "Un compañero valida la cantidad mínima dentro del endpoint con un `if`, después de recibir el modelo. ¿Qué pierde frente a usar `Field(ge=1)`?",
        options: [
          "Nada: un `if` en el endpoint y `Field(ge=1)` producen la misma documentación, el mismo error y la misma validación.",
          "La regla no aparece en `/docs`, el error no sigue el formato 422 estándar y hay que repetir el `if` en cada endpoint.",
          "Velocidad: el `if` se ejecuta en Python puro y es mucho más lento que `Field`, que valida en código compilado.",
        ],
        answer: 1,
        explanation: "Poner la regla en el modelo la vuelve parte del contrato: se documenta sola, se reporta igual que las demás y vale en todos los endpoints que usen ese modelo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya controlas lo que **entra**. Falta controlar lo que **sale**: si devuelves el usuario tal como está en la base de datos, podrías mostrar su contraseña cifrada a todo el mundo. De eso trata la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`Field` agrega límites de valor, largo y formato que se aplican y se documentan solos.",
      "`extra=\"forbid\"` convierte un campo desconocido en un error, y se configura por modelo.",
      "`field_validator` revisa o ajusta un campo; `model_validator` revisa reglas entre campos.",
      "Las reglas en el modelo valen en todos los endpoints que lo usan; un `if` suelto, no.",
    ],
  },
  {
    slug: "fastapi-modelos-de-salida",
    title: "Lo que sale: modelos de respuesta y PATCH",
    summary: "Separa modelos de entrada, salida y actualización para no filtrar datos sensibles, y arma un PATCH correcto con exclude_unset.",
    skillId: "fastapi",
    level: "principiante",
    minutes: 8,
    module: "Datos que entran y salen",
    objective: "definir un modelo de salida que filtre datos sensibles y escribir un `PATCH` que actualice solo los campos enviados.",
    blocks: [
      {
        type: "p",
        text: "Tu endpoint `GET /usuarios/7` devuelve el usuario tal como está guardado. Un día alguien mira la respuesta en el navegador y ve `password_hash` y `es_admin`. Nadie quiso mostrar eso: simplemente nadie dijo qué se podía mostrar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la ventanilla de un banco. El empleado ve tu ficha completa en su pantalla, con notas internas y datos de riesgo. A ti te entrega un comprobante con lo justo. El modelo de salida es el diseño de ese comprobante.",
      },
      {
        type: "term",
        term: "Modelo de respuesta",
        definition: "el modelo de Pydantic que describe qué devuelve un endpoint. FastAPI lo usa para revisar la respuesta y quitar todo lo que no esté en él.",
      },
      { type: "h2", text: "Un modelo para cada dirección" },
      {
        type: "code",
        lang: "python",
        code: `from pydantic import BaseModel, EmailStr, Field

class UsuarioIn(BaseModel):          # lo que entra al registrarse
    email: EmailStr
    password: str = Field(min_length=12)

class UsuarioOut(BaseModel):         # lo que sale, siempre
    id: int
    email: EmailStr

@app.get("/usuarios/{usuario_id}")
def ver_usuario(usuario_id: int) -> UsuarioOut:
    return buscar_usuario(usuario_id)   # trae password_hash y es_admin...
    # ...pero FastAPI solo deja salir id y email`,
      },
      {
        type: "p",
        text: "El tipo de retorno `-> UsuarioOut` no es decorativo: FastAPI convierte lo que devuelves en un `UsuarioOut` y **descarta** lo demás. También documenta la forma de la respuesta en `/docs`. Si prefieres no anotar el retorno, puedes escribir `response_model=UsuarioOut` en el decorador: hace lo mismo.",
      },
      {
        type: "check",
        question: "Un endpoint devuelve el usuario de la base de datos y está anotado `-> dict`. ¿Qué sale en la respuesta?",
        options: [
          "Solo `id` y `email`, porque FastAPI detecta los campos sensibles por su nombre y los oculta.",
          "Todo lo que tenga el diccionario, incluidos `password_hash` y `es_admin`.",
          "Un error 500, porque `dict` no es un modelo de Pydantic y FastAPI no sabe cómo convertirlo a JSON.",
        ],
        answer: 1,
        explanation: "Con `dict` no hay filtro: sale todo. FastAPI solo filtra cuando le das un modelo de salida explícito. Por eso conviene que cada endpoint tenga el suyo.",
      },
      { type: "h2", text: "Actualizar a medias: PATCH" },
      {
        type: "p",
        text: "El usuario quiere cambiar solo su nombre visible. Con `PATCH` envía únicamente ese campo. El problema: si tu modelo tiene todos los campos con `= None`, ¿cómo distingues «no lo envió» de «quiere borrarlo»?",
      },
      {
        type: "code",
        lang: "python",
        code: `class UsuarioPatch(BaseModel):
    nombre: str | None = None
    telefono: str | None = None

@app.patch("/usuarios/{usuario_id}")
def editar(usuario_id: int, cambios: UsuarioPatch) -> UsuarioOut:
    datos = cambios.model_dump(exclude_unset=True)   # solo lo enviado
    # {"nombre": "Ana"}  o  {"telefono": None} si pidió borrarlo
    return actualizar_usuario(usuario_id, **datos)`,
      },
      {
        type: "p",
        text: "`model_dump()` convierte el modelo en diccionario. Con `exclude_unset=True` deja afuera los campos que el cliente **no envió**, aunque tengan valor por defecto. Así, si llega `{\"nombre\": \"Ana\"}`, solo se actualiza el nombre y el teléfono queda como estaba.",
      },
      {
        type: "compare",
        caption: "Tres modelos para el mismo recurso",
        columns: ["Para qué", "Campos típicos"],
        rows: [
          { label: "`UsuarioIn`", values: ["crear", "email y contraseña, obligatorios"] },
          { label: "`UsuarioPatch`", values: ["editar a medias", "todo opcional, se usa con `exclude_unset`"] },
          { label: "`UsuarioOut`", values: ["responder", "id y datos públicos, nunca secretos"] },
        ],
      },
      {
        type: "try",
        prompt: "La app envía `PATCH /usuarios/7` con `{\"telefono\": null}`. ¿Qué diccionario devuelve `model_dump(exclude_unset=True)`? ¿Y sin `exclude_unset`?",
        answer: "Con `exclude_unset=True`: `{\"telefono\": None}`, porque el cliente lo envió (quiere borrarlo). Sin esa opción: `{\"nombre\": None, \"telefono\": None}`, y borrarías el nombre por accidente.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: reutilizar el mismo modelo para entrada y salida «para no repetir». Tarde o temprano agregas un campo interno y aparece en la respuesta, o aceptas del cliente un campo que debía ser solo tuyo, como `es_admin`.",
      },
      {
        type: "check",
        question: "Agregas la columna `saldo_interno` a la tabla de usuarios. ¿Qué tienes que hacer para que no aparezca en `GET /usuarios/7`?",
        options: [
          "Nada, si el endpoint devuelve `UsuarioOut` y no agregas el campo a ese modelo.",
          "Borrar la columna del objeto antes de devolverlo, en cada endpoint que use usuarios.",
          "Agregar `saldo_interno: None` en el endpoint, para que FastAPI lo deje vacío.",
        ],
        answer: 0,
        explanation: "Ese es el valor del modelo de salida: lo que no está declarado no sale. Una columna nueva no se filtra a la API por accidente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora, cuando algo salía mal lanzabas un 404 y listo. Una API seria necesita errores coherentes en todos sus endpoints. En la próxima lección vas a ordenarlos.",
      },
    ],
    keyTakeaways: [
      "El tipo de retorno o `response_model` filtra la respuesta: lo no declarado no sale.",
      "Usa modelos separados para crear, editar y responder.",
      "`model_dump(exclude_unset=True)` deja solo los campos que el cliente envió: la base de un `PATCH`.",
      "Sin modelo de salida, cualquier campo sensible puede terminar en la respuesta.",
    ],
  },
  {
    slug: "fastapi-errores-y-codigos-de-estado",
    title: "Errores claros y códigos de estado",
    summary: "Elige el código de estado correcto, lanza errores de negocio desde tus servicios y tradúcelos a HTTP con exception handlers.",
    skillId: "fastapi",
    level: "principiante",
    minutes: 9,
    module: "Datos que entran y salen",
    objective: "elegir el código de estado de cada error y traducir excepciones de negocio a respuestas con un formato único.",
    blocks: [
      {
        type: "p",
        text: "Un cliente intenta pedir una pizza que se agotó. Tu código explota con un error de Python y la app recibe un 500 con el texto «Internal Server Error». El usuario ve «algo salió mal» y no sabe si reintentar, cambiar el pedido o desinstalar la app.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un buen error es como el cartel de un local: «Cerrado por inventario, abrimos a las 14». Te dice qué pasa y qué puedes hacer. Un 500 sin explicación es una persiana baja sin cartel.",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "el número de tres cifras que acompaña a cada respuesta HTTP. Los 2xx dicen «salió bien», los 4xx «el pedido tiene un problema» y los 5xx «falló el servidor».",
      },
      { type: "h2", text: "El código correcto para cada caso" },
      {
        type: "compare",
        caption: "Los códigos que más vas a usar",
        columns: ["Cuándo", "Ejemplo en la app de delivery"],
        rows: [
          { label: "400 / 422", values: ["datos inválidos", "cantidad negativa (422 lo da FastAPI solo)"] },
          { label: "401", values: ["no sabemos quién eres", "falta el token o venció"] },
          { label: "403", values: ["sabemos quién eres, pero no puedes", "un cliente quiere ver pedidos de otro"] },
          { label: "404", values: ["no existe", "pedido 99 inexistente"] },
          { label: "409", values: ["choca con el estado actual", "plato agotado, email ya registrado"] },
          { label: "500", values: ["error inesperado del servidor", "un bug: nunca a propósito"] },
        ],
      },
      {
        type: "check",
        question: "Un usuario intenta registrarse con un email que ya existe. ¿Qué código corresponde?",
        options: [
          "500, porque la base de datos lanzó un error de clave única.",
          "409, porque el pedido choca con algo que ya existe.",
          "404, porque el usuario no se encontró.",
        ],
        answer: 1,
        explanation: "El pedido está bien formado, pero entra en conflicto con el estado actual: eso es 409. Un 500 diría que el servidor tiene un bug, y no es el caso.",
      },
      { type: "h2", text: "Errores de negocio y handlers" },
      {
        type: "p",
        text: "Podrías lanzar `HTTPException` en todos lados. Pero tus reglas de negocio («no hay stock») no deberían saber de HTTP: el mismo código puede usarse desde un script nocturno o una cola. La solución es lanzar **tus propias excepciones** y decidir en un solo lugar cómo se ven en HTTP.",
      },
      {
        type: "term",
        term: "Exception handler",
        definition: "una función que FastAPI llama cuando se lanza cierta excepción, para convertirla en una respuesta HTTP. Se registra una vez y vale para todos los endpoints.",
      },
      {
        type: "code",
        lang: "python",
        code: `from fastapi import Request
from fastapi.responses import JSONResponse

class ErrorDeNegocio(Exception):
    status_code = 400
    codigo = "error_de_negocio"

class SinStock(ErrorDeNegocio):
    status_code = 409
    codigo = "sin_stock"

@app.exception_handler(ErrorDeNegocio)       # también atrapa SinStock
async def manejar(request: Request, exc: ErrorDeNegocio) -> JSONResponse:
    contenido = {"error": {"codigo": exc.codigo, "mensaje": str(exc)}}
    return JSONResponse(status_code=exc.status_code, content=contenido)`,
      },
      {
        type: "p",
        text: "Ahora tu servicio hace `raise SinStock(\"No quedan pizzas napolitanas\")` y el handler responde 409 con `{\"error\": {\"codigo\": \"sin_stock\", ...}}`. Un handler para la clase base cubre todas sus hijas, así que agregar un error nuevo es crear una clase.",
      },
      {
        type: "diagram",
        caption: "La regla de negocio lanza su propia excepción; el handler la traduce a HTTP en un solo lugar.",
        layout: "flow",
        nodes: [
          { label: "Endpoint", sub: "llama al servicio" },
          { label: "Servicio", sub: "raise SinStock(...)" },
          { label: "Exception handler", sub: "SinStock -> 409", highlight: true },
          { label: "Respuesta", sub: "formato único de error" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca registres un handler para `Exception` que devuelva `str(exc)` al cliente: filtrarías consultas SQL, rutas de archivos o nombres de tablas. Para errores inesperados, guarda el detalle en los logs y responde un 500 genérico.",
      },
      {
        type: "try",
        prompt: "Tu equipo quiere que los errores de validación también usen el formato `{\"error\": {...}}`. ¿Qué excepción tendrías que atrapar con un handler?",
        answer: "`RequestValidationError` (de `fastapi.exceptions`), que es la que FastAPI lanza antes de responder 422. En su handler recorres `exc.errors()` y armas tu formato. Conserva `loc` y `type`: la app los usa para marcar el campo con error.",
      },
      {
        type: "check",
        question: "¿Por qué conviene que el servicio lance `SinStock` y no `HTTPException(409)`?",
        options: [
          "Porque `HTTPException` es más lenta: arma la respuesta completa en el momento, aunque nadie la vaya a usar.",
          "Porque así la regla de negocio no depende de HTTP: sirve en un worker o un script, y el handler decide la respuesta.",
          "Porque `HTTPException` no permite el código 409; solo acepta 400, 401, 403, 404 y 500.",
        ],
        answer: 1,
        explanation: "Separar la regla («no hay stock») de su traducción a HTTP deja el servicio reutilizable y concentra el formato de error en un solo lugar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Vas a notar que muchos endpoints repiten lo mismo al empezar: leer la paginación, abrir la base de datos, saber quién es el usuario. FastAPI tiene una herramienta para no repetirlo: las dependencias.",
      },
    ],
    keyTakeaways: [
      "4xx significa que el pedido tiene un problema; 5xx, que falló el servidor.",
      "401 es «no sé quién eres», 403 «no puedes», 409 «choca con el estado actual».",
      "Lanza excepciones de negocio propias y tradúcelas a HTTP con un exception handler.",
      "Nunca devuelvas el texto de un error inesperado al cliente: va a los logs.",
    ],
  },
  {
    slug: "fastapi-cabeceras-formularios-y-filtros",
    title: "Cabeceras, formularios y filtros agrupados",
    summary: "Lee cabeceras, cookies y formularios con Header, Cookie y Form, y agrupa muchos filtros de query en un solo modelo reutilizable.",
    skillId: "fastapi",
    level: "principiante",
    minutes: 8,
    module: "Datos que entran y salen",
    objective: "leer datos de cabeceras y formularios, y agrupar los filtros de un listado en un modelo de query reutilizable.",
    blocks: [
      {
        type: "p",
        text: "Tu API crece. La app envía su versión en una cabecera para que sepas qué pantalla tiene instalada. Un formulario web viejo de restaurantes envía datos como formulario, no como JSON. Y el listado de platos ya tiene seis filtros repetidos en tres endpoints.",
      },
      {
        type: "term",
        term: "Cabecera (header)",
        definition: "un dato extra que viaja con cada pedido HTTP, fuera de la dirección y del cuerpo, como `Authorization` o `User-Agent`. Son pares nombre–valor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un sobre por correo: la dirección es la ruta, la carta de adentro es el cuerpo y lo escrito en el sobre («urgente», «frágil», el remitente) son las cabeceras. Se leen sin abrir la carta.",
      },
      { type: "h2", text: "Cabeceras, cookies y formularios" },
      {
        type: "p",
        text: "Como un argumento simple se busca en la query por defecto, para leerlo de otro lugar lo marcas con `Header()`, `Cookie()` o `Form()`, igual que hacías con `Query()`.",
      },
      {
        type: "code",
        lang: "python",
        code: `from typing import Annotated
from fastapi import Cookie, Form, Header

@app.get("/menu")
def menu(
    x_app_version: Annotated[str | None, Header()] = None,  # lee X-App-Version
    idioma: Annotated[str, Cookie()] = "es",
):
    return {"version": x_app_version, "idioma": idioma}

@app.post("/restaurantes/alta")
def alta(nombre: Annotated[str, Form(max_length=80)],
         telefono: Annotated[str, Form()]):
    return {"nombre": nombre}`,
      },
      {
        type: "p",
        text: "En cabeceras, FastAPI convierte los guiones bajos en guiones: el argumento `x_app_version` lee la cabecera `X-App-Version`, sin importar mayúsculas. `Form()` lee datos de un formulario HTML clásico; para eso FastAPI necesita la librería `python-multipart`, que ya viene con `fastapi[standard]`.",
      },
      {
        type: "check",
        question: "Declaras `user_agent: Annotated[str | None, Header()] = None`. ¿Qué cabecera lee?",
        options: [
          "`user_agent`, tal cual, porque FastAPI busca la cabecera con el mismo nombre que el parámetro.",
          "`User-Agent`: FastAPI cambia `_` por `-` y no distingue mayúsculas.",
          "Ninguna: las cabeceras solo se leen con `request.headers`.",
        ],
        answer: 1,
        explanation: "Los nombres de Python no pueden tener guiones, así que FastAPI hace la traducción. Por eso `user_agent` encuentra `User-Agent`.",
      },
      { type: "h2", text: "Muchos filtros en un solo modelo" },
      {
        type: "p",
        text: "Cuando un listado tiene muchos filtros y se repiten en varios endpoints, puedes agruparlos en un modelo de Pydantic y declararlo con `Query()`. Cada campo del modelo se convierte en un parámetro de la query string.",
      },
      {
        type: "code",
        lang: "python",
        code: `from typing import Literal
from fastapi import Query
from pydantic import BaseModel, ConfigDict, Field

class FiltrosPlatos(BaseModel):
    model_config = ConfigDict(extra="forbid")      # filtro mal escrito: 422
    precio_max: float | None = Field(default=None, gt=0)
    vegano: bool = False
    orden: Literal["precio", "popularidad"] = "popularidad"

@app.get("/platos")
def platos(filtros: Annotated[FiltrosPlatos, Query()]):
    return filtros.model_dump(exclude_none=True)`,
      },
      {
        type: "try",
        prompt: "La app pide `/platos?precio_maximo=5000`. Con `extra=\"forbid\"`, ¿qué pasa? ¿Y sin esa opción?",
        answer: "Con `extra=\"forbid\"` responde 422 porque `precio_maximo` no existe: el error salta enseguida. Sin esa opción, el filtro se ignora y la app muestra todos los platos creyendo que filtró por precio, un bug silencioso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No confíes en las cabeceras para seguridad por sí solas: cualquier cliente puede escribir la cabecera que quiera. `X-App-Version` sirve para estadísticas o compatibilidad, no para decidir permisos. Los permisos se verifican con tokens firmados, como verás más adelante.",
      },
      {
        type: "check",
        question: "Tres endpoints repiten los mismos filtros de platos. Cambias el máximo de precio permitido. ¿Qué ventaja te da el modelo de query?",
        options: [
          "Ninguna: hay que cambiar los tres endpoints igual, porque cada uno copia el modelo al arrancar.",
          "Cambias la regla en un solo lugar y vale para los tres endpoints, con la misma documentación.",
          "Que los filtros dejan de aparecer en `/docs`, así el cliente no ve reglas internas.",
        ],
        answer: 1,
        explanation: "El modelo es una única definición reutilizable. Cambiarlo una vez cambia todos los endpoints que lo usan.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Agrupar filtros en un modelo es una forma de no repetir. FastAPI tiene otra mucho más poderosa, que sirve para paginación, base de datos, usuario actual y casi todo lo compartido: las dependencias.",
      },
    ],
    keyTakeaways: [
      "`Header()`, `Cookie()` y `Form()` indican de dónde se lee cada dato.",
      "En cabeceras, `x_app_version` lee `X-App-Version`: guion bajo se vuelve guion.",
      "Un modelo con `Query()` agrupa filtros reutilizables; con `extra=\"forbid\"` detecta filtros mal escritos.",
      "Las cabeceras las escribe el cliente: no decidas permisos con ellas.",
    ],
  },
];

export default lessons;
