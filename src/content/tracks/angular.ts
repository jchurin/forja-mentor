import type { Track } from "../types";

const track: Track = {
  slug: "angular",
  title: "Angular moderno: de standalone a producción",
  description:
    "Construye aplicaciones Angular 19/20 con componentes standalone, signals, inyección de dependencias, routing, formularios reactivos, SSR y una base sólida de testing y seguridad.",
  kind: "tecnologia",
  icon: "🅰️",
  skillIds: ["angular"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "angular-modelo-mental-cli-y-componentes-standalone",
      title: "Modelo mental, Angular CLI y componentes standalone",
      summary:
        "Entiende cómo piensa Angular: CLI, bootstrapApplication, componentes standalone y la estructura de un proyecto moderno sin NgModules.",
      skillId: "angular",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Angular es un framework **completo y con opinión**: trae de serie el sistema de componentes, la inyección de dependencias, el router, los formularios, el cliente HTTP, las herramientas de testing y el renderizado en servidor. Esa es su gran diferencia frente a librerías como React o Vue, donde eliges cada pieza. A cambio de aprender sus convenciones, obtienes un proyecto que se parece mucho a cualquier otro proyecto Angular, algo muy valioso en equipos grandes y aplicaciones que viven muchos años.",
        },
        { type: "h2", text: "El Angular de hoy no es el de 2018" },
        {
          type: "p",
          text: "Si viste Angular hace años, recordarás los `NgModule`, Zone.js por todas partes y mucho código ceremonial. Desde Angular 19 los componentes son **standalone por defecto**: cada componente declara lo que usa en su propio arreglo `imports`, sin módulos intermedios. Angular 20 estabilizó las APIs de **signals** (`signal`, `computed`, `effect`, `linkedSignal`, `toSignal`) y la detección de cambios **sin Zone.js** (zoneless), que en las versiones más recientes es el valor por defecto en proyectos nuevos. La guía de estilo actual incluso recomienda nombres de archivo más cortos, como `user-profile.ts` en lugar de `user-profile.component.ts`.",
        },
        { type: "h2", text: "Crear un proyecto con el CLI" },
        {
          type: "p",
          text: "El **Angular CLI** (`ng`) genera, compila, sirve y prueba tu aplicación. Por debajo usa esbuild y Vite para el servidor de desarrollo, así que los tiempos de arranque son muy bajos.",
        },
        {
          type: "code",
          lang: "bash",
          code: `npm install -g @angular/cli
ng new tienda --style=scss --ssr=false
cd tienda
ng serve            # http://localhost:4200 con recarga en caliente
ng generate component productos/lista-productos
ng build            # salida optimizada en dist/tienda`,
          caption: "Comandos básicos del Angular CLI.",
        },
        { type: "h2", text: "Arranque de la aplicación" },
        {
          type: "p",
          text: "Una aplicación moderna arranca con `bootstrapApplication`, que recibe el componente raíz y una configuración con los **providers** globales: router, cliente HTTP, detección de cambios, hidratación, etc. Todo lo que antes vivía en el `AppModule` ahora está en `app.config.ts`.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));

// app/app.config.ts
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withFetch()),
  ],
};`,
        },
        { type: "h2", text: "Anatomía de un componente standalone" },
        {
          type: "p",
          text: "Un componente es una clase TypeScript decorada con `@Component`. El decorador define el **selector** (la etiqueta que lo representa en otras plantillas), la plantilla HTML, los estilos y las dependencias de plantilla que necesita. Los estilos están **encapsulados** por defecto: Angular reescribe los selectores CSS para que solo afecten a ese componente.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Component, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tarjeta-producto',
  imports: [CurrencyPipe, RouterLink],
  template: \`
    <article class="tarjeta">
      <h3>{{ nombre() }}</h3>
      <p>{{ precio() | currency: 'EUR' }}</p>
      <a [routerLink]="['/productos', id()]">Ver detalle</a>
    </article>
  \`,
  styles: \`.tarjeta { padding: 1rem; border-radius: 8px; }\`,
})
export class TarjetaProducto {
  id = signal(42);
  nombre = signal('Teclado mecánico');
  precio = signal(89.9);
}`,
          caption: "Las dependencias de la plantilla se declaran en imports.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si usas un pipe, una directiva o un componente en la plantilla y olvidas añadirlo a `imports`, el compilador te lo dirá en tiempo de compilación. Lee esos errores con calma: son mucho más precisos que en versiones antiguas.",
        },
        { type: "h2", text: "Estructura recomendada" },
        {
          type: "list",
          items: [
            "Organiza por **funcionalidad** (`productos/`, `carrito/`, `auth/`) y no por tipo de archivo (`components/`, `services/`).",
            "Mantén cada componente pequeño: si su plantilla supera las 100 líneas, probablemente esconde dos o tres componentes.",
            "Separa componentes de **presentación** (reciben datos y emiten eventos) de componentes **contenedores** (obtienen datos de servicios).",
            "Activa el modo estricto de TypeScript y de plantillas (`strictTemplates`), que el CLI configura por defecto.",
          ],
        },
        {
          type: "p",
          text: "Con este modelo mental claro, el resto del framework encaja: los componentes describen la interfaz, los servicios encapsulan la lógica y los datos, la inyección de dependencias los conecta y el router decide qué componentes se muestran en cada URL.",
        },
      ],
      keyTakeaways: [
        "Angular es un framework completo: router, formularios, HTTP, DI y testing vienen incluidos.",
        "Desde Angular 19 los componentes son standalone por defecto y declaran sus dependencias en `imports`.",
        "La aplicación arranca con `bootstrapApplication` y una `ApplicationConfig` con providers globales.",
        "Organiza el código por funcionalidad y separa componentes de presentación de contenedores.",
      ],
    },
    {
      slug: "angular-plantillas-bindings-y-control-flow",
      title: "Plantillas, bindings y control flow con @if y @for",
      summary:
        "Domina la sintaxis de plantillas de Angular: interpolación, property y event binding, @if, @for con track, @switch, @let y @defer.",
      skillId: "angular",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La plantilla es HTML enriquecido que Angular **compila a instrucciones de JavaScript** en tiempo de build. No se interpreta en el navegador: el compilador conoce cada binding, verifica tipos con `strictTemplates` y genera código que actualiza solo lo que cambió. Por eso un error de tipo en la plantilla rompe el build, igual que en un archivo `.ts`.",
        },
        { type: "h2", text: "Los cuatro tipos de binding" },
        {
          type: "list",
          items: [
            "**Interpolación** `{{ expr }}`: inserta texto escapado. Nunca interpreta HTML.",
            "**Property binding** `[prop]=\"expr\"`: asigna una propiedad del DOM o un input de un componente, p.ej. `[disabled]=\"cargando()\"`.",
            "**Event binding** `(evento)=\"handler($event)\"`: escucha eventos del DOM o outputs de componentes.",
            "**Two-way binding** `[(valor)]=\"senal\"`: combina ambos; lo usan `ngModel` y los inputs `model()`.",
          ],
        },
        {
          type: "p",
          text: "También existen bindings especiales: `[class.activo]=\"esActivo()\"` para alternar una clase, `[style.width.px]=\"ancho()\"` para estilos con unidad y `[attr.aria-label]=\"etiqueta()\"` para atributos que no tienen propiedad DOM equivalente.",
        },
        { type: "h2", text: "Control flow integrado" },
        {
          type: "p",
          text: "Desde Angular 17 la plantilla tiene bloques de control nativos que sustituyen a `*ngIf`, `*ngFor` y `ngSwitch`. No necesitan importarse, son más legibles y el compilador los optimiza mejor. Las directivas estructurales antiguas están obsoletas en las versiones actuales, así que en código nuevo usa siempre los bloques.",
        },
        {
          type: "code",
          lang: "html",
          code: `@if (usuario(); as u) {
  <p>Hola, {{ u.nombre }}</p>
} @else if (cargando()) {
  <app-spinner />
} @else {
  <button (click)="login()">Iniciar sesión</button>
}

<ul>
  @for (pedido of pedidos(); track pedido.id; let i = $index, ultimo = $last) {
    <li [class.ultimo]="ultimo">{{ i + 1 }}. {{ pedido.descripcion }}</li>
  } @empty {
    <li>No tienes pedidos todavía.</li>
  }
</ul>

@switch (estado()) {
  @case ('pagado') { <span class="ok">Pagado</span> }
  @case ('pendiente') { <span class="aviso">Pendiente</span> }
  @default { <span>Desconocido</span> }
}`,
          caption: "Bloques @if, @for con @empty y @switch.",
        },
        { type: "h2", text: "Por qué track es obligatorio" },
        {
          type: "p",
          text: "En `@for` la expresión `track` es obligatoria. Le dice a Angular cómo identificar cada elemento entre renders para **reutilizar los nodos del DOM** en lugar de destruirlos y recrearlos. Con `track pedido.id`, si la lista se reordena, Angular solo mueve nodos; el foco, el scroll y el estado interno de los componentes hijos se conservan. `track $index` solo es aceptable en listas estáticas que nunca se reordenan.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Usar `track $index` en una lista editable provoca errores sutiles: si borras el primer elemento, el componente hijo que tenía estado local queda asociado al dato equivocado. Usa siempre un identificador estable del dato.",
        },
        { type: "h2", text: "Variables locales con @let" },
        {
          type: "p",
          text: "`@let` declara una variable de solo lectura dentro de la plantilla. Es útil para no repetir expresiones largas o para leer un signal una sola vez:",
        },
        {
          type: "code",
          lang: "html",
          code: `@let total = carrito().items.length;
@let usuario = usuario$ | async;

<header>
  <span>{{ total }} artículos</span>
  @if (usuario) { <span>{{ usuario.email }}</span> }
</header>`,
        },
        { type: "h2", text: "Carga diferida con @defer" },
        {
          type: "p",
          text: "`@defer` divide automáticamente el código de una parte de la plantilla en un chunk separado que se descarga solo cuando se cumple un disparador: `on viewport`, `on idle`, `on interaction`, `on hover`, `on timer(2s)` o una condición `when`. Es la forma más simple de reducir el JavaScript inicial sin tocar el router.",
        },
        {
          type: "code",
          lang: "html",
          code: `@defer (on viewport; prefetch on idle) {
  <app-comentarios [articuloId]="id()" />
} @placeholder (minimum 300ms) {
  <div class="esqueleto">Comentarios…</div>
} @loading {
  <app-spinner />
} @error {
  <p>No se pudieron cargar los comentarios.</p>
}`,
        },
        { type: "h2", text: "Expresiones: mantenlas simples" },
        {
          type: "p",
          text: "Las expresiones de plantilla se evalúan con frecuencia. No llames a métodos costosos desde la plantilla ni ejecutes efectos secundarios en ellas. Si un valor es derivado, conviértelo en un `computed`: se cachea y solo se recalcula cuando cambian sus dependencias. Los pipes puros, como `date` o `currency`, también se cachean mientras su entrada no cambie.",
        },
        { type: "h2", text: "Variables de referencia y navegación segura" },
        {
          type: "p",
          text: "Una **variable de referencia** `#nombre` da acceso a un elemento o componente dentro de la misma plantilla, sin pasar por la clase. Es práctica para casos simples, como leer el valor de un campo al pulsar un botón. Para datos que pueden no existir todavía, el operador `?.` evita errores (`usuario()?.direccion?.ciudad`) y `??` permite un valor por defecto. Con `strictTemplates`, el compilador te avisará cuando accedas a una propiedad que podría ser `null`.",
        },
        {
          type: "code",
          lang: "html",
          code: `<input #nota placeholder="Escribe una nota" />
<button (click)="agregar(nota.value); nota.value = ''">Agregar</button>
<p>Ciudad: {{ usuario()?.direccion?.ciudad ?? 'sin dirección' }}</p>`,
        },
      ],
      keyTakeaways: [
        "Las plantillas se compilan y se verifican con tipos: los errores aparecen en build.",
        "Usa `@if`, `@for` y `@switch` en lugar de las directivas estructurales antiguas.",
        "`track` en `@for` debe usar un identificador estable para reutilizar nodos del DOM.",
        "`@defer` divide el código de partes pesadas de la plantilla y las carga bajo demanda.",
        "Mueve la lógica derivada a `computed` o pipes puros, no a métodos llamados desde la plantilla.",
      ],
    },
    {
      slug: "angular-signals-computed-effect-y-linkedsignal",
      title: "Signals: signal, computed, effect y linkedSignal",
      summary:
        "Aprende el modelo reactivo de Angular basado en signals: estado, valores derivados, efectos, linkedSignal y resource, y cuándo usar cada uno.",
      skillId: "angular",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Un **signal** es un contenedor de un valor que avisa a quien lo lee cuando cambia. Es la base de la reactividad moderna de Angular: las plantillas leen signals, Angular registra esa dependencia y, cuando el signal cambia, sabe exactamente qué vista debe actualizar. No hay que adivinar ni recorrer todo el árbol de componentes.",
        },
        { type: "h2", text: "Signals escribibles" },
        {
          type: "code",
          lang: "typescript",
          code: `import { signal } from '@angular/core';

const contador = signal(0);
console.log(contador());       // 0 — se lee llamándolo como función

contador.set(5);               // reemplaza el valor
contador.update((n) => n + 1); // calcula a partir del anterior → 6

const soloLectura = contador.asReadonly(); // expón esto fuera del servicio`,
        },
        {
          type: "p",
          text: "Por defecto un signal compara con `Object.is`: si haces `set` con el mismo valor, no notifica. Esto tiene una consecuencia importante con objetos y arrays: **muta y no pasa nada**. Si haces `items().push(x)`, la referencia es la misma y nadie se entera. Trabaja siempre de forma inmutable: `items.update((xs) => [...xs, x])`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Mutar el objeto dentro de un signal es el error número uno al empezar. La vista no se actualiza y parece un bug del framework. Crea siempre una nueva referencia con `update`.",
        },
        { type: "h2", text: "computed: valores derivados con caché" },
        {
          type: "p",
          text: "`computed` crea un signal de solo lectura cuyo valor se calcula a partir de otros. Es **perezoso** (no calcula hasta que alguien lo lee) y **memoizado** (no recalcula si sus dependencias no cambiaron). Las dependencias se rastrean dinámicamente: solo cuentan los signals que realmente se leyeron en la última ejecución.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Injectable, computed, signal } from '@angular/core';

interface Item { id: number; precio: number; cantidad: number }

@Injectable({ providedIn: 'root' })
export class CarritoStore {
  private readonly _items = signal<Item[]>([]);
  readonly items = this._items.asReadonly();

  readonly subtotal = computed(() =>
    this._items().reduce((acc, i) => acc + i.precio * i.cantidad, 0),
  );
  readonly envio = computed(() => (this.subtotal() >= 50 ? 0 : 4.99));
  readonly total = computed(() => this.subtotal() + this.envio());

  agregar(item: Item) {
    this._items.update((xs) => [...xs, item]);
  }
}`,
          caption: "Un store de carrito con signals: estado privado, derivados públicos.",
        },
        { type: "h2", text: "effect: para efectos secundarios, no para estado" },
        {
          type: "p",
          text: "`effect` ejecuta una función cada vez que cambian los signals que lee. Está pensado para sincronizar con el **mundo exterior**: guardar en `localStorage`, registrar analítica, integrar una librería no Angular. Debe crearse en un contexto de inyección (constructor o inicializador de campo) y se destruye automáticamente con su componente o servicio.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `constructor() {
  effect((onCleanup) => {
    const tema = this.tema();
    document.documentElement.dataset['tema'] = tema;
    const id = setTimeout(() => this.analitica.registrar('tema', tema), 500);
    onCleanup(() => clearTimeout(id));
  });
}`,
        },
        {
          type: "p",
          text: "Un antipatrón muy común es usar `effect` para copiar un signal en otro. Si el valor B depende de A, B debe ser un `computed`. Si B depende de A pero también puede editarse localmente, usa `linkedSignal`.",
        },
        { type: "h2", text: "linkedSignal y resource" },
        {
          type: "p",
          text: "`linkedSignal` es un signal escribible que **se reinicia** cuando cambia su fuente. El caso típico: una lista de opciones y la opción seleccionada, que debe volver a la primera cuando cambia la lista. `resource` (y su variante `httpResource`) modela datos asíncronos como signals: expone `value()`, `isLoading()`, `error()` y vuelve a cargar cuando cambian sus parámetros.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `readonly envios = signal(['estándar', 'exprés', 'recogida']);
readonly envioElegido = linkedSignal(() => this.envios()[0]);

readonly productoId = input.required<number>();
readonly producto = httpResource<Producto>(() => \`/api/productos/\${this.productoId()}\`);`,
        },
        { type: "h2", text: "Reglas prácticas" },
        {
          type: "list",
          items: [
            "Estado fuente: `signal`. Derivado: `computed`. Derivado pero editable: `linkedSignal`.",
            "Datos asíncronos dependientes de parámetros: `resource` o `httpResource`.",
            "Efectos hacia fuera de Angular: `effect`, siempre con limpieza si creas temporizadores o suscripciones.",
            "Expón signals de solo lectura y métodos con intención (`agregar`, `vaciar`) en lugar de `set` público.",
          ],
        },
        { type: "h2", text: "untracked e igualdad personalizada" },
        {
          type: "p",
          text: "A veces quieres leer un signal dentro de un `computed` o un `effect` **sin** convertirlo en dependencia; por ejemplo, registrar en analítica el usuario actual cada vez que cambia la página, sin que un cambio de usuario dispare el efecto. Para eso existe `untracked(() => usuario())`. También puedes pasar una función `equal` al crear un signal o un computed cuando `Object.is` no basta, por ejemplo para considerar iguales dos objetos con el mismo `id` y evitar renders innecesarios.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const filtro = signal({ texto: '', pagina: 1 }, {
  equal: (a, b) => a.texto === b.texto && a.pagina === b.pagina,
});

effect(() => {
  const ruta = this.rutaActual();
  this.analitica.vista(ruta, untracked(() => this.usuario()?.id));
});`,
        },
      ],
      keyTakeaways: [
        "Un signal se lee llamándolo y se escribe con `set` o `update`; compara con `Object.is`.",
        "Trabaja de forma inmutable: mutar un objeto dentro de un signal no notifica a nadie.",
        "`computed` es perezoso y memoizado, con dependencias dinámicas.",
        "`effect` es para efectos secundarios externos, no para sincronizar estado entre signals.",
        "`linkedSignal` y `resource` cubren estado editable dependiente y datos asíncronos.",
      ],
    },
    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "angular-inputs-outputs-model-y-comunicacion",
      title: "Inputs, outputs, model y comunicación entre componentes",
      summary:
        "Comunica componentes con input(), input.required(), output() y model(), transforma inputs y consulta hijos con viewChild y contentChild.",
      skillId: "angular",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los componentes se comunican como funciones: reciben datos (**inputs**) y notifican eventos (**outputs**). Este flujo unidireccional, de padre a hijo los datos y de hijo a padre los eventos, mantiene cada componente predecible y fácil de probar. Angular moderno expresa ambos con funciones basadas en signals en lugar de decoradores.",
        },
        { type: "h2", text: "Inputs como signals" },
        {
          type: "code",
          lang: "typescript",
          code: `import { Component, booleanAttribute, computed, input, numberAttribute } from '@angular/core';

@Component({
  selector: 'app-avatar',
  template: \`
    <img [src]="url()" [alt]="nombre()" [width]="tamano()" [class.redondo]="redondo()" />
    <span>{{ iniciales() }}</span>
  \`,
})
export class Avatar {
  nombre = input.required<string>();
  url = input<string>('/img/avatar-default.png');
  tamano = input(48, { transform: numberAttribute });
  redondo = input(false, { transform: booleanAttribute });

  iniciales = computed(() =>
    this.nombre().split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase(),
  );
}`,
          caption: "input.required, valores por defecto y transformaciones.",
        },
        {
          type: "p",
          text: "Un input es un **signal de solo lectura**: puedes usarlo en `computed` y `effect` sin `ngOnChanges`. `input.required` obliga al padre a pasarlo y el compilador lo verifica. Las transformaciones `booleanAttribute` y `numberAttribute` permiten escribir `<app-avatar redondo tamano=\"64\" />` como en HTML nativo.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Con `withComponentInputBinding()` en el router, los parámetros de ruta y de query se asignan automáticamente a inputs con el mismo nombre. Un componente de detalle puede declarar `id = input.required<string>()` y olvidarse de `ActivatedRoute`.",
        },
        { type: "h2", text: "Outputs" },
        {
          type: "p",
          text: "`output()` crea un emisor de eventos tipado. El padre se suscribe con event binding. No es un signal ni un Observable: es un canal de eventos, y Angular limpia la suscripción cuando el componente se destruye.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Component({
  selector: 'app-fila-tarea',
  template: \`
    <label>
      <input type="checkbox" [checked]="tarea().hecha" (change)="alternar.emit(tarea().id)" />
      {{ tarea().titulo }}
    </label>
    <button (click)="eliminar.emit(tarea().id)" aria-label="Eliminar">✕</button>
  \`,
})
export class FilaTarea {
  tarea = input.required<Tarea>();
  alternar = output<number>();
  eliminar = output<number>();
}

// En el padre:
// <app-fila-tarea [tarea]="t" (alternar)="store.alternar($event)" (eliminar)="store.eliminar($event)" />`,
        },
        { type: "h2", text: "model(): binding bidireccional" },
        {
          type: "p",
          text: "`model()` crea un input escribible que también emite un evento `nombreChange`. Es la forma idiomática de construir controles propios compatibles con `[(valor)]`, como un selector de cantidad o un interruptor.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Component({
  selector: 'app-cantidad',
  template: \`
    <button (click)="cambiar(-1)" [disabled]="valor() <= min()">−</button>
    <output>{{ valor() }}</output>
    <button (click)="cambiar(1)">+</button>
  \`,
})
export class Cantidad {
  valor = model(1);
  min = input(1);
  cambiar(delta: number) {
    this.valor.update((v) => Math.max(this.min(), v + delta));
  }
}

// Uso: <app-cantidad [(valor)]="cantidad" />  (cantidad es un signal del padre)`,
        },
        { type: "h2", text: "Consultar hijos: viewChild y contentChild" },
        {
          type: "p",
          text: "A veces necesitas una referencia a un elemento o componente hijo, por ejemplo para enfocar un campo. `viewChild()` busca en la plantilla propia y `contentChild()` en el contenido proyectado con `ng-content`. Ambos devuelven signals, así que puedes reaccionar cuando el elemento aparece o desaparece por un `@if`.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `buscador = viewChild.required<ElementRef<HTMLInputElement>>('buscador');

constructor() {
  afterNextRender(() => this.buscador().nativeElement.focus());
}`,
        },
        { type: "h2", text: "Proyección de contenido con ng-content" },
        {
          type: "p",
          text: "Inputs y outputs transportan datos, pero a menudo lo que quieres pasar es **marcado**: el cuerpo de un diálogo, las acciones de una tarjeta. `ng-content` proyecta en el hijo el contenido que el padre escribe entre sus etiquetas, y el atributo `select` permite tener varias ranuras. Así construyes componentes de layout flexibles sin inventar decenas de inputs de configuración.",
        },
        {
          type: "code",
          lang: "html",
          code: `<!-- dialogo.html -->
<section role="dialog" aria-modal="true">
  <header><ng-content select="[titulo]" /></header>
  <div class="cuerpo"><ng-content /></div>
  <footer><ng-content select="[acciones]" /></footer>
</section>

<!-- uso -->
<app-dialogo>
  <h2 titulo>¿Eliminar pedido?</h2>
  <p>Esta acción no se puede deshacer.</p>
  <div acciones><button (click)="confirmar()">Eliminar</button></div>
</app-dialogo>`,
        },
        { type: "h2", text: "Cuándo no usar inputs y outputs" },
        {
          type: "list",
          items: [
            "Si un dato atraviesa cuatro o cinco niveles solo para llegar abajo, usa un **servicio** compartido inyectado donde se necesite.",
            "Si dos componentes hermanos comparten estado, súbelo al padre común o a un store con signals.",
            "No emitas outputs para informar de cada cambio interno: emite eventos con significado de negocio (`guardado`, `cancelado`).",
            "Evita mutar objetos recibidos por input: el padre es su dueño. Emite un evento y deja que el padre actualice.",
            "Mantén pequeña la API pública de cada componente: cada input nuevo es un contrato que tendrás que mantener y probar.",
          ],
        },
      ],
      keyTakeaways: [
        "`input()` y `input.required()` son signals de solo lectura verificados por el compilador.",
        "`output()` emite eventos tipados que el padre escucha con event binding.",
        "`model()` habilita `[(valor)]` en componentes propios.",
        "`viewChild` y `contentChild` devuelven signals y reaccionan a cambios de la plantilla.",
        "Para estado compartido entre muchos niveles, usa servicios en lugar de encadenar inputs.",
      ],
    },
    {
      slug: "angular-inyeccion-de-dependencias-servicios-y-providers",
      title: "Inyección de dependencias, servicios y providers",
      summary:
        "Entiende el sistema de inyección jerárquica de Angular: inject(), providedIn root, InjectionToken, useFactory y providers por componente.",
      skillId: "angular",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La **inyección de dependencias** (DI) es el pegamento de Angular. En lugar de que una clase cree sus colaboradores con `new`, los pide al framework y Angular decide qué instancia entregar. Esto permite cambiar implementaciones sin tocar a quien las usa, compartir estado entre componentes y sustituir dependencias reales por dobles en los tests.",
        },
        { type: "h2", text: "Servicios e inject()" },
        {
          type: "code",
          lang: "typescript",
          code: `import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private readonly http = inject(HttpClient);

  listar(categoria: string) {
    return this.http.get<Producto[]>('/api/productos', { params: { categoria } });
  }
}

@Component({ selector: 'app-catalogo', template: '...' })
export class Catalogo {
  private readonly productos = inject(ProductosService);
}`,
          caption: "inject() es la forma moderna; el constructor también funciona.",
        },
        {
          type: "p",
          text: "`providedIn: 'root'` registra el servicio en el inyector raíz como **singleton** y lo hace *tree-shakable*: si nadie lo inyecta, no entra en el bundle. `inject()` solo puede llamarse en un **contexto de inyección**: inicializadores de campo, constructor, funciones factory, guards e interceptores funcionales. Llamarlo dentro de un `setTimeout` o un método cualquiera lanza `NG0203`.",
        },
        { type: "h2", text: "La jerarquía de inyectores" },
        {
          type: "p",
          text: "Angular tiene dos árboles de inyectores. El de **entorno** (environment) contiene el inyector raíz y los inyectores de rutas con `providers`. El de **elementos** sigue el árbol de componentes: cada componente puede tener sus propios providers. Al resolver una dependencia, Angular busca desde el componente hacia arriba; si no la encuentra en los elementos, pasa al árbol de entorno.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Component({
  selector: 'app-editor-pedido',
  providers: [BorradorPedidoStore], // una instancia por cada editor abierto
  template: '<app-lineas /><app-resumen />',
})
export class EditorPedido {}

// app-lineas y app-resumen inyectan BorradorPedidoStore y comparten
// la misma instancia, distinta de la de otro EditorPedido en la página.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los providers a nivel de componente son ideales para estado con el ciclo de vida de una pantalla: un formulario de varios pasos, un editor o un asistente. Cuando el componente se destruye, su servicio también, y no quedan datos viejos en memoria.",
        },
        { type: "h2", text: "InjectionToken y tipos de provider" },
        {
          type: "p",
          text: "Para inyectar algo que no es una clase (configuración, una función, una URL), crea un `InjectionToken`. Los providers pueden declararse de varias formas:",
        },
        {
          type: "code",
          lang: "typescript",
          code: `export interface AppConfig { apiUrl: string; reintentos: number }
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: APP_CONFIG, useValue: { apiUrl: '/api', reintentos: 2 } },
    { provide: Logger, useClass: environment.production ? RemoteLogger : ConsoleLogger },
    { provide: Almacen, useFactory: () => (typeof localStorage !== 'undefined' ? new AlmacenLocal() : new AlmacenMemoria()) },
    { provide: LoggerLegado, useExisting: Logger },
    provideAppInitializer(() => inject(ConfigRemota).cargar()),
  ],
};`,
        },
        {
          type: "list",
          items: [
            "`useValue`: un valor fijo, típico para configuración.",
            "`useClass`: sustituye una clase por otra con la misma interfaz.",
            "`useFactory`: calcula la instancia; dentro puedes llamar a `inject()`.",
            "`useExisting`: un alias que apunta a otro provider ya registrado.",
            "`multi: true`: acumula varios valores bajo el mismo token, como hacen los interceptores clásicos.",
          ],
        },
        { type: "h2", text: "Modificadores de resolución" },
        {
          type: "p",
          text: "`inject(Token, { optional: true })` devuelve `null` si no hay provider en lugar de lanzar un error. `{ self: true }` busca solo en el inyector actual, `{ skipSelf: true }` empieza por el padre y `{ host: true }` se detiene en el componente anfitrión. Úsalos con moderación: suelen indicar diseños de componentes muy acoplados.",
        },
        { type: "h2", text: "Errores frecuentes" },
        {
          type: "list",
          items: [
            "Registrar un servicio con `providedIn: 'root'` **y además** en `providers` de un componente: obtienes dos instancias y el estado no se comparte.",
            "Guardar estado por usuario en variables globales de módulo durante SSR: cada petición crea su propio inyector raíz, pero las variables de módulo se comparten entre todos los usuarios del servidor.",
            "Dependencias circulares entre servicios: extrae la parte común a un tercer servicio.",
          ],
        },
        {
          type: "p",
          text: "La recompensa de este diseño llega en los tests: basta con registrar `{ provide: ProductosService, useValue: dobleDePrueba }` en `TestBed` para que todo el árbol reciba la versión falsa, sin tocar una sola línea del código de producción.",
        },
      ],
      keyTakeaways: [
        "`inject()` pide dependencias y solo funciona en un contexto de inyección.",
        "`providedIn: 'root'` crea un singleton tree-shakable.",
        "Los providers de componente dan una instancia por componente y sus descendientes.",
        "`InjectionToken` con `useValue`, `useClass`, `useFactory` o `useExisting` cubre casi cualquier necesidad.",
      ],
    },
    {
      slug: "angular-routing-guards-resolvers-y-lazy-loading",
      title: "Routing, guards funcionales y lazy loading",
      summary:
        "Configura el router de Angular con rutas anidadas, loadComponent y loadChildren, guards funcionales, resolvers y binding de parámetros a inputs.",
      skillId: "angular",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El router traduce URLs en árboles de componentes. Cada ruta asocia un `path` con un componente, y `<router-outlet />` marca el lugar donde se renderiza. Una aplicación grande suele tener decenas de rutas; organizarlas bien determina el rendimiento de carga y la seguridad de navegación.",
        },
        { type: "h2", text: "Definir rutas" },
        {
          type: "code",
          lang: "typescript",
          code: `// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio' },
  {
    path: 'productos',
    loadComponent: () => import('./productos/lista-productos').then((m) => m.ListaProductos),
  },
  {
    path: 'productos/:id',
    loadComponent: () => import('./productos/detalle-producto').then((m) => m.DetalleProducto),
    resolve: { producto: productoResolver },
  },
  {
    path: 'admin',
    canMatch: [rolGuard('admin')],
    loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  { path: '**', loadComponent: () => import('./no-encontrado').then((m) => m.NoEncontrado) },
];

// app.config.ts
provideRouter(routes, withComponentInputBinding(), withViewTransitions());`,
          caption: "Rutas con carga diferida, resolver y guard.",
        },
        {
          type: "p",
          text: "`loadComponent` y `loadChildren` generan chunks separados que solo se descargan al navegar. La ruta comodín `**` debe ir al final: el router evalúa las rutas **en orden** y se queda con la primera que coincide. `title` actualiza el título del documento, importante para accesibilidad y SEO.",
        },
        { type: "h2", text: "Guards funcionales" },
        {
          type: "p",
          text: "Un guard decide si se puede navegar. Hoy se escriben como funciones que pueden usar `inject()`. Pueden devolver `true`, `false`, un `UrlTree` o un `RedirectCommand` para redirigir, de forma síncrona, como Promise o como Observable.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { CanActivateFn, CanMatchFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.sesion()) return true;
  return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

export const rolGuard = (rol: string): CanMatchFn => () => {
  const auth = inject(AuthService);
  return auth.roles().includes(rol) || inject(Router).parseUrl('/403');
};`,
        },
        {
          type: "list",
          items: [
            "`canActivate`: se evalúa antes de activar la ruta; el código ya puede estar descargado.",
            "`canMatch`: decide si la ruta siquiera coincide; si falla, no se descarga el chunk lazy y el router prueba la siguiente ruta.",
            "`canActivateChild`: protege todas las rutas hijas.",
            "`canDeactivate`: pregunta antes de salir, útil con formularios con cambios sin guardar.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los guards mejoran la experiencia, pero **no son seguridad**. Todo el código del cliente puede leerse y modificarse. La autorización real vive en el backend, que debe rechazar cada petición sin permisos.",
        },
        { type: "h2", text: "Resolvers y parámetros" },
        {
          type: "p",
          text: "Un resolver carga datos antes de activar la ruta. Con `withComponentInputBinding()`, tanto los parámetros (`:id`) como los datos resueltos llegan como inputs del componente:",
        },
        {
          type: "code",
          lang: "typescript",
          code: `export const productoResolver: ResolveFn<Producto> = (route) =>
  inject(ProductosService).obtener(route.paramMap.get('id')!);

@Component({ selector: 'app-detalle-producto', template: '<h1>{{ producto().nombre }}</h1>' })
export class DetalleProducto {
  id = input.required<string>();
  producto = input.required<Producto>();
}`,
        },
        {
          type: "p",
          text: "Los resolvers bloquean la navegación hasta que terminan, así que úsalos para datos rápidos e imprescindibles. Para datos lentos es mejor navegar de inmediato y mostrar un estado de carga con `httpResource` o `@defer`.",
        },
        { type: "h2", text: "Navegación programática" },
        {
          type: "code",
          lang: "typescript",
          code: `private readonly router = inject(Router);

guardar() {
  this.servicio.guardar(this.form.getRawValue()).subscribe((p) => {
    this.router.navigate(['/productos', p.id], { queryParams: { creado: 1 } });
  });
}`,
        },
        { type: "h2", text: "Rutas anidadas y layouts" },
        {
          type: "p",
          text: "Las rutas `children` permiten compartir un layout: el componente padre contiene su propio `<router-outlet />` y los hijos se renderizan dentro. Es la forma natural de construir un panel de administración con menú lateral fijo. Ten en cuenta que, al navegar entre hijos con el mismo componente (por ejemplo, de `/productos/1` a `/productos/2`), Angular **reutiliza** la instancia: si lees el parámetro una sola vez en el constructor, la vista quedará desactualizada. Con inputs basados en signals ese problema desaparece, porque el input cambia y todo lo derivado se recalcula.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: LayoutAdmin, // contiene menú + <router-outlet />
    canActivateChild: [authGuard],
    children: [
      { path: 'usuarios', loadComponent: () => import('./usuarios').then((m) => m.Usuarios) },
      { path: 'informes', loadComponent: () => import('./informes').then((m) => m.Informes) },
      { path: '', pathMatch: 'full', redirectTo: 'usuarios' },
    ],
  },
];`,
        },
        { type: "h2", text: "Estrategias de precarga" },
        {
          type: "p",
          text: "`withPreloading(PreloadAllModules)` descarga en segundo plano todas las rutas lazy después de la carga inicial. En aplicaciones muy grandes conviene una estrategia propia que precargue solo las rutas marcadas en `data`, o confiar en `@defer` con `prefetch` para piezas concretas.",
        },
      ],
      keyTakeaways: [
        "Las rutas se evalúan en orden: el comodín `**` va siempre al final.",
        "`loadComponent` y `loadChildren` dividen el código por ruta.",
        "Los guards funcionales usan `inject()` y pueden redirigir devolviendo un `UrlTree`.",
        "`canMatch` evita descargar el chunk de rutas no permitidas; la seguridad real sigue en el backend.",
        "`withComponentInputBinding()` entrega parámetros y datos resueltos como inputs.",
      ],
    },
    {
      slug: "angular-formularios-reactivos-y-validadores",
      title: "Formularios reactivos tipados y validadores",
      summary:
        "Construye formularios reactivos tipados con FormBuilder, validadores síncronos, asíncronos y de grupo, FormArray y buenas prácticas de UX.",
      skillId: "angular",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Angular ofrece dos enfoques: formularios de **plantilla** (`ngModel`) y formularios **reactivos**. Los reactivos definen el modelo del formulario en TypeScript, lo que los hace tipados, testeables sin DOM y adecuados para lógica compleja. Son el estándar en aplicaciones profesionales; las versiones recientes además introducen formularios basados en signals de forma experimental, pero los reactivos siguen siendo la opción estable.",
        },
        { type: "h2", text: "FormControl, FormGroup y FormArray" },
        {
          type: "code",
          lang: "typescript",
          code: `import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule],
  templateUrl: './registro.html',
})
export class Registro {
  private readonly fb = inject(FormBuilder).nonNullable;

  form = this.fb.group(
    {
      nombre: ['', [Validators.required, Validators.maxLength(60)]],
      email: ['', [Validators.required, Validators.email], [emailDisponible()]],
      clave: ['', [Validators.required, Validators.minLength(12)]],
      confirmar: ['', Validators.required],
      telefonos: this.fb.array([this.fb.control('')]),
    },
    { validators: [coincidenClaves] },
  );

  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const datos = this.form.getRawValue(); // tipado: { nombre: string; email: string; ... }
  }
}`,
          caption: "Un formulario de registro con FormBuilder no nulo.",
        },
        {
          type: "p",
          text: "`fb.nonNullable` hace que `reset()` devuelva cada control a su valor inicial en lugar de `null`, y que los tipos no incluyan `null`. `getRawValue()` incluye también los controles deshabilitados, a diferencia de `value`.",
        },
        { type: "h2", text: "Cómo funciona un validador" },
        {
          type: "p",
          text: "Un validador es una función pura `(control) => ValidationErrors | null`. Devuelve `null` si el valor es válido o un objeto con claves de error y detalles. Angular ejecuta todos los validadores del control y **combina** sus errores en `control.errors`. Por convención, los validadores como `minLength` o `email` ignoran valores vacíos: decir que el campo es obligatorio es trabajo de `required`.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function sinEspacios(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = control.value as string;
    return v && /\\s/.test(v) ? { sinEspacios: true } : null;
  };
}

export const coincidenClaves: ValidatorFn = (grupo) => {
  const clave = grupo.get('clave')?.value;
  const confirmar = grupo.get('confirmar')?.value;
  return clave && confirmar && clave !== confirmar ? { clavesDistintas: true } : null;
};`,
        },
        { type: "h2", text: "Validadores asíncronos" },
        {
          type: "p",
          text: "Un validador asíncrono devuelve un Observable o Promise. Angular solo lo ejecuta si los validadores síncronos pasan, y mientras corre el control queda en estado `PENDING`. Para no consultar al servidor en cada tecla, combina `updateOn: 'blur'` o un `debounce` dentro del validador.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `export function emailDisponible(): AsyncValidatorFn {
  const api = inject(UsuariosApi);
  return (control) =>
    timer(400).pipe(
      switchMap(() => api.existeEmail(control.value)),
      map((existe) => (existe ? { emailEnUso: true } : null)),
      catchError(() => of(null)),
    );
}`,
        },
        { type: "h2", text: "Listas dinámicas con FormArray" },
        {
          type: "p",
          text: "Cuando el número de campos depende del usuario (teléfonos, líneas de un pedido, invitados), usa `FormArray`. Cada elemento es un control o un grupo completo, con sus propios validadores, y el arreglo puede tener validadores propios, como exigir al menos un elemento. Expón un getter tipado para acceder a él desde la plantilla y recórrelo con `@for` usando `track` sobre el propio control, que es un objeto estable.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `get telefonos() {
  return this.form.controls.telefonos;
}

agregarTelefono() {
  this.telefonos.push(this.fb.control('', Validators.pattern(/^\\+?[0-9 ]{7,15}$/)));
}

quitarTelefono(i: number) {
  this.telefonos.removeAt(i);
}`,
        },
        { type: "h2", text: "La plantilla" },
        {
          type: "code",
          lang: "html",
          code: `<form [formGroup]="form" (ngSubmit)="enviar()">
  <label for="email">Email</label>
  <input id="email" formControlName="email" type="email" autocomplete="email" />
  @if (form.controls.email.touched && form.controls.email.errors; as e) {
    @if (e['required']) { <p class="error">El email es obligatorio.</p> }
    @if (e['email']) { <p class="error">Formato de email no válido.</p> }
    @if (e['emailEnUso']) { <p class="error">Ese email ya está registrado.</p> }
  }
  @if (form.hasError('clavesDistintas')) { <p class="error">Las claves no coinciden.</p> }
  <button type="submit" [disabled]="form.pending">Crear cuenta</button>
</form>`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Muestra errores solo cuando el control está `touched` o tras intentar enviar. Mostrar errores mientras el usuario aún escribe por primera vez genera frustración y no aporta información.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Escribe validadores como funciones puras: se prueban con un simple `new FormControl(valor)`.",
            "Usa `valueChanges` con `takeUntilDestroyed()` o `toSignal` para reaccionar a cambios.",
            "Valida siempre de nuevo en el servidor: la validación del cliente es UX, no seguridad.",
            "Asocia cada mensaje de error al campo con `aria-describedby` para lectores de pantalla.",
          ],
        },
      ],
      keyTakeaways: [
        "Los formularios reactivos definen el modelo en TypeScript y son tipados.",
        "Un validador es una función `(control) => ValidationErrors | null`; los errores se combinan.",
        "Los validadores de grupo resuelven reglas entre campos, como confirmar la clave.",
        "Los asíncronos solo corren si los síncronos pasan y dejan el control en `PENDING`.",
        "La validación del cliente mejora la UX; el servidor siempre debe validar de nuevo.",
      ],
    },
    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "angular-httpclient-interceptores-y-rxjs",
      title: "HttpClient, interceptores y RxJS esencial",
      summary:
        "Consume APIs con HttpClient, encadena interceptores funcionales y domina los operadores RxJS clave: switchMap, debounceTime, catchError y toSignal.",
      skillId: "angular",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "`HttpClient` devuelve **Observables fríos**: la petición no sale hasta que alguien se suscribe, y cada suscripción dispara una petición nueva. Esa semántica, que confunde al principio, es lo que permite cancelar, reintentar y componer peticiones con operadores de RxJS.",
        },
        { type: "h2", text: "Configuración e interceptores" },
        {
          type: "code",
          lang: "typescript",
          code: `// app.config.ts
provideHttpClient(withFetch(), withInterceptors([authInterceptor, errorInterceptor]));

// auth.interceptor.ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  if (!token || !req.url.startsWith('/api')) return next(req);
  return next(req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } }));
};

// error.interceptor.ts
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  return next(req).pipe(
    retry({ count: req.method === 'GET' ? 2 : 0, delay: 500 }),
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) router.navigate(['/login']);
      return throwError(() => err);
    }),
  );
};`,
          caption: "Interceptores funcionales: cada uno recibe la petición y el siguiente manejador.",
        },
        {
          type: "p",
          text: "Los interceptores forman una **cadena**: el primero del arreglo envuelve a todos los demás, y el último llama al backend real. En el camino de ida la petición pasa del primero al último; la respuesta vuelve en orden inverso. Las peticiones son **inmutables**: para modificarlas usas `req.clone(...)`. Un interceptor puede también cortar la cadena devolviendo una respuesta sin llamar a `next`, como hace una caché.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Adjunta el token solo a tus propios dominios. Un interceptor que añade `Authorization` a cualquier URL filtra credenciales a terceros en cuanto llamas a una API externa.",
        },
        { type: "h2", text: "Tipar respuestas y errores" },
        {
          type: "p",
          text: "El genérico de `http.get<Producto[]>()` es solo una **promesa del programador**: nadie valida en tiempo de ejecución que el servidor devuelva esa forma. En integraciones con APIs externas o poco estables, valida la respuesta con un esquema (Zod, Valibot) en el servicio y transforma los DTO del backend a modelos del dominio. Los errores llegan como `HttpErrorResponse`: `status` 0 indica un fallo de red o CORS, mientras que 4xx y 5xx traen el cuerpo del servidor en `error`. Para pasar metadatos a los interceptores sin contaminar las cabeceras, usa `HttpContext` con un `HttpContextToken`, por ejemplo para marcar peticiones que no deben mostrar el spinner global.",
        },
        { type: "h2", text: "RxJS en cinco ideas" },
        {
          type: "list",
          items: [
            "Un **Observable** es una secuencia de valores en el tiempo; nada ocurre hasta `subscribe`.",
            "Los **operadores** (`map`, `filter`, `debounceTime`) transforman la secuencia y se componen con `pipe`.",
            "Los operadores de **aplanamiento** deciden qué hacer cuando llega un valor nuevo mientras hay una petición en curso.",
            "Los **Subjects** (`Subject`, `BehaviorSubject`) son Observables en los que puedes emitir manualmente.",
            "Toda suscripción que no termina sola debe cancelarse: `takeUntilDestroyed`, `async` o `toSignal` lo hacen por ti.",
          ],
        },
        { type: "h2", text: "Elegir el operador de aplanamiento" },
        {
          type: "list",
          items: [
            "`switchMap`: cancela la petición anterior. Ideal para búsquedas y autocompletado.",
            "`concatMap`: encola y ejecuta en orden. Ideal para guardados que no deben solaparse.",
            "`mergeMap`: ejecuta en paralelo sin orden garantizado. Útil para cargas independientes.",
            "`exhaustMap`: ignora valores nuevos mientras hay uno en curso. Ideal para el botón de enviar.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Component({
  selector: 'app-buscador',
  imports: [ReactiveFormsModule],
  template: \`
    <input [formControl]="consulta" placeholder="Buscar productos" />
    @for (p of resultados(); track p.id) { <p>{{ p.nombre }}</p> }
  \`,
})
export class Buscador {
  private readonly api = inject(ProductosService);
  consulta = new FormControl('', { nonNullable: true });

  resultados = toSignal(
    this.consulta.valueChanges.pipe(
      map((q) => q.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((q) => (q.length < 2 ? of([]) : this.api.buscar(q).pipe(catchError(() => of([]))))),
    ),
    { initialValue: [] as Producto[] },
  );
}`,
          caption: "Autocompletado robusto: debounce, sin duplicados, cancelación y manejo de errores.",
        },
        {
          type: "p",
          text: "Fíjate en que `catchError` está **dentro** del `switchMap`. Si estuviera fuera, el primer error completaría la secuencia principal y el buscador dejaría de funcionar para siempre. Este es uno de los bugs más habituales con RxJS.",
        },
        { type: "h2", text: "Signals y RxJS juntos" },
        {
          type: "p",
          text: "No compiten: los signals modelan **estado** (siempre hay un valor actual) y RxJS modela **eventos en el tiempo** (debounce, cancelación, websockets). `toSignal` convierte un Observable en signal y se desuscribe al destruir el contexto; `toObservable` hace lo contrario. Para peticiones simples dependientes de parámetros, `httpResource` evita escribir RxJS.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `export class Notificaciones {
  constructor() {
    inject(WebSocketService).mensajes$
      .pipe(filter((m) => m.tipo === 'alerta'), takeUntilDestroyed())
      .subscribe((m) => this.toast.mostrar(m.texto));
  }
}`,
        },
      ],
      keyTakeaways: [
        "`HttpClient` devuelve Observables fríos: cada suscripción es una petición.",
        "Los interceptores funcionales forman una cadena; clonan peticiones inmutables.",
        "Elige `switchMap`, `concatMap`, `mergeMap` o `exhaustMap` según la semántica de concurrencia.",
        "Pon `catchError` dentro del operador de aplanamiento para no romper la secuencia principal.",
        "Usa signals para estado y RxJS para eventos; `toSignal` y `toObservable` los conectan.",
      ],
    },
    {
      slug: "angular-deteccion-de-cambios-onpush-y-zoneless",
      title: "Detección de cambios, OnPush y Angular zoneless",
      summary:
        "Comprende cómo Angular decide qué renderizar: Zone.js, OnPush, signals y el modo zoneless, y cómo migrar sin romper tu aplicación.",
      skillId: "angular",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La **detección de cambios** es el proceso con el que Angular compara el estado de los componentes con lo que muestra el DOM y aplica las diferencias. Entender cuándo y cómo se ejecuta explica la mayoría de problemas de rendimiento y de vistas que no se actualizan.",
        },
        { type: "h2", text: "El modelo clásico: Zone.js" },
        {
          type: "p",
          text: "Durante años Angular usó **Zone.js**, una librería que parchea las APIs asíncronas del navegador (`setTimeout`, `addEventListener`, `Promise`, `fetch`). Cada vez que terminaba una tarea asíncrona, Zone.js avisaba a Angular y este revisaba **todo el árbol** de componentes. Era cómodo, porque cualquier cambio acababa en pantalla, pero tenía costes: más de 30 KB de JavaScript, chequeos innecesarios y trazas de error difíciles de leer.",
        },
        { type: "h2", text: "OnPush: revisar solo lo necesario" },
        {
          type: "p",
          text: "Con `changeDetection: ChangeDetectionStrategy.OnPush`, Angular solo revisa un componente cuando: cambia la **referencia** de uno de sus inputs, ocurre un evento en su plantilla, un signal leído en su plantilla cambia, el pipe `async` emite o se llama a `markForCheck()`. Es la estrategia recomendada para todos los componentes.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Component({
  selector: 'app-lista-pedidos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    @for (p of pedidos(); track p.id) {
      <app-fila-pedido [pedido]="p" />
    }
  \`,
})
export class ListaPedidos {
  pedidos = input.required<Pedido[]>();
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Con OnPush, mutar un array recibido por input (`pedidos.push(nuevo)`) no actualiza la vista porque la referencia no cambia. Es otra razón para trabajar de forma inmutable en todo el proyecto.",
        },
        { type: "h2", text: "Zoneless: signals como fuente de verdad" },
        {
          type: "p",
          text: "En modo **zoneless** Angular ya no depende de Zone.js. En su lugar, programa un render cuando recibe una **notificación** explícita: un signal leído en una plantilla cambia, se dispara un evento enlazado en la plantilla, el pipe `async` emite, se llama a `markForCheck()` o se asigna un input con `setInput`. Angular 20 estabilizó `provideZonelessChangeDetection()` y en las versiones más recientes es el modo por defecto para proyectos nuevos.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection(), provideRouter(routes)],
};

// angular.json → elimina "zone.js" de "polyfills" (build y test)`,
        },
        { type: "h2", text: "Qué se rompe al migrar" },
        {
          type: "p",
          text: "El código que asigna propiedades normales desde callbacks asíncronos deja de refrescar la vista, porque ya nadie avisa a Angular:",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// ❌ Con zoneless, la vista no se entera
export class Reloj {
  hora = new Date();
  constructor() {
    setInterval(() => (this.hora = new Date()), 1000);
  }
}

// ✅ Con un signal, Angular recibe la notificación
export class RelojSignal {
  hora = signal(new Date());
  constructor() {
    const id = setInterval(() => this.hora.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }
}`,
        },
        {
          type: "list",
          items: [
            "Convierte el estado de los componentes a signals o usa el pipe `async`.",
            "Haz que todos los componentes sean OnPush primero: si funcionan con OnPush, casi siempre funcionan sin zona.",
            "Sustituye `NgZone.onStable` y `onMicrotaskEmpty` por `afterNextRender` o `afterEveryRender`.",
            "En tests, reemplaza `fakeAsync` y `tick` (dependen de Zone.js) por `await fixture.whenStable()` o temporizadores simulados del runner.",
          ],
        },
        { type: "h2", text: "ExpressionChangedAfterItHasBeenChecked" },
        {
          type: "p",
          text: "En desarrollo, Angular ejecuta una segunda pasada para verificar que nada cambió durante la primera. Si un getter devuelve un valor distinto cada vez o un hijo modifica el estado del padre mientras se renderiza, verás `NG0100`. No lo silencies con `setTimeout`: indica un flujo de datos incorrecto. La solución suele ser mover la lógica a un `computed` o reaccionar en el evento que origina el cambio.",
        },
        { type: "h2", text: "Medir antes de optimizar" },
        {
          type: "p",
          text: "Angular DevTools incluye un **profiler** que muestra cuántas veces se revisa cada componente y cuánto tarda. Úsalo para encontrar componentes que se renderizan de más, listas sin `track` adecuado o pipes impuros costosos. Optimizar sin medir suele añadir complejidad sin beneficio real. Las mejoras con mayor impacto suelen ser las más aburridas: `track` correcto en listas largas, paginación o virtualización con el `ScrollingModule` del CDK, y mover cálculos repetidos a `computed`.",
        },
      ],
      keyTakeaways: [
        "Zone.js detectaba tareas asíncronas y revisaba todo el árbol de componentes.",
        "OnPush limita las revisiones a cambios de referencia, eventos, signals y `markForCheck`.",
        "En zoneless, Angular renderiza al recibir notificaciones, sobre todo de signals.",
        "Migra haciendo todo OnPush y moviendo el estado a signals.",
        "`NG0100` revela un flujo de datos incorrecto; no lo ocultes con `setTimeout`.",
      ],
    },
    {
      slug: "angular-ssr-hidratacion-y-render-modes",
      title: "SSR, hidratación incremental y modos de renderizado",
      summary:
        "Activa SSR en Angular, combina prerender, servidor y cliente por ruta, usa hidratación incremental con @defer y evita errores de plataforma.",
      skillId: "angular",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Con renderizado en el cliente (CSR), el navegador recibe un HTML casi vacío y debe descargar y ejecutar JavaScript antes de mostrar nada. El **renderizado en servidor** (SSR) genera el HTML completo de cada página, lo que mejora el tiempo hasta el primer contenido, el SEO y la previsualización en redes sociales. Luego, la **hidratación** conecta ese HTML con la aplicación Angular sin volver a crearlo.",
        },
        { type: "h2", text: "Activar SSR" },
        {
          type: "code",
          lang: "bash",
          code: `ng new tienda --ssr          # proyecto nuevo
ng add @angular/ssr           # proyecto existente
ng build && node dist/tienda/server/server.mjs`,
        },
        {
          type: "p",
          text: "El CLI crea `server.ts` (un servidor Express con el motor de Angular), `app.config.server.ts` y un archivo de rutas de servidor. Del lado cliente, la hidratación se activa con `provideClientHydration()`.",
        },
        { type: "h2", text: "Modos de renderizado por ruta" },
        {
          type: "p",
          text: "No todas las páginas necesitan lo mismo. Angular permite decidir por ruta: **prerender** (HTML estático generado en build), **server** (HTML generado en cada petición) o **client** (solo CSR).",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// app.routes.server.ts
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: 'productos/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const ids = await inject(ProductosService).idsDestacados();
      return ids.map((id) => ({ id: String(id) }));
    },
  },
  { path: 'cuenta/**', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Server },
];

// app.config.ts (cliente)
provideClientHydration(withEventReplay(), withIncrementalHydration());`,
          caption: "Prerender para páginas públicas estables, SSR para el resto y CSR para el área privada.",
        },
        { type: "h2", text: "Hidratación incremental" },
        {
          type: "p",
          text: "La hidratación completa tiene un coste: el navegador debe descargar el JavaScript de toda la página y ejecutarlo. La **hidratación incremental** combina SSR con `@defer`: el HTML se renderiza en el servidor, pero el código de un bloque solo se descarga e hidrata cuando se cumple un disparador. `withEventReplay()` captura los clics que el usuario hace antes de hidratar y los reproduce después.",
        },
        {
          type: "code",
          lang: "html",
          code: `<app-galeria [producto]="producto()" />

@defer (hydrate on viewport) {
  <app-resenas [productoId]="producto().id" />
}

@defer (hydrate on interaction) {
  <app-calculadora-envio />
}`,
        },
        { type: "h2", text: "El servidor no es un navegador" },
        {
          type: "p",
          text: "Durante SSR no existen `window`, `document`, `localStorage` ni las APIs del DOM real. El error más común es acceder a ellos en un constructor o un inicializador de campo.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `export class Mapa {
  private readonly contenedor = viewChild.required<ElementRef<HTMLDivElement>>('mapa');

  constructor() {
    // afterNextRender solo se ejecuta en el navegador
    afterNextRender(async () => {
      const { crearMapa } = await import('./mapa-libreria');
      crearMapa(this.contenedor().nativeElement);
    });
  }
}`,
        },
        {
          type: "list",
          items: [
            "Usa `afterNextRender` para código que necesita el DOM real.",
            "Si necesitas ramificar, inyecta `PLATFORM_ID` y usa `isPlatformBrowser`.",
            "Inyecta `DOCUMENT` en lugar de usar el global `document`.",
            "El `HttpClient` reutiliza en el cliente las respuestas obtenidas en el servidor (transfer cache), evitando peticiones duplicadas.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si el HTML del servidor y el del cliente no coinciden (por ejemplo, porque muestras `new Date()` o un valor aleatorio), Angular reporta un error de hidratación `NG0500`. Calcula esos valores de forma determinista o muéstralos solo tras `afterNextRender`.",
        },
        { type: "h2", text: "Trade-offs" },
        {
          type: "p",
          text: "SSR añade un servidor Node que hay que operar, escalar y monitorizar, y cada petición consume CPU. Para páginas que no cambian por usuario, el prerender es casi gratis y se sirve desde un CDN. Reserva el modo servidor para páginas dinámicas que necesitan SEO, y el modo cliente para zonas autenticadas donde el SEO no importa.",
        },
        { type: "h2", text: "Operar SSR en producción" },
        {
          type: "p",
          text: "Un servidor SSR es un servicio más: necesita límites de memoria, tiempos de espera para las llamadas a APIs internas y caché HTTP para respuestas que pueden compartirse. Configura cabeceras `Cache-Control` adecuadas para las páginas públicas y deja que un CDN absorba el tráfico. Registra el tiempo de render por ruta y los errores del servidor con tu herramienta de observabilidad, y define un **fallback**: si el render falla, servir la versión CSR es mejor que un error 500. Por último, recuerda que el servidor hace peticiones en nombre del usuario: reenvía solo las cabeceras necesarias, como la cookie de sesión hacia tu propia API, y nunca a dominios de terceros.",
        },
      ],
      keyTakeaways: [
        "SSR mejora el primer contenido y el SEO; la hidratación reutiliza el HTML generado.",
        "Elige por ruta entre Prerender, Server y Client.",
        "`@defer (hydrate on ...)` aplaza la descarga e hidratación de bloques concretos.",
        "En el servidor no hay `window`: usa `afterNextRender`, `DOCUMENT` e `isPlatformBrowser`.",
        "Evita diferencias entre servidor y cliente para no provocar errores de hidratación.",
      ],
    },
    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "angular-testing-testbed-harnesses-y-http",
      title: "Testing en Angular: TestBed, signals y HttpTestingController",
      summary:
        "Prueba componentes, servicios, guards e interceptores en Angular con TestBed, setInput, HttpTestingController y harnesses, sin tests frágiles.",
      skillId: "angular",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Angular está diseñado para ser testeable: la inyección de dependencias permite sustituir cualquier colaborador y `TestBed` crea un entorno de aplicación en miniatura. El CLI configura el runner; en las versiones más recientes Vitest es la opción por defecto y Karma quedó obsoleto, aunque la API de `TestBed` es la misma con cualquier runner.",
        },
        { type: "h2", text: "Qué probar y a qué nivel" },
        {
          type: "list",
          items: [
            "**Funciones puras** (validadores, pipes, utilidades): tests unitarios sin TestBed. Son los más rápidos.",
            "**Servicios**: con TestBed para inyectar dependencias falsas o `HttpTestingController`.",
            "**Componentes**: renderiza, interactúa como un usuario y verifica el DOM, no detalles internos.",
            "**Flujos críticos** (login, compra): tests end-to-end con Playwright contra la aplicación construida.",
          ],
        },
        { type: "h2", text: "Probar un componente con signal inputs" },
        {
          type: "code",
          lang: "typescript",
          code: `import { TestBed } from '@angular/core/testing';
import { Cantidad } from './cantidad';

describe('Cantidad', () => {
  it('no baja del mínimo', async () => {
    const fixture = TestBed.createComponent(Cantidad);
    fixture.componentRef.setInput('min', 2);
    fixture.componentInstance.valor.set(2);
    await fixture.whenStable();

    const [menos] = fixture.nativeElement.querySelectorAll('button');
    expect(menos.disabled).toBe(true);
  });

  it('incrementa al pulsar +', async () => {
    const fixture = TestBed.createComponent(Cantidad);
    await fixture.whenStable();
    const botones = fixture.nativeElement.querySelectorAll('button');
    botones[1].click();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('output').textContent).toBe('2');
  });
});`,
          caption: "setInput asigna inputs y notifica la detección de cambios.",
        },
        {
          type: "p",
          text: "`componentRef.setInput` es la forma correcta de asignar inputs basados en signals: no puedes hacer `instance.min = 2` porque el input es de solo lectura. `await fixture.whenStable()` espera a que terminen los renders pendientes y funciona igual con o sin Zone.js. Fíjate también en que el test interactúa como lo haría una persona: pulsa botones y lee el texto visible, en lugar de llamar a `cambiar()` directamente. Así el test sobrevive a refactorizaciones internas y falla solo cuando cambia el comportamiento real.",
        },
        { type: "h2", text: "Servicios HTTP" },
        {
          type: "code",
          lang: "typescript",
          code: `beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(withInterceptors([authInterceptor])),
      provideHttpClientTesting(),
      { provide: AuthService, useValue: { token: () => 'abc' } },
    ],
  });
});

it('envía el token a /api', () => {
  const http = TestBed.inject(HttpClient);
  const ctrl = TestBed.inject(HttpTestingController);

  http.get('/api/pedidos').subscribe();
  const req = ctrl.expectOne('/api/pedidos');
  expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
  req.flush([]);
  ctrl.verify(); // falla si quedan peticiones sin atender
});`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "El orden importa: `provideHttpClientTesting()` va **después** de `provideHttpClient()`. Y llama siempre a `verify()` en un `afterEach` para detectar peticiones inesperadas.",
        },
        { type: "h2", text: "Guards e interceptores" },
        {
          type: "p",
          text: "Como son funciones que usan `inject()`, se ejecutan dentro de un contexto de inyección con `TestBed.runInInjectionContext`:",
        },
        {
          type: "code",
          lang: "typescript",
          code: `it('redirige a login sin sesión', () => {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), { provide: AuthService, useValue: { sesion: () => null } }],
  });
  const resultado = TestBed.runInInjectionContext(() =>
    authGuard({} as ActivatedRouteSnapshot, { url: '/cuenta' } as RouterStateSnapshot),
  );
  expect(String(resultado)).toBe('/login?returnUrl=%2Fcuenta');
});`,
        },
        { type: "h2", text: "Sustituir dependencias sin dolor" },
        {
          type: "p",
          text: "La pregunta clave al escribir un test es qué colaboradores son reales y cuáles son dobles. Una buena regla: usa implementaciones reales para la lógica de tu propio dominio (stores con signals, validadores, pipes) y sustituye los **bordes** del sistema, como HTTP, almacenamiento, fecha actual o analítica. Como todo llega por inyección, basta con un provider en `TestBed`. Si un servicio es difícil de sustituir, suele ser una señal de diseño: probablemente hace demasiadas cosas o accede a globales como `window` directamente.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const RELOJ = new InjectionToken<() => Date>('RELOJ', {
  providedIn: 'root',
  factory: () => () => new Date(),
});

// En el test: tiempo fijo y determinista
TestBed.configureTestingModule({
  providers: [{ provide: RELOJ, useValue: () => new Date('2026-01-15T10:00:00Z') }],
});`,
        },
        { type: "h2", text: "Harnesses y tests robustos" },
        {
          type: "p",
          text: "Los **component harnesses** de Angular CDK ofrecen una API estable para interactuar con componentes (por ejemplo, `MatButtonHarness`) sin depender de su estructura interna. Si construyes una librería de componentes, crea harnesses propios. En general, busca elementos por rol o texto visible, no por clases CSS que cambian con el diseño.",
        },
        {
          type: "list",
          items: [
            "Evita espiar métodos privados: prueba el comportamiento observable.",
            "No dependas de `fakeAsync`/`tick` en proyectos zoneless; usa temporizadores falsos del runner.",
            "Mantén los tests deterministas: fija fechas y semillas aleatorias.",
            "Ejecuta los tests en CI en cada pull request y mide la cobertura de las ramas críticas, no un porcentaje global vacío de significado.",
            "Cuando un bug llegue a producción, escribe primero el test que lo reproduce y después la corrección.",
          ],
        },
      ],
      keyTakeaways: [
        "Prueba funciones puras sin TestBed y reserva TestBed para componentes y servicios.",
        "Asigna signal inputs con `componentRef.setInput` y espera con `whenStable()`.",
        "Usa `provideHttpClientTesting` y `HttpTestingController.verify()` para HTTP.",
        "Ejecuta guards e interceptores funcionales con `runInInjectionContext`.",
      ],
    },
    {
      slug: "angular-seguridad-xss-sanitizacion-y-csp",
      title: "Seguridad en Angular: XSS, sanitización, CSP y XSRF",
      summary:
        "Protege tu app Angular frente a XSS y CSRF: cómo sanitiza el framework, los peligros de bypassSecurityTrust, CSP con nonce y Trusted Types.",
      skillId: "angular",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Angular tiene una de las posturas de seguridad por defecto más sólidas del ecosistema frontend. Aun así, las vulnerabilidades aparecen cuando el equipo desactiva esas protecciones sin entenderlas o cuando el código sale del sistema de plantillas. Esta lección explica qué hace Angular por ti y dónde termina su responsabilidad.",
        },
        { type: "h2", text: "XSS y el modelo de confianza de Angular" },
        {
          type: "p",
          text: "El **cross-site scripting** (XSS) ocurre cuando un atacante consigue ejecutar JavaScript en el contexto de tu dominio, normalmente inyectando HTML con datos que controla. Angular trata **todo valor como no confiable** por defecto:",
        },
        {
          type: "list",
          items: [
            "La interpolación `{{ valor }}` siempre se inserta como texto, nunca como HTML.",
            "Los bindings a contextos peligrosos (`[innerHTML]`, `[href]`, `[src]`, `[style]`) pasan por el **sanitizador**, que elimina scripts, manejadores `on*` y URLs `javascript:`.",
            "Las plantillas se compilan en build (AOT), así que no se pueden inyectar plantillas en tiempo de ejecución.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `@Component({
  selector: 'app-comentario',
  template: \`
    <p>{{ texto() }}</p>               <!-- texto escapado -->
    <div [innerHTML]="htmlMarkdown()"></div> <!-- sanitizado -->
    <a [href]="enlace()">Perfil</a>     <!-- javascript: queda bloqueado -->
  \`,
})
export class Comentario {
  texto = input.required<string>();
  htmlMarkdown = input.required<string>();
  enlace = input.required<string>();
}`,
        },
        { type: "h2", text: "El peligro de bypassSecurityTrust" },
        {
          type: "p",
          text: "`DomSanitizer` expone métodos como `bypassSecurityTrustHtml` o `bypassSecurityTrustResourceUrl` que marcan un valor como seguro y **desactivan** la sanitización. Son necesarios en casos muy concretos (incrustar un iframe de un proveedor conocido), pero aplicarlos a datos del usuario abre un XSS directo.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// ❌ XSS: el usuario controla 'html'
this.contenido = this.sanitizer.bypassSecurityTrustHtml(comentario.html);

// ✅ Lista blanca estricta para un recurso concreto
const ID_VIDEO = /^[A-Za-z0-9_-]{11}$/;
urlVideo(id: string) {
  if (!ID_VIDEO.test(id)) throw new Error('ID de vídeo inválido');
  return this.sanitizer.bypassSecurityTrustResourceUrl(\`https://www.youtube-nocookie.com/embed/\${id}\`);
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Busca `bypassSecurityTrust` en cada code review y exige una justificación. Del mismo modo, `ElementRef.nativeElement.innerHTML = ...` o `Renderer2.setProperty(el, 'innerHTML', ...)` esquivan el sanitizador por completo.",
        },
        { type: "h2", text: "Content Security Policy y Trusted Types" },
        {
          type: "p",
          text: "Una **CSP** estricta es la segunda línea de defensa: aunque un atacante inyecte HTML, el navegador se niega a ejecutar scripts que no lleven el `nonce` correcto. Angular admite un atributo `ngCspNonce` en el elemento raíz o el token `CSP_NONCE` para que sus estilos lo usen, y la opción `autoCsp` del builder genera hashes para los scripts de arranque en aplicaciones con prerender. **Trusted Types** va más allá: el navegador rechaza asignar cadenas a sinks peligrosos como `innerHTML` salvo que pasen por una política, y Angular trae políticas compatibles.",
        },
        {
          type: "code",
          lang: "text",
          code: `Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-r4nd0m';
  style-src 'self' 'nonce-r4nd0m';
  object-src 'none';
  base-uri 'self';
  require-trusted-types-for 'script';
  trusted-types angular angular#bundler;`,
        },
        { type: "h2", text: "CSRF/XSRF con HttpClient" },
        {
          type: "p",
          text: "Si tu API usa cookies de sesión, es vulnerable a CSRF. `HttpClient` lee automáticamente la cookie `XSRF-TOKEN` y envía su valor en la cabecera `X-XSRF-TOKEN` en peticiones mutantes a URLs relativas. El servidor debe emitir esa cookie y validar la cabecera. Puedes ajustar los nombres con `withXsrfConfiguration`. Además, configura las cookies de sesión con `SameSite=Lax` o `Strict`, `Secure` y `HttpOnly`.",
        },
        { type: "h2", text: "Renderizar HTML de usuarios de forma segura" },
        {
          type: "p",
          text: "Si tu producto necesita mostrar contenido enriquecido escrito por usuarios (comentarios en Markdown, descripciones con formato), el flujo recomendado es: convertir Markdown a HTML, pasarlo por una librería de sanitización con lista blanca estricta como DOMPurify **en el servidor** al guardarlo y, además, enlazarlo con `[innerHTML]` para que el sanitizador de Angular actúe como segunda capa. Nunca confíes en que el editor del cliente ya limpió el contenido: un atacante puede llamar a tu API directamente.",
        },
        { type: "h2", text: "Lista de verificación" },
        {
          type: "list",
          items: [
            "Nunca construyas plantillas Angular a partir de datos del usuario ni uses el compilador JIT en producción.",
            "No guardes tokens de larga duración en `localStorage`: cualquier XSS los roba. Prefiere cookies `HttpOnly`.",
            "Mantén Angular actualizado: el equipo publica parches de seguridad para las versiones con soporte activo y LTS.",
            "Ejecuta `npm audit` en CI y revisa dependencias con acceso al DOM.",
            "Recuerda que guards y validaciones del cliente son UX: la autorización vive en el servidor.",
          ],
        },
      ],
      keyTakeaways: [
        "Angular escapa la interpolación y sanitiza `[innerHTML]`, `[href]` y `[src]` por defecto.",
        "`bypassSecurityTrust*` desactiva la protección: solo con listas blancas estrictas.",
        "CSP con nonce y Trusted Types limitan el daño de cualquier inyección.",
        "`HttpClient` envía el token XSRF automáticamente; el servidor debe validarlo.",
        "Tokens fuera de `localStorage` y autorización siempre en el backend.",
      ],
    },
  ],
};

export default track;
