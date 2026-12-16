import type { Track } from "../types";

const track: Track = {
  slug: "nestjs",
  title: "NestJS de cero a producción",
  description:
    "Construye backends en Node.js con NestJS 11: módulos, inyección de dependencias, pipes, guards, bases de datos, autenticación JWT, microservicios y testing listos para producción.",
  kind: "tecnologia",
  icon: "🐈",
  skillIds: ["nestjs"],
  lessons: [
    // ───────────────────────────── Fundamentos ─────────────────────────────
    {
      slug: "nestjs-modelo-mental-y-primer-proyecto",
      title: "El modelo mental de NestJS y tu primer proyecto",
      summary:
        "Qué es NestJS, por qué impone una arquitectura, cómo se crea un proyecto con el CLI y qué ocurre en main.ts al arrancar la aplicación.",
      skillId: "nestjs",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "NestJS es un framework para construir aplicaciones de servidor en Node.js con TypeScript. No reemplaza a Express ni a Fastify: se monta **encima** de uno de ellos (Express por defecto) y te da algo que esas librerías no ofrecen: una **arquitectura**. Si alguna vez heredaste una API en Express con 3000 líneas en un solo archivo y middlewares que nadie entiende, ya sabes qué problema resuelve Nest.",
        },
        {
          type: "p",
          text: "La idea central viene de Angular y de frameworks como Spring: organizas el código en **módulos**, cada módulo declara **controladores** (que reciben peticiones HTTP) y **providers** (servicios con la lógica de negocio), y un **contenedor de inyección de dependencias** se encarga de crear las instancias y conectarlas entre sí. Tú declaras qué necesitas; Nest decide cómo y cuándo construirlo.",
        },
        { type: "h2", text: "Las piezas del modelo mental" },
        {
          type: "list",
          items: [
            "**Módulo** (`@Module`): una unidad de organización. Agrupa controladores y providers relacionados, por ejemplo todo lo de usuarios.",
            "**Controlador** (`@Controller`): traduce HTTP a llamadas de métodos. Debe ser delgado: valida, delega y responde.",
            "**Provider** (`@Injectable`): cualquier clase que el contenedor puede instanciar e inyectar: servicios, repositorios, clientes HTTP, helpers.",
            "**Decoradores**: metadatos que Nest lee al arrancar para saber qué rutas existen, qué inyectar y qué validar.",
            "**Enhancers**: pipes, guards, interceptores y filtros que se enganchan en el ciclo de cada petición.",
          ],
        },
        { type: "h2", text: "Crear el proyecto" },
        {
          type: "p",
          text: "NestJS 11 requiere Node.js 20 o superior y usa Express 5 como adaptador por defecto. La forma recomendada de empezar es el CLI oficial, que genera la estructura, la configuración de TypeScript, ESLint, Prettier y Jest:",
        },
        {
          type: "code",
          lang: "bash",
          code: `npm i -g @nestjs/cli
nest new api-tienda        # elige npm, pnpm o yarn
cd api-tienda
npm run start:dev          # recarga en caliente con --watch

# Generadores: crean el archivo y lo registran en el módulo
nest g module products
nest g controller products
nest g service products
nest g resource orders     # CRUD completo con DTOs`,
          caption: "El CLI ahorra trabajo y mantiene convenciones consistentes en el equipo.",
        },
        {
          type: "p",
          text: "La estructura generada es pequeña: `src/main.ts` (punto de entrada), `src/app.module.ts` (módulo raíz), un controlador y un servicio de ejemplo, y la carpeta `test/` con una prueba e2e. A medida que crece la aplicación, la convención es una carpeta por **dominio** (`products/`, `orders/`, `auth/`), no por tipo técnico (`controllers/`, `services/`).",
        },
        { type: "h2", text: "Qué pasa en main.ts" },
        {
          type: "code",
          lang: "typescript",
          code: `import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();`,
        },
        {
          type: "p",
          text: "`NestFactory.create` recorre el grafo de módulos a partir de `AppModule`, lee los metadatos de los decoradores, resuelve las dependencias de cada provider en el orden correcto, registra las rutas en Express y ejecuta los hooks de inicialización. Si una dependencia no se puede resolver, la aplicación **falla al arrancar** con un mensaje que dice exactamente qué token falta y en qué módulo. Esto es una ventaja: los errores de cableado aparecen en el despliegue, no a las tres de la mañana en producción.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Los decoradores de Nest dependen de `emitDecoratorMetadata` y `experimentalDecorators` en `tsconfig.json`. El CLI los activa por ti; si montas un proyecto a mano, sin ellos la inyección por tipo no funciona.",
        },
        { type: "h2", text: "¿Cuándo elegir NestJS?" },
        {
          type: "p",
          text: "Nest brilla en equipos medianos o grandes y en servicios que van a vivir años: la estructura uniforme reduce la carga cognitiva al saltar entre proyectos, y la inyección de dependencias hace que el testing sea natural. El precio es más ceremonia y una curva inicial mayor. Para un script de 50 líneas o una función serverless mínima, Express, Fastify o Hono a secas suelen ser suficientes. Una regla práctica: si tu API tendrá autenticación, varias fuentes de datos y más de dos desarrolladores, la estructura de Nest se paga sola.",
        },
      ],
      keyTakeaways: [
        "NestJS es una capa de arquitectura sobre Express (por defecto) o Fastify, escrita en TypeScript.",
        "El modelo mental: módulos que agrupan controladores y providers, conectados por un contenedor de DI.",
        "NestJS 11 requiere Node 20+ y usa Express 5 por defecto.",
        "Los errores de dependencias aparecen al arrancar, lo que hace el cableado verificable.",
        "Organiza el código por dominio y usa el CLI para mantener convenciones.",
      ],
    },
    {
      slug: "nestjs-modulos-y-controladores",
      title: "Módulos y controladores: rutas, parámetros y DTOs",
      summary:
        "Aprende a declarar módulos, exportar providers, definir rutas con decoradores y recibir parámetros, query y body tipados con DTOs.",
      skillId: "nestjs",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Un **módulo** es la frontera de encapsulamiento de Nest. Todo provider pertenece a un módulo y, por defecto, solo es visible dentro de él. Para que otro módulo lo use, hay que **exportarlo** y el consumidor debe **importar** el módulo. Esta regla explícita es lo que evita que una base de código se convierta en un plato de espagueti donde todo depende de todo.",
        },
        { type: "h2", text: "Anatomía de un módulo" },
        {
          type: "code",
          lang: "typescript",
          code: `import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { InventoryModule } from '../inventory/inventory.module';

@Module({
  imports: [InventoryModule],        // módulos cuyos exports necesito
  controllers: [ProductsController], // rutas HTTP de este módulo
  providers: [ProductsService],      // instancias que crea el contenedor
  exports: [ProductsService],        // lo que otros módulos pueden inyectar
})
export class ProductsModule {}`,
        },
        {
          type: "list",
          items: [
            "Los módulos son **singletons**: si `OrdersModule` y `CartModule` importan `ProductsModule`, ambos comparten la misma instancia de `ProductsService`.",
            "Puedes **reexportar** un módulo importado para crear módulos agregadores, por ejemplo un `CoreModule` con configuración, logging y base de datos.",
            "`@Global()` hace que los exports estén disponibles sin importar el módulo. Úsalo con moderación: oculta dependencias y dificulta razonar sobre el grafo.",
          ],
        },
        { type: "h2", text: "Controladores y rutas" },
        {
          type: "p",
          text: "Un controlador agrupa rutas bajo un prefijo. Cada método decorado con `@Get`, `@Post`, `@Patch`, `@Put` o `@Delete` se convierte en un endpoint. Los decoradores de parámetro extraen partes de la petición: `@Param` para segmentos de la URL, `@Query` para la query string, `@Body` para el cuerpo y `@Headers` para cabeceras.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ListProductsQuery } from './dto/list-products.query';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  findAll(@Query() query: ListProductsQuery) {
    return this.products.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.products.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.products.create(dto); // 201 por defecto en POST
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
    return this.products.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.products.remove(id);
  }
}`,
        },
        {
          type: "p",
          text: "Fíjate en lo que **no** hay: ni `res.json`, ni `res.status`, ni manejo manual de errores. Si devuelves un objeto o una promesa, Nest lo serializa a JSON con código 200 (201 para `POST`). Si lanzas `NotFoundException`, Nest responde 404. Puedes inyectar el objeto de respuesta nativo con `@Res()`, pero entonces pierdes interceptores y serialización a menos que uses `@Res({ passthrough: true })`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Express 5 (el adaptador por defecto en Nest 11) cambió la sintaxis de comodines: en lugar de `*` usa comodines con nombre como `*splat` o `{*splat}`. Si migras desde Nest 10 y tienes rutas o middlewares con `forRoutes('*')`, revísalos.",
        },
        { type: "h2", text: "DTOs: el contrato de entrada" },
        {
          type: "p",
          text: "Un **DTO** (Data Transfer Object) describe la forma de los datos que acepta un endpoint. En Nest se escriben como **clases**, no como interfaces, porque las interfaces desaparecen al compilar y las clases sobreviven en tiempo de ejecución. Eso permite que `ValidationPipe` lea sus decoradores y valide la entrada, como verás más adelante.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// dto/create-product.dto.ts
import { IsInt, IsNotEmpty, IsPositive, MaxLength } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  @MaxLength(120)
  name!: string;

  @IsInt()
  @IsPositive()
  priceCents!: number;
}

// dto/update-product.dto.ts
import { PartialType } from '@nestjs/mapped-types'; // o @nestjs/swagger
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}`,
        },
        {
          type: "p",
          text: "`PartialType` crea un DTO con todos los campos opcionales y hereda las reglas de validación. Existen también `PickType`, `OmitType` e `IntersectionType`. Usar estos helpers evita duplicar reglas y mantiene un único lugar de verdad. Un error común es reutilizar la **entidad** de la base de datos como DTO: acabas aceptando campos que el cliente nunca debería poder enviar, como `id`, `role` o `createdAt`.",
        },
        { type: "h2", text: "Orden de rutas y responsabilidades" },
        {
          type: "p",
          text: "Las rutas se registran en el orden en que aparecen. Si declaras `@Get(':id')` antes que `@Get('featured')`, la petición `GET /products/featured` caerá en la primera y `ParseIntPipe` responderá 400. Declara primero las rutas estáticas. Y recuerda: el controlador no debe contener lógica de negocio. Si un método tiene más de unas pocas líneas, esa lógica pertenece a un servicio que puedas probar sin HTTP.",
        },
      ],
      keyTakeaways: [
        "Los providers son privados a su módulo salvo que se exporten; el consumidor debe importar el módulo.",
        "Los controladores devuelven valores o promesas; Nest serializa a JSON y fija el código de estado.",
        "Los DTOs son clases para que la validación pueda leer sus metadatos en tiempo de ejecución.",
        "Usa PartialType, PickType y OmitType para derivar DTOs sin duplicar reglas.",
        "Declara las rutas estáticas antes que las rutas con parámetros.",
      ],
    },
    {
      slug: "nestjs-providers-e-inyeccion-de-dependencias",
      title: "Providers e inyección de dependencias a fondo",
      summary:
        "Tokens, useClass, useValue, useFactory, scopes DEFAULT, REQUEST y TRANSIENT, y cómo resolver dependencias circulares en NestJS.",
      skillId: "nestjs",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La **inyección de dependencias** (DI) es el corazón de Nest. En lugar de que un servicio haga `new UsersRepository()`, declara en su constructor que necesita un `UsersRepository` y el contenedor se lo entrega. Esto desacopla el qué del cómo: en producción recibe el repositorio real; en un test, un mock. El servicio no cambia ni una línea.",
        },
        { type: "h2", text: "Tokens: la clave de cada provider" },
        {
          type: "p",
          text: "El contenedor es, en esencia, un mapa de **tokens** a **recetas** para construir valores. Cuando escribes `providers: [UsersService]`, es azúcar sintáctico de `{ provide: UsersService, useClass: UsersService }`: el token es la propia clase. Nest usa los tipos del constructor (gracias a `emitDecoratorMetadata`) para saber qué token inyectar. Cuando el token no es una clase, por ejemplo una cadena o un `Symbol`, hay que indicarlo con `@Inject(token)`.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Inject, Injectable, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export const PAYMENTS_CLIENT = Symbol('PAYMENTS_CLIENT');

@Module({
  providers: [
    // useClass: elige la implementación según el entorno
    {
      provide: 'MailSender',
      useClass: process.env.NODE_ENV === 'test' ? FakeMailSender : SesMailSender,
    },
    // useValue: un valor ya construido (constantes, mocks)
    { provide: 'FEATURE_FLAGS', useValue: { newCheckout: true } },
    // useFactory: construcción con dependencias, también asíncrona
    {
      provide: PAYMENTS_CLIENT,
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const client = new PaymentsClient(config.getOrThrow('PAYMENTS_KEY'));
        await client.ping();
        return client;
      },
    },
    // useExisting: alias de otro token
    { provide: 'Mailer', useExisting: 'MailSender' },
    CheckoutService,
  ],
})
export class CheckoutModule {}

@Injectable()
export class CheckoutService {
  constructor(
    @Inject(PAYMENTS_CLIENT) private readonly payments: PaymentsClient,
    @Inject('FEATURE_FLAGS') private readonly flags: { newCheckout: boolean },
  ) {}
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prefiere `Symbol` o clases abstractas como tokens en lugar de cadenas sueltas: evitas colisiones y typos silenciosos. Una clase abstracta `MailSender` sirve a la vez como token y como tipo.",
        },
        { type: "h2", text: "Scopes: cuántas instancias se crean" },
        {
          type: "list",
          items: [
            "**DEFAULT (singleton)**: una instancia compartida durante toda la vida de la aplicación. Es el comportamiento por defecto y el más eficiente.",
            "**REQUEST**: una instancia nueva por cada petición entrante; útil para multitenancy o para guardar datos de la petición. Puedes inyectar `REQUEST` desde `@nestjs/core`.",
            "**TRANSIENT**: una instancia nueva para cada consumidor que la inyecta; no se comparte entre clases.",
          ],
        },
        {
          type: "p",
          text: "El scope **se propaga hacia arriba**: si `OrdersService` (singleton) inyecta un provider con scope REQUEST, `OrdersService` también pasa a crearse por petición, y lo mismo el controlador que lo usa. Una sola dependencia request-scoped en la base del grafo puede hacer que media aplicación se instancie en cada petición, con un coste real de rendimiento y memoria. Antes de recurrir a REQUEST, considera pasar el contexto como argumento o usar `AsyncLocalStorage` (por ejemplo con `nestjs-cls`).",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';

@Injectable({ scope: Scope.REQUEST })
export class TenantContext {
  constructor(@Inject(REQUEST) private readonly req: Request) {}

  get tenantId(): string {
    const id = this.req.headers['x-tenant-id'];
    if (typeof id !== 'string') throw new Error('Falta x-tenant-id');
    return id;
  }
}`,
        },
        { type: "h2", text: "Dependencias circulares" },
        {
          type: "p",
          text: "Si `UsersService` necesita `AuthService` y `AuthService` necesita `UsersService`, Nest no puede construir ninguno primero y falla al arrancar. Existe `forwardRef(() => AuthService)` para romper el ciclo en ambos lados, pero casi siempre es un **síntoma de diseño**: dos servicios con responsabilidades mezcladas. La solución sana suele ser extraer la parte compartida a un tercer servicio o comunicarlos mediante eventos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un error frecuente: `Nest can't resolve dependencies of the OrdersService (?)`. Significa que el token en esa posición no está disponible en el módulo. Revisa que el provider esté en `providers` o que su módulo esté importado y lo exporte. Si usas `import type`, el tipo se borra y Nest no puede leerlo para la inyección.",
        },
        { type: "h2", text: "Por qué importa para el testing" },
        {
          type: "p",
          text: "Como ninguna clase construye sus dependencias, en una prueba puedes sustituir cualquier token por un doble con `overrideProvider(token).useValue(mock)`. Esto convierte la DI en la herramienta de diseño que hace testeable tu código, no en un adorno. Diseña pensando en tokens e interfaces: tu lógica de negocio debería depender de abstracciones como `PaymentsGateway`, no de un SDK concreto.",
        },
      ],
      keyTakeaways: [
        "El contenedor mapea tokens a recetas: useClass, useValue, useFactory y useExisting.",
        "Para tokens que no son clases usa @Inject(token); prefiere Symbol o clases abstractas.",
        "El scope REQUEST se propaga hacia los consumidores y tiene coste de rendimiento.",
        "forwardRef rompe ciclos, pero un ciclo suele indicar responsabilidades mal repartidas.",
        "La DI permite reemplazar cualquier dependencia en tests sin tocar el código.",
      ],
    },
    // ───────────────────────────── Intermedio ─────────────────────────────
    {
      slug: "nestjs-pipes-y-validacion-con-class-validator",
      title: "Pipes y validación con class-validator",
      summary:
        "Configura ValidationPipe con whitelist y transform, usa pipes integrados como ParseIntPipe y escribe tus propios pipes de transformación.",
      skillId: "nestjs",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un **pipe** es una clase que recibe el valor de un argumento del controlador justo antes de que se ejecute el handler y puede hacer dos cosas: **transformarlo** (por ejemplo, convertir `\"42\"` en `42`) o **validarlo** y lanzar una excepción si no es correcto. Si el pipe lanza, el handler nunca se ejecuta: la validación ocurre en la frontera, que es donde debe estar.",
        },
        { type: "h2", text: "Pipes integrados" },
        {
          type: "list",
          items: [
            "`ParseIntPipe`, `ParseFloatPipe`, `ParseBoolPipe`: convierten y responden 400 si el valor no es válido.",
            "`ParseUUIDPipe`: valida que el parámetro sea un UUID (puedes indicar la versión).",
            "`ParseEnumPipe` y `ParseArrayPipe`: validan contra un enum o convierten listas separadas por comas.",
            "`DefaultValuePipe`: aplica un valor por defecto cuando el parámetro no llega.",
            "`ParseFilePipe`: valida archivos subidos (tamaño, tipo MIME).",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Get()
list(
  @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  @Query('status', new ParseEnumPipe(OrderStatus, { optional: true })) status?: OrderStatus,
) {
  return this.orders.list({ page, status });
}

@Get(':id')
findOne(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {
  return this.orders.findOne(id);
}`,
        },
        { type: "h2", text: "ValidationPipe y class-validator" },
        {
          type: "p",
          text: "Para los DTOs, el pipe estrella es `ValidationPipe`. Usa `class-transformer` para convertir el JSON plano en una instancia de la clase DTO y `class-validator` para evaluar sus decoradores. Instálalos con `npm i class-validator class-transformer` y regístralo de forma global:",
        },
        {
          type: "code",
          lang: "typescript",
          code: `app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,              // elimina propiedades sin decoradores
    forbidNonWhitelisted: true,   // ...o mejor: responde 400 si llegan
    transform: true,              // entrega instancias del DTO y convierte tipos
    transformOptions: { enableImplicitConversion: false },
  }),
);

// DTO de query con conversión explícita
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min, IsIn } from 'class-validator';

export class ListOrdersQuery {
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  page = 1;

  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100)
  limit = 20;

  @IsOptional() @IsIn(['asc', 'desc'])
  sort: 'asc' | 'desc' = 'desc';
}`,
        },
        {
          type: "p",
          text: "`whitelist` es una defensa contra la **asignación masiva** (mass assignment): si un cliente envía `{ \"name\": \"Ana\", \"role\": \"admin\" }` y tu DTO no declara `role`, esa propiedad se descarta antes de llegar al servicio. Con `forbidNonWhitelisted`, en lugar de descartarla se responde 400, lo que ayuda a detectar clientes mal implementados. Cuando la validación falla, la respuesta tiene la forma `{ statusCode: 400, message: [...], error: \"Bad Request\" }` con un mensaje por cada regla incumplida.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Todo lo que llega por `@Query` o `@Param` es una cadena. Sin `transform` y `@Type(() => Number)`, un campo declarado como `number` seguirá siendo `\"20\"` en tiempo de ejecución, aunque TypeScript te diga lo contrario. Los tipos de TS no existen en runtime.",
        },
        { type: "h2", text: "Objetos anidados y arrays" },
        {
          type: "p",
          text: "Para validar objetos anidados necesitas `@ValidateNested()` junto con `@Type(() => AddressDto)`; sin `@Type`, class-transformer no sabe qué clase instanciar y las reglas internas se ignoran en silencio. Para arrays de objetos usa `@ValidateNested({ each: true })`, y para limitar tamaño `@ArrayMaxSize(50)`. Limitar tamaños no es un detalle: un array sin límite es una vía sencilla para agotar CPU y memoria del servidor.",
        },
        { type: "h2", text: "Escribir un pipe propio" },
        {
          type: "code",
          lang: "typescript",
          code: `import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseSlugPipe implements PipeTransform<string, string> {
  transform(value: string, metadata: ArgumentMetadata): string {
    const slug = value?.trim().toLowerCase();
    if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      throw new BadRequestException(metadata.data + ' debe ser un slug válido');
    }
    return slug;
  }
}

// uso: @Get(':slug') find(@Param('slug', ParseSlugPipe) slug: string) {}`,
        },
        {
          type: "p",
          text: "Los pipes pueden aplicarse a un parámetro, a un método (`@UsePipes`), a un controlador o globalmente. Si tu pipe necesita dependencias (por ejemplo, consultar si un id existe), regístralo con el token `APP_PIPE` en un módulo en lugar de `useGlobalPipes`, para que el contenedor pueda inyectarlas. Aun así, evita consultas a base de datos dentro de pipes de validación: mezclan validación sintáctica con reglas de negocio y duplican consultas.",
        },
      ],
      keyTakeaways: [
        "Los pipes transforman o validan argumentos antes del handler; si lanzan, el handler no se ejecuta.",
        "ValidationPipe con whitelist y forbidNonWhitelisted protege contra asignación masiva.",
        "Query y params llegan como cadenas: usa transform y @Type para convertir tipos.",
        "Los objetos anidados requieren @ValidateNested y @Type para validarse.",
        "Registra pipes con dependencias mediante APP_PIPE para que el contenedor las resuelva.",
      ],
    },
    {
      slug: "nestjs-guards-interceptores-y-filtros",
      title: "Guards, interceptores y filtros de excepciones",
      summary:
        "Entiende el ciclo de vida de una petición en NestJS y usa guards para autorizar, interceptores para envolver respuestas y filtros para errores.",
      skillId: "nestjs",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Pipes, guards, interceptores y filtros son los **enhancers** de Nest: piezas reutilizables que se enganchan alrededor de los handlers. Para usarlos bien necesitas saber en qué orden se ejecutan, porque cada uno tiene una responsabilidad distinta y ponerlos en el lugar equivocado produce errores sutiles.",
        },
        { type: "h2", text: "El ciclo de vida de una petición" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Middleware**: funciones estilo Express (logging bruto, cookies, CORS). No conocen qué handler se ejecutará.",
            "**Guards**: deciden si la petición puede continuar (autenticación y autorización). Global, luego controlador, luego ruta.",
            "**Interceptores (antes)**: código que envuelve al handler: medición, caché, transformación.",
            "**Pipes**: validan y transforman los argumentos.",
            "**Handler** del controlador.",
            "**Interceptores (después)**: procesan la respuesta en orden inverso, con RxJS.",
            "**Filtros de excepciones**: si algo lanzó en cualquier punto, convierten el error en respuesta HTTP.",
          ],
        },
        { type: "h2", text: "Guards: ¿puede pasar esta petición?" },
        {
          type: "p",
          text: "Un guard implementa `canActivate(context)` y devuelve `true`, `false` (que produce un 403) o lanza una excepción propia. A diferencia del middleware, el guard recibe un `ExecutionContext` que sabe qué clase y qué método se van a ejecutar, y por eso puede leer metadatos como los roles requeridos.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { CanActivate, ExecutionContext, Injectable, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // La metadata del método tiene prioridad sobre la de la clase
    const required = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required?.length) return true;
    const { user } = context.switchToHttp().getRequest();
    return required.some((role) => user?.roles?.includes(role));
  }
}

// uso
@Roles('admin')
@Delete(':id')
remove() {}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Nest 11 también ofrece `Reflector.createDecorator<string[]>()`, que crea el decorador y su clave tipada en una sola línea: `export const Roles = Reflector.createDecorator<string[]>();` y luego `this.reflector.get(Roles, context.getHandler())`.",
        },
        { type: "h2", text: "Interceptores: envolver al handler" },
        {
          type: "p",
          text: "Un interceptor implementa `intercept(context, next)`. Llamar a `next.handle()` ejecuta el resto de la cadena y devuelve un `Observable` con la respuesta, sobre el que puedes aplicar operadores de RxJS. Son ideales para medir tiempos, añadir un envoltorio estándar, aplicar timeouts o cachear. El primer interceptor registrado es el más externo, como las capas de una cebolla.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor, RequestTimeoutException } from '@nestjs/common';
import { Observable, TimeoutError, catchError, tap, throwError, timeout } from 'rxjs';

@Injectable()
export class TimingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(ctx: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = ctx.switchToHttp().getRequest();
    const start = performance.now();
    return next.handle().pipe(
      timeout(5000),
      tap(() => this.logger.log(req.method + ' ' + req.url + ' ' + Math.round(performance.now() - start) + 'ms')),
      catchError((err) =>
        throwError(() => (err instanceof TimeoutError ? new RequestTimeoutException() : err)),
      ),
    );
  }
}`,
        },
        { type: "h2", text: "Filtros de excepciones" },
        {
          type: "p",
          text: "Nest incluye un filtro global que convierte cualquier `HttpException` en su respuesta JSON y cualquier otro error en un 500 genérico `{ statusCode: 500, message: \"Internal server error\" }`, sin filtrar el mensaje interno. Puedes escribir filtros propios con `@Catch(Tipo)` para traducir errores de dominio o de la base de datos a códigos HTTP coherentes.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type { Response } from 'express';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(err: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();
    const map: Record<string, [number, string]> = {
      P2002: [HttpStatus.CONFLICT, 'El recurso ya existe'],
      P2025: [HttpStatus.NOT_FOUND, 'Recurso no encontrado'],
    };
    const [status, message] = map[err.code] ?? [HttpStatus.INTERNAL_SERVER_ERROR, 'Internal server error'];
    res.status(status).json({ statusCode: status, message });
  }
}`,
        },
        {
          type: "p",
          text: "Para registrar enhancers globales que necesitan inyección, usa los tokens `APP_GUARD`, `APP_INTERCEPTOR`, `APP_PIPE` y `APP_FILTER` en el array `providers` de un módulo. Con `app.useGlobalGuards(new X())` el contenedor no interviene y no podrás inyectar `Reflector` ni servicios.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los guards se ejecutan **antes** que los pipes. Si un guard necesita datos validados del body, no los tendrá aún. La autorización basada en recursos (por ejemplo, ¿este pedido es del usuario?) suele vivir mejor en el servicio, después de cargar el recurso.",
        },
      ],
      keyTakeaways: [
        "Orden: middleware, guards, interceptores, pipes, handler, interceptores de vuelta y filtros.",
        "Los guards conocen el handler y leen metadatos con Reflector; devolver false produce un 403.",
        "Los interceptores envuelven al handler con RxJS: tiempos, timeouts, caché y formato.",
        "Los filtros traducen errores a HTTP; el filtro por defecto oculta los mensajes de errores no HTTP.",
        "Registra enhancers globales con APP_GUARD, APP_PIPE, APP_INTERCEPTOR o APP_FILTER para usar DI.",
      ],
    },
    {
      slug: "nestjs-configuracion-y-bases-de-datos",
      title: "Configuración y bases de datos con TypeORM y Prisma",
      summary:
        "Gestiona variables de entorno validadas con @nestjs/config e integra PostgreSQL mediante TypeORM o Prisma con módulos asíncronos.",
      skillId: "nestjs",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Ninguna aplicación real vive sin configuración ni base de datos. Nest no impone un ORM, pero ofrece integraciones oficiales y un patrón claro: **la configuración se valida al arrancar** y **las conexiones se crean con módulos asíncronos** que dependen de esa configuración.",
        },
        { type: "h2", text: "Configuración con @nestjs/config" },
        {
          type: "p",
          text: "`ConfigModule` carga archivos `.env`, combina variables del entorno y expone un `ConfigService` inyectable. El paso que muchos equipos olvidan es **validar**: si falta `DATABASE_URL`, prefieres que el contenedor no arranque a que falle en la primera consulta.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
});
export type Env = z.infer<typeof envSchema>;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validate: (raw) => envSchema.parse(raw), // lanza si algo falta
    }),
  ],
})
export class AppModule {}

// En un servicio
constructor(private readonly config: ConfigService<Env, true>) {}
const secret = this.config.get('JWT_SECRET', { infer: true });`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa `getOrThrow` cuando un valor sea imprescindible y tipa el servicio como `ConfigService<Env, true>` para obtener autocompletado. No leas `process.env` desperdigado por el código: centralizar la configuración la hace auditable y testeable.",
        },
        { type: "h2", text: "TypeORM" },
        {
          type: "p",
          text: "TypeORM usa entidades decoradas y el patrón repositorio. `forRootAsync` permite construir la conexión inyectando `ConfigService`; `forFeature` registra los repositorios de cada módulo.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ unique: true }) email!: string;
  @Column({ select: false }) passwordHash!: string;
  @CreateDateColumn() createdAt!: Date;
}

TypeOrmModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    type: 'postgres',
    url: config.getOrThrow('DATABASE_URL'),
    autoLoadEntities: true,
    synchronize: false, // en producción: migraciones, nunca synchronize
  }),
});

@Module({ imports: [TypeOrmModule.forFeature([User])], providers: [UsersService] })
export class UsersModule {}

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly repo: Repository<User>) {}
  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }
}`,
        },
        { type: "h2", text: "Prisma" },
        {
          type: "p",
          text: "Prisma define el modelo en `schema.prisma`, genera un cliente totalmente tipado y gestiona migraciones con `prisma migrate`. En Nest se envuelve en un provider propio. En Prisma 7 el cliente se genera dentro de tu proyecto y se conecta mediante un **driver adapter**, como `@prisma/adapter-pg` para PostgreSQL:",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor(config: ConfigService) {
    super({ adapter: new PrismaPg({ connectionString: config.getOrThrow('DATABASE_URL') }) });
  }
  async onModuleInit() { await this.$connect(); }
  async onModuleDestroy() { await this.$disconnect(); }
}

// Transacción interactiva: todo o nada
await this.prisma.$transaction(async (tx) => {
  const order = await tx.order.create({ data: { userId, totalCents } });
  await tx.stock.update({ where: { sku }, data: { quantity: { decrement: 1 } } });
  return order;
});`,
        },
        { type: "h2", text: "¿Cuál elegir?" },
        {
          type: "list",
          items: [
            "**TypeORM**: integración oficial muy madura, estilo Active Record o Data Mapper, entidades como clases. Su tipado de consultas complejas es más débil.",
            "**Prisma**: excelente experiencia de desarrollo y tipos precisos en cada consulta; esquema declarativo y migraciones claras. Menos flexible para SQL muy específico (aunque tiene `$queryRaw` y TypedSQL).",
            "**Drizzle** o **MikroORM** son alternativas populares; el patrón de integración en Nest es el mismo: un provider que encapsula el cliente.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "`synchronize: true` modifica el esquema en cada arranque y puede borrar columnas con datos. Úsalo solo en prototipos locales. En equipos y producción, cada cambio de esquema es una migración versionada y revisada.",
        },
        {
          type: "p",
          text: "Sea cual sea el ORM, evita filtrar entidades directamente en las respuestas: puedes exponer hashes de contraseñas o relaciones enteras. Mapea a DTOs de salida o usa `ClassSerializerInterceptor` con `@Exclude()`. Y vigila el problema N+1: cargar 100 pedidos y luego consultar el usuario de cada uno son 101 consultas. Usa `relations`, `include` o consultas agregadas.",
        },
      ],
      keyTakeaways: [
        "Valida la configuración al arrancar con un esquema; un error temprano es mejor que uno en producción.",
        "Usa forRootAsync con inject para construir conexiones a partir de ConfigService.",
        "TypeORM usa entidades y repositorios; Prisma, un cliente generado encapsulado en un provider.",
        "Nunca uses synchronize en producción: aplica migraciones versionadas.",
        "No devuelvas entidades crudas; mapea a DTOs de salida y evita consultas N+1.",
      ],
    },
    {
      slug: "nestjs-autenticacion-passport-y-jwt",
      title: "Autenticación con Passport y JWT",
      summary:
        "Implementa login con contraseñas hasheadas, emite tokens JWT, protégelos con guards globales y define rutas públicas en NestJS.",
      skillId: "nestjs",
      level: "intermedio",
      minutes: 24,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La autenticación responde a ¿quién eres?; la autorización, a ¿qué puedes hacer? En Nest ambas se implementan con **guards**. La pila más habitual combina `@nestjs/passport` (estrategias reutilizables) con `@nestjs/jwt` (firma y verificación de tokens). Vamos a montar un flujo completo: login, emisión de token, guard global y rutas públicas.",
        },
        { type: "h2", text: "Contraseñas: nunca en texto plano" },
        {
          type: "p",
          text: "Guarda solo hashes calculados con un algoritmo lento y con sal, como **Argon2id** (paquete `argon2`) o bcrypt. Al hacer login, compara con la función de verificación del algoritmo, que es resistente a ataques de tiempo. Responde con el mismo error genérico si el usuario no existe o si la contraseña es incorrecta, para no revelar qué correos están registrados.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import * as argon2 from 'argon2';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly users: UsersService, private readonly jwt: JwtService) {}

  async login(email: string, password: string) {
    const user = await this.users.findByEmailWithHash(email);
    const ok = user && (await argon2.verify(user.passwordHash, password));
    if (!ok) throw new UnauthorizedException('Credenciales inválidas');
    const payload = { sub: user.id, roles: user.roles };
    return { accessToken: await this.jwt.signAsync(payload) };
  }
}

// auth.module.ts
JwtModule.registerAsync({
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    secret: config.getOrThrow('JWT_SECRET'),
    signOptions: { expiresIn: '15m', issuer: 'api-tienda' },
  }),
});`,
        },
        { type: "h2", text: "La estrategia JWT con Passport" },
        {
          type: "p",
          text: "Una estrategia de Passport sabe extraer y verificar credenciales. `passport-jwt` lee el token de la cabecera `Authorization: Bearer ...`, verifica firma y expiración, y llama a tu método `validate` con el payload. Lo que devuelvas se adjunta a `request.user`.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow('JWT_SECRET'),
      issuer: 'api-tienda',
      algorithms: ['HS256'],
    });
  }

  validate(payload: { sub: string; roles: string[] }) {
    return { id: payload.sub, roles: payload.roles };
  }
}`,
        },
        { type: "h2", text: "Guard global y rutas públicas" },
        {
          type: "p",
          text: "En lugar de decorar cada controlador con `@UseGuards(AuthGuard('jwt'))`, es más seguro **proteger todo por defecto** y marcar explícitamente las excepciones. Así, un endpoint nuevo nunca queda abierto por olvido.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `export const IS_PUBLIC = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC, true);

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private readonly reflector: Reflector) { super(); }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
      context.getHandler(),
      context.getClass(),
    ]);
    return isPublic ? true : super.canActivate(context);
  }
}

// app.module.ts: autenticación primero, autorización después
providers: [
  { provide: APP_GUARD, useClass: JwtAuthGuard },
  { provide: APP_GUARD, useClass: RolesGuard },
]

@Public()
@Post('auth/login')
login(@Body() dto: LoginDto) { return this.auth.login(dto.email, dto.password); }`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Passport no es obligatorio. La documentación de Nest muestra también un guard propio que lee la cabecera y llama a `jwtService.verifyAsync(token)`. Es menos código y menos magia; Passport compensa cuando combinas varias estrategias (local, JWT, OAuth con Google o GitHub).",
        },
        { type: "h2", text: "Decisiones de seguridad que importan" },
        {
          type: "list",
          items: [
            "**Access tokens cortos** (5–15 minutos) y **refresh tokens** rotativos guardados hasheados en base de datos para poder revocarlos.",
            "Fija `algorithms` al verificar y nunca aceptes `none`; usa secretos de al menos 32 bytes o claves asimétricas (RS256/EdDSA) si varios servicios verifican.",
            "No pongas datos sensibles en el payload: un JWT está firmado, no cifrado; cualquiera puede leerlo en base64.",
            "En aplicaciones web propias, considera cookies `HttpOnly`, `Secure` y `SameSite` en lugar de `localStorage`, con protección CSRF.",
            "Aplica rate limiting al login para frenar ataques de fuerza bruta.",
          ],
        },
        {
          type: "p",
          text: "Para leer el usuario en los handlers, crea un decorador de parámetro con `createParamDecorator` que devuelva `request.user`. Así escribes `me(@CurrentUser() user: AuthUser)` y el controlador no depende del objeto de petición de Express.",
        },
        {
          type: "p",
          text: "Por último, recuerda que el token solo prueba identidad en el momento en que se emitió. Si un usuario cambia de rol o se da de baja, el access token sigue siendo válido hasta que expira; por eso su vida debe ser corta y las operaciones sensibles (cambiar contraseña, pagos) pueden volver a consultar el estado del usuario en la base de datos.",
        },
      ],
      keyTakeaways: [
        "Guarda contraseñas con Argon2id o bcrypt y devuelve errores genéricos en el login.",
        "La estrategia JWT de Passport verifica firma y expiración y llena request.user.",
        "Protege todo con un APP_GUARD global y marca las rutas públicas con metadatos.",
        "Usa access tokens cortos, refresh tokens revocables y fija los algoritmos aceptados.",
        "Un JWT es legible por cualquiera: no metas datos sensibles en el payload.",
      ],
    },
    // ───────────────────────────── Avanzado ─────────────────────────────
    {
      slug: "nestjs-ciclo-de-vida-y-modulos-dinamicos",
      title: "Ciclo de vida, módulos dinámicos y el contenedor por dentro",
      summary:
        "Hooks de arranque y apagado, módulos dinámicos con forRoot y ConfigurableModuleBuilder, y cómo Nest resuelve el grafo de dependencias.",
      skillId: "nestjs",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Cuando una aplicación Nest arranca ocurren muchas cosas antes de aceptar la primera petición, y cuando se detiene, otras tantas antes de que el proceso termine. Dominar ese ciclo es lo que distingue un servicio que se despliega sin perder peticiones de uno que corta conexiones a la mitad.",
        },
        { type: "h2", text: "Cómo construye Nest el grafo" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Escaneo**: parte del módulo raíz y recorre `imports` recursivamente, registrando cada módulo una sola vez.",
            "**Registro**: por cada módulo guarda sus providers, controladores y exports en el contenedor, indexados por token.",
            "**Instanciación**: resuelve cada provider buscando sus dependencias primero en su propio módulo y luego en los exports de los módulos importados; las factorías asíncronas se esperan.",
            "**Hooks de inicio**: llama a `onModuleInit` y después a `onApplicationBootstrap` en todos los módulos.",
            "**Rutas**: registra controladores en el adaptador HTTP y, con `listen`, empieza a aceptar conexiones.",
          ],
        },
        { type: "h2", text: "Hooks de ciclo de vida" },
        {
          type: "code",
          lang: "typescript",
          code: `@Injectable()
export class OutboxRelay implements OnApplicationBootstrap, BeforeApplicationShutdown {
  private timer?: NodeJS.Timeout;
  private inFlight = Promise.resolve();

  constructor(private readonly outbox: OutboxService) {}

  onApplicationBootstrap() {
    // la app ya está completa: es seguro empezar trabajo en segundo plano
    this.timer = setInterval(() => {
      this.inFlight = this.outbox.publishPending();
    }, 1000);
  }

  async beforeApplicationShutdown(signal?: string) {
    clearInterval(this.timer);
    await this.inFlight; // termina el lote actual antes de cerrar conexiones
  }
}

// main.ts — sin esto, los hooks de apagado no se ejecutan con SIGTERM
app.enableShutdownHooks();`,
        },
        {
          type: "p",
          text: "Al apagar, Nest ejecuta `onModuleDestroy`, luego `beforeApplicationShutdown` (aquí las conexiones siguen abiertas), cierra el servidor HTTP y por último `onApplicationShutdown`. En Nest 11 los hooks de terminación se ejecutan en **orden inverso** al de inicialización, de modo que los módulos que dependen de otros se cierran antes que sus dependencias: el servicio que usa la base de datos termina antes de que se cierre la conexión.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En Kubernetes, el pod recibe SIGTERM y deja de recibir tráfico con cierto retraso. Si cierras el servidor al instante, pierdes peticiones. Combina `enableShutdownHooks`, un endpoint de readiness que responda 503 al empezar el apagado y un `terminationGracePeriodSeconds` suficiente.",
        },
        { type: "h2", text: "Módulos dinámicos" },
        {
          type: "p",
          text: "Un módulo estático siempre se comporta igual. Un **módulo dinámico** recibe opciones y devuelve una definición de módulo en tiempo de ejecución: así funcionan `TypeOrmModule.forRoot`, `JwtModule.register` o `BullModule.forRoot`. La convención es `forRoot`/`forRootAsync` para configurar una vez a nivel global y `forFeature`/`register` para configurar por módulo consumidor.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { ConfigurableModuleBuilder, Inject, Injectable, Module } from '@nestjs/common';

export interface StorageOptions { bucket: string; region: string }

export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder<StorageOptions>()
    .setClassMethodName('forRoot')
    .setExtras({ isGlobal: false }, (def, extras) => ({ ...def, global: extras.isGlobal }))
    .build();

@Injectable()
export class StorageService {
  constructor(@Inject(MODULE_OPTIONS_TOKEN) private readonly opts: StorageOptions) {}
  urlFor(key: string) {
    return 'https://' + this.opts.bucket + '.s3.' + this.opts.region + '.amazonaws.com/' + key;
  }
}

@Module({ providers: [StorageService], exports: [StorageService] })
export class StorageModule extends ConfigurableModuleClass {}

// Consumo: genera forRoot y forRootAsync automáticamente
StorageModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (c: ConfigService) => ({ bucket: c.getOrThrow('BUCKET'), region: 'eu-west-1' }),
});`,
        },
        { type: "h2", text: "Proveedores personalizados avanzados" },
        {
          type: "p",
          text: "Con `ModuleRef` puedes obtener instancias de forma perezosa (`moduleRef.get(Token, { strict: false })`) o crear instancias de providers con scope REQUEST o TRANSIENT con `moduleRef.resolve()`. Es útil para patrones como **estrategia** o **plugins**, donde eliges en tiempo de ejecución qué implementación usar. `DiscoveryService` va más allá: permite encontrar todos los providers que tengan cierto decorador, que es como funcionan internamente `@nestjs/schedule` o los manejadores de eventos.",
        },
        {
          type: "p",
          text: "Otro recurso es el **lazy loading** de módulos con `LazyModuleLoader`, que reduce el tiempo de arranque en funciones serverless cargando módulos pesados solo cuando se necesitan. Mídelo antes de aplicarlo: en un servidor que vive horas, el arranque rara vez es el cuello de botella.",
        },
        {
          type: "p",
          text: "Una regla práctica para decidir dónde poner la inicialización: lo que el provider necesita para existir (una conexión, un cliente configurado) va en una factoría asíncrona; lo que depende de que toda la aplicación esté lista (consumir una cola, programar tareas) va en `onApplicationBootstrap`.",
        },
      ],
      keyTakeaways: [
        "Nest escanea módulos, registra tokens, instancia en orden de dependencias y luego ejecuta hooks.",
        "Usa onApplicationBootstrap para iniciar trabajo de fondo y beforeApplicationShutdown para drenarlo.",
        "Sin enableShutdownHooks, los hooks de apagado no se disparan con SIGTERM.",
        "Los módulos dinámicos (forRoot/forRootAsync) se crean fácilmente con ConfigurableModuleBuilder.",
        "ModuleRef y DiscoveryService permiten resolver providers dinámicamente.",
      ],
    },
    {
      slug: "nestjs-microservicios-y-colas",
      title: "Microservicios, eventos y colas con BullMQ",
      summary:
        "Comunica servicios con transportes de @nestjs/microservices, distingue mensajes de eventos y procesa trabajo asíncrono con colas BullMQ.",
      skillId: "nestjs",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "No todo el trabajo debe ocurrir dentro de una petición HTTP. Enviar correos, generar PDFs, sincronizar con un ERP o notificar a otros servicios son tareas que conviene **desacoplar**: el usuario no debería esperar ni fallar porque un proveedor de correo tarda. Nest ofrece dos herramientas complementarias: el paquete `@nestjs/microservices` para comunicación entre servicios y `@nestjs/bullmq` para colas de trabajos.",
        },
        { type: "h2", text: "Transportes y patrones" },
        {
          type: "p",
          text: "Un microservicio Nest es una aplicación que, en lugar de (o además de) escuchar HTTP, escucha un **transporte**: TCP, Redis, NATS, MQTT, RabbitMQ, Kafka o gRPC. Los controladores usan dos decoradores con semántica distinta:",
        },
        {
          type: "list",
          items: [
            "`@MessagePattern('patrón')`: **petición-respuesta**. El cliente espera una respuesta, como en una llamada remota.",
            "`@EventPattern('patrón')`: **evento**. El emisor no espera respuesta; pueden existir varios consumidores.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `// inventory-service/main.ts
const app = await NestFactory.createMicroservice<MicroserviceOptions>(InventoryModule, {
  transport: Transport.NATS,
  options: { servers: ['nats://nats:4222'], queue: 'inventory' },
});
await app.listen();

// inventory.controller.ts
@Controller()
export class InventoryController {
  @MessagePattern('inventory.check')
  check(@Payload() data: { sku: string; qty: number }) {
    return this.inventory.isAvailable(data.sku, data.qty); // valor u Observable
  }

  @EventPattern('order.created')
  async onOrderCreated(@Payload() event: OrderCreatedEvent) {
    await this.inventory.reserve(event.items);
  }
}

// orders-service: el cliente
@Injectable()
export class OrdersService {
  constructor(@Inject('INVENTORY') private readonly inventory: ClientProxy) {}

  async create(dto: CreateOrderDto) {
    const ok = await firstValueFrom(
      this.inventory.send<boolean>('inventory.check', dto.items[0]).pipe(timeout(2000)),
    );
    if (!ok) throw new ConflictException('Sin stock');
    const order = await this.repo.save(dto);
    this.inventory.emit('order.created', { orderId: order.id, items: dto.items });
    return order;
  }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`send()` devuelve un Observable **frío**: si no te suscribes (con `firstValueFrom` o `subscribe`), el mensaje nunca se envía. Pon siempre un `timeout`: una llamada remota sin límite puede dejar peticiones colgadas indefinidamente.",
        },
        {
          type: "p",
          text: "Una aplicación HTTP también puede escuchar un transporte a la vez con `app.connectMicroservice(...)` y `app.startAllMicroservices()`, lo que se conoce como **aplicación híbrida**. Las validaciones con `ValidationPipe`, los guards y los interceptores funcionan igual, pero los errores deben lanzarse como `RpcException` para que viajen al cliente.",
        },
        { type: "h2", text: "Colas de trabajos con BullMQ" },
        {
          type: "p",
          text: "Para tareas que deben ejecutarse **al menos una vez** con reintentos, el patrón adecuado es una cola persistente. BullMQ usa Redis para almacenar trabajos, reintentarlos con backoff, programarlos con retraso y limitar la concurrencia.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// app.module.ts
BullModule.forRoot({ connection: { host: 'redis', port: 6379 } }),
BullModule.registerQueue({ name: 'emails' }),

// productor
@Injectable()
export class SignupService {
  constructor(@InjectQueue('emails') private readonly emails: Queue) {}

  async signup(dto: SignupDto) {
    const user = await this.users.create(dto);
    await this.emails.add('welcome', { userId: user.id }, {
      jobId: 'welcome-' + user.id,          // idempotencia: no duplica el trabajo
      attempts: 5,
      backoff: { type: 'exponential', delay: 2000 },
      removeOnComplete: 1000,
    });
    return user;
  }
}

// consumidor (puede vivir en otro proceso)
@Processor('emails', { concurrency: 10 })
export class EmailsProcessor extends WorkerHost {
  async process(job: Job<{ userId: string }>) {
    if (job.name === 'welcome') {
      const user = await this.users.findById(job.data.userId);
      await this.mailer.sendWelcome(user.email);
    }
  }
}`,
        },
        { type: "h2", text: "Entrega, idempotencia y consistencia" },
        {
          type: "list",
          items: [
            "Asume **entrega al menos una vez**: un trabajo puede ejecutarse dos veces si el worker muere a mitad. Diseña handlers idempotentes.",
            "El **problema de la doble escritura**: guardar en la base de datos y luego publicar un evento puede fallar a la mitad. El patrón **outbox** guarda el evento en una tabla dentro de la misma transacción y un proceso aparte lo publica.",
            "Separa workers del servidor HTTP en producción: escalan distinto y un trabajo pesado no debe robar CPU a las peticiones.",
            "Monitoriza colas: longitud, trabajos fallidos y latencia. Una cola que crece sin parar es una alerta temprana.",
          ],
        },
        {
          type: "p",
          text: "Para eventos dentro del mismo proceso, `@nestjs/event-emitter` es más ligero: desacopla módulos sin infraestructura extra, aunque los eventos se pierden si el proceso cae. Elige según la garantía que necesites: memoria para notificaciones internas, cola para trabajo que no puede perderse, broker para comunicación entre servicios.",
        },
        {
          type: "p",
          text: "Y no te apresures a partir un monolito: los microservicios añaden latencia de red, despliegues coordinados y fallos parciales. Un monolito modular bien organizado en módulos de Nest se puede dividir más tarde, módulo a módulo, cuando un límite de escalado o de equipo lo justifique.",
        },
      ],
      keyTakeaways: [
        "MessagePattern es petición-respuesta; EventPattern es un evento sin respuesta.",
        "send() devuelve un Observable frío: suscríbete y aplica siempre un timeout.",
        "BullMQ ofrece reintentos con backoff, retrasos y concurrencia sobre Redis.",
        "Diseña consumidores idempotentes: la entrega es al menos una vez.",
        "Usa el patrón outbox para no perder eventos entre la base de datos y el broker.",
      ],
    },
    // ───────────────────────────── En producción ─────────────────────────────
    {
      slug: "nestjs-testing-unitario-y-e2e",
      title: "Testing en NestJS: unitario con Jest y end-to-end",
      summary:
        "Crea módulos de prueba con Test.createTestingModule, sustituye providers con mocks y escribe tests e2e con supertest sobre la app real.",
      skillId: "nestjs",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La inyección de dependencias de Nest existe, en gran parte, para que el código sea fácil de probar. El paquete `@nestjs/testing` permite construir un contenedor de prueba con los providers que elijas y sustituir los que hablan con el mundo exterior. El proyecto generado por el CLI ya trae Jest configurado con dos comandos: `npm test` para pruebas unitarias y `npm run test:e2e` para las de extremo a extremo.",
        },
        { type: "h2", text: "Pruebas unitarias de servicios" },
        {
          type: "p",
          text: "Una prueba unitaria verifica la lógica de una clase aislando sus dependencias. Muchas veces ni siquiera necesitas el contenedor: puedes hacer `new OrdersService(fakeRepo, fakeClock)`. Cuando el servicio tiene varias dependencias o usa tokens, `Test.createTestingModule` resulta más cómodo.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';

describe('OrdersService', () => {
  let service: OrdersService;
  const repo = { findOne: jest.fn(), save: jest.fn() };
  const payments = { charge: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: getRepositoryToken(Order), useValue: repo },
        { provide: PAYMENTS_CLIENT, useValue: payments },
      ],
    }).compile();
    service = moduleRef.get(OrdersService);
  });

  it('lanza NotFound si el pedido no existe', async () => {
    repo.findOne.mockResolvedValue(null);
    await expect(service.pay('o-1')).rejects.toBeInstanceOf(NotFoundException);
    expect(payments.charge).not.toHaveBeenCalled();
  });

  it('cobra y marca el pedido como pagado', async () => {
    repo.findOne.mockResolvedValue({ id: 'o-1', totalCents: 1500, status: 'pending' });
    payments.charge.mockResolvedValue({ id: 'ch_1' });
    await service.pay('o-1');
    expect(payments.charge).toHaveBeenCalledWith(1500, expect.any(String));
    expect(repo.save).toHaveBeenCalledWith(expect.objectContaining({ status: 'paid' }));
  });
});`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prueba comportamiento, no implementación. Verificar que se llamó a `charge` con el importe correcto es valioso; verificar el orden exacto de cada llamada interna hace que el test se rompa con cada refactor sin detectar bugs reales.",
        },
        { type: "h2", text: "Pruebas end-to-end" },
        {
          type: "p",
          text: "Las pruebas e2e levantan la aplicación completa en memoria y le hacen peticiones HTTP reales con `supertest`. Validan lo que los tests unitarios no ven: decoradores, pipes, guards, serialización y códigos de estado. Lo ideal es que usen una base de datos real (por ejemplo PostgreSQL en un contenedor con Testcontainers) y sustituyan solo servicios externos como pagos o correo.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Products (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PAYMENTS_CLIENT).useValue({ charge: jest.fn() })
      .overrideGuard(JwtAuthGuard).useValue({ canActivate: () => true })
      .compile();
    app = moduleRef.createNestApplication();
    // replica la configuración de main.ts o extráela a una función compartida
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
  });

  afterAll(() => app.close());

  it('POST /products valida el body', () =>
    request(app.getHttpServer())
      .post('/products')
      .send({ name: '', priceCents: -5, hack: true })
      .expect(400)
      .expect((res) => expect(res.body.message).toHaveLength(3)));

  it('GET /products/abc responde 400 por ParseIntPipe', () =>
    request(app.getHttpServer()).get('/products/abc').expect(400));
});`,
        },
        {
          type: "p",
          text: "Un error muy común: configurar pipes globales, prefijos o versionado en `main.ts` y olvidar replicarlos en los tests e2e, de modo que las pruebas validan una aplicación distinta a la de producción. Extrae esa configuración a una función `configureApp(app)` y llámala en ambos sitios. Otra alternativa es registrar los enhancers globales con `APP_PIPE` y `APP_GUARD` dentro de los módulos, que se cargan automáticamente con `AppModule`.",
        },
        { type: "h2", text: "Estrategia de pruebas" },
        {
          type: "list",
          items: [
            "**Muchos unitarios** para reglas de negocio: rápidos, sin I/O, cubren casos borde.",
            "**Algunos de integración** para repositorios y consultas contra una base de datos real.",
            "**Pocos e2e** para los flujos críticos: login, checkout, permisos.",
            "Aísla datos por test (transacciones que se revierten o esquemas por worker) para poder correr en paralelo.",
            "Considera Vitest con SWC si Jest se vuelve lento; Nest funciona con ambos.",
          ],
        },
        {
          type: "p",
          text: "Integra todo en CI: ejecuta lint, tests unitarios y e2e en cada pull request, y trata un test inestable como un bug, no como ruido. Un test que falla una vez de cada veinte enseña al equipo a ignorar el rojo, y ese es el momento en que la suite deja de protegerte.",
        },
      ],
      keyTakeaways: [
        "Test.createTestingModule construye un contenedor de prueba con providers reemplazables.",
        "overrideProvider y overrideGuard sustituyen dependencias sin tocar el código.",
        "Los tests e2e con supertest validan pipes, guards, serialización y códigos de estado.",
        "Comparte la configuración de main.ts con los tests para probar la misma aplicación.",
        "Prueba comportamiento observable, no detalles internos de implementación.",
      ],
    },
    {
      slug: "nestjs-seguridad-rendimiento-y-observabilidad",
      title: "Seguridad, rendimiento y observabilidad en producción",
      summary:
        "Endurece tu API NestJS con helmet, CORS y rate limiting, mejora el rendimiento con Fastify y caché, y añade logs estructurados y health checks.",
      skillId: "nestjs",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Una API que funciona en tu portátil no está lista para producción. Antes de exponerla necesitas cubrir tres frentes: **seguridad** (que no sea fácil de abusar), **rendimiento** (que soporte la carga real) y **observabilidad** (que puedas saber qué pasa cuando algo falla). Nest tiene piezas oficiales para cada uno.",
        },
        { type: "h2", text: "Seguridad base" },
        {
          type: "code",
          lang: "typescript",
          code: `import helmet from 'helmet';

const app = await NestFactory.create(AppModule, { bufferLogs: true });
app.use(helmet());                          // cabeceras de seguridad
app.enableCors({
  origin: ['https://tienda.example.com'],   // lista explícita, nunca '*' con credenciales
  credentials: true,
});
app.set('trust proxy', 1);                  // detrás de un balanceador: IP real del cliente

// app.module.ts — rate limiting global
ThrottlerModule.forRoot([{ name: 'default', ttl: 60_000, limit: 100 }]),
providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }]

// más estricto en el login
@Throttle({ default: { limit: 5, ttl: 60_000 } })
@Public()
@Post('auth/login')
login() {}`,
        },
        {
          type: "list",
          items: [
            "**Validación estricta** de entrada con `whitelist` y `forbidNonWhitelisted`, y límites de tamaño en strings y arrays.",
            "**Límite de tamaño del body** (por defecto 100 kb en Express) y subida de archivos con `ParseFilePipe` validando tipo y tamaño.",
            "**Autorización por recurso**: comprobar que el pedido pertenece al usuario evita IDOR, la vulnerabilidad más común en APIs.",
            "**Sin filtración de errores**: el filtro por defecto ya oculta mensajes internos; no lo deshagas devolviendo `err.message` o stacks.",
            "**Consultas parametrizadas**: los ORMs lo hacen por ti; cuidado con `query()` o `$queryRawUnsafe` concatenando cadenas.",
            "Mantén dependencias al día con `npm audit` o Dependabot y fija versiones con el lockfile.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si tu app está detrás de un proxy y no configuras `trust proxy`, el rate limiter ve la IP del balanceador en todas las peticiones: o bloqueas a todos los usuarios a la vez o no bloqueas a nadie.",
        },
        { type: "h2", text: "Rendimiento" },
        {
          type: "p",
          text: "Nest añade muy poco coste sobre el adaptador HTTP; los cuellos de botella casi siempre están en la base de datos, en llamadas externas o en código que bloquea el event loop. Aun así, hay palancas propias del framework:",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// Fastify en lugar de Express: más peticiones por segundo con menos CPU
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
await app.listen(3000, '0.0.0.0');

// Caché de respuestas o de cálculos caros (Nest 11 usa cache-manager v6 con Keyv)
CacheModule.register({ isGlobal: true, ttl: 30_000 }), // ttl en milisegundos

@Injectable()
export class CatalogService {
  constructor(@Inject(CACHE_MANAGER) private readonly cache: Cache) {}
  async featured() {
    const hit = await this.cache.get<Product[]>('featured');
    if (hit) return hit;
    const data = await this.repo.findFeatured();
    await this.cache.set('featured', data, 60_000);
    return data;
  }
}`,
        },
        {
          type: "list",
          items: [
            "Evita el scope REQUEST salvo que sea imprescindible: multiplica instanciaciones por petición.",
            "Pagina siempre los listados y selecciona solo las columnas que necesitas.",
            "Mueve trabajo pesado (PDFs, imágenes, exportaciones) a colas o worker threads.",
            "Ajusta el pool de conexiones a la base de datos según réplicas y límites del servidor.",
            "Mide antes de optimizar: `autocannon` o k6 para carga, y perfiles con `--cpu-prof`.",
          ],
        },
        { type: "h2", text: "Observabilidad" },
        {
          type: "p",
          text: "Desde Nest 11, `ConsoleLogger` admite salida JSON con `new ConsoleLogger({ json: true })`, perfecta para agregadores de logs. Para más control, `nestjs-pino` ofrece logs estructurados rápidos con un id de correlación por petición. Añade `@nestjs/terminus` para endpoints de salud y OpenTelemetry para trazas distribuidas entre servicios.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Controller('health')
export class HealthController {
  constructor(private health: HealthCheckService, private db: TypeOrmHealthIndicator) {}

  @Public()
  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() => this.db.pingCheck('database', { timeout: 1500 })]);
  }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Separa **liveness** (¿el proceso está vivo?) de **readiness** (¿puede atender tráfico?). Si la liveness comprueba la base de datos, una caída de PostgreSQL hará que Kubernetes reinicie todos tus pods en bucle, empeorando el incidente.",
        },
        {
          type: "p",
          text: "Por último, compila con `nest build`, ejecuta `node dist/main.js` con `NODE_ENV=production` en una imagen Docker multi-stage que corra como usuario no root, y no ejecutes `start:dev` ni `ts-node` en producción.",
        },
      ],
      keyTakeaways: [
        "Usa helmet, CORS con lista explícita, ThrottlerGuard y trust proxy detrás de balanceadores.",
        "La autorización por recurso previene IDOR, la vulnerabilidad más común en APIs.",
        "FastifyAdapter, caché y paginación son palancas de rendimiento; mide antes de optimizar.",
        "Logs JSON estructurados, health checks con Terminus y trazas con OpenTelemetry.",
        "Separa liveness de readiness y despliega el build compilado, no el modo desarrollo.",
      ],
    },
  ],
};

export default track;
