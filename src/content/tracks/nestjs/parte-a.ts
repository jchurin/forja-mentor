import type { Lesson } from "../../types";

/** NestJS (formato guiado): Primeros pasos y Las piezas que se conectan. Plan: docs/curriculum/nestjs.md */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "nestjs-que-es-nestjs",
    title: "Qué es NestJS y tu primer proyecto",
    summary: "Qué problema resuelve NestJS, cómo crear un proyecto con su CLI y qué pasa en main.ts cuando la app arranca.",
    skillId: "nestjs",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve NestJS, crear un proyecto con el CLI y leer qué hace `main.ts` al arrancar.",
    blocks: [
      {
        type: "p",
        text: "Imagina que entras a un equipo que mantiene la API de una app de delivery. Está hecha con Express y tiene un archivo de 3.000 líneas: rutas, consultas a la base de datos y reglas de negocio, todo mezclado. Cada persona organizó su parte a su manera. Para cambiar cómo se calcula el envío, tienes que leer medio archivo.",
      },
      {
        type: "p",
        text: "Express no tiene la culpa: es una librería mínima y no te dice dónde poner cada cosa. NestJS nace para resolver justamente eso. Te da una **estructura** que todo el equipo sigue, así cualquier persona sabe dónde buscar.",
      },
      {
        type: "term",
        term: "Framework",
        definition: "un esqueleto de aplicación que ya decide cómo se organiza el código; tú completas las partes y él las conecta y las ejecuta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina de restaurante. En una cocina casera cada uno cocina donde puede. En un restaurante hay estaciones fijas: alguien recibe los pedidos, alguien cocina, alguien prepara los ingredientes. NestJS es esa organización para tu backend. La analogía tiene un límite: en Nest las «estaciones» las conecta el framework solo, sin que nadie las llame a gritos.",
      },
      { type: "h2", text: "Las tres piezas que vas a ver en todas partes" },
      {
        type: "p",
        text: "NestJS funciona encima de Express (por defecto) o de Fastify, y se escribe en TypeScript. Toda app Nest se arma con tres piezas, que vas a conocer una por una en las próximas lecciones:",
      },
      {
        type: "diagram",
        caption: "Un módulo agrupa un controlador, que recibe los pedidos, y un servicio, que hace el trabajo de verdad.",
        layout: "nested",
        root: {
          label: "Módulo de productos",
          sub: "agrupa todo lo de productos",
          children: [
            { label: "Controlador", sub: "recibe GET /products", highlight: true },
            { label: "Servicio", sub: "busca y calcula", highlight: true },
          ],
        },
      },
      {
        type: "check",
        question: "Tu jefa te pide cambiar la regla que calcula el costo de envío. Con la organización de Nest, ¿dónde esperas encontrarla?",
        options: [
          "En el controlador, porque es quien recibe el pedido y conoce los datos del envío.",
          "En un servicio del módulo de envíos, porque ahí vive la lógica de negocio.",
          "En `main.ts`, porque ahí arranca todo.",
        ],
        answer: 1,
        explanation: "El controlador solo recibe y responde; `main.ts` solo arranca la app. Las reglas de negocio viven en servicios, agrupados por tema en módulos. Esa previsibilidad es lo que compras con Nest.",
      },
      { type: "h2", text: "Tu primer proyecto con el CLI" },
      {
        type: "p",
        text: "Nest trae una herramienta de línea de comandos que crea el proyecto con todo configurado. Necesitas una versión de Node.js con soporte de largo plazo (LTS), como la 22 o la 24.",
      },
      {
        type: "code",
        lang: "bash",
        code: `npm i -g @nestjs/cli     # instala el comando nest
nest new api-delivery    # te pregunta gestor de paquetes y formato
cd api-delivery
npm run start:dev        # arranca y se reinicia al guardar cambios
# Abre http://localhost:3000 y verás "Hello World!"`,
        caption: "Cuatro comandos y tienes una API funcionando en tu computadora.",
      },
      {
        type: "p",
        text: "Al crear el proyecto, Nest 12 te pregunta si lo quieres en formato **ESM** (los módulos modernos de JavaScript) o **CommonJS** (el formato clásico de Node). Para un proyecto nuevo, ESM es buena elección. Lo vas a notar en un detalle: los `import` de tus propios archivos terminan en `.js`, aunque el archivo sea `.ts`.",
      },
      {
        type: "term",
        term: "CLI",
        definition: "un programa que usas escribiendo comandos en la terminal; el de Nest se llama `nest` y crea proyectos y archivos por ti.",
      },
      { type: "h2", text: "Qué pasa en main.ts" },
      {
        type: "code",
        lang: "typescript",
        code: `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // Lee AppModule, crea todas las piezas y las conecta
  const app = await NestFactory.create(AppModule);
  // Empieza a escuchar pedidos en el puerto indicado
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();`,
      },
      {
        type: "p",
        text: "`main.ts` es la puerta de entrada. `NestFactory.create` parte del módulo raíz, `AppModule`, descubre los controladores y servicios, los crea en el orden correcto y registra las rutas. Después, `listen` abre el puerto. Si una pieza necesita algo que no existe, la app **falla al arrancar** con un mensaje claro, en vez de fallar más tarde frente a un usuario.",
      },
      {
        type: "term",
        term: "Decorador",
        definition: "una etiqueta que empieza con @ y se pone sobre una clase o un método, como `@Controller()`; Nest la lee al arrancar para saber qué es cada cosa.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: armar un proyecto Nest a mano y olvidar activar `experimentalDecorators` y `emitDecoratorMetadata` en `tsconfig.json`. Sin eso, Nest no puede leer los tipos de los constructores y nada se conecta. Usa el CLI y te ahorras el problema.",
      },
      {
        type: "try",
        prompt: "Piensa en dos proyectos: un script de 40 líneas que manda un recordatorio diario, y la API de un banco digital con login, pagos y cinco personas trabajando. ¿En cuál usarías NestJS y por qué?",
        answer: "En la API del banco. Con autenticación, varias fuentes de datos y varias personas, la estructura de Nest se paga sola: todos saben dónde va cada cosa y las pruebas son fáciles. Para el script de 40 líneas, Nest agrega ceremonia que no necesitas; Node o Express a secas alcanzan.",
      },
      {
        type: "check",
        question: "Ejecutas `npm run start:dev` y la app se detiene con «Nest can't resolve dependencies…». ¿Qué significa?",
        options: [
          "Que el puerto 3000 está ocupado por otro programa y la app no pudo abrirlo al arrancar.",
          "Que al conectar las piezas, una necesita algo que Nest no encontró, y por eso no arrancó.",
          "Que la app arrancó bien, pero el primer pedido falló porque le faltaba un dato del usuario.",
        ],
        answer: 1,
        explanation: "Nest conecta todas las piezas antes de aceptar pedidos. Si falta una, se niega a arrancar. Es una ventaja: el error aparece en tu computadora o en el despliegue, no a las tres de la mañana en producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una app corriendo. En la próxima lección vas a crear tu primer controlador: la pieza que recibe un pedido como `GET /products` y decide qué método de tu código lo atiende.",
      },
    ],
    keyTakeaways: [
      "NestJS es un framework que da estructura a tu backend y corre sobre Express o Fastify.",
      "Las piezas básicas son módulos, controladores y servicios.",
      "El CLI (`nest new`) crea el proyecto con TypeScript, decoradores y pruebas ya configurados.",
      "`main.ts` crea la app con `NestFactory` y, si falta una pieza, la app no arranca.",
    ],
  },
  {
    slug: "nestjs-controladores-y-rutas",
    title: "Controladores: de la URL a tu código",
    summary: "Crea un controlador con rutas GET, POST, PATCH y DELETE, devuelve datos sin tocar la respuesta y elige el código de estado correcto.",
    skillId: "nestjs",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un controlador con rutas GET, POST, PATCH y DELETE y elegir el código de estado de cada una.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery necesita mostrar el menú de un restaurante. El celular del cliente pide `GET /products` y espera una lista en JSON. Alguien tiene que recibir ese pedido, entender qué quiere y llamar al código correcto. En Nest, ese alguien es el **controlador**.",
      },
      {
        type: "term",
        term: "Controlador",
        definition: "una clase que recibe pedidos HTTP de ciertas direcciones y decide qué método de tu código responde cada uno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El controlador es el mozo de un restaurante: toma tu pedido, lo pasa a la cocina y te trae el plato. No cocina. Si un mozo empieza a cocinar, el servicio se vuelve lento y desordenado; con los controladores pasa lo mismo.",
      },
      { type: "h2", text: "Rutas con decoradores" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Controller, Delete, Get, HttpCode, Post } from '@nestjs/common';

@Controller('products')          // todas las rutas empiezan con /products
export class ProductsController {
  @Get()                         // GET /products
  findAll() { return [{ id: 1, name: 'Empanada', priceCents: 1500 }]; }

  @Post()                        // POST /products → 201 por defecto
  create() { return { id: 2, name: 'Pizza' }; }

  @Delete(':id')                 // DELETE /products/7
  @HttpCode(204)                 // 204: salió bien, sin contenido
  remove() {}
}`,
      },
      {
        type: "p",
        text: "`@Controller('products')` fija el prefijo. Cada método con `@Get`, `@Post`, `@Patch`, `@Put` o `@Delete` se convierte en una ruta. El `:id` es un hueco que se completa con lo que venga en la URL; en la próxima lección vas a leer su valor.",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "un número que acompaña cada respuesta HTTP y dice cómo salió el pedido: 200 bien, 201 creado, 404 no existe, 500 error del servidor.",
      },
      {
        type: "p",
        text: "Fíjate en lo que **no** hay: ni `res.json()` ni `res.status()`. Si el método devuelve un objeto o una promesa, Nest lo convierte en JSON y responde 200 (o 201 si es `POST`). Si quieres otro código, usas `@HttpCode`. Para crear el controlador y registrarlo, el CLI tiene `nest g controller products`.",
      },
      {
        type: "check",
        question: "Un método con `@Post()` devuelve `{ id: 9 }` sin indicar código. ¿Qué recibe el cliente?",
        options: [
          "Un 200 con `{ id: 9 }` en JSON.",
          "Un 201 con `{ id: 9 }` en JSON.",
          "Nada, porque falta llamar a `res.json()`.",
        ],
        answer: 1,
        explanation: "Nest serializa lo que devuelves y, para `POST`, usa 201 («creado») por defecto. No hace falta tocar el objeto de respuesta.",
      },
      { type: "h2", text: "El orden de las rutas importa" },
      {
        type: "p",
        text: "Nest prueba las rutas en el orden en que las declaras. Si pones `@Get(':id')` antes que `@Get('featured')`, el pedido `GET /products/featured` cae en la primera, como si «featured» fuera un id. Declara primero las rutas fijas y después las que tienen huecos.",
      },
      {
        type: "compare",
        caption: "Qué método HTTP usar para cada acción sobre productos",
        columns: ["Método y ruta", "Código habitual"],
        rows: [
          { label: "Listar productos", values: ["GET /products", "200"] },
          { label: "Crear un producto", values: ["POST /products", "201"] },
          { label: "Cambiar el precio", values: ["PATCH /products/:id", "200"] },
          { label: "Borrar un producto", values: ["DELETE /products/:id", "204"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Puedes pedir el objeto de respuesta de Express con `@Res()`, pero al hacerlo Nest deja de enviar la respuesta por ti y pierdes piezas como los interceptores. Si de verdad lo necesitas (por ejemplo, para poner una cookie), usa `@Res({ passthrough: true })` y sigue devolviendo el valor.",
      },
      {
        type: "try",
        prompt: "Necesitas una ruta que devuelva los productos más vendidos y otra que devuelva un producto por id. Escribe los dos decoradores en el orden correcto.",
        answer: "Primero `@Get('best-sellers')` y después `@Get(':id')`. Si los inviertes, `GET /products/best-sellers` entra en la ruta del id y nunca llega a la de los más vendidos.",
      },
      {
        type: "check",
        question: "Un compañero escribe un método de controlador de 60 líneas que calcula descuentos, consulta stock y arma el JSON. ¿Qué le sugerirías?",
        options: [
          "Nada: el controlador es el lugar indicado para esa lógica, porque es quien conoce el pedido entero.",
          "Mover el cálculo y las consultas a un servicio, y dejar que el controlador solo reciba, delegue y responda.",
          "Partir el método en tres rutas distintas, una para descuentos, otra para stock y otra para el JSON.",
        ],
        answer: 1,
        explanation: "Igual que el mozo que no cocina: el controlador debe ser delgado. La lógica en un servicio se puede probar sin HTTP y reutilizar desde otros lugares.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus rutas ya responden, pero todavía no escuchan al cliente. En la próxima lección vas a leer el id de la URL, los filtros de la query string y el cuerpo de un pedido.",
      },
    ],
    keyTakeaways: [
      "Un controlador recibe pedidos HTTP y elige el método que los atiende.",
      "`@Controller('x')` fija el prefijo y `@Get`, `@Post`, `@Patch` y `@Delete` crean rutas.",
      "Devuelve valores o promesas: Nest responde JSON con 200, o 201 en `POST`; cambia el código con `@HttpCode`.",
      "Declara las rutas fijas antes que las que tienen parámetros, y deja el controlador delgado.",
    ],
  },
  {
    slug: "nestjs-parametros-query-y-body",
    title: "Leer lo que manda el cliente: parámetros, query y body",
    summary: "Lee el id de la URL, los filtros de la query string y el body de un pedido con @Param, @Query y @Body, y entiende por qué todo llega como texto.",
    skillId: "nestjs",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "leer segmentos de la URL, la query string y el body de un pedido, y explicar por qué todo llega como texto.",
    blocks: [
      {
        type: "p",
        text: "Un cliente abre el detalle de la empanada (`GET /products/7`), otro busca platos veganos de la página 2 (`GET /products?tag=vegano&page=2`) y un restaurante carga un plato nuevo enviando un JSON. Tu controlador tiene que leer cada uno de esos datos. Nest te da un decorador para cada lugar donde puede venir información.",
      },
      {
        type: "term",
        term: "Query string",
        definition: "la parte de la URL después del signo `?`, con pares nombre=valor separados por `&`; se usa para filtros, orden y paginación.",
      },
      {
        type: "term",
        term: "Body",
        definition: "el cuerpo de un pedido: los datos que el cliente envía, normalmente en JSON, por ejemplo al crear o modificar algo.",
      },
      { type: "h2", text: "Un decorador para cada lugar" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Body, Controller, Get, Headers, Param, Post, Query } from '@nestjs/common';

@Controller('products')
export class ProductsController {
  @Get()                                   // GET /products?tag=vegano&page=2
  findAll(@Query('tag') tag?: string, @Query('page') page?: string) { return { tag, page }; } // page: "2"

  @Get(':id')                              // GET /products/7
  findOne(@Param('id') id: string) { return { id }; } // id es "7"

  @Post()                                  // body: { "name": "Pizza" }
  create(@Body() body: { name: string }, @Headers('accept-language') lang?: string) {
    return { ...body, lang };              // lang: cabecera del idioma
  }
}`,
      },
      {
        type: "p",
        text: "`@Param('id')` lee el hueco `:id` de la ruta. `@Query('tag')` lee un valor de la query string; sin nombre, `@Query()` te da el objeto completo. `@Body()` te da el JSON que mandó el cliente y `@Headers()` lee una cabecera. Nest se encarga de extraer cada dato y pasarlo como argumento.",
      },
      {
        type: "diagram",
        caption: "Cada parte de un pedido llega a tu método por un decorador distinto.",
        layout: "flow",
        nodes: [
          { label: "URL /products/7", sub: "@Param('id')" },
          { label: "?tag=vegano", sub: "@Query('tag')" },
          { label: "JSON del cuerpo", sub: "@Body()" },
          { label: "Tu método", sub: "recibe todo como argumentos", highlight: true },
        ],
      },
      {
        type: "check",
        question: "La app pide `GET /orders?status=pending`. ¿Con qué lees «pending»?",
        options: ["`@Param('status')`", "`@Query('status')`", "`@Body('status')`"],
        answer: 1,
        explanation: "Lo que va después del `?` es la query string, y se lee con `@Query`. `@Param` es para huecos de la ruta, como `:id`, y los pedidos GET no suelen llevar body.",
      },
      { type: "h2", text: "La trampa: todo llega como texto" },
      {
        type: "p",
        text: "En el ejemplo, `page` vale `\"2\"`, no `2`. La URL es texto, así que todo lo que sale de `@Param` y `@Query` es un string. Aunque escribas `page: number`, TypeScript no convierte nada: sus tipos desaparecen al compilar y solo te ayudan mientras escribes código.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: declarar `@Param('id') id: number` y después comparar `id === 7`. La comparación da `false`, porque `id` en realidad es `\"7\"`. TypeScript no te avisa. La solución, que verás en la lección de pipes, es pedirle a Nest que convierta y valide el valor.",
      },
      {
        type: "try",
        prompt: "Un cliente pide `GET /products?page=dos`. Con el código de arriba, ¿qué valor recibe tu método en `page`? ¿Qué problema podría causar si lo usas para calcular cuántos productos saltar?",
        answer: "Recibe el texto `\"dos\"`. Si haces `(page - 1) * 20`, JavaScript da `NaN`, y la consulta a la base de datos puede fallar o devolver cualquier cosa. Por eso todo lo que viene del cliente se valida antes de usarlo.",
      },
      {
        type: "p",
        text: "Con el body pasa algo parecido: el tipo `{ name: string }` no impide que el cliente mande `{ \"name\": 42, \"admin\": true }`. Tu código lo recibiría tal cual. Describir y validar el body es tan importante que tiene su propia lección, la de DTOs.",
      },
      {
        type: "check",
        question: "Tu método recibe `@Body() body: { priceCents: number }`. Un cliente envía `{ \"priceCents\": \"gratis\" }`. ¿Qué pasa sin ninguna validación?",
        options: [
          "Nest responde 400 automáticamente porque el tipo no coincide.",
          "TypeScript lanza un error en tiempo de ejecución.",
          "Tu método recibe `\"gratis\"` y sigue como si nada.",
        ],
        answer: 2,
        explanation: "Los tipos de TypeScript no existen cuando el programa corre. Sin validación, cualquier cosa que mande el cliente entra a tu código. Validar en la puerta es tarea de los pipes y los DTOs.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes recibir y responder. Pero si pones toda la lógica en el controlador, vuelves al archivo de 3.000 líneas. En la próxima lección vas a mover el trabajo a un **servicio** y conocer la idea central de Nest: la inyección de dependencias.",
      },
    ],
    keyTakeaways: [
      "`@Param` lee huecos de la ruta, `@Query` la query string, `@Body` el cuerpo y `@Headers` las cabeceras.",
      "Todo lo que viene de la URL es texto, aunque declares otro tipo.",
      "Los tipos de TypeScript no validan nada cuando el programa corre.",
      "Lo que manda el cliente debe validarse antes de usarlo: de eso se encargan los pipes y los DTOs.",
    ],
  },
  // ─────────────────────── Las piezas que se conectan ───────────────────────
  {
    slug: "nestjs-servicios-e-inyeccion-de-dependencias",
    title: "Servicios e inyección de dependencias",
    summary: "Mueve la lógica del controlador a un servicio, recíbelo por el constructor y entiende qué ganas cuando Nest crea y conecta tus clases.",
    skillId: "nestjs",
    level: "principiante",
    minutes: 8,
    module: "Las piezas que se conectan",
    objective: "mover la lógica a un servicio, recibirlo por el constructor y explicar qué ganas con la inyección de dependencias.",
    blocks: [
      {
        type: "p",
        text: "Tu controlador de pedidos calcula el total, aplica cupones y guarda en la base de datos. Ahora el equipo de la app quiere calcular el total también desde una tarea nocturna, sin HTTP. Y alguien quiere probar el cálculo sin levantar una base de datos. Con la lógica atrapada en el controlador, las dos cosas son difíciles.",
      },
      {
        type: "term",
        term: "Servicio",
        definition: "una clase con la lógica de negocio de un tema, por ejemplo calcular y guardar pedidos, que no sabe nada de HTTP.",
      },
      { type: "h2", text: "Separar: el controlador pide, el servicio hace" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Injectable } from '@nestjs/common';

@Injectable()                     // Nest puede crear y entregar esta clase
export class OrdersService {
  private readonly orders: { id: number; totalCents: number }[] = [];

  create(items: { priceCents: number; qty: number }[]) {
    const totalCents = items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
    const order = { id: this.orders.length + 1, totalCents };
    this.orders.push(order);
    return order;
  }
}`,
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Controller('orders')
export class OrdersController {
  // No hay "new OrdersService()": Nest lo entrega listo
  constructor(private readonly orders: OrdersService) {}

  @Post()
  create(@Body() body: { items: { priceCents: number; qty: number }[] }) {
    return this.orders.create(body.items);
  }
}`,
      },
      {
        type: "p",
        text: "El controlador declara en su constructor que necesita un `OrdersService`, y Nest se lo pasa. Esa forma de trabajar se llama **inyección de dependencias**. `@Injectable()` marca la clase para que Nest pueda crearla, y para que la conozca hay que anotarla en la lista `providers` de un módulo (el CLI lo hace con `nest g service orders`).",
      },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "en vez de que una clase cree lo que necesita con `new`, lo pide en su constructor y otro (aquí, Nest) se lo entrega ya armado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el enchufe de la pared. Tu lámpara no fabrica su electricidad: tiene un enchufe y la pared se la da. En tu casa viene de la red; en una prueba podrías enchufarla a una batería. La lámpara no cambia. Tus clases tampoco: solo declaran qué necesitan.",
      },
      {
        type: "check",
        question: "¿Qué gana `OrdersController` al recibir `OrdersService` por el constructor en lugar de crearlo con `new OrdersService()`?",
        options: [
          "Que el código corre más rápido, porque Nest reutiliza la memoria del constructor.",
          "Que en una prueba puedes entregarle un servicio falso sin cambiar el controlador.",
          "Que ya no necesitas la clase `OrdersService`, porque Nest genera los métodos por ti.",
        ],
        answer: 1,
        explanation: "La velocidad es la misma. La ganancia es que el controlador no decide qué implementación usa: en producción recibe la real, en un test una de mentira. Eso hace que tu código sea fácil de probar y de cambiar.",
      },
      { type: "h2", text: "Cómo sabe Nest qué entregar" },
      {
        type: "p",
        text: "Nest mira el **tipo** de cada parámetro del constructor (`OrdersService`) y busca un provider registrado con esa clase. Por eso el tipo importa tanto. Y por eso, por defecto, crea **una sola instancia** del servicio y la comparte con todos los que la piden.",
      },
      {
        type: "term",
        term: "Provider",
        definition: "cualquier cosa que Nest sabe crear y entregar por inyección: servicios, repositorios, clientes de otras APIs, configuración.",
      },
      {
        type: "diagram",
        caption: "Nest crea el servicio una sola vez y se lo entrega a todas las clases que lo declaran en su constructor.",
        layout: "flow",
        nodes: [
          { label: "Nest arranca", sub: "lee los providers" },
          { label: "Crea OrdersService", sub: "una sola vez", highlight: true },
          { label: "OrdersController", sub: "lo recibe" },
          { label: "Tarea nocturna", sub: "recibe la misma instancia" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: importar la clase con `import type { OrdersService }`. Ese tipo se borra al compilar, Nest no puede leerlo y la app falla con «can't resolve dependencies». Importa los servicios con `import` normal.",
      },
      {
        type: "try",
        prompt: "El servicio de pedidos de arriba guarda los pedidos en un array dentro de la clase. Si dos controladores distintos lo reciben, ¿ven los mismos pedidos? ¿Qué pasa si reinicias la app?",
        answer: "Sí ven los mismos, porque Nest comparte una sola instancia. Pero al reiniciar se pierden: el array vive en memoria. Por eso, más adelante, el servicio va a guardar en una base de datos y el array solo sirve para empezar.",
      },
      {
        type: "check",
        question: "Agregas `constructor(private readonly mailer: MailerService) {}` a tu servicio, pero `MailerService` no está en ningún `providers`. ¿Qué pasa?",
        options: [
          "Nest crea el `MailerService` igual, porque tiene `@Injectable()`.",
          "La app no arranca y el error dice qué dependencia no pudo resolver.",
          "La app arranca y `mailer` queda `undefined`.",
        ],
        answer: 1,
        explanation: "`@Injectable()` permite que Nest cree la clase, pero solo si está registrada como provider. Si no la encuentra, se niega a arrancar y te dice qué falta y dónde.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes controladores y servicios. ¿Dónde se registran y cómo comparte un tema sus servicios con otro? Eso lo resuelven los **módulos**, la tercera pieza de Nest.",
      },
    ],
    keyTakeaways: [
      "Un servicio guarda la lógica de negocio y no sabe nada de HTTP.",
      "Con inyección de dependencias, cada clase pide en su constructor lo que necesita y Nest se lo entrega.",
      "Nest elige qué entregar por el tipo del parámetro y, por defecto, comparte una sola instancia.",
      "Un provider sin registrar hace que la app no arranque; no lo importes con `import type`.",
    ],
  },
  {
    slug: "nestjs-modulos-imports-y-exports",
    title: "Módulos: ordenar la app por dominio",
    summary: "Reparte tu app en módulos por tema, comparte servicios con exports e imports y aprende a leer el error de dependencia más común de Nest.",
    skillId: "nestjs",
    level: "principiante",
    minutes: 7,
    module: "Las piezas que se conectan",
    objective: "repartir una app en módulos, compartir un servicio con `exports` e `imports` y leer el error de dependencia más común.",
    blocks: [
      {
        type: "p",
        text: "La app de delivery crece: productos, pedidos, usuarios, pagos, envíos. Si todo está en un único lugar, cualquier clase puede usar cualquier otra y en seis meses nadie sabe qué depende de qué. Nest te obliga a ponerle fronteras a cada tema. Esas fronteras se llaman módulos.",
      },
      {
        type: "term",
        term: "Módulo",
        definition: "una clase con `@Module()` que agrupa los controladores y servicios de un tema y decide cuáles comparte con el resto de la app.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los departamentos de una empresa. Cada uno tiene su gente, que trabaja adentro. Si Ventas necesita algo de Depósito, no entra a buscarlo: Depósito ofrece un servicio a otras áreas (exporta) y Ventas firma un acuerdo con Depósito (importa).",
      },
      { type: "h2", text: "Anatomía de un módulo" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Module } from '@nestjs/common';
import { ProductsModule } from '../products/products.module.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  imports: [ProductsModule],        // módulos cuyos servicios necesito
  controllers: [OrdersController],  // rutas de este módulo
  providers: [OrdersService],       // lo que Nest crea dentro del módulo
  exports: [OrdersService],         // lo que otros módulos pueden usar
})
export class OrdersModule {}`,
      },
      {
        type: "p",
        text: "Un provider es **privado** a su módulo. Para que otro módulo lo use se necesitan dos pasos: el dueño lo pone en `exports` y quien lo quiere importa el módulo completo en `imports`. Todo arranca desde `AppModule`, que importa los módulos de cada tema.",
      },
      {
        type: "diagram",
        caption: "AppModule importa cada tema. OrdersModule usa el servicio de productos porque ProductsModule lo exporta.",
        layout: "nested",
        root: {
          label: "AppModule",
          sub: "el módulo raíz",
          children: [
            { label: "ProductsModule", sub: "exporta ProductsService", children: [{ label: "ProductsService", highlight: true }] },
            { label: "OrdersModule", sub: "importa ProductsModule", children: [{ label: "OrdersService", sub: "usa ProductsService" }] },
          ],
        },
      },
      {
        type: "check",
        question: "`OrdersService` necesita `ProductsService`. `ProductsModule` lo tiene en `providers`, pero no en `exports`. `OrdersModule` importa `ProductsModule`. ¿Qué pasa?",
        options: [
          "Funciona, porque importar el módulo alcanza.",
          "La app no arranca: el servicio existe, pero es privado de su módulo.",
          "Nest crea una segunda copia de `ProductsService` dentro de `OrdersModule`.",
        ],
        answer: 1,
        explanation: "Hacen falta los dos pasos: exportar en el dueño e importar en el consumidor. Sin `exports`, el servicio sigue siendo privado y Nest no puede entregarlo fuera.",
      },
      { type: "h2", text: "Leer el error más común" },
      {
        type: "p",
        text: "Tarde o temprano vas a ver: «Nest can't resolve dependencies of the OrdersService (?). Please make sure that the argument ProductsService at index [0] is available in the OrdersModule context». Se lee así: el primer parámetro del constructor de `OrdersService` no está disponible dentro de `OrdersModule`.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "¿El servicio está en `providers` de su propio módulo?",
          "¿Ese módulo lo tiene en `exports`?",
          "¿El módulo que lo usa importa al dueño en `imports`?",
          "¿Lo importaste con `import type`? Cámbialo por `import` normal.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: «arreglarlo» agregando `ProductsService` a los `providers` de `OrdersModule`. El error desaparece, pero ahora hay dos instancias distintas del servicio, cada una con su propio estado. Lo correcto es exportar e importar.",
      },
      { type: "h2", text: "Módulos que se configuran al importarlos" },
      {
        type: "p",
        text: "Algunos módulos reciben opciones al importarlos, como `ConfigModule.forRoot({ isGlobal: true })`. Se llaman módulos dinámicos y los vas a usar mucho con configuración, bases de datos y colas. Por convención, `forRoot` se usa una vez en `AppModule` y `forFeature` en cada módulo que necesita una parte.",
      },
      {
        type: "term",
        term: "Módulo dinámico",
        definition: "un módulo que recibe opciones al importarlo, con métodos como `forRoot()` o `register()`, y arma sus providers según esas opciones.",
      },
      {
        type: "try",
        prompt: "Tienes el decorador `@Global()`, que hace que los exports de un módulo estén disponibles en todas partes sin importarlo. ¿Por qué conviene usarlo poco?",
        answer: "Porque esconde dependencias: al mirar un módulo ya no ves en `imports` de qué depende. Tiene sentido para algo realmente transversal, como la configuración o la conexión a la base de datos. Para los servicios de un tema, mejor exportar e importar explícitamente.",
      },
      {
        type: "p",
        text: "Una última convención: organiza carpetas **por tema** (`products/`, `orders/`, `auth/`), no por tipo técnico (`controllers/`, `services/`). Así, todo lo de pedidos vive junto y cada módulo coincide con una carpeta.",
      },
      {
        type: "check",
        question: "`CartModule` y `OrdersModule` importan `ProductsModule`, que exporta `ProductsService`. ¿Cuántas instancias de `ProductsService` hay en la app?",
        options: [
          "Dos, una por cada módulo que lo importa.",
          "Una sola, compartida por los dos módulos.",
          "Ninguna hasta que llegue el primer pedido.",
        ],
        answer: 1,
        explanation: "Los módulos se registran una sola vez y sus providers, por defecto, también. Importar un módulo en varios lugares no crea copias: todos comparten la misma instancia.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora Nest entrega clases. Pero a veces necesitas entregar otra cosa: un objeto de configuración, un cliente de pagos que se conecta al arrancar o una versión falsa para pruebas. Para eso existen los providers personalizados.",
      },
    ],
    keyTakeaways: [
      "Un módulo agrupa controladores y servicios de un tema; sus providers son privados por defecto.",
      "Para compartir un servicio: el dueño lo exporta y el consumidor importa el módulo.",
      "No copies un servicio en otro módulo para tapar el error: crearías una segunda instancia.",
      "Los módulos dinámicos (`forRoot`, `forFeature`) reciben opciones al importarlos.",
    ],
  },
  {
    slug: "nestjs-providers-personalizados",
    title: "Providers personalizados: tokens y recetas",
    summary: "Registra providers con useValue, useClass, useFactory y useExisting, usa Symbol como token e inyéctalos con @Inject.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 8,
    module: "Las piezas que se conectan",
    objective: "registrar providers con `useValue`, `useClass`, `useFactory` y `useExisting` e inyectarlos con `@Inject`.",
    blocks: [
      {
        type: "p",
        text: "Tu servicio de pedidos necesita cobrar con un procesador de pagos. En producción quieres el cliente real, que se conecta al arrancar con una clave secreta. En tu computadora quieres uno falso que no cobra nada. Y el servicio no debería enterarse de cuál recibe. Con lo que viste hasta ahora no alcanza: necesitas decirle a Nest **cómo** crear cada cosa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el contenedor de Nest como un guardarropas. Cada cosa tiene un número de ficha (el token) y detrás hay una receta para conseguirla. Cuando una clase presenta la ficha, recibe lo que corresponde. Cambias lo que hay detrás de la ficha y nadie tiene que cambiar su ficha.",
      },
      {
        type: "term",
        term: "Token",
        definition: "el nombre con el que Nest guarda y busca un provider: puede ser una clase, un texto o un `Symbol`.",
      },
      { type: "h2", text: "Las cuatro recetas" },
      {
        type: "p",
        text: "Cuando escribes `providers: [OrdersService]`, en realidad es un atajo de `{ provide: OrdersService, useClass: OrdersService }`: el token es la clase y la receta es «crea una instancia». Con la forma larga puedes elegir otra receta:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `export const PAYMENTS = Symbol('PAYMENTS');
// en el @Module({ ... }) de CheckoutModule
providers: [
  { provide: 'FEATURE_FLAGS', useValue: { newCheckout: true } },     // un valor ya hecho
  { provide: Mailer, useClass: isProd ? SesMailer : ConsoleMailer }, // elige la clase
  {
    provide: PAYMENTS, inject: [ConfigService],                      // se arma con otras piezas
    useFactory: async (config: ConfigService) => {
      const client = new PaymentsClient(config.getOrThrow('PAYMENTS_KEY'));
      await client.ping();                                           // puede ser asíncrona
      return client;
    },
  },
  { provide: 'MAILER_ALIAS', useExisting: Mailer },                  // otro nombre, misma instancia
],`,
      },
      {
        type: "compare",
        caption: "Qué receta usar en cada caso",
        columns: ["Receta", "Cuándo usarla"],
        rows: [
          { label: "Valor fijo", values: ["useValue", "Constantes, configuración simple, dobles de prueba"] },
          { label: "Elegir implementación", values: ["useClass", "Una clase distinta según el entorno"] },
          { label: "Construir con lógica", values: ["useFactory", "Necesita otras piezas o esperar una conexión"] },
          { label: "Alias", values: ["useExisting", "Otro token que apunta a la misma instancia"] },
        ],
      },
      {
        type: "check",
        question: "El cliente de pagos necesita la clave de `ConfigService` y hacer un `ping` antes de usarse. ¿Qué receta corresponde?",
        options: ["`useValue` con un cliente creado a mano en el módulo", "`useClass` apuntando a la clase del cliente de pagos", "`useFactory` con `inject: [ConfigService]`"],
        answer: 2,
        explanation: "`useFactory` es una función que recibe otras piezas (las de `inject`) y puede ser asíncrona: Nest espera a que termine antes de seguir arrancando. `useValue` necesita el valor ya hecho y `useClass` solo instancia una clase.",
      },
      { type: "h2", text: "Inyectar por token" },
      {
        type: "p",
        text: "Si el token es una clase, Nest lo deduce del tipo del parámetro. Si es un texto o un `Symbol`, tienes que decírselo con `@Inject`. El tipo que escribes al lado es solo para que TypeScript te ayude.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Injectable()
export class CheckoutService {
  constructor(
    @Inject(PAYMENTS) private readonly payments: PaymentsClient,
    @Inject('FEATURE_FLAGS') private readonly flags: { newCheckout: boolean },
    private readonly mailer: Mailer, // clase: no hace falta @Inject
  ) {}
}`,
      },
      {
        type: "term",
        term: "Symbol",
        definition: "un valor de JavaScript que es único: dos `Symbol('PAYMENTS')` nunca son iguales, así que no puede chocar con otro token por accidente.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Prefiere `Symbol` o una **clase abstracta** como token antes que textos sueltos. Con texto, un error de tipeo (`'FEATURE_FLAG'` sin la s) no lo detecta nadie hasta que la app no arranca. Una clase abstracta `Mailer` sirve a la vez de token y de tipo.",
      },
      {
        type: "try",
        prompt: "Quieres que en tu computadora el servicio de mails solo imprima en la consola, y en producción use el proveedor real. Escribe el provider en una línea.",
        answer: "`{ provide: Mailer, useClass: process.env.NODE_ENV === 'production' ? SesMailer : ConsoleMailer }`. Las clases que lo usan piden `Mailer` en el constructor y no cambian nada; `Mailer` puede ser una clase abstracta con el método `send`.",
      },
      {
        type: "p",
        text: "Así funcionan por dentro los módulos dinámicos: `JwtModule.register({ secret })` guarda tus opciones con `useValue` bajo un token y sus servicios las inyectan. Si algún día escribes un módulo así, `ConfigurableModuleBuilder` genera `forRoot` y `forRootAsync` por ti.",
      },
      {
        type: "check",
        question: "Un compañero registró `{ provide: 'PAYMENTS', useFactory: ... }` y en el servicio escribió `@Inject('PAYMENT')`. ¿Qué pasa?",
        options: [
          "Funciona, porque Nest busca el token más parecido.",
          "La app no arranca: el token `'PAYMENT'` no existe.",
          "Funciona, pero se crea un cliente nuevo en cada pedido.",
        ],
        answer: 1,
        explanation: "Los tokens se comparan exactos. Ese typo hace que la app no arranque. Con un `Symbol` exportado desde un solo archivo, el error ni siquiera compila.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora, Nest creó una sola instancia de cada provider. A veces necesitas una por pedido, por ejemplo para saber de qué cliente es cada uno. Eso son los scopes, y tienen un costo que conviene conocer.",
      },
    ],
    keyTakeaways: [
      "El contenedor guarda providers por token y, detrás de cada token, una receta.",
      "`useValue`, `useClass`, `useFactory` y `useExisting` cubren casi todos los casos.",
      "Para tokens que no son clases usa `@Inject(token)`; prefiere `Symbol` o clases abstractas.",
      "Los módulos dinámicos usan estas mismas recetas para guardar sus opciones.",
    ],
  },
  {
    slug: "nestjs-scopes-y-dependencias-circulares",
    title: "Cuántas instancias: scopes y dependencias circulares",
    summary: "Elige entre los scopes DEFAULT, REQUEST y TRANSIENT, prevé cómo se propaga REQUEST y deshaz dependencias circulares sin abusar de forwardRef.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 8,
    module: "Las piezas que se conectan",
    objective: "elegir el scope de un provider, prever cómo se propaga y deshacer una dependencia circular.",
    blocks: [
      {
        type: "p",
        text: "Tu API ahora atiende a varias cadenas de restaurantes, y cada pedido HTTP trae una cabecera `x-tenant-id` que dice de qué cadena es. Quieres un servicio que «sepa» la cadena del pedido actual. Pero si Nest comparte una sola instancia entre todos los pedidos, ¿cómo puede saber de quién es cada uno?",
      },
      {
        type: "term",
        term: "Scope",
        definition: "la regla que dice cuántas instancias de un provider crea Nest: una para toda la app, una por pedido o una por cada clase que lo pide.",
      },
      { type: "h2", text: "Los tres scopes" },
      {
        type: "compare",
        caption: "Cuántas instancias crea Nest con cada scope",
        columns: ["Instancias", "Uso típico"],
        rows: [
          { label: "DEFAULT", values: ["Una para toda la app", "Casi todo: servicios, repositorios"] },
          { label: "REQUEST", values: ["Una por cada pedido HTTP", "Datos del pedido actual, como la cadena"] },
          { label: "TRANSIENT", values: ["Una por cada clase que lo inyecta", "Algo que no debe compartirse, como un logger con nombre"] },
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { BadRequestException, Inject, Injectable, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';

@Injectable({ scope: Scope.REQUEST })      // se crea de nuevo en cada pedido
export class TenantContext {
  constructor(@Inject(REQUEST) private readonly req: Request) {}

  get tenantId(): string {
    const id = this.req.headers['x-tenant-id'];
    if (typeof id !== 'string') throw new BadRequestException('Falta x-tenant-id');
    return id;
  }
}`,
      },
      {
        type: "p",
        text: "Con `Scope.REQUEST`, Nest arma una instancia nueva para cada pedido y le puede inyectar el pedido mismo con el token `REQUEST`. Aquí `import type` sí está bien, porque `Request` solo se usa como tipo y el token es `REQUEST`.",
      },
      {
        type: "check",
        question: "Un servicio con scope DEFAULT guarda en una propiedad `this.currentUser` el usuario del pedido. Llegan dos pedidos de usuarios distintos al mismo tiempo. ¿Qué riesgo hay?",
        options: [
          "Ninguno: cada pedido recibe su propia copia del servicio, así que las propiedades no se mezclan.",
          "Que un pedido lea el usuario del otro, porque los dos comparten la misma instancia.",
          "Que Nest lance un error por usar propiedades en un servicio.",
        ],
        answer: 1,
        explanation: "Con DEFAULT hay una sola instancia para todos. Guardar datos de un pedido en una propiedad es un bug grave: mezcla usuarios. O pasas el dato como argumento, o usas un scope REQUEST o un contexto por pedido.",
      },
      { type: "h2", text: "El costo escondido: el scope sube" },
      {
        type: "p",
        text: "Si `OrdersService` (DEFAULT) inyecta `TenantContext` (REQUEST), Nest no puede crear `OrdersService` una sola vez: necesita uno nuevo por pedido. Y el controlador que usa `OrdersService`, también. Una pieza REQUEST en la base hace que toda la cadena que depende de ella se cree en cada pedido, con costo de memoria y velocidad.",
      },
      {
        type: "diagram",
        caption: "El scope REQUEST se contagia hacia arriba: todo lo que depende de TenantContext pasa a crearse por pedido.",
        layout: "flow",
        nodes: [
          { label: "TenantContext", sub: "REQUEST", highlight: true },
          { label: "OrdersService", sub: "pasa a ser por pedido" },
          { label: "OrdersController", sub: "también por pedido" },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Antes de usar REQUEST, piensa si basta con pasar el dato como argumento (`orders.list(tenantId)`). Para contextos que atraviesan toda la app, como el id de un pedido para los logs, se usa `AsyncLocalStorage` de Node, por ejemplo con la librería `nestjs-cls`, sin contagiar scopes.",
      },
      { type: "h2", text: "Dependencias circulares" },
      {
        type: "p",
        text: "Otro problema del contenedor: `UsersService` necesita `AuthService` y `AuthService` necesita `UsersService`. Nest no puede crear ninguno primero y la app no arranca. Existe `forwardRef(() => AuthService)` para romper el ciclo, pero casi siempre el ciclo es una señal de que dos servicios tienen las responsabilidades mezcladas.",
      },
      {
        type: "term",
        term: "Dependencia circular",
        definition: "cuando A necesita a B y B necesita a A, directa o indirectamente, y ninguno puede crearse primero.",
      },
      {
        type: "try",
        prompt: "`UsersService` llama a `AuthService.hashPassword()` al registrar usuarios, y `AuthService` llama a `UsersService.findByEmail()` en el login. ¿Cómo romperías el ciclo sin `forwardRef`?",
        answer: "Sacando la parte compartida a un tercer servicio: por ejemplo, un `PasswordHasher` que solo hashea y verifica. `UsersService` usa `PasswordHasher`, y `AuthService` usa `UsersService` y `PasswordHasher`. Ya no hay ciclo y cada servicio tiene una sola responsabilidad.",
      },
      {
        type: "check",
        question: "Tu servicio de logs debe tener un nombre distinto en cada clase que lo usa (`[Orders]`, `[Payments]`). ¿Qué scope tiene sentido?",
        options: ["`Scope.DEFAULT`", "`Scope.REQUEST`", "`Scope.TRANSIENT`"],
        answer: 2,
        explanation: "TRANSIENT crea una instancia por cada clase que lo inyecta, así cada una configura su propio nombre. REQUEST crearía una por pedido, que no es lo que necesitas, y DEFAULT compartiría el mismo nombre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo Nest crea y conecta tus piezas. Ahora vuelve el problema de la lección 3: todo lo que manda el cliente llega como texto y sin validar. Los **pipes** son la primera línea de defensa.",
      },
    ],
    keyTakeaways: [
      "DEFAULT crea una instancia para toda la app; es lo normal y lo más eficiente.",
      "REQUEST crea una por pedido y se contagia a todo lo que depende de ella.",
      "TRANSIENT crea una por cada clase que la inyecta.",
      "Nunca guardes datos de un pedido en propiedades de un servicio compartido.",
      "Un ciclo entre servicios se resuelve mejor extrayendo un tercero que con `forwardRef`.",
    ],
    practice: ["nestjs-contenedor-di-con-scopes"],
  },
  {
    slug: "nestjs-pipes-transformar-y-validar",
    title: "Pipes: transformar y validar en la puerta",
    summary: "Usa ParseIntPipe, ParseUUIDPipe, DefaultValuePipe y ParseEnumPipe para convertir y validar parámetros, y escribe tu propio pipe.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 7,
    module: "Lo que entra y lo que sale",
    objective: "usar los pipes integrados para convertir y validar parámetros y escribir un pipe propio.",
    blocks: [
      {
        type: "p",
        text: "En la lección 3 viste que `GET /products/7` te entrega `\"7\"` como texto, y que `GET /products/abc` te entrega `\"abc\"` sin quejarse. Podrías revisar el valor al principio de cada método, pero repetirías el mismo `if` en decenas de lugares. Nest tiene una pieza para hacerlo una vez, antes de que tu método se ejecute.",
      },
      {
        type: "term",
        term: "Pipe",
        definition: "una clase que recibe un argumento justo antes de que llegue a tu método y lo convierte (por ejemplo, de texto a número) o lo rechaza con un error.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es el control de equipaje del aeropuerto: revisa cada valija antes de que suba al avión. Si algo no cumple, la valija no sube y el vuelo (tu método) ni se entera. Y algunas valijas salen reempaquetadas, como un texto que sale convertido en número.",
      },
      { type: "h2", text: "Los pipes que ya vienen con Nest" },
      {
        type: "code",
        lang: "typescript",
        code: `import { DefaultValuePipe, ParseEnumPipe, ParseIntPipe, ParseUUIDPipe } from '@nestjs/common';

@Get()
list(
  @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number, // "2" → 2; vacío → 1
  @Query('status', new ParseEnumPipe(OrderStatus, { optional: true })) status?: OrderStatus,
) {
  return this.orders.list({ page, status });
}

@Get(':id')
findOne(@Param('id', ParseUUIDPipe) id: string) { // "abc" → 400 Bad Request
  return this.orders.findOne(id);
}`,
      },
      {
        type: "p",
        text: "El pipe va como segundo argumento del decorador. `ParseIntPipe` convierte a número o responde **400** si no puede. `ParseUUIDPipe` exige un identificador con formato UUID. `DefaultValuePipe` pone un valor cuando el parámetro no llega, y `ParseEnumPipe` solo acepta los valores de una lista. Si un pipe falla, tu método nunca se ejecuta.",
      },
      {
        type: "term",
        term: "400 Bad Request",
        definition: "el código de estado que dice «tu pedido está mal formado»: el error es del cliente, no del servidor.",
      },
      {
        type: "check",
        question: "Tienes `@Param('id', ParseIntPipe) id: number` y llega `GET /products/abc`. ¿Qué pasa?",
        options: [
          "Tu método recibe `NaN` y debes revisarlo tú.",
          "Nest responde 400 y tu método no se ejecuta.",
          "Nest responde 404 porque no existe un producto «abc».",
        ],
        answer: 1,
        explanation: "El pipe intenta convertir, no puede y lanza un error que Nest traduce en 400. Tu método no llega a correr. Un 404 sería para un id válido que no existe en la base, y eso lo decide tu servicio.",
      },
      { type: "h2", text: "Tu propio pipe" },
      {
        type: "p",
        text: "Cuando ninguna conversión integrada te sirve, escribes una clase que implementa `PipeTransform`. Su método `transform` recibe el valor y devuelve el valor final, o lanza una excepción.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseSlugPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    const slug = value?.trim().toLowerCase();
    if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      throw new BadRequestException('El slug no es válido');
    }
    return slug; // "  Pizza-Napolitana " → "pizza-napolitana"
  }
}
// Uso: @Get(':slug') find(@Param('slug', ParseSlugPipe) slug: string) {}`,
      },
      {
        type: "try",
        prompt: "Quieres un parámetro `?limit=` que acepte de 1 a 100 y valga 20 si no llega. ¿Qué pipes encadenarías, y qué tendrías que agregar tú?",
        answer: "`new DefaultValuePipe(20)` y después `ParseIntPipe`, en ese orden: primero el valor por defecto, después la conversión. El rango 1–100 no lo cubre ningún pipe integrado: puedes escribir un pipe propio que lance `BadRequestException` fuera de rango, o validar el objeto completo con un DTO, que es lo que verás en la próxima lección.",
      },
      {
        type: "p",
        text: "Los pipes se aplican a un parámetro, a un método con `@UsePipes`, a un controlador entero o a toda la app. Dentro de un pipe, valida **forma** (es un número, tiene formato de slug). Preguntar a la base si el producto existe es lógica de negocio y va en el servicio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: consultar la base de datos dentro de un pipe para «validar que el id existe». Duplicas consultas (el servicio vuelve a buscarlo) y mezclas validación con negocio. Deja que el servicio lo busque y lance un 404 si no está.",
      },
      {
        type: "check",
        question: "¿Cuál de estas tareas corresponde a un pipe?",
        options: [
          "Comprobar que el usuario es dueño del pedido que pide antes de dejarlo pasar.",
          "Convertir `\"2026-12-01\"` en un objeto `Date` y rechazar fechas mal escritas.",
          "Guardar el pedido en la base de datos después de que el controlador lo recibe.",
        ],
        answer: 1,
        explanation: "Un pipe transforma y valida la forma de un valor. Ver si el usuario es dueño es autorización (servicio o guard) y guardar es lógica del servicio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los pipes resuelven parámetros sueltos. Pero un body puede tener diez campos con sus reglas. Para eso existen los **DTOs** y el pipe más usado de Nest: `ValidationPipe`.",
      },
    ],
    keyTakeaways: [
      "Un pipe convierte o valida un argumento antes de que llegue a tu método.",
      "Si un pipe lanza un error, tu método no se ejecuta y el cliente recibe un 400.",
      "`ParseIntPipe`, `ParseUUIDPipe`, `DefaultValuePipe` y `ParseEnumPipe` cubren los casos comunes.",
      "Los pipes validan forma; lo que depende de la base de datos va en el servicio.",
    ],
  },
];

export default lessons;
