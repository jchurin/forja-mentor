import type { Lesson } from "../../types";

/** NestJS (formato guiado): rutas protegidas, Más allá de HTTP y En producción. Plan: docs/curriculum/nestjs.md */
const lessons: Lesson[] = [
  {
    slug: "nestjs-proteger-rutas-guard-global",
    title: "Proteger todo por defecto: guard global y rutas públicas",
    summary: "Protege toda la API con un guard global que verifica el JWT, abre rutas con @Public() y lee el usuario con un decorador propio.",
    skillId: "nestjs",
    level: "intermedio",
    minutes: 8,
    module: "Datos y usuarios",
    objective: "proteger toda la API con un guard global, abrir rutas con `@Public()` y leer el usuario con un decorador propio.",
    blocks: [
      {
        type: "p",
        text: "Tu API tiene 80 rutas. Si para protegerlas hay que acordarse de poner `@UseGuards(AuthGuard)` en cada controlador, algún día alguien crea uno nuevo, se olvida y deja pedidos de clientes a la vista de cualquiera. Es más seguro darlo vuelta: **todo protegido**, y abrir a mano solo lo que debe ser público, como el login.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la diferencia entre un edificio donde cada oficina tiene que acordarse de cerrar con llave y uno con control de acceso en la entrada, donde solo el hall está abierto al público. En el segundo, una oficina nueva nace protegida.",
      },
      { type: "h2", text: "El guard que verifica el token" },
      {
        type: "code",
        lang: "typescript",
        code: `export const IS_PUBLIC = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC, true);
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService, private readonly reflector: Reflector) {}
  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [ctx.getHandler(), ctx.getClass()])) return true;
    const req = ctx.switchToHttp().getRequest();
    const [type, token] = req.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) throw new UnauthorizedException();
    const payload = await this.jwt.verifyAsync(token).catch(() => { throw new UnauthorizedException(); });
    req.user = { id: payload.sub, roles: payload.roles };
    return true;
  }
}`,
      },
      {
        type: "p",
        text: "El cliente manda el token en la cabecera `Authorization: Bearer <token>`. El guard lo separa, y `verifyAsync` comprueba la firma y la fecha de vencimiento. Si algo falla, responde 401. Si está bien, deja el usuario en `req.user` para las piezas siguientes, como el `RolesGuard`.",
      },
      {
        type: "term",
        term: "Bearer token",
        definition: "la forma estándar de mandar un token en HTTP: la cabecera `Authorization` con la palabra `Bearer`, un espacio y el token.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// app.module.ts: el orden importa, primero quién eres y después qué puedes
providers: [
  { provide: APP_GUARD, useClass: AuthGuard },
  { provide: APP_GUARD, useClass: RolesGuard },
],

// auth.controller.ts
@Public()
@Post('auth/login')
login(@Body() dto: LoginDto) { return this.auth.login(dto.email, dto.password); }`,
      },
      {
        type: "check",
        question: "Un compañero crea `ReportsController` y no le agrega ningún decorador. ¿Quién puede llamar a sus rutas?",
        options: [
          "Cualquiera, porque no tiene `@UseGuards` y los guards solo se aplican donde se declaran.",
          "Solo quien mande un token válido, porque el guard global protege todo por defecto.",
          "Nadie, hasta que le agregue `@Public()`.",
        ],
        answer: 1,
        explanation: "Con `APP_GUARD`, el `AuthGuard` corre en todas las rutas. Solo las marcadas con `@Public()` se saltan la verificación. Un controlador nuevo nace protegido.",
      },
      { type: "h2", text: "Leer el usuario sin tocar Express" },
      {
        type: "term",
        term: "Decorador de parámetro",
        definition: "un decorador propio, como `@CurrentUser()`, que saca un dato del pedido y lo entrega como argumento de tu método.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  return ctx.switchToHttp().getRequest().user as AuthUser;
});

@Get('me/orders')
myOrders(@CurrentUser() user: AuthUser) {
  return this.orders.listForUser(user.id); // nunca un userId que venga del cliente
}`,
      },
      {
        type: "p",
        text: "Con `@CurrentUser()` el controlador no depende del objeto de Express y es más fácil de probar. Fíjate en el comentario: el id del usuario sale del token verificado, nunca de un parámetro que el cliente puede cambiar.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Muchos proyectos usan Passport (`@nestjs/passport` con `passport-jwt`) en lugar de un guard propio. Hace lo mismo con una «estrategia». Compensa cuando combinas varias formas de entrar, como email y contraseña, Google o GitHub; para solo JWT, el guard propio es menos código.",
      },
      {
        type: "try",
        prompt: "¿Qué rutas de una app de delivery marcarías con `@Public()`? Piensa en al menos tres, y en una que parece pública pero no debería serlo.",
        answer: "Públicas: el login, el registro, el endpoint de salud que consulta el balanceador y, quizás, el menú de restaurantes si se puede ver sin cuenta. Una que parece pública pero no: el detalle de un pedido por id, aunque sea «solo para seguir el envío», porque expone datos de otra persona.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: registrar el `RolesGuard` antes que el `AuthGuard`. Los guards globales corren en el orden en que los declaras: el de roles no encontraría `req.user` y bloquearía todo, o peor, lo dejaría pasar si está mal escrito. Primero autenticación, después autorización.",
      },
      {
        type: "check",
        question: "Llega un pedido con un token que venció hace dos minutos a una ruta protegida. ¿Qué responde la API?",
        options: [
          "200: el token era válido hasta hace poco.",
          "401: `verifyAsync` rechaza el token vencido.",
          "403: el usuario existe, pero ya no tiene permiso.",
        ],
        answer: 1,
        explanation: "`verifyAsync` revisa la fecha de vencimiento y lanza un error si pasó. El guard lo convierte en 401 («no sé quién eres»). El cliente debe renovar el token o volver a iniciar sesión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya sabe quién es cada usuario y qué puede hacer. Ahora vas a sacar de la petición el trabajo lento, como mandar mails, para que el usuario no tenga que esperarlo.",
      },
    ],
    keyTakeaways: [
      "Protege todo con un guard global (`APP_GUARD`) y abre solo lo necesario con `@Public()`.",
      "El guard lee el `Bearer token`, lo verifica con `verifyAsync` y deja el usuario en `req.user`.",
      "Registra primero el guard de autenticación y después el de roles.",
      "Lee el usuario con un decorador propio y toma su id del token, nunca del cliente.",
    ],
  },
  // ─────────────────────────── Más allá de HTTP ───────────────────────────
  {
    slug: "nestjs-colas-con-bullmq",
    title: "Trabajo en segundo plano: colas con BullMQ",
    summary: "Mueve una tarea lenta a una cola de BullMQ con reintentos y escribe un consumidor idempotente que no duplique el trabajo.",
    skillId: "nestjs",
    level: "avanzado",
    minutes: 8,
    module: "Más allá de HTTP",
    objective: "mover una tarea lenta a una cola con reintentos y escribir un consumidor idempotente.",
    blocks: [
      {
        type: "p",
        text: "Cuando alguien se registra, tu API manda un mail de bienvenida. El proveedor de mails tarda dos segundos, y un día se cae: los registros empiezan a fallar aunque la cuenta ya se creó. El usuario no tendría que esperar el mail ni sufrir si el proveedor falla. Ese trabajo puede hacerse **después**, en otro lado.",
      },
      {
        type: "term",
        term: "Cola de trabajos",
        definition: "una lista persistente de tareas pendientes: una parte de tu app las anota y otra las ejecuta cuando puede, con reintentos si fallan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la comanda de una cocina. El mozo anota el pedido, lo cuelga y vuelve a atender mesas. La cocina toma las comandas en orden. Si se quema un plato, se vuelve a hacer; el cliente no se queda parado en la puerta de la cocina.",
      },
      { type: "h2", text: "Anotar el trabajo" },
      {
        type: "p",
        text: "BullMQ es una librería de colas que guarda los trabajos en Redis, una base de datos en memoria muy rápida. Nest tiene una integración oficial, `@nestjs/bullmq`. Registras la conexión y la cola en tu módulo; después, cualquier servicio recibe la cola con `@InjectQueue('emails')` y anota trabajos con `add`, indicando cuántas veces reintentar y cuánto esperar entre intentos (el «backoff»):",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// app.module.ts
BullModule.forRoot({ connection: { host: 'redis', port: 6379 } }),
BullModule.registerQueue({ name: 'emails' }),

// signup.service.ts
constructor(@InjectQueue('emails') private readonly emails: Queue) {}
async signup(dto: SignupDto) {
  const user = await this.users.create(dto);
  await this.emails.add('welcome', { userId: user.id }, {
    jobId: \`welcome-\${user.id}\`,                     // el mismo id no se encola dos veces
    attempts: 5,                                     // reintenta hasta 5 veces
    backoff: { type: 'exponential', delay: 2000 },   // espera 2 s, 4 s, 8 s…
  });
  return user;                                       // responde sin esperar el mail
}`,
      },
      {
        type: "check",
        question: "Con este código, el proveedor de mails está caído durante un minuto. ¿Qué pasa con el registro de un usuario?",
        options: [
          "El registro falla con un 500, porque el mail se manda dentro del mismo pedido.",
          "El registro responde bien y el mail se reintenta más tarde, con esperas cada vez más largas.",
          "El registro responde bien, pero el mail se pierde para siempre y nadie lo vuelve a intentar.",
        ],
        answer: 1,
        explanation: "La API solo anota el trabajo en Redis y responde. El consumidor intenta mandar el mail; si falla, BullMQ lo reintenta con backoff exponencial. Si el proveedor vuelve dentro de esos intentos, el mail sale.",
      },
      { type: "h2", text: "Ejecutar el trabajo" },
      {
        type: "term",
        term: "Worker",
        definition: "el proceso que toma trabajos de la cola y los ejecuta; puede correr separado de tu API y escalar por su cuenta.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Processor('emails', { concurrency: 10 })      // hasta 10 trabajos a la vez
export class EmailsProcessor extends WorkerHost {
  constructor(private readonly users: UsersService, private readonly mailer: Mailer) { super(); }

  async process(job: Job<{ userId: string }>) {
    if (job.name !== 'welcome') return;
    const user = await this.users.findById(job.data.userId);
    if (user.welcomeSentAt) return;              // ya se mandó: no repetir
    await this.mailer.sendWelcome(user.email);
    await this.users.markWelcomeSent(user.id);
  }
}`,
      },
      {
        type: "p",
        text: "Si `process` lanza un error, el trabajo se reintenta. El trabajo lleva solo el `userId`, no el usuario completo: el worker busca datos frescos al ejecutarse. Y antes de mandar, revisa si ya se mandó. Eso tiene un nombre.",
      },
      {
        type: "term",
        term: "Idempotente",
        definition: "una operación que puedes repetir varias veces y el resultado es el mismo que hacerla una vez, como «marcar como leído».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las colas garantizan entrega **al menos una vez**, no exactamente una vez. Si el worker se cae justo después de mandar el mail y antes de terminar, el trabajo se vuelve a ejecutar. Un consumidor que no es idempotente manda el mail dos veces, o cobra dos veces.",
      },
      {
        type: "try",
        prompt: "Tienes que generar un PDF de factura por cada pedido pagado y guardarlo en un almacenamiento de archivos. ¿Cómo harías el trabajo idempotente?",
        answer: "Usa un `jobId` derivado del pedido (`invoice-<orderId>`) para no encolarlo dos veces, y guarda el PDF con un nombre fijo por pedido (`invoices/<orderId>.pdf`): si se ejecuta de nuevo, sobrescribe el mismo archivo en lugar de crear otro. Al final, marca el pedido como facturado y revisa esa marca al empezar.",
      },
      {
        type: "p",
        text: "En producción conviene correr los workers en un proceso aparte de la API: así un trabajo pesado no le roba CPU a los pedidos HTTP y cada parte escala según su carga. Y vigila la cola: si la cantidad de trabajos pendientes crece sin parar, algo está fallando.",
      },
      {
        type: "check",
        question: "¿Cuál de estas tareas NO conviene mandar a una cola?",
        options: [
          "Mandar el mail de confirmación de un pedido.",
          "Validar el body del pedido y responder 400 si está mal.",
          "Generar un reporte mensual en Excel con todas las ventas del mes.",
        ],
        answer: 1,
        explanation: "La validación es parte de la respuesta: el cliente necesita saber ya si su pedido está mal. Lo que va a una cola es lo que el usuario no necesita esperar y que puede reintentarse.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una cola comunica partes de tu propia app. Cuando son servicios distintos los que necesitan hablar, Nest tiene otra herramienta: los microservicios, con mensajes y eventos.",
      },
    ],
    keyTakeaways: [
      "Lo que el usuario no necesita esperar (mails, PDFs, reportes) va a una cola.",
      "BullMQ guarda los trabajos en Redis y los reintenta con backoff.",
      "La entrega es al menos una vez: escribe consumidores idempotentes.",
      "Usa `jobId` para no duplicar trabajos y corre los workers aparte de la API.",
    ],
  },
  {
    slug: "nestjs-microservicios-y-eventos",
    title: "Hablar con otros servicios: mensajes y eventos",
    summary: "Distingue mensajes de eventos con @nestjs/microservices, llama a otro servicio con timeout y elige entre eventos en memoria, colas y broker.",
    skillId: "nestjs",
    level: "avanzado",
    minutes: 9,
    module: "Más allá de HTTP",
    objective: "distinguir mensajes de eventos, llamar a otro servicio con timeout y elegir entre eventos en memoria, colas y broker.",
    blocks: [
      {
        type: "p",
        text: "Tu empresa separó el inventario en un servicio aparte, que mantiene otro equipo. Al crear un pedido, tu servicio necesita dos cosas: **preguntar** si hay stock (y esperar la respuesta) y **avisar** que se creó un pedido (sin esperar a nadie). Son dos formas distintas de comunicarse, y Nest tiene una para cada una.",
      },
      {
        type: "term",
        term: "Microservicio",
        definition: "una aplicación pequeña y separada que hace una parte del sistema y se comunica con las demás por la red.",
      },
      {
        type: "term",
        term: "Broker de mensajes",
        definition: "un programa intermediario, como NATS, RabbitMQ o Kafka, que recibe mensajes de un servicio y los entrega a los que están escuchando.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un mensaje es una llamada telefónica: preguntas y esperas que contesten. Un evento es un aviso en el grupo del edificio: «llegó un paquete», y quien le interese hace algo. Al que avisa no le importa cuántos lo leyeron.",
      },
      { type: "h2", text: "Mensajes y eventos en el que escucha" },
      {
        type: "code",
        lang: "typescript",
        code: `// inventory-service/main.ts
const app = await NestFactory.createMicroservice<MicroserviceOptions>(InventoryModule, {
  transport: Transport.NATS,
  options: { servers: ['nats://nats:4222'] },
});
await app.listen();
@Controller()
export class InventoryController {
  @MessagePattern('inventory.check')                 // pregunta: devuelve respuesta
  check(@Payload() data: { sku: string; qty: number }) {
    return this.inventory.isAvailable(data.sku, data.qty);
  }
  @EventPattern('order.created')                     // aviso: no responde nada
  onOrderCreated(@Payload() event: { orderId: string }) { return this.inventory.reserve(event.orderId); }
}`,
      },
      {
        type: "compare",
        caption: "Las dos formas de comunicarse entre servicios",
        columns: ["@MessagePattern", "@EventPattern"],
        rows: [
          { label: "Qué es", values: ["Pregunta y respuesta", "Aviso de que algo pasó"] },
          { label: "El que manda", values: ["Espera la respuesta", "No espera nada"] },
          { label: "Desde el cliente", values: ["`client.send()`", "`client.emit()`"] },
          { label: "Cuántos lo reciben", values: ["Uno responde", "Pueden escuchar varios"] },
        ],
      },
      {
        type: "check",
        question: "Cuando un pedido se paga, el servicio de facturación y el de puntos de fidelidad deben enterarse, y al de pedidos no le importa qué hacen. ¿Qué usas?",
        options: [
          "Un `@MessagePattern` en cada servicio y dos `send()` desde pedidos.",
          "Un evento `order.paid` que los dos escuchan con `@EventPattern`.",
          "Una llamada HTTP a cada servicio dentro del mismo pedido.",
        ],
        answer: 1,
        explanation: "No necesitas respuesta y pueden ser varios oyentes: es un evento. Así, sumar un tercer servicio interesado no obliga a tocar el de pedidos.",
      },
      { type: "h2", text: "El que llama" },
      {
        type: "code",
        lang: "typescript",
        code: `constructor(@Inject('INVENTORY') private readonly inventory: ClientProxy) {}

async create(dto: CreateOrderDto) {
  const ok = await firstValueFrom(
    this.inventory.send<boolean>('inventory.check', dto.items[0]).pipe(timeout(2000)),
  );
  if (!ok) throw new ConflictException('Sin stock');
  const order = await this.orders.save(dto);
  this.inventory.emit('order.created', { orderId: order.id });
  return order;
}`,
      },
      {
        type: "p",
        text: "El cliente `ClientProxy` se registra con `ClientsModule.register`. `send()` devuelve un `Observable` «frío»: no manda nada hasta que alguien lo consume, y `firstValueFrom` lo consume y lo convierte en promesa. El `timeout(2000)` evita que tu pedido quede colgado si inventario no contesta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos errores clásicos: llamar a `send()` sin consumir el resultado (el mensaje nunca sale) y no poner `timeout` (un servicio lento deja tus pedidos esperando para siempre). Si quien escucha quiere devolver un error, debe lanzar `RpcException`.",
      },
      { type: "h2", text: "Elegir la herramienta y no apurarse" },
      {
        type: "p",
        text: "Hay un hueco en el código de arriba: si el proceso se cae entre `save` y `emit`, el pedido existe pero el evento nunca sale. La solución conocida es el patrón **outbox**: guardas el evento en una tabla dentro de la misma transacción del pedido, y un proceso aparte lo publica después.",
      },
      {
        type: "compare",
        caption: "Tres formas de desacoplar, según lo que puedes perder",
        columns: ["Herramienta", "Si el proceso se cae"],
        rows: [
          { label: "Avisos dentro de la misma app", values: ["`@nestjs/event-emitter`", "El evento se pierde"] },
          { label: "Trabajo que no puede perderse", values: ["Cola (BullMQ)", "El trabajo espera y se reintenta"] },
          { label: "Comunicación entre servicios", values: ["Broker (NATS, RabbitMQ, Kafka)", "Depende del broker y su configuración"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu startup tiene una sola API en Nest, cuatro personas y poco tráfico. Alguien propone partirla en seis microservicios. ¿Qué le dirías?",
        answer: "Que espere. Los microservicios suman latencia de red, despliegues coordinados y fallos parciales difíciles de depurar. Un monolito modular, con un módulo de Nest por tema y fronteras claras, se puede dividir más adelante, módulo a módulo, cuando un límite real de escala o de equipo lo justifique.",
      },
      {
        type: "check",
        question: "Llamas a `this.inventory.send('inventory.check', data)` y no haces nada con el resultado. ¿Qué pasa?",
        options: [
          "El mensaje se envía igual y la respuesta del otro servicio se descarta.",
          "El mensaje nunca se envía, porque nadie consumió el Observable.",
          "Nest lanza un error al arrancar.",
        ],
        answer: 1,
        explanation: "El Observable de `send()` es frío: solo se ejecuta cuando alguien se suscribe, por ejemplo con `firstValueFrom`. Sin eso, el mensaje no sale y nadie te avisa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya hace mucho. Antes de que vaya a producción falta asegurarte de que funciona y de que sigue funcionando con cada cambio: empieza la parte de testing.",
      },
    ],
    keyTakeaways: [
      "`@MessagePattern` es pregunta y respuesta (`send`); `@EventPattern` es un aviso (`emit`).",
      "`send()` no hace nada hasta que lo consumes; ponle siempre un `timeout`.",
      "El patrón outbox evita perder eventos entre la base de datos y el broker.",
      "Elige según lo que puedes perder: eventos en memoria, colas o broker.",
      "No partas un monolito modular sin una razón concreta de escala o de equipo.",
    ],
  },
  // ───────────────────────────── En producción ─────────────────────────────
  {
    slug: "nestjs-testing-unitario",
    title: "Tests unitarios con módulos de prueba",
    summary: "Prueba un servicio con Test.createTestingModule, reemplaza sus dependencias por dobles y verifica comportamiento, no detalles internos.",
    skillId: "nestjs",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "probar un servicio con `Test.createTestingModule`, reemplazar sus dependencias por dobles y verificar comportamiento.",
    blocks: [
      {
        type: "p",
        text: "Cambias la regla de descuentos un jueves y el viernes descubres que los pedidos de más de $10.000 cobran mal. Si hubieras tenido una prueba que dijera «un pedido de $12.000 con cupón cobra $10.800», te habrías enterado en segundos, en tu computadora. La inyección de dependencias de Nest existe, en buena parte, para que escribir esa prueba sea fácil.",
      },
      {
        type: "term",
        term: "Test unitario",
        definition: "una prueba automática que verifica una sola pieza, como un servicio, reemplazando todo lo que habla con el exterior (base, APIs, mails).",
      },
      {
        type: "term",
        term: "Doble de prueba",
        definition: "un objeto de mentira que reemplaza a una dependencia real en un test, por ejemplo un cliente de pagos que no cobra y anota cómo lo llamaron.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ensayar una obra de teatro con un compañero que lee el papel del otro actor. No necesitas al elenco completo ni el escenario para probar si tu parte funciona. El doble se rompe en un punto: no prueba que el actor real actúe igual; eso lo cubren los tests end-to-end.",
      },
      { type: "h2", text: "Un módulo de prueba" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Test } from '@nestjs/testing';
import { beforeEach, expect, it, vi } from 'vitest';

let service: OrdersService;
const prisma = { order: { findUnique: vi.fn(), update: vi.fn() } };
const payments = { charge: vi.fn() };

beforeEach(async () => {
  vi.resetAllMocks();
  const moduleRef = await Test.createTestingModule({
    providers: [OrdersService, { provide: PrismaService, useValue: prisma }, { provide: PAYMENTS, useValue: payments }],
  }).compile();
  service = moduleRef.get(OrdersService);
});`,
      },
      {
        type: "p",
        text: "`Test.createTestingModule` arma un contenedor de Nest solo para el test. Registras el servicio real y, en lugar de `PrismaService` y el cliente de pagos, dobles con `useValue`: la receta que ya conoces. `vi.fn()` crea funciones falsas que puedes programar y revisar. `resetAllMocks` limpia todo antes de cada caso.",
      },
      {
        type: "callout",
        tone: "info",
        text: "En Nest 12, los proyectos nuevos en formato ESM usan Vitest y los CommonJS siguen con Jest. `@nestjs/testing` funciona con los dos. La diferencia en el código es mínima: en Jest escribes `jest.fn()` en lugar de `vi.fn()`.",
      },
      {
        type: "check",
        question: "¿Por qué este test reemplaza `PrismaService` con `useValue` en lugar de usar el real?",
        options: [
          "Porque `PrismaService` no se puede usar en tests: solo funciona dentro de la app en ejecución.",
          "Para que el test sea rápido, no dependa de una base y puedas decidir qué devuelve cada consulta.",
          "Porque Nest no permite registrar servicios reales en un módulo de prueba.",
        ],
        answer: 1,
        explanation: "Un test unitario aísla la lógica del servicio. Con un doble, el test corre en milisegundos y tú eliges el escenario, como «el pedido no existe». Probar contra la base real es trabajo de los tests de integración o e2e.",
      },
      { type: "h2", text: "Probar comportamiento" },
      {
        type: "code",
        lang: "typescript",
        code: `it('lanza NotFound si el pedido no existe y no cobra', async () => {
  prisma.order.findUnique.mockResolvedValue(null);
  await expect(service.pay('o-1')).rejects.toBeInstanceOf(NotFoundException);
  expect(payments.charge).not.toHaveBeenCalled();
});

it('cobra el total del pedido y lo marca como pagado', async () => {
  prisma.order.findUnique.mockResolvedValue({ id: 'o-1', totalCents: 1500, status: 'pending' });
  await service.pay('o-1');
  expect(payments.charge).toHaveBeenCalledWith(1500);
  expect(prisma.order.update).toHaveBeenCalledWith(expect.objectContaining({ data: { status: 'paid' } }));
});`,
      },
      {
        type: "p",
        text: "Cada caso prepara un escenario (`mockResolvedValue`), ejecuta el método y revisa lo que importa: que se lance el error correcto, que se cobre el importe justo, que no se cobre si algo falla. Si el servicio no tiene dependencias complicadas, a veces ni necesitas el contenedor: `new DiscountCalculator()` alcanza.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: probar cómo está hecho el código en lugar de qué hace, por ejemplo, verificar el orden exacto de cada llamada interna. Esos tests se rompen con cualquier reorganización sin encontrar ningún bug, y el equipo deja de confiar en ellos.",
      },
      {
        type: "try",
        prompt: "Escribe, en palabras, tres casos de prueba para un método `applyCoupon(totalCents, code)` que da 10 % de descuento con el cupón `BIENVENIDA` y rechaza cupones vencidos.",
        answer: "1) `applyCoupon(12000, 'BIENVENIDA')` devuelve 10800. 2) Un cupón vencido lanza `BadRequestException` y no cambia el total. 3) Un cupón inexistente lanza un error (o devuelve el total sin cambios, según la regla acordada). Un buen extra: un caso borde, como un total de 0.",
      },
      {
        type: "check",
        question: "¿Cuál de estas verificaciones aporta más valor en el test de `pay`?",
        options: [
          "Que `findUnique` se llamó exactamente una vez y justo antes que `update`.",
          "Que se cobró el importe del pedido y no se cobró cuando el pedido no existe.",
          "Que el servicio tiene una propiedad llamada `payments` inyectada en el constructor.",
        ],
        answer: 1,
        explanation: "Lo que importa al negocio es el resultado: cuánto se cobra y cuándo no. El orden interno y los nombres de propiedades son detalles que pueden cambiar sin que haya un bug.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests unitarios no ven si los decoradores, los pipes o los guards están bien puestos. Para eso hace falta levantar la app entera y hacerle pedidos de verdad: los tests end-to-end.",
      },
    ],
    keyTakeaways: [
      "`Test.createTestingModule` arma un contenedor de prueba con los providers que elijas.",
      "Reemplaza las dependencias externas por dobles con `useValue`.",
      "Prepara el escenario, ejecuta y verifica el resultado, no los detalles internos.",
      "Nest 12 usa Vitest en proyectos ESM y Jest en CommonJS; `@nestjs/testing` sirve con ambos.",
    ],
  },
  {
    slug: "nestjs-testing-e2e",
    title: "Tests end-to-end: probar la app entera",
    summary: "Levanta la app en un test, hazle pedidos HTTP con supertest, reemplaza solo lo externo y prueba la misma configuración que producción.",
    skillId: "nestjs",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "levantar la app en un test, hacerle pedidos HTTP con supertest y asegurarte de probar la misma configuración que producción.",
    blocks: [
      {
        type: "p",
        text: "Todos tus tests unitarios pasan. Despliegas, y `POST /products` acepta cualquier cosa: alguien borró el `ValidationPipe` de `main.ts`. Otro día, una ruta queda abierta porque se movió un `@Public()`. Ningún test unitario lo detecta, porque ninguno hace un pedido HTTP real. Para eso están los tests de punta a punta.",
      },
      {
        type: "term",
        term: "Test end-to-end (e2e)",
        definition: "una prueba que levanta la app completa y le hace pedidos como lo haría un cliente, para verificar que todas las piezas funcionan juntas.",
      },
      {
        type: "term",
        term: "supertest",
        definition: "una librería que hace pedidos HTTP a tu app dentro del test, sin abrir un puerto real, y te deja revisar el código y el body de la respuesta.",
      },
      { type: "h2", text: "Levantar la app en un test" },
      {
        type: "code",
        lang: "typescript",
        code: `import request from 'supertest';

let app: INestApplication;

beforeAll(async () => {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }) // la app real
    .overrideProvider(PAYMENTS).useValue({ charge: vi.fn() })               // solo lo externo
    .compile();
  app = moduleRef.createNestApplication();
  configureApp(app);            // la MISMA configuración que main.ts
  await app.init();
});

afterAll(() => app.close());`,
      },
      {
        type: "p",
        text: "Esta vez importas `AppModule` completo: controladores, pipes, guards y filtros reales. Solo reemplazas lo que habla con el mundo exterior, como el cliente de pagos, con `overrideProvider`. Lo ideal es usar una base de datos real de prueba, por ejemplo PostgreSQL en un contenedor con Testcontainers.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: configurar pipes globales o prefijos en `main.ts` y olvidar repetirlos en el test. El test prueba una app distinta a la de producción y pasa aunque producción esté rota. Extrae esa configuración a una función `configureApp(app)` y llámala en los dos lugares, o registra todo con `APP_PIPE` y `APP_GUARD` dentro de los módulos.",
      },
      {
        type: "check",
        question: "¿Qué detecta un test e2e que un test unitario de `ProductsService` no puede detectar?",
        options: [
          "Un error de cálculo dentro de `ProductsService` al sumar los precios con descuento.",
          "Que el body inválido no se rechaza porque falta el `ValidationPipe` o un decorador.",
          "Nada: los dos prueban lo mismo.",
        ],
        answer: 1,
        explanation: "El test unitario llama al método del servicio directamente, sin pasar por pipes, guards ni rutas. El e2e hace un pedido HTTP real y atraviesa todo el camino, así que nota si falta una pieza.",
      },
      { type: "h2", text: "Hacerle pedidos" },
      {
        type: "code",
        lang: "typescript",
        code: `it('POST /products rechaza un body inválido', () =>
  request(app.getHttpServer())
    .post('/products')
    .set('Authorization', \`Bearer \${adminToken}\`)
    .send({ name: '', priceCents: -5, hack: true })
    .expect(400));

it('GET /products/:id exige sesión', () =>
  request(app.getHttpServer()).get('/products/1').expect(401));`,
      },
      {
        type: "p",
        text: "`request(app.getHttpServer())` apunta supertest a tu app. Encadenas el método, las cabeceras y el body, y con `.expect()` verificas el código. Estos dos tests cubren justo los sustos del principio: la validación y la protección de rutas.",
      },
      {
        type: "compare",
        caption: "Cuántos tests de cada tipo conviene tener",
        columns: ["Cantidad", "Qué cubren"],
        rows: [
          { label: "Unitarios", values: ["Muchos", "Reglas de negocio y casos borde, sin base ni red"] },
          { label: "Integración", values: ["Algunos", "Consultas y repositorios contra una base real"] },
          { label: "End-to-end", values: ["Pocos", "Flujos críticos: login, checkout, permisos"] },
        ],
      },
      {
        type: "try",
        prompt: "Elige los tres flujos que más te preocuparía romper en una app de delivery y escribe, para cada uno, qué pedido haría el test e2e y qué código esperaría.",
        answer: "Ejemplo: 1) Login con contraseña correcta → `POST /auth/login` espera 200 y un `accessToken`; con contraseña mala, 401. 2) Crear pedido sin token → `POST /orders` espera 401; con token y body válido, 201. 3) Ver el pedido de otra persona → `GET /orders/<id ajeno>` con tu token espera 403 o 404.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Corre lint, tests unitarios y e2e en cada pull request. Y trata un test que falla «a veces» como un bug, no como ruido: si el equipo se acostumbra a ignorar el rojo, la suite deja de protegerte.",
      },
      {
        type: "check",
        question: "Tus tests e2e comparten una base de datos y fallan al azar cuando corren en paralelo. ¿Qué cambio ayuda?",
        options: [
          "Reintentar cada test hasta que pase, así las fallas al azar dejan de cortar la CI.",
          "Aislar los datos de cada test, por ejemplo con datos propios o una base o esquema por proceso.",
          "Borrar los tests que fallan a veces, porque un test inestable no aporta información.",
        ],
        answer: 1,
        explanation: "Los fallos al azar suelen venir de tests que pisan los datos de otros. Aislando los datos, cada test vuelve a ser predecible. Reintentar o borrar solo esconde el problema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app funciona y está probada. Ahora toca protegerla de quienes van a intentar abusar de ella: cabeceras de seguridad, CORS, límites de pedidos y el error de autorización más común en APIs.",
      },
    ],
    keyTakeaways: [
      "Un test e2e levanta `AppModule` completo y le hace pedidos reales con supertest.",
      "Reemplaza solo lo externo con `overrideProvider`; idealmente usa una base de prueba real.",
      "Comparte la configuración de `main.ts` con los tests mediante una función `configureApp`.",
      "Muchos unitarios, algunos de integración y pocos e2e para los flujos críticos.",
    ],
  },
  {
    slug: "nestjs-seguridad-de-la-api",
    title: "Seguridad de tu API en producción",
    summary: "Configura helmet, CORS, rate limiting y trust proxy en NestJS, y evita IDOR comprobando a quién pertenece cada recurso.",
    skillId: "nestjs",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "configurar helmet, CORS, rate limiting y `trust proxy`, y prevenir IDOR comprobando la dueña de cada recurso.",
    blocks: [
      {
        type: "p",
        text: "Publicas la API. En la primera semana, un bot prueba 50.000 contraseñas contra tu login, otra web intenta llamar a tu API desde el navegador de tus usuarios y alguien descubre que cambiando `/orders/41` por `/orders/42` ve el pedido de un desconocido. Ninguno de los tres es un ataque sofisticado: son lo primero que prueba cualquiera.",
      },
      { type: "h2", text: "Defensas base en main.ts" },
      {
        type: "code",
        lang: "typescript",
        code: `import helmet from 'helmet';
import type { NestExpressApplication } from '@nestjs/platform-express';

const app = await NestFactory.create<NestExpressApplication>(AppModule);
app.use(helmet());                         // cabeceras de seguridad para el navegador
app.enableCors({
  origin: ['https://app.delivery.com'],    // solo tu frontend; nunca '*' con credenciales
  credentials: true,
});
app.set('trust proxy', 1);                 // detrás de un balanceador: IP real del cliente`,
      },
      {
        type: "term",
        term: "CORS",
        definition: "la regla del navegador que decide si una página de un dominio puede llamar a una API de otro dominio; tu API declara qué dominios acepta.",
      },
      {
        type: "p",
        text: "`helmet` agrega cabeceras que le piden al navegador comportarse con más cuidado. `enableCors` con una lista explícita hace que solo tu frontend pueda llamar a la API desde un navegador. `trust proxy` le dice a Express que confíe en la cabecera del balanceador que trae la IP real del cliente.",
      },
      {
        type: "check",
        question: "Configuras CORS con `origin: ['https://app.delivery.com']`. ¿Qué impide eso?",
        options: [
          "Que cualquier programa, como curl o un bot, llame a tu API desde fuera del navegador.",
          "Que una página de otro dominio llame a tu API desde el navegador de tus usuarios.",
          "Que alguien sin token use la API.",
        ],
        answer: 1,
        explanation: "CORS es una regla que aplican los navegadores. Un bot o curl no la respetan. Por eso CORS no reemplaza a la autenticación ni al rate limiting: protege a tus usuarios dentro del navegador.",
      },
      { type: "h2", text: "Limitar pedidos" },
      {
        type: "term",
        term: "Rate limiting",
        definition: "poner un tope a cuántos pedidos puede hacer un mismo cliente en un tiempo, por ejemplo 5 intentos de login por minuto.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// app.module.ts: 100 pedidos por minuto por IP en toda la API
ThrottlerModule.forRoot([{ ttl: 60_000, limit: 100 }]),
providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],

// auth.controller.ts: mucho más estricto en el login
@Throttle({ default: { limit: 5, ttl: 60_000 } })
@Public()
@Post('auth/login')
login(@Body() dto: LoginDto) { return this.auth.login(dto.email, dto.password); }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si tu app está detrás de un balanceador y no configuras `trust proxy`, el rate limiter ve la misma IP (la del balanceador) en todos los pedidos. O bloqueas a todos tus usuarios a la vez, o no bloqueas a nadie.",
      },
      { type: "h2", text: "IDOR: el error más común" },
      {
        type: "term",
        term: "IDOR",
        definition: "Insecure Direct Object Reference: cuando la API entrega un recurso por su id sin comprobar que pertenece a quien lo pide.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `async findMine(orderId: string, user: AuthUser) {
  const order = await this.prisma.order.findFirst({
    where: { id: orderId, userId: user.id },   // el filtro incluye a la dueña
  });
  if (!order) throw new NotFoundException();   // 404: no confirma que el pedido exista
  return order;
}`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un guardarropa que entrega cualquier abrigo a quien diga un número. El guardia de la entrada (el guard) solo comprobó que tienes entrada al evento; falta que alguien compare tu ficha con el abrigo que pides.",
      },
      {
        type: "try",
        prompt: "Repasa esta lista y piensa cuál ya tienes en tu API: validación estricta con `whitelist`, límite de tamaño del body, errores genéricos, consultas parametrizadas, dependencias al día. ¿Cuál te falta y qué riesgo cubre?",
        answer: "Cada una cubre algo distinto: `whitelist` evita la asignación masiva; el límite del body (Express trae 100 kb por defecto) frena pedidos gigantes; los errores genéricos no revelan detalles internos; las consultas parametrizadas evitan inyección SQL (cuidado con `$queryRawUnsafe` y textos concatenados); y `npm audit` o Dependabot avisan de paquetes con fallas conocidas.",
      },
      {
        type: "check",
        question: "Un cliente pide `GET /orders/42`, que existe pero es de otra persona. ¿Qué respuesta es la más segura?",
        options: [
          "200 con el pedido, porque el usuario tiene sesión.",
          "403 con el mensaje «este pedido es de otra persona».",
          "404, como si no existiera.",
        ],
        answer: 2,
        explanation: "El 404 no confirma que el id existe, así que no ayuda a recorrer ids ajenos. Un 403 explícito también evita el acceso, pero revela información. Lo que nunca debe pasar es el 200.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya es difícil de abusar. Falta que sea rápida con carga real y que puedas saber qué le pasa cuando algo falla: rendimiento y observabilidad.",
      },
    ],
    keyTakeaways: [
      "`helmet`, CORS con lista explícita y `trust proxy` son la configuración base de `main.ts`.",
      "CORS protege a tus usuarios en el navegador; no frena bots ni reemplaza la autenticación.",
      "`ThrottlerGuard` global y un límite más estricto en el login frenan la fuerza bruta.",
      "Evita IDOR filtrando cada recurso por su dueña y respondiendo 404 si no coincide.",
    ],
  },
  {
    slug: "nestjs-rendimiento-y-observabilidad",
    title: "Rendimiento y observabilidad",
    summary: "Decide cuándo usar Fastify o caché en NestJS, emite logs JSON y expone health checks separando liveness de readiness.",
    skillId: "nestjs",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "decidir cuándo usar Fastify o caché, emitir logs JSON y exponer health checks separando liveness de readiness.",
    blocks: [
      {
        type: "p",
        text: "Es noche de partido y los pedidos se triplican. La home de la app tarda cinco segundos, y cuando alguien del equipo entra a revisar, los logs son líneas sueltas de texto imposibles de filtrar. No sabes si el problema es tu código, la base de datos o el proveedor de pagos. Necesitas dos cosas: que la app aguante, y poder ver qué le pasa por dentro.",
      },
      { type: "h2", text: "Primero medir, después optimizar" },
      {
        type: "p",
        text: "Nest agrega muy poco tiempo propio a cada pedido. Casi siempre la lentitud está en la base de datos (consultas N+1, listados sin paginar), en llamadas a otras APIs o en código que bloquea el hilo de Node. Antes de cambiar nada, mide con una herramienta de carga como k6 o `autocannon`.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "una copia guardada de un resultado caro de calcular, para devolverla rápido la próxima vez en lugar de volver a calcularlo.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// app.module.ts
CacheModule.register({ isGlobal: true, ttl: 30_000 }), // de @nestjs/cache-manager; ttl en ms

@Injectable()
export class CatalogService {
  constructor(@Inject(CACHE_MANAGER) private readonly cache: Cache, private readonly prisma: PrismaService) {}

  async featured() {
    const hit = await this.cache.get<Product[]>('featured');
    if (hit) return hit;                              // rápido: sin ir a la base
    const data = await this.prisma.product.findMany({ where: { featured: true }, take: 20 });
    await this.cache.set('featured', data, 60_000);   // vale un minuto
    return data;
  }
}`,
      },
      {
        type: "check",
        question: "¿Cuál de estos datos es mejor candidato para cachear un minuto?",
        options: [
          "El saldo de la billetera de cada usuario, que se consulta en cada pantalla.",
          "La lista de restaurantes destacados de la home, igual para todos.",
          "El estado de un pago que se está procesando.",
        ],
        answer: 1,
        explanation: "La caché funciona bien con datos que piden muchos y cambian poco. Un saldo o un pago en curso deben estar siempre al día: mostrarlos con un minuto de retraso causaría errores reales.",
      },
      {
        type: "compare",
        caption: "Palancas de rendimiento y cuándo usarlas",
        columns: ["Cuándo", "Ojo con"],
        rows: [
          { label: "Paginar y elegir columnas", values: ["Siempre", "Listados sin límite que crecen con los datos"] },
          { label: "Caché", values: ["Datos muy pedidos que cambian poco", "Mostrar datos viejos"] },
          { label: "FastifyAdapter", values: ["Muchos pedidos por segundo", "Middlewares de Express no compatibles"] },
          { label: "Evitar scope REQUEST", values: ["Siempre que se pueda", "Crea instancias en cada pedido"] },
        ],
      },
      {
        type: "p",
        text: "Cambiar Express por Fastify es una línea en `main.ts` (`new FastifyAdapter()` de `@nestjs/platform-fastify`) y suele atender más pedidos con menos CPU. Pero si tu cuello de botella es la base de datos, no vas a notar diferencia. Y el trabajo pesado, como generar PDFs, va a una cola.",
      },
      { type: "h2", text: "Ver qué pasa por dentro" },
      {
        type: "term",
        term: "Observabilidad",
        definition: "la capacidad de entender qué le pasa a tu app en producción a partir de lo que emite: logs, métricas y trazas.",
      },
      {
        type: "p",
        text: "Los logs en JSON se pueden buscar y filtrar en herramientas como Grafana Loki o Datadog. Nest los emite así con `NestFactory.create(AppModule, { logger: new ConsoleLogger({ json: true }) })`. Para más control y un id por pedido, muchos equipos usan `nestjs-pino`. Para seguir un pedido entre varios servicios se usan trazas con OpenTelemetry.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Controller('health')
export class HealthController {
  constructor(private readonly health: HealthCheckService, private readonly db: DbHealthIndicator) {}

  @Public() @Get('live')
  live() { return { status: 'ok' }; }                 // ¿el proceso responde?

  @Public() @Get('ready') @HealthCheck()
  ready() { return this.health.check([() => this.db.isHealthy('database')]); } // ¿puede atender?
}`,
      },
      {
        type: "p",
        text: "Con `@nestjs/terminus`, `/health/ready` responde 503 si la base no contesta. `DbHealthIndicator` es un provider tuyo que hace un `SELECT 1` y usa `HealthIndicatorService` para responder «arriba» o «abajo». El balanceador o Kubernetes consultan estas rutas para decidir a qué instancias mandar tráfico.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Separa **liveness** (¿el proceso está vivo?) de **readiness** (¿puede atender ahora?). Si la liveness revisa la base de datos, una caída de PostgreSQL hace que Kubernetes reinicie todas tus instancias en bucle y empeora el incidente.",
      },
      {
        type: "try",
        prompt: "Mira el log `{\"level\":\"error\",\"context\":\"Payments\",\"message\":\"charge failed\",\"orderId\":\"o-981\",\"ms\":5012}`. ¿Qué podrías averiguar con muchos logs así que no podrías con «Error al cobrar»?",
        answer: "Puedes filtrar todos los errores de `Payments`, ver qué pedidos fallaron, notar que todos tardan unos 5 segundos (probablemente un timeout del proveedor) y contar cuántos hay por minuto para armar una alerta. Con texto suelto, tendrías que leer línea por línea.",
      },
      {
        type: "check",
        question: "La base de datos se cae dos minutos. ¿Qué debería pasar con cada health check?",
        options: [
          "Los dos fallan y Kubernetes reinicia la app, para que vuelva a conectarse a la base.",
          "Liveness sigue ok y readiness falla: la instancia deja de recibir tráfico pero no se reinicia.",
          "Los dos siguen ok, porque el proceso no se cayó y la app sigue respondiendo pedidos.",
        ],
        answer: 1,
        explanation: "Reiniciar no arregla la base. Lo correcto es que la instancia avise que no está lista (readiness 503) y vuelva a recibir tráfico apenas la base vuelva, sin reinicios inútiles.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Llegaste a la última lección: llevar la app a producción, apagarla sin perder pedidos en cada despliegue y repasar los errores que más se repiten en equipos que usan Nest.",
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: la lentitud suele estar en la base o en llamadas externas.",
      "Cachea datos muy pedidos que cambian poco; Fastify ayuda cuando el cuello es HTTP.",
      "Emite logs en JSON para poder buscarlos y filtrarlos.",
      "Separa liveness de readiness; la liveness nunca depende de la base de datos.",
    ],
  },
  {
    slug: "nestjs-despliegue-y-errores-comunes",
    title: "Desplegar, apagar ordenado y errores comunes",
    summary: "Compila y despliega tu app NestJS en un contenedor, apágala sin perder pedidos con los hooks de ciclo de vida y repasa los errores más comunes.",
    skillId: "nestjs",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "compilar y desplegar la app, apagarla sin perder pedidos con los hooks de ciclo de vida y repasar los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que despliegas una versión nueva, la plataforma apaga las instancias viejas. Si la tuya se corta en seco, los pedidos que estaba atendiendo fallan y el trabajo de la cola queda a medias. Con diez despliegues por semana, son cientos de errores que nadie entiende. Desplegar bien es también **saber apagarse**.",
      },
      { type: "h2", text: "Compilar y empaquetar" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM node:24-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev   # compila a dist/ y quita dependencias de desarrollo

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node                                   # no correr como root
CMD ["node", "dist/main.js"]`,
      },
      {
        type: "p",
        text: "`npm run build` ejecuta `nest build`, que compila TypeScript a JavaScript en `dist/`. En producción corres `node dist/main.js`: nunca `start:dev`, que vigila archivos y consume de más. La imagen tiene dos etapas para que la final no lleve el código fuente ni las herramientas de compilación. Las migraciones (`prisma migrate deploy`) se corren como un paso del despliegue.",
      },
      {
        type: "term",
        term: "SIGTERM",
        definition: "la señal que el sistema le manda a un proceso para pedirle que termine de forma ordenada; Docker y Kubernetes la usan al apagar contenedores.",
      },
      { type: "h2", text: "Apagarse sin perder pedidos" },
      {
        type: "p",
        text: "Lo primero es una línea en `main.ts`: `app.enableShutdownHooks()`. Sin ella, Nest no reacciona a SIGTERM y tus hooks de apagado nunca corren. Después, cada provider implementa los hooks que necesita. Este publica eventos pendientes del outbox cada segundo:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Injectable()
export class OutboxRelay implements OnApplicationBootstrap, BeforeApplicationShutdown {
  constructor(private readonly outbox: OutboxService) {}
  private timer?: NodeJS.Timeout;
  private inFlight: Promise<void> = Promise.resolve();

  onApplicationBootstrap() {               // la app ya está completa: empieza el trabajo de fondo
    this.timer = setInterval(() => { this.inFlight = this.outbox.publishPending(); }, 1000);
  }

  async beforeApplicationShutdown() {      // las conexiones siguen abiertas
    clearInterval(this.timer);
    await this.inFlight;                   // termina el lote actual antes de cerrar
  }
}`,
      },
      {
        type: "term",
        term: "Hook de ciclo de vida",
        definition: "un método con nombre especial, como `onModuleInit`, que Nest llama solo en un momento preciso: al arrancar o al apagar.",
      },
      {
        type: "diagram",
        caption: "Al recibir SIGTERM, Nest corre los hooks de apagado en este orden; la base se cierra al final, cuando nadie la necesita.",
        layout: "flow",
        nodes: [
          { label: "SIGTERM", sub: "la plataforma pide apagar" },
          { label: "onModuleDestroy" },
          { label: "beforeApplicationShutdown", sub: "drena el trabajo en curso", highlight: true },
          { label: "Cierra el servidor HTTP", sub: "termina pedidos en curso" },
          { label: "onApplicationShutdown", sub: "últimas limpiezas" },
        ],
      },
      {
        type: "check",
        question: "Tu app usa `onModuleDestroy` para cerrar la conexión a la base, pero en producción esos hooks nunca se ejecutan al desplegar. ¿Qué es lo primero que revisas?",
        options: [
          "Que el puerto sea el correcto.",
          "Que `main.ts` llame a `app.enableShutdownHooks()`.",
          "Que la base de datos tenga un timeout más largo para cerrar la conexión.",
        ],
        answer: 1,
        explanation: "Los hooks de apagado vienen desactivados porque escuchar señales tiene un costo. Sin `enableShutdownHooks()`, el proceso muere con SIGTERM sin pasar por tus hooks.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En Kubernetes, la instancia recibe SIGTERM y sigue recibiendo tráfico unos instantes más. Si cierras al instante, pierdes pedidos. Haz que readiness responda 503 apenas empieza el apagado y configura un `terminationGracePeriodSeconds` suficiente para drenar el trabajo.",
      },
      { type: "h2", text: "Los errores que más se repiten" },
      {
        type: "list",
        items: [
          "«Can't resolve dependencies»: el provider no está registrado, no se exporta, no se importa su módulo o se importó con `import type`.",
          "Validación que no valida: falta el `ValidationPipe` global, o en los tests no se repitió la configuración de `main.ts`.",
          "Números que son texto: params y query sin `ParseIntPipe` o sin `@Type(() => Number)`.",
          "Datos de un pedido guardados en un servicio compartido, o un scope REQUEST que vuelve lenta media app.",
          "Rutas abiertas por olvido, o roles revisados sin comprobar de quién es el recurso.",
        ],
      },
      {
        type: "try",
        prompt: "Arma tu checklist mínima para el primer despliegue de una API Nest. Incluye al menos cinco puntos de lo que viste en la ruta.",
        answer: "Una buena checklist: configuración validada al arrancar; migraciones aplicadas con `migrate deploy`; `ValidationPipe` global con `whitelist` y `forbidNonWhitelisted`; guard global de autenticación y rate limiting en el login; helmet, CORS y `trust proxy`; logs en JSON y health checks de liveness y readiness; `enableShutdownHooks()`; imagen con `node dist/main.js` y usuario no root; tests unitarios y e2e en CI.",
      },
      {
        type: "check",
        question: "Un compañero propone correr la app en producción con `npm run start:dev` «porque se reinicia sola si algo cambia». ¿Qué le respondes?",
        options: [
          "Que está bien: ahorra un paso de compilación y, si algo falla, la app se reinicia sola sin perder pedidos.",
          "Que en producción se compila con `nest build` y se corre `node dist/main.js`; el modo desarrollo vigila archivos.",
          "Que da igual, porque los dos comandos ejecutan el mismo código compilado y consumen la misma memoria.",
        ],
        answer: 1,
        explanation: "El modo desarrollo compila al vuelo y vigila archivos: más memoria, más CPU y un arranque más lento. En producción el código no cambia; se compila una vez y se ejecuta el resultado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes construir, probar, asegurar y desplegar una API con NestJS en un equipo real. Para seguir, practica con los ejercicios de la ruta y profundiza en Docker, Kubernetes o diseño de sistemas.",
      },
    ],
    keyTakeaways: [
      "Compila con `nest build` y ejecuta `node dist/main.js` en una imagen sin root.",
      "Activa `enableShutdownHooks()` para que Nest reaccione a SIGTERM.",
      "Empieza el trabajo de fondo en `onApplicationBootstrap` y drénalo en `beforeApplicationShutdown`.",
      "Repasa los errores comunes: dependencias, validación, tipos, scopes y rutas abiertas.",
    ],
  },
];

export default lessons;
