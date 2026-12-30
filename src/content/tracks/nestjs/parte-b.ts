import type { Lesson } from "../../types";

/** NestJS (formato guiado): Lo que entra y lo que sale, El camino de una petición y Datos y usuarios. Plan: docs/curriculum/nestjs.md */
const lessons: Lesson[] = [
  // ─────────────────────── Lo que entra y lo que sale ───────────────────────
  {
    slug: "nestjs-dtos-y-validacion",
    title: "DTOs y ValidationPipe: el contrato de entrada",
    summary: "Describe el body con un DTO, valídalo en toda la app con ValidationPipe y bloquea los campos que el cliente nunca debería poder mandar.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 9,
    module: "Lo que entra y lo que sale",
    objective: "describir el body de un endpoint con un DTO, validarlo de forma global y bloquear campos que el cliente no debe mandar.",
    blocks: [
      {
        type: "p",
        text: "Tu endpoint `POST /users` crea cuentas. Un día alguien manda `{ \"email\": \"ana@mail.com\", \"password\": \"123\", \"role\": \"admin\" }`. Si tu servicio guarda el body tal cual, acabas de regalar permisos de administrador. Y si el email viene vacío o la contraseña es un número, se guarda basura. Necesitas un **contrato**: qué campos acepta el endpoint y con qué reglas.",
      },
      {
        type: "term",
        term: "DTO",
        definition: "Data Transfer Object: una clase que describe la forma exacta de los datos que acepta (o devuelve) un endpoint, con las reglas de cada campo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un DTO es el formulario de un trámite. Tiene casilleros fijos, cada uno con su regla («DNI: solo números»). Si traes una hoja escrita a mano con datos de más, no te la aceptan. La analogía se rompe en un punto: Nest puede tirar los datos de más en silencio, en lugar de rechazarte.",
      },
      { type: "h2", text: "Un DTO con reglas" },
      {
        type: "code",
        lang: "typescript",
        code: `import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(12)
  @MaxLength(128)
  password!: string;
}

// En el controlador: @Post() create(@Body() dto: CreateUserDto) { ... }`,
      },
      {
        type: "p",
        text: "Las reglas son decoradores de la librería `class-validator`. El DTO es una **clase** y no una interfaz por un motivo: las interfaces desaparecen al compilar y las clases siguen existiendo cuando el programa corre. Así Nest puede leer las reglas en cada pedido. El `!` le dice a TypeScript que el campo se completa desde afuera.",
      },
      { type: "h2", text: "ValidationPipe para toda la app" },
      {
        type: "code",
        lang: "typescript",
        code: `// main.ts (instala antes: npm i class-validator class-transformer)
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,            // borra los campos que el DTO no declara
    forbidNonWhitelisted: true, // ...o mejor: responde 400 si llegan
    transform: true,            // entrega una instancia del DTO y convierte tipos
  }),
);`,
      },
      {
        type: "p",
        text: "`ValidationPipe` revisa cada `@Body`, `@Query` y `@Param` que tenga un DTO. Si una regla falla, responde 400 con un mensaje por cada problema, por ejemplo `\"password must be longer than or equal to 12 characters\"`, y tu método no se ejecuta.",
      },
      {
        type: "term",
        term: "Asignación masiva",
        definition: "un ataque en el que el cliente agrega campos que no debería controlar, como `role` o `isAdmin`, esperando que el servidor los guarde sin mirar.",
      },
      {
        type: "check",
        question: "Con `whitelist: true` y `forbidNonWhitelisted: true`, llega `{ \"email\": \"ana@mail.com\", \"password\": \"clave-muy-larga\", \"role\": \"admin\" }`. ¿Qué pasa?",
        options: [
          "Se crea el usuario como administrador.",
          "Se crea el usuario y `role` se descarta en silencio.",
          "Nest responde 400 porque `role` no está en el DTO.",
        ],
        answer: 2,
        explanation: "Solo con `whitelist`, `role` se borraría en silencio. Con `forbidNonWhitelisted`, en cambio, la presencia de un campo no declarado ya es un error 400. Eso además te avisa si un cliente está mal programado.",
      },
      { type: "h2", text: "Query, objetos anidados y DTOs derivados" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min, ValidateNested } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class ListQuery {
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100)
  limit = 20;                              // "50" → 50
}

export class CreateOrderDto {
  @ValidateNested() @Type(() => AddressDto) // sin @Type, lo de adentro no se valida
  address!: AddressDto;
}

export class UpdateUserDto extends PartialType(CreateUserDto) {} // todo opcional`,
      },
      {
        type: "p",
        text: "`@Type(() => Number)` convierte el texto de la query en número antes de validar. Para objetos anidados hacen falta `@ValidateNested()` y `@Type`. Y `PartialType` crea un DTO de edición con los mismos campos, todos opcionales, sin copiar las reglas. También existen `PickType` y `OmitType`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar la entidad de la base de datos como DTO. La entidad tiene `id`, `role`, `createdAt` y quizás `passwordHash`: aceptarías campos que el cliente jamás debería tocar. El DTO de entrada se escribe aparte, con solo lo que el cliente puede mandar.",
      },
      {
        type: "compare",
        caption: "Dos formas de validar en Nest 12",
        columns: ["class-validator", "Zod (Standard Schema)"],
        rows: [
          { label: "Cómo se escribe", values: ["Clase con decoradores", "Un esquema: `z.object({ ... })`"] },
          { label: "Cómo se usa", values: ["`@Body() dto: CreateUserDto`", "`@Body({ schema: createUserSchema })`"] },
          { label: "Pipe global", values: ["`ValidationPipe`", "`StandardSchemaValidationPipe`"] },
          { label: "Cuándo elegirla", values: ["Proyectos existentes, documentación abundante", "Si el equipo ya usa Zod en el frontend"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe un DTO para crear un producto: `name` (texto de 1 a 120 caracteres) y `priceCents` (entero positivo). ¿Qué decoradores usarías?",
        answer: "`@IsString() @MinLength(1) @MaxLength(120) name!: string;` y `@IsInt() @IsPositive() priceCents!: number;`. Usar centavos enteros evita errores de redondeo con decimales. Y para la edición: `class UpdateProductDto extends PartialType(CreateProductDto) {}`.",
      },
      {
        type: "check",
        question: "Un DTO de query declara `@IsInt() page: number` sin `@Type`, y `ValidationPipe` tiene `transform: true`. Llega `?page=2`. ¿Qué pasa?",
        options: [
          "Funciona: `page` llega como el número 2 gracias a `transform: true`.",
          "Falla la validación, porque `\"2\"` es un texto y no un entero.",
          "Nest ignora el campo porque no tiene `@Type`.",
        ],
        answer: 1,
        explanation: "Todo lo de la URL es texto. Sin `@Type(() => Number)` no hay conversión explícita y `@IsInt()` ve un string. Pon siempre `@Type` en los campos numéricos de query y params.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya rechazas lo que entra mal. ¿Y cuando algo sale mal adentro, como un producto que no existe o un email repetido? En la próxima lección vas a responder errores claros con excepciones y filtros.",
      },
    ],
    keyTakeaways: [
      "Un DTO es una clase que describe qué campos acepta un endpoint y con qué reglas.",
      "`ValidationPipe` global con `whitelist`, `forbidNonWhitelisted` y `transform` es la configuración base.",
      "Query y params necesitan `@Type(() => Number)`; los objetos anidados, `@ValidateNested` y `@Type`.",
      "Nunca uses la entidad de la base como DTO de entrada: abre la puerta a la asignación masiva.",
    ],
    practice: ["nestjs-validation-pipe"],
  },
  {
    slug: "nestjs-excepciones-y-filtros",
    title: "Errores claros: excepciones y filtros",
    summary: "Lanza la excepción HTTP correcta, entiende qué responde Nest ante un error inesperado y escribe un filtro que traduzca errores de Prisma.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 8,
    module: "Lo que entra y lo que sale",
    objective: "lanzar la excepción HTTP correcta y escribir un filtro que traduzca errores de la base de datos sin filtrar detalles internos.",
    blocks: [
      {
        type: "p",
        text: "Un cliente pide `GET /orders/99` y ese pedido no existe. Otro intenta registrarse con un email que ya está en uso, y la base de datos lanza un error de «clave duplicada». Si no haces nada, los dos reciben un 500 genérico y la app del celular muestra «algo salió mal». El cliente no sabe si reintentar, corregir sus datos o rendirse.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un error que lanzas con `throw` para cortar lo que estás haciendo; alguien más arriba la atrapa y decide qué hacer con ella.",
      },
      { type: "h2", text: "Excepciones que ya traen su código" },
      {
        type: "code",
        lang: "typescript",
        code: `import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class OrdersService {
  async findOne(id: string) {
    const order = await this.repo.findById(id);
    if (!order) throw new NotFoundException('Pedido no encontrado');
    return order;
  }
}
// El cliente recibe 404:
// { "statusCode": 404, "message": "Pedido no encontrado", "error": "Not Found" }`,
      },
      {
        type: "p",
        text: "Nest trae una clase por cada error común: `BadRequestException` (400), `UnauthorizedException` (401), `ForbiddenException` (403), `NotFoundException` (404) y `ConflictException` (409), entre otras. Todas heredan de `HttpException`. Las lanzas desde cualquier parte, incluso desde un servicio, y Nest arma la respuesta.",
      },
      {
        type: "compare",
        caption: "Qué excepción usar en cada situación",
        columns: ["Excepción", "Código"],
        rows: [
          { label: "El body no cumple las reglas", values: ["BadRequestException", "400"] },
          { label: "No mandó un token válido", values: ["UnauthorizedException", "401"] },
          { label: "Tiene sesión, pero no permiso", values: ["ForbiddenException", "403"] },
          { label: "El recurso no existe", values: ["NotFoundException", "404"] },
          { label: "Choca con algo que ya existe", values: ["ConflictException", "409"] },
        ],
      },
      {
        type: "check",
        question: "Un usuario con sesión iniciada intenta borrar un restaurante, pero solo los administradores pueden hacerlo. ¿Qué excepción corresponde?",
        options: ["`UnauthorizedException` (401)", "`ForbiddenException` (403)", "`NotFoundException` (404)"],
        answer: 1,
        explanation: "401 significa «no sé quién eres»: falta o es inválido el token. Aquí sí sabes quién es, pero no tiene permiso: eso es 403.",
      },
      { type: "h2", text: "Lo que pasa con un error inesperado" },
      {
        type: "p",
        text: "Si se lanza algo que **no** es una `HttpException`, como un `TypeError` o un error de la base de datos, Nest responde `{ \"statusCode\": 500, \"message\": \"Internal server error\" }`. No muestra el mensaje original a propósito: podría revelar nombres de tablas, rutas de archivos o datos de otros usuarios.",
      },
      {
        type: "term",
        term: "Filtro de excepciones",
        definition: "una clase que atrapa ciertos errores y decide qué respuesta HTTP mandar; Nest ya trae uno que convierte todo error desconocido en 500.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El filtro es como la mesa de reclamos de un banco. Por dentro puede haber un problema técnico complicado; afuera te dan una respuesta clara y sin secretos internos: «su tarjeta fue rechazada, intente con otra».",
      },
      { type: "h2", text: "Tu propio filtro" },
      {
        type: "code",
        lang: "typescript",
        code: `import { ArgumentsHost, Catch, ExceptionFilter, Logger } from '@nestjs/common';
import type { Response } from 'express';
import { Prisma } from '../generated/prisma/client.js';
const KNOWN: Record<string, [number, string]> = {
  P2002: [409, 'El recurso ya existe'], P2025: [404, 'Recurso no encontrado'],
};
@Catch(Prisma.PrismaClientKnownRequestError)          // solo atrapa este tipo
export class PrismaErrorFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaErrorFilter.name);
  catch(err: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const [status, message] = KNOWN[err.code] ?? [500, 'Internal server error'];
    if (status === 500) this.logger.error(err);        // el detalle, solo en tus logs
    host.switchToHttp().getResponse<Response>().status(status).json({ statusCode: status, message });
  }
}`,
      },
      {
        type: "p",
        text: "`@Catch` dice qué errores atrapa. `host.switchToHttp()` te da la respuesta de Express para escribir el código y el JSON. `P2002` significa «valor repetido» (por ejemplo, un email que ya existe) y `P2025`, «no encontrado». Son códigos de Prisma, el ORM que verás más adelante. Lo que no conoces sigue siendo 500, y el detalle va a tus logs, no al cliente.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: responder `{ message: err.message }` «para ayudar a depurar». En producción eso expone detalles internos a cualquiera. Registra el error completo en tus logs y al cliente mándale un mensaje genérico.",
      },
      {
        type: "try",
        prompt: "¿Cómo registrarías el filtro para toda la app de forma que pueda inyectar otros servicios, por ejemplo un servicio de alertas?",
        answer: "En el array `providers` de un módulo: `{ provide: APP_FILTER, useClass: PrismaErrorFilter }`, con `APP_FILTER` importado de `@nestjs/core`. Con `app.useGlobalFilters(new PrismaErrorFilter())` en `main.ts` funciona, pero lo creas tú con `new` y Nest no puede inyectarle nada.",
      },
      {
        type: "check",
        question: "Tu filtro atrapa un error de Prisma con un código que no está en `KNOWN`. ¿Qué debería recibir el cliente?",
        options: [
          "Un 500 con el mensaje original de Prisma para que sepa qué pasó.",
          "Un 500 genérico, y el error completo queda en tus logs.",
          "Un 200 vacío, para no asustar al usuario.",
        ],
        answer: 1,
        explanation: "Un error desconocido sigue siendo un error del servidor: 500. El mensaje original puede revelar detalles internos, así que va a los logs. Responder 200 escondería el problema al cliente y a tu monitoreo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Pipes y filtros son dos de las piezas que envuelven a tus métodos. Hay más: middleware, guards e interceptores. En la próxima lección vas a ver el camino completo de un pedido y en qué orden pasa por cada una.",
      },
    ],
    keyTakeaways: [
      "Lanza `NotFoundException`, `ConflictException` y compañía: Nest arma la respuesta con el código correcto.",
      "401 es «no sé quién eres»; 403 es «sé quién eres, pero no puedes».",
      "Un error que no es `HttpException` se responde como 500 genérico, sin mostrar el mensaje.",
      "Un filtro con `@Catch` traduce errores conocidos (como los de Prisma) y deja el detalle en los logs.",
    ],
    practice: ["nestjs-filtro-de-excepciones"],
  },
  // ─────────────────────── El camino de una petición ───────────────────────
  {
    slug: "nestjs-ciclo-de-vida-de-una-peticion",
    title: "El camino de una petición: middleware y el orden de las piezas",
    summary: "Sigue un pedido desde que llega hasta que sale: middleware, guards, interceptores, pipes, tu método y filtros, y qué va en cada uno.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 7,
    module: "El camino de una petición",
    objective: "ordenar middleware, guards, interceptores, pipes y filtros y decidir dónde va cada responsabilidad.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo quiere cuatro cosas: registrar cada pedido que llega, rechazar a quien no tiene sesión, medir cuánto tarda cada respuesta y validar los datos. Las cuatro podrían ir dentro de cada método, pero serían cientos de líneas repetidas. Nest tiene una pieza distinta para cada una, y lo importante es saber en qué orden se ejecutan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la entrada a un recital. Primero la fila de la calle (middleware), después el control de entradas (guard), después alguien que te pone una pulsera y la anota a la salida (interceptor), el control de bolsos (pipe) y por fin el show (tu método). Si algo sale mal en cualquier punto, te atiende seguridad (filtro).",
      },
      { type: "h2", text: "El orden" },
      {
        type: "diagram",
        caption: "Un pedido atraviesa las piezas en este orden; si alguna lanza un error, el filtro de excepciones arma la respuesta.",
        layout: "flow",
        nodes: [
          { label: "Middleware", sub: "no sabe qué método corre" },
          { label: "Guards", sub: "¿puede pasar?" },
          { label: "Interceptores", sub: "antes y después" },
          { label: "Pipes", sub: "validan argumentos" },
          { label: "Tu método", highlight: true },
          { label: "Filtros", sub: "si algo lanzó un error" },
        ],
      },
      {
        type: "p",
        text: "Los interceptores aparecen dos veces: antes de tu método y otra vez cuando la respuesta vuelve, en orden inverso. Y cada tipo de pieza se aplica en capas: primero las globales, después las del controlador y al final las del método.",
      },
      {
        type: "term",
        term: "Middleware",
        definition: "una función que corre al principio de cada pedido, antes que todo lo demás de Nest, igual que en Express; ve el pedido pero no sabe qué método lo va a atender.",
      },
      {
        type: "check",
        question: "Un guard necesita leer `body.storeId` ya convertido a número por el `ValidationPipe`. ¿Qué problema hay?",
        options: [
          "Ninguno, el guard corre después de los pipes, así que el body ya llega convertido.",
          "Los guards corren antes que los pipes: el body todavía no está validado ni convertido.",
          "Los guards no pueden leer el body; solo tienen acceso a las cabeceras del pedido.",
        ],
        answer: 1,
        explanation: "El orden es guards, interceptores y recién después pipes. Un guard ve el body crudo. Si tu permiso depende de datos validados o de cargar el recurso, suele ir mejor en el servicio.",
      },
      { type: "h2", text: "Tu primer middleware" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Injectable, MiddlewareConsumer, Module, NestMiddleware, NestModule } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    res.setHeader('x-request-id', req.headers['x-request-id'] ?? crypto.randomUUID());
    next();                                      // sin esto, el pedido queda colgado
  }
}

@Module({ controllers: [OrdersController] })
export class OrdersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) { consumer.apply(RequestIdMiddleware).forRoutes(OrdersController); }
}`,
      },
      {
        type: "p",
        text: "Un middleware recibe el pedido, la respuesta y `next`, la función que deja seguir al siguiente paso. Se registra en el método `configure` de un módulo. Sirve para cosas de «bajo nivel» que no dependen del método destino: identificadores de pedido, cookies, compresión.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Desde Nest 11 el adaptador por defecto es Express 5, que cambió los comodines de las rutas: ya no se usa un `*` suelto, sino comodines con nombre como `{*splat}`. Si copias un ejemplo viejo con `forRoutes('*')`, revísalo.",
      },
      { type: "h2", text: "Qué va en cada pieza" },
      {
        type: "compare",
        caption: "La pieza adecuada para cada tarea",
        columns: ["Pieza", "Por qué ahí"],
        rows: [
          { label: "Agregar un id a cada pedido", values: ["Middleware", "No depende del método destino"] },
          { label: "Exigir sesión o un rol", values: ["Guard", "Conoce el método y sus metadatos"] },
          { label: "Medir tiempos o cachear", values: ["Interceptor", "Envuelve antes y después"] },
          { label: "Convertir y validar datos", values: ["Pipe", "Trabaja sobre cada argumento"] },
          { label: "Traducir errores a HTTP", values: ["Filtro", "Atrapa lo que se lanzó en cualquier punto"] },
        ],
      },
      {
        type: "try",
        prompt: "Quieres que la API rechace con 503 todos los pedidos mientras haces mantenimiento, antes de que lleguen a cualquier lógica. ¿Qué pieza usarías y por qué?",
        answer: "Un middleware (o un guard global). El middleware corre primero y no necesita saber qué método se iba a ejecutar: revisa si el modo mantenimiento está activo y responde 503. Un guard también serviría si quieres excluir rutas marcadas con metadatos, como la de salud.",
      },
      {
        type: "check",
        question: "Quieres agregar a cada respuesta el tiempo que tardó tu método. ¿Qué pieza es la indicada?",
        options: ["Un pipe", "Un interceptor", "Un filtro de excepciones"],
        answer: 1,
        explanation: "El interceptor corre antes y después del método, así que puede tomar la hora al entrar y al salir. Un pipe solo ve argumentos y un filtro solo actúa cuando hay errores.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes el mapa. Ahora vas a profundizar en las dos piezas que más se usan en equipos reales: los **guards**, para decidir quién pasa, y los interceptores.",
      },
    ],
    keyTakeaways: [
      "Orden: middleware, guards, interceptores, pipes, tu método, interceptores de vuelta y filtros si hubo error.",
      "Cada pieza se aplica en capas: global, controlador y método.",
      "El middleware no sabe qué método va a correr; el guard sí.",
      "Los guards corren antes que los pipes, así que ven el body sin validar.",
    ],
  },
  {
    slug: "nestjs-guards-y-roles",
    title: "Guards: quién puede pasar",
    summary: "Escribe un guard que lea los roles requeridos con Reflector y decide entre la metadata del método y la de la clase.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 8,
    module: "El camino de una petición",
    objective: "escribir un guard que lea roles con `Reflector` y decidir entre la metadata del método y la de la clase.",
    blocks: [
      {
        type: "p",
        text: "En tu app hay clientes, repartidores y administradores. Solo un administrador puede borrar restaurantes y solo un repartidor puede marcar un pedido como entregado. Podrías poner un `if (!user.roles.includes('admin'))` en cada método, pero un día alguien lo va a olvidar. Quieres escribir la regla **una vez** y marcar cada ruta con el rol que exige.",
      },
      {
        type: "term",
        term: "Guard",
        definition: "una clase que, antes de tu método, decide si el pedido puede seguir: devuelve `true` para dejarlo pasar o `false` para cortarlo con un 403.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El guard es el guardia de una sala con cartel en la puerta: «Solo personal autorizado». El cartel (la metadata) lo pone quien diseñó la sala; el guardia solo lee el cartel y revisa tu credencial. Así puedes poner carteles distintos en cada sala con un único guardia.",
      },
      { type: "h2", text: "Marcar las rutas con metadatos" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Reflector } from '@nestjs/core';

// Crea el decorador @Roles(...) con su tipo en una línea
export const Roles = Reflector.createDecorator<string[]>();

@Controller('stores')
@Roles(['staff'])                   // regla para todo el controlador
export class StoresController {
  @Get()
  list() {}                         // exige 'staff'

  @Delete(':id')
  @Roles(['admin'])                 // regla del método: gana sobre la clase
  remove() {}
}`,
      },
      {
        type: "term",
        term: "Metadatos",
        definition: "datos pegados a una clase o un método que no cambian lo que hace, pero que otras piezas pueden leer, como los roles que exige una ruta.",
      },
      {
        type: "p",
        text: "`Reflector.createDecorator` crea un decorador que guarda un dato en la clase o en el método. Poner `@Roles` no protege nada por sí solo: es el cartel. Falta el guardia que lo lea.",
      },
      { type: "h2", text: "El guard que lee el cartel" },
      {
        type: "code",
        lang: "typescript",
        code: `@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Primero mira el método; si no tiene, la clase
    const required = this.reflector.getAllAndOverride(Roles, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required?.length) return true;            // ruta sin cartel: libre
    const { user } = context.switchToHttp().getRequest();
    return required.some((role) => user?.roles?.includes(role));
  }
}`,
      },
      {
        type: "p",
        text: "`ExecutionContext` sabe qué método y qué clase van a ejecutarse: por eso un guard puede leer metadatos y un middleware no. `getAllAndOverride` busca primero en el método y, si no encuentra nada, en la clase. El `user` lo deja en el pedido el guard de autenticación, que verás en la lección de rutas protegidas.",
      },
      {
        type: "check",
        question: "Con el código de arriba, un usuario con roles `['staff']` pide `DELETE /stores/3`. ¿Qué pasa?",
        options: [
          "Pasa, porque la clase exige 'staff' y él lo tiene.",
          "Recibe 403, porque la regla del método ('admin') gana sobre la de la clase.",
          "Pasa, porque se suman las dos reglas y alcanza con cumplir una.",
        ],
        answer: 1,
        explanation: "`getAllAndOverride` usa la metadata del método si existe y descarta la de la clase. El método exige 'admin', así que el guard devuelve `false` y Nest responde 403 «Forbidden resource».",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si quisieras sumar las reglas de la clase y del método, existe `getAllAndMerge`. Para roles casi siempre quieres `getAllAndOverride`: el método es más específico y debe mandar.",
      },
      { type: "h2", text: "Registrarlo" },
      {
        type: "p",
        text: "Puedes aplicarlo en un controlador con `@UseGuards(RolesGuard)` o en toda la app con `{ provide: APP_GUARD, useClass: RolesGuard }` en los `providers` de un módulo. La forma con `APP_GUARD` es la recomendada, porque Nest crea el guard y le puede inyectar el `Reflector`.",
      },
      {
        type: "try",
        prompt: "Un repartidor puede ver un pedido solo si se lo asignaron a él. ¿Lo resolverías con `@Roles`? ¿Dónde pondrías esa regla?",
        answer: "No alcanza con roles: todos los repartidores tienen el mismo rol, pero cada uno solo debe ver sus pedidos. Esa regla depende del recurso: hay que cargar el pedido y comparar `order.courierId` con `user.id`. Lo natural es hacerlo en el servicio, después de buscar el pedido, y lanzar `ForbiddenException` o `NotFoundException` si no coincide.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: confiar solo en los roles y olvidar comprobar a quién pertenece cada recurso. Es la vulnerabilidad más común en APIs: cambiar `/orders/41` por `/orders/42` y ver el pedido de otra persona.",
      },
      {
        type: "check",
        question: "Una ruta no tiene `@Roles` ni en el método ni en la clase. ¿Qué hace este `RolesGuard`?",
        options: ["La bloquea con 403.", "La deja pasar.", "Lanza un error al arrancar la app."],
        answer: 1,
        explanation: "Sin roles requeridos, `required` es `undefined` y el guard devuelve `true`. Este guard no decide si hace falta sesión: eso lo decide el guard de autenticación, que corre antes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El guard decide si se entra. El interceptor, en cambio, envuelve todo lo que pasa adentro: puede medir, transformar la respuesta o cortar si tarda demasiado. Es la próxima pieza.",
      },
    ],
    keyTakeaways: [
      "Un guard decide si el pedido sigue; devolver `false` produce un 403.",
      "Los metadatos (como `@Roles`) son el cartel; el guard es quien lo lee con `Reflector`.",
      "`getAllAndOverride` da prioridad al método sobre la clase.",
      "Regístralo con `APP_GUARD` para que Nest le inyecte dependencias.",
      "Los roles no reemplazan la comprobación de a quién pertenece cada recurso.",
    ],
    practice: ["nestjs-guard-de-roles"],
  },
  {
    slug: "nestjs-interceptores",
    title: "Interceptores: envolver al handler",
    summary: "Escribe interceptores que midan tiempos, pongan un timeout y den formato a la respuesta, y entiende por qué funcionan como capas de cebolla.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 8,
    module: "El camino de una petición",
    objective: "escribir un interceptor que mida tiempos, ponga un timeout y registrarlo de forma global con `APP_INTERCEPTOR`.",
    blocks: [
      {
        type: "p",
        text: "Los usuarios dicen que «a veces la app tarda». Quieres saber cuánto demora cada ruta, cortar las que pasan de cinco segundos y devolver un error claro en vez de dejar al celular esperando. Necesitas código que corra **antes y después** de cada método, sin tocar ninguno.",
      },
      {
        type: "term",
        term: "Interceptor",
        definition: "una clase que envuelve la ejecución de tu método: hace algo antes, lo deja correr y puede cambiar o medir lo que devuelve.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina capas de una cebolla alrededor de tu método. El pedido entra atravesando cada capa de afuera hacia adentro, y la respuesta sale atravesándolas de adentro hacia afuera. El primer interceptor que registras es la capa más externa: es el primero en ver el pedido y el último en ver la respuesta.",
      },
      { type: "h2", text: "Medir y cortar a tiempo" },
      {
        type: "term",
        term: "Observable",
        definition: "un valor que llega más adelante, como una promesa, pero que además se puede transformar paso a paso con operadores; viene de la librería RxJS.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor, RequestTimeoutException } from '@nestjs/common';
import { Observable, TimeoutError, catchError, tap, throwError, timeout } from 'rxjs';

@Injectable()
export class TimingInterceptor implements NestInterceptor {
  intercept(ctx: ExecutionContext, next: CallHandler): Observable<unknown> {
    const { method, url } = ctx.switchToHttp().getRequest();
    const start = performance.now();                        // antes del método
    return next.handle().pipe(                              // corre el método
      timeout(5000),
      tap(() => Logger.log(\`\${method} \${url} \${Math.round(performance.now() - start)}ms\`, 'HTTP')),
      catchError((err) => throwError(() => (err instanceof TimeoutError ? new RequestTimeoutException() : err))),
    );
  }
}`,
      },
      {
        type: "p",
        text: "`next.handle()` ejecuta el resto de la cadena (otros interceptores, pipes y tu método) y devuelve la respuesta como un `Observable`. Sobre él aplicas operadores con `.pipe()`: `timeout` corta si tarda más de 5 segundos, `tap` registra el tiempo sin cambiar nada y `catchError` convierte el corte en un error 408 («se agotó el tiempo»).",
      },
      {
        type: "check",
        question: "Un interceptor nunca llama a `next.handle()` y devuelve directamente un valor guardado. ¿Qué pasa con el método del controlador?",
        options: [
          "Se ejecuta igual, después del interceptor, y su resultado reemplaza al valor guardado.",
          "No se ejecuta: el cliente recibe el valor que devolvió el interceptor.",
          "Nest lanza un error porque falta `next.handle()`.",
        ],
        answer: 1,
        explanation: "Quien decide si el método corre es el interceptor, al llamar o no a `next.handle()`. Así funciona una caché: si ya tiene la respuesta, la devuelve sin molestar al método.",
      },
      { type: "h2", text: "Dar forma a la respuesta" },
      {
        type: "code",
        lang: "typescript",
        code: `import { map } from 'rxjs';

@Injectable()
export class WrapInterceptor implements NestInterceptor {
  intercept(_ctx: ExecutionContext, next: CallHandler) {
    // { id: 1 } → { data: { id: 1 } }
    return next.handle().pipe(map((data) => ({ data })));
  }
}`,
      },
      {
        type: "p",
        text: "`map` transforma lo que devolvió tu método antes de que salga. Es útil cuando el equipo acuerda un formato común para todas las respuestas. Para registrarlo en toda la app, usa `{ provide: APP_INTERCEPTOR, useClass: TimingInterceptor }` en los `providers` de un módulo, igual que con guards y filtros.",
      },
      {
        type: "diagram",
        caption: "Con dos interceptores, el primero registrado envuelve al segundo, y los dos envuelven a tu método.",
        layout: "nested",
        root: {
          label: "TimingInterceptor",
          sub: "registrado primero: capa externa",
          children: [
            {
              label: "WrapInterceptor",
              sub: "capa interna",
              children: [{ label: "Tu método", sub: "devuelve { id: 1 }", highlight: true }],
            },
          ],
        },
      },
      {
        type: "try",
        prompt: "Con el orden del diagrama, ¿qué ve `TimingInterceptor` cuando la respuesta vuelve: `{ id: 1 }` o `{ data: { id: 1 } }`?",
        answer: "Ve `{ data: { id: 1 } }`. La respuesta sale de adentro hacia afuera: primero pasa por `WrapInterceptor`, que la envuelve, y después llega a `TimingInterceptor`, la capa externa.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: registrar interceptores globales con `app.useGlobalInterceptors(new X())` y después querer inyectarles un servicio. Creados con `new`, quedan fuera del contenedor. Usa `APP_INTERCEPTOR` si necesitas dependencias.",
      },
      {
        type: "check",
        question: "¿Cuál de estas tareas NO es un buen trabajo para un interceptor?",
        options: [
          "Registrar cuánto tarda cada ruta.",
          "Devolver una respuesta guardada en caché sin llamar al método.",
          "Decidir si un usuario sin sesión puede entrar.",
        ],
        answer: 2,
        explanation: "Decidir si alguien entra es tarea de un guard, que corre antes que los interceptores y responde 401 o 403 de forma estándar. Medir y cachear son ejemplos clásicos de interceptores.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya dominas el camino de una petición. Ahora toca guardar datos de verdad: configurar la app de forma segura y conectar una base de datos.",
      },
    ],
    keyTakeaways: [
      "Un interceptor corre antes y después de tu método, como una capa de cebolla.",
      "`next.handle()` ejecuta el resto y devuelve un `Observable` que transformas con operadores de RxJS.",
      "Sin `next.handle()` el método no corre: así se arma una caché.",
      "El primero registrado es la capa externa; regístralos con `APP_INTERCEPTOR` si necesitan dependencias.",
    ],
    practice: ["nestjs-cadena-de-interceptores"],
  },
  // ─────────────────────────── Datos y usuarios ───────────────────────────
  {
    slug: "nestjs-configuracion-y-base-de-datos",
    title: "Configuración validada y tu base de datos",
    summary: "Valida las variables de entorno al arrancar con @nestjs/config y conecta PostgreSQL con Prisma (o TypeORM) desde un provider.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 9,
    module: "Datos y usuarios",
    objective: "validar las variables de entorno al arrancar y conectar PostgreSQL con Prisma (o TypeORM) desde un provider.",
    blocks: [
      {
        type: "p",
        text: "Despliegas un viernes a la tarde. La app arranca, todo parece bien, y a la hora el primer cliente intenta pagar: error. Faltaba la variable `PAYMENTS_KEY` en el servidor. Habría sido mucho mejor que la app **se negara a arrancar** y te lo dijera en el momento. Y lo mismo vale para la conexión a la base de datos.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor que se le pasa a la app desde afuera, como `DATABASE_URL`, para no escribir claves ni direcciones dentro del código.",
      },
      { type: "h2", text: "Configuración que se valida al arrancar" },
      {
        type: "code",
        lang: "typescript",
        code: `import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),   // "3000" → 3000
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
});
export type Env = z.infer<typeof envSchema>;

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true, validate: (raw) => envSchema.parse(raw) })],
})
export class AppModule {}`,
      },
      {
        type: "p",
        text: "`ConfigModule.forRoot` lee el archivo `.env` y las variables del sistema. La función `validate` las revisa con un esquema de Zod: si falta `DATABASE_URL` o el secreto es corto, la app no arranca y el mensaje dice qué falló. `isGlobal` evita importarlo en cada módulo, y es uno de los pocos casos donde global tiene sentido.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Injectable()
export class TokensService {
  constructor(private readonly config: ConfigService<Env, true>) {}

  secret(): string {
    // Tipo string y autocompletado de nombres gracias a <Env, true>
    return this.config.get('JWT_SECRET', { infer: true });
  }
}`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "No leas `process.env` desparramado por el código. Con `ConfigService` toda la configuración pasa por un solo lugar validado, tiene tipos y en los tests la reemplazas con `useValue`.",
      },
      {
        type: "check",
        question: "En producción falta `JWT_SECRET`. Con la configuración de arriba, ¿cuándo te enteras?",
        options: [
          "Cuando alguien intenta iniciar sesión.",
          "Al arrancar: la validación falla y la app no levanta.",
          "Nunca: `ConfigService` devuelve un texto vacío.",
        ],
        answer: 1,
        explanation: "La validación corre al arrancar. Si el esquema falla, `forRoot` lanza el error y el despliegue no termina de levantar. Es mucho mejor que descubrirlo con un usuario real.",
      },
      { type: "h2", text: "Conectar la base de datos con Prisma" },
      {
        type: "term",
        term: "ORM",
        definition: "una librería que te deja leer y escribir en la base de datos con objetos y métodos de tu lenguaje, en lugar de armar el SQL a mano.",
      },
      {
        type: "p",
        text: "Nest no trae base de datos propia: usas un ORM y lo envuelves en un provider. Con Prisma, describes tus tablas en `schema.prisma` y Prisma genera un cliente con tipos exactos. En Prisma 7 el cliente se genera dentro de tu proyecto y se conecta a PostgreSQL mediante un adaptador como `@prisma/adapter-pg`.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor(config: ConfigService<Env, true>) {
    super({ adapter: new PrismaPg({ connectionString: config.get('DATABASE_URL', { infer: true }) }) });
  }
  async onModuleInit() { await this.$connect(); }      // al arrancar
  async onModuleDestroy() { await this.$disconnect(); } // al apagar
}
// En un servicio: this.prisma.user.findUnique({ where: { email } })`,
      },
      {
        type: "p",
        text: "`PrismaService` es un provider más: lo registras y exportas en un `PrismaModule` y cualquier servicio lo recibe por el constructor. `onModuleInit` y `onModuleDestroy` son hooks de ciclo de vida: Nest los llama al arrancar y al apagar, así la conexión se abre y se cierra en el momento justo.",
      },
      {
        type: "compare",
        caption: "Los dos ORMs más usados con Nest",
        columns: ["Prisma", "TypeORM"],
        rows: [
          { label: "Dónde defines las tablas", values: ["Archivo `schema.prisma`", "Clases con `@Entity` y `@Column`"] },
          { label: "Integración con Nest", values: ["Un provider propio, como el de arriba", "Oficial: `TypeOrmModule.forRootAsync` y `forFeature`"] },
          { label: "Tipos en las consultas", values: ["Muy precisos", "Más débiles en consultas complejas"] },
          { label: "Migraciones", values: ["`prisma migrate`", "Comandos del CLI de TypeORM"] },
        ],
      },
      {
        type: "try",
        prompt: "Con TypeORM, la conexión se arma con `TypeOrmModule.forRootAsync({ inject: [ConfigService], useFactory: (config) => ({ ... }) })`. ¿Qué pieza que ya conoces está usando por dentro?",
        answer: "Un provider con `useFactory` e `inject`, como viste en la lección de providers personalizados. `forRootAsync` es un módulo dinámico que guarda tu función como receta: Nest espera a tener `ConfigService` y recién ahí crea la conexión.",
      },
      {
        type: "check",
        question: "Dos servicios distintos necesitan consultar la base. ¿Cómo lo resuelves?",
        options: [
          "Cada servicio hace `new PrismaClient()` en su constructor, para tener su propia conexión.",
          "Un `PrismaModule` exporta `PrismaService` y los módulos de esos servicios lo importan.",
          "Guardas el cliente en una variable global de `main.ts`.",
        ],
        answer: 1,
        explanation: "Con un solo provider compartido hay una sola conexión (con su pool), Nest la abre y la cierra en orden y en los tests la reemplazas. Un `new` en cada servicio abre conexiones de más y no se puede reemplazar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya estás conectado. Pero leer y escribir datos en un equipo real tiene trampas: cambios de esquema, operaciones que deben ir juntas y consultas que se multiplican sin que lo notes. Es la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Valida las variables de entorno al arrancar con `ConfigModule.forRoot({ validate })`.",
      "Usa `ConfigService` tipado en lugar de leer `process.env` por todo el código.",
      "Envuelve el ORM en un provider y compártelo con un módulo, como `PrismaService`.",
      "`onModuleInit` y `onModuleDestroy` abren y cierran la conexión en el momento justo.",
    ],
  },
  {
    slug: "nestjs-consultas-seguras-y-eficientes",
    title: "Datos sin sorpresas: migraciones, transacciones y N+1",
    summary: "Cambia el esquema con migraciones, agrupa escrituras en transacciones, evita consultas N+1 y no devuelvas campos sensibles.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 8,
    module: "Datos y usuarios",
    objective: "cambiar el esquema con migraciones, agrupar escrituras en una transacción, evitar consultas N+1 y no filtrar campos sensibles.",
    blocks: [
      {
        type: "p",
        text: "Tres sustos reales en un mismo mes: alguien agrega una columna en su computadora y en producción no existe; un pedido se cobra pero el stock no se descuenta porque el servidor se cayó a la mitad; y la lista de pedidos tarda ocho segundos aunque solo muestra cien. Cada uno tiene una solución conocida.",
      },
      { type: "h2", text: "Migraciones: el historial del esquema" },
      {
        type: "term",
        term: "Migración",
        definition: "un archivo con un cambio del esquema de la base (crear una tabla, agregar una columna) que se guarda en el repositorio y se aplica en orden en cada entorno.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# En tu computadora: cambias schema.prisma y generas la migración
npx prisma migrate dev --name add-delivery-notes

# En producción (en el despliegue): aplica las migraciones pendientes
npx prisma migrate deploy`,
      },
      {
        type: "p",
        text: "La migración queda en una carpeta del proyecto, se revisa en el pull request como cualquier código y se aplica igual en todos los entornos. Así nadie «toca la base a mano» y todos tienen el mismo esquema.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con TypeORM existe la opción `synchronize: true`, que ajusta el esquema solo cada vez que arranca la app. Parece cómodo, pero puede borrar columnas con datos. Úsala, como mucho, en un prototipo local; en un equipo, siempre migraciones.",
      },
      { type: "h2", text: "Transacciones: todo o nada" },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de operaciones en la base que se aplican todas juntas o ninguna; si una falla, se deshacen las anteriores.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `async checkout(userId: string, sku: string, totalCents: number) {
  return this.prisma.$transaction(async (tx) => {
    const order = await tx.order.create({ data: { userId, totalCents } });
    await tx.stock.update({
      where: { sku },
      data: { quantity: { decrement: 1 } },
    });
    return order; // si algo lanza un error, el pedido tampoco queda creado
  });
}`,
      },
      {
        type: "check",
        question: "Dentro de la transacción, se crea el pedido y después falla la actualización del stock. ¿Qué queda guardado?",
        options: [
          "El pedido, pero sin descontar el stock, porque se creó antes del error.",
          "Nada: la transacción deshace también la creación del pedido.",
          "El stock descontado y el pedido sin crear.",
        ],
        answer: 1,
        explanation: "Esa es la garantía de una transacción: todo o nada. Usa `tx` (no `this.prisma`) para cada operación de adentro; si usas el cliente normal, esa operación queda fuera de la transacción.",
      },
      { type: "h2", text: "El problema N+1" },
      {
        type: "p",
        text: "Buscas 100 pedidos con una consulta y después, para cada uno, buscas su cliente: son 101 consultas. A eso se le llama **N+1**. Con 10 pedidos no se nota; con 100 y la base en otra máquina, cada viaje suma y la lista se arrastra.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Mal: 1 consulta + 1 por cada pedido
const orders = await this.prisma.order.findMany({ take: 100 });
for (const o of orders) o.user = await this.prisma.user.findUnique({ where: { id: o.userId } });

// Bien: Prisma trae pedidos y clientes de una vez
const ordersWithUser = await this.prisma.order.findMany({
  take: 100,
  include: { user: { select: { id: true, name: true } } },
});`,
      },
      {
        type: "try",
        prompt: "Tu endpoint de pedidos devuelve `include: { user: true }`. El modelo `User` tiene `passwordHash`. ¿Qué problema ves y cómo lo arreglas?",
        answer: "Estás devolviendo el hash de la contraseña de cada cliente en la respuesta. Arréglalo eligiendo solo los campos que necesitas con `select: { id: true, name: true }`, o mapeando a un DTO de salida. Nunca devuelvas un registro completo sin mirar qué tiene.",
      },
      { type: "h2", text: "No devuelvas más de lo que debes" },
      {
        type: "p",
        text: "Devolver el registro de la base tal cual es la forma más común de filtrar datos: hashes, notas internas, datos de otros. Elige campos con `select` o arma un DTO de salida. Si usas clases, `ClassSerializerInterceptor` junto con `@Exclude()` en un campo lo quita de todas las respuestas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como mostrar tu billetera para pagar: sacas la tarjeta, no vacías todo sobre el mostrador. Cada respuesta debería llevar solo los campos que la pantalla necesita.",
      },
      {
        type: "check",
        question: "Un listado de productos va a tener miles de filas. ¿Qué cambio es imprescindible antes de producción?",
        options: [
          "Pasar de Prisma a SQL a mano, porque el ORM no soporta tablas con miles de filas.",
          "Paginar con un límite (`take`) y devolver solo los campos necesarios.",
          "Activar `synchronize: true` para que la base se optimice.",
        ],
        answer: 1,
        explanation: "Un listado sin límite crece con tus datos hasta tumbar la respuesta. Paginar y elegir columnas mantiene cada respuesta pequeña. `synchronize` no tiene nada que ver con el rendimiento y es peligroso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus datos ya están seguros y ordenados. Ahora toca saber quién es cada usuario: guardar contraseñas como corresponde y emitir tokens para el login.",
      },
    ],
    keyTakeaways: [
      "Cada cambio de esquema es una migración versionada: `migrate dev` en local, `migrate deploy` al desplegar.",
      "Agrupa escrituras que van juntas en una transacción y usa `tx` adentro.",
      "Evita N+1 trayendo relaciones con `include` y paginando listados.",
      "Devuelve solo los campos necesarios con `select` o un DTO de salida; nunca el hash de la contraseña.",
    ],
  },
  {
    slug: "nestjs-contrasenas-y-tokens-jwt",
    title: "Login: contraseñas seguras y tokens JWT",
    summary: "Guarda contraseñas con Argon2, implementa un login con errores genéricos y emite un token JWT de vida corta con @nestjs/jwt.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 8,
    module: "Datos y usuarios",
    objective: "guardar contraseñas con Argon2, implementar un login y emitir un token JWT de vida corta.",
    blocks: [
      {
        type: "p",
        text: "Tu app necesita login. Dos preguntas: cómo guardar las contraseñas para que, si alguien roba la base, no pueda usarlas; y cómo recordar quién es el usuario en cada pedido siguiente sin pedirle la contraseña cada vez. La respuesta a la primera es un **hash**; a la segunda, un **token**.",
      },
      {
        type: "term",
        term: "Hash de contraseña",
        definition: "el resultado de pasar la contraseña por una función que no se puede revertir: puedes comprobar si una contraseña coincide, pero no recuperarla.",
      },
      { type: "h2", text: "Guardar contraseñas" },
      {
        type: "p",
        text: "Nunca guardes la contraseña tal cual ni con un hash rápido como SHA-256. Usa un algoritmo diseñado para ser **lento** y con sal, como Argon2id (paquete `argon2`) o bcrypt. Que sea lento a propósito hace que probar millones de contraseñas robadas lleve muchísimo tiempo.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import * as argon2 from 'argon2';

// Al registrar
const passwordHash = await argon2.hash(dto.password);   // incluye la sal
await this.prisma.user.create({ data: { email: dto.email, passwordHash } });

// Al iniciar sesión
const ok = await argon2.verify(user.passwordHash, dto.password); // true o false`,
      },
      {
        type: "check",
        question: "Roban una copia de tu base de usuarios con hashes de Argon2id. ¿Qué pueden hacer con ellos?",
        options: [
          "Revertir los hashes y leer las contraseñas al instante, porque Argon2id es solo una codificación.",
          "Intentar adivinar contraseña por contraseña, de forma muy lenta; las débiles igual pueden caer.",
          "Nada, nunca podrán averiguar ninguna contraseña.",
        ],
        answer: 1,
        explanation: "Un hash no se revierte, pero se puede probar: hashear «123456» y comparar. Argon2 hace que cada prueba sea costosa, así que proteges sobre todo a quien tiene contraseñas razonables. Por eso además conviene exigir contraseñas largas.",
      },
      { type: "h2", text: "El token: tu pulsera de acceso" },
      {
        type: "term",
        term: "JWT",
        definition: "JSON Web Token: un texto firmado por tu servidor que dice quién es el usuario y hasta cuándo vale; el cliente lo manda en cada pedido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un JWT es como la pulsera de un hotel con todo incluido. Te la dan una vez en recepción (el login) y después solo la muestras. Cualquiera puede leer lo que dice la pulsera, pero nadie puede falsificarla, porque tiene un sello que solo el hotel sabe poner. Y vence: no sirve para siempre.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Injectable()
export class AuthService {
  constructor(private readonly users: UsersService, private readonly jwt: JwtService) {}

  async login(email: string, password: string) {
    const user = await this.users.findByEmailWithHash(email);
    const ok = user && (await argon2.verify(user.passwordHash, password));
    if (!ok) throw new UnauthorizedException('Credenciales inválidas'); // mismo mensaje siempre
    return { accessToken: await this.jwt.signAsync({ sub: user.id, roles: user.roles }) };
  }
}`,
      },
      {
        type: "p",
        text: "`JwtService` viene de `@nestjs/jwt`. `signAsync` firma el contenido (el **payload**): `sub` es el id del usuario y `roles`, sus permisos. El mensaje de error es el mismo si el email no existe o si la contraseña está mal: así nadie puede averiguar qué correos están registrados.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `JwtModule.registerAsync({
  inject: [ConfigService],
  useFactory: (config: ConfigService<Env, true>) => ({
    secret: config.get('JWT_SECRET', { infer: true }), // al menos 32 caracteres
    signOptions: { expiresIn: '15m' },                   // vida corta
  }),
}),`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar datos sensibles en el payload, como el email o el documento. Un JWT está **firmado, no cifrado**: cualquiera que lo tenga puede leer su contenido decodificándolo. Pon solo el id y lo mínimo necesario.",
      },
      {
        type: "try",
        prompt: "Un administrador le quita el rol de admin a un empleado. El empleado tiene un token emitido hace 5 minutos, con vida de 15. ¿Puede seguir actuando como admin? ¿Qué harías al respecto?",
        answer: "Sí, hasta que el token venza: el token lleva los roles del momento en que se emitió. Por eso la vida corta importa. Para cerrar sesiones antes se usan refresh tokens guardados (hasheados) en la base, que puedes revocar; y en operaciones sensibles, como pagos o cambios de contraseña, puedes volver a consultar el usuario en la base.",
      },
      {
        type: "check",
        question: "¿Por qué el login responde «Credenciales inválidas» tanto si el email no existe como si la contraseña es incorrecta?",
        options: [
          "Para escribir menos código y no tener que mantener dos mensajes de error distintos.",
          "Para que un atacante no pueda usar el login para averiguar qué emails tienen cuenta.",
          "Porque Nest no permite distinguir los dos casos dentro de un mismo guard de login.",
        ],
        answer: 1,
        explanation: "Si respondieras «ese email no existe», el login sirve para armar listas de usuarios reales y atacarlos después. El mensaje genérico cierra esa puerta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya emites tokens. Falta lo más importante: que cada ruta los exija y los compruebe, sin que nadie se olvide de protegerla. En la próxima lección vas a proteger toda la API por defecto.",
      },
    ],
    keyTakeaways: [
      "Guarda contraseñas con un hash lento y con sal, como Argon2id o bcrypt.",
      "El login responde el mismo error genérico si falla el email o la contraseña.",
      "Un JWT está firmado, no cifrado: solo el id y lo mínimo necesario en el payload.",
      "Tokens de vida corta (unos 15 minutos) limitan el daño si se filtran o cambian los permisos.",
    ],
  },
];

export default lessons;
