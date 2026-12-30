import type { Lesson } from "../../types";

/** Angular (formato guiado): lecciones 9–16. Ver docs/curriculum/angular.md */
const lessons: Lesson[] = [
  {
    slug: "angular-inputs-y-outputs",
    title: "Inputs y outputs: datos que bajan, eventos que suben",
    summary: "Pasa datos de un componente padre a un hijo con input() e input.required(), y avisa al padre con output() cuando pasa algo importante.",
    skillId: "angular",
    level: "principiante",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "pasar datos a un componente hijo con `input()` y avisar al padre con `output()`.",
    blocks: [
      {
        type: "p",
        text: "Tu tarjeta de restaurante siempre muestra «Pizzería Don Tito». Pero la pantalla de inicio tiene una lista con veinte restaurantes distintos. La lista (el padre) tiene los datos y cada tarjeta (el hijo) solo debería dibujar el restaurante que le toca. Y cuando alguien toca «Favorito» en una tarjeta, la lista tiene que enterarse.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mozo y la cocina. La cocina (el padre) le entrega al mozo el plato que tiene que llevar: eso es un **input**. Cuando un cliente pide algo, el mozo avisa a la cocina: eso es un **output**. El mozo no decide qué se cocina; solo lleva y avisa.",
      },
      {
        type: "term",
        term: "Input",
        definition: "un dato que un componente recibe de su padre, como un parámetro. En Angular moderno se declara con `input()` y se lee como un signal.",
      },
      {
        type: "term",
        term: "Output",
        definition: "un aviso que un componente hijo le envía a su padre cuando pasa algo, como un clic en «Favorito». Se declara con `output()`.",
      },
      { type: "h2", text: "Recibir datos con input()" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Component, input, output } from '@angular/core';
import { Restaurante } from './restaurante';

@Component({
  selector: 'app-tarjeta-restaurante',
  template: \`
    <h3>{{ restaurante().nombre }}</h3>
    <p>Llega en {{ restaurante().minutos }} min</p>
    <button (click)="favorito.emit(restaurante().id)">❤️ Favorito</button>
  \`,
})
export class TarjetaRestaurante {
  restaurante = input.required<Restaurante>();
  favorito = output<number>();
}`,
        caption: "input.required obliga al padre a pasar el dato; output emite el id cuando hay un clic.",
      },
      {
        type: "p",
        text: "`input.required<Restaurante>()` declara que la tarjeta necesita un restaurante, y el compilador da error si el padre se olvida de pasarlo. Si el dato es opcional, usas `input(valorPorDefecto)`. Como un input es un signal, se lee con paréntesis y puedes usarlo dentro de un `computed`.",
      },
      {
        type: "check",
        question: "Dentro de la tarjeta escribes `this.restaurante().nombre = 'Otro'`. ¿Por qué es mala idea?",
        options: [
          "Porque las propiedades de un objeto no se pueden cambiar en TypeScript una vez creado.",
          "Porque el dato es del padre: el hijo no debería modificarlo, sino avisar con un output.",
          "Porque los inputs solo aceptan números y textos, nunca objetos con propiedades.",
        ],
        answer: 1,
        explanation: "Los datos bajan y los eventos suben. Si el hijo modifica el objeto del padre, nadie sabe quién cambió qué y aparecen errores difíciles de rastrear. El hijo avisa; el padre, que es el dueño del dato, decide.",
      },
      { type: "h2", text: "El padre: pasar datos y escuchar avisos" },
      {
        type: "code",
        lang: "html",
        code: `<!-- plantilla de ListaRestaurantes -->
@for (r of restaurantes(); track r.id) {
  <app-tarjeta-restaurante
    [restaurante]="r"
    (favorito)="marcarFavorito($event)" />
}`,
        caption: "Corchetes para el input, paréntesis para el output; $event trae el id emitido.",
      },
      {
        type: "diagram",
        caption: "Los datos bajan del padre al hijo por inputs; los avisos suben del hijo al padre por outputs.",
        layout: "flow",
        nodes: [
          { label: "ListaRestaurantes", sub: "tiene los datos", highlight: true },
          { label: "[restaurante]", sub: "input: el dato baja" },
          { label: "TarjetaRestaurante", sub: "dibuja y avisa" },
          { label: "(favorito)", sub: "output: el aviso sube" },
        ],
      },
      {
        type: "p",
        text: "Fíjate que es la misma sintaxis de la lección de bindings: `[restaurante]` funciona como `[disabled]` y `(favorito)` como `(click)`. Tus componentes se usan igual que los elementos HTML.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Con `input(false, { transform: booleanAttribute })` puedes escribir `<app-boton destacado />` sin valor, como en HTML nativo. Con `numberAttribute` puedes pasar `tamano=\"64\"` y recibir el número 64.",
      },
      {
        type: "try",
        prompt: "Diseña los inputs y outputs de un componente `ItemCarrito` que muestra un producto con su cantidad y tiene botones para sumar, restar y quitar. ¿Qué recibe y qué avisa?",
        answer: "Una propuesta: `item = input.required<Item>()` para recibir el producto y su cantidad, y outputs con significado: `sumar = output<number>()`, `restar = output<number>()` y `quitar = output<number>()`, que emiten el id. El carrito padre decide qué hacer con cada aviso.",
      },
      {
        type: "check",
        question: "El dato del usuario conectado se necesita en un componente que está seis niveles debajo del que lo tiene. ¿Qué haces?",
        options: [
          "Lo pasas como input por los seis niveles, que es la forma recomendada en Angular.",
          "Lo guardas en un servicio compartido que el componente de abajo pide directamente.",
          "Lo copias en una variable global de JavaScript para que cualquier componente lo lea.",
        ],
        answer: 1,
        explanation: "Pasar un dato por muchos niveles que no lo usan llena tus componentes de inputs inútiles. Para datos compartidos por media app, un servicio es la herramienta correcta. Lo vas a ver en dos lecciones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay componentes que necesitan algo más: un selector de cantidad que el padre lee y escribe a la vez, o un diálogo que recibe su contenido en HTML. Eso es `model()` y `ng-content`, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Los datos bajan del padre al hijo con `input()`; los avisos suben con `output()`.",
      "`input.required()` hace que el compilador exija el dato; los inputs se leen como signals.",
      "El hijo no modifica los datos del padre: emite un evento y el padre decide.",
      "Para datos que atraviesan muchos niveles, usa un servicio en lugar de encadenar inputs.",
    ],
  },
  {
    slug: "angular-model-y-ng-content",
    title: "model, ng-content y viewChild",
    summary: "Crea controles propios con model() y [( )], componentes que reciben HTML con ng-content y accede a un elemento con viewChild.",
    skillId: "angular",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "crear un control con `[( )]`, un componente que recibe marcado con `ng-content` y acceder a un elemento con `viewChild`.",
    blocks: [
      {
        type: "p",
        text: "En la ficha de un producto hay un selector de cantidad: botones − y + con un número en el medio. El padre necesita saber la cantidad elegida, pero el selector también la cambia. Con un input y un output separados funciona, pero se repite en cada lugar donde lo uses.",
      },
      {
        type: "term",
        term: "Binding de dos vías",
        definition: "una conexión en la que el padre le pasa un valor al hijo y el hijo puede devolverle el valor cambiado. Se escribe con corchetes y paréntesis juntos: `[(valor)]`.",
      },
      { type: "h2", text: "model(): leer y escribir a la vez" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Component, input, model } from '@angular/core';

@Component({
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
  cambiar(delta: number) { this.valor.update((v) => Math.max(this.min(), v + delta)); }
}`,
        caption: "model() es un input que el hijo también puede cambiar; el padre se entera solo.",
      },
      {
        type: "p",
        text: "En el padre se usa así: `<app-cantidad [(valor)]=\"cantidad\" />`, donde `cantidad` es un signal del padre. Cuando el hijo llama a `this.valor.update(...)`, el signal del padre cambia también. Es la forma idiomática de hacer tus propios controles de formulario.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un documento compartido. Con un input, el padre te manda una copia para leer. Con `model()`, los dos editan el mismo documento: si tú cambias algo, el padre lo ve al instante.",
      },
      {
        type: "check",
        question: "Haces un interruptor de «Recibir notificaciones» que el padre quiere leer y que el interruptor cambia al tocarlo. ¿Qué declaras en el interruptor?",
        options: [
          "`activo = input(false)`, y el interruptor lo cambia con `set` al tocarlo.",
          "`activo = model(false)`, para usarlo con `[(activo)]` en el padre.",
          "Una variable global que el padre y el interruptor lean y modifiquen.",
        ],
        answer: 1,
        explanation: "Un `input()` es de solo lectura para el hijo. `model()` permite que el hijo lo cambie y que el padre reciba el cambio automáticamente.",
      },
      { type: "h2", text: "ng-content: recibir HTML" },
      {
        type: "p",
        text: "Un diálogo de confirmación siempre tiene la misma caja, el mismo fondo oscuro y la misma posición. Lo que cambia es el contenido: un título, un texto y unos botones. En lugar de inventar un input por cada cosa, el padre escribe el HTML adentro y el diálogo lo coloca en su lugar.",
      },
      {
        type: "term",
        term: "Proyección de contenido",
        definition: "pasar HTML a un componente escribiéndolo entre sus etiquetas. El componente decide dónde mostrarlo con `ng-content`.",
      },
      {
        type: "code",
        lang: "html",
        code: `<!-- dialogo.html -->
<section role="dialog" aria-modal="true">
  <header><ng-content select="[titulo]" /></header>
  <ng-content />
  <footer><ng-content select="[acciones]" /></footer>
</section>

<!-- uso en otra plantilla -->
<app-dialogo>
  <h2 titulo>¿Cancelar el pedido?</h2>
  <p>El restaurante ya empezó a prepararlo.</p>
  <div acciones><button (click)="cancelar()">Sí, cancelar</button></div>
</app-dialogo>`,
        caption: "select elige qué parte va en cada ranura; el ng-content sin select recibe el resto.",
      },
      { type: "h2", text: "viewChild: tocar un elemento" },
      {
        type: "p",
        text: "A veces necesitas el elemento real del navegador, por ejemplo para poner el cursor en el buscador al abrir la pantalla. `viewChild` busca en la plantilla un elemento marcado con `#nombre` y lo devuelve como signal. `afterNextRender` espera a que la pantalla ya esté dibujada para usarlo. `ElementRef` es el envoltorio que entrega Angular y su `nativeElement` es el elemento real.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// En la plantilla: <input #buscador placeholder="Buscar" />
buscador = viewChild.required<ElementRef<HTMLInputElement>>('buscador');

constructor() {
  afterNextRender(() => this.buscador().nativeElement.focus());
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `viewChild` para leer o cambiar datos de un componente hijo en lugar de usar inputs y outputs. Úsalo para cosas del navegador, como el foco o medir un elemento, no para comunicar componentes.",
      },
      {
        type: "try",
        prompt: "Quieres una `TarjetaInfo` reutilizable con un borde y un ícono fijos, donde cada pantalla ponga su propio texto con negritas y enlaces. ¿Usas un input de texto o `ng-content`? ¿Por qué?",
        answer: "`ng-content`. Un input de texto solo acepta texto plano (recuerda que la interpolación nunca interpreta HTML). Con `ng-content` cada pantalla escribe el HTML que quiera, con sus negritas, enlaces y eventos, y la tarjeta solo aporta el marco.",
      },
      {
        type: "check",
        question: "Al abrir un formulario de búsqueda quieres que el cursor quede en el primer campo. ¿Qué combinación usas?",
        options: [
          "Un `output()` que emite el foco al padre apenas se crea el componente.",
          "`viewChild` para obtener el input y `afterNextRender` para enfocarlo ya dibujado.",
          "`ng-content` con el input adentro, que recibe el foco automáticamente al abrirse.",
        ],
        answer: 1,
        explanation: "Poner el foco es una acción sobre el elemento real del navegador. `viewChild` te da ese elemento y `afterNextRender` garantiza que ya existe en la página.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los componentes ya se comunican entre padre e hijo. Pero hay datos que usan componentes lejanos, como el carrito o el usuario conectado. Para eso existen los servicios y la inyección de dependencias.",
      },
    ],
    keyTakeaways: [
      "`model()` crea un valor que el padre y el hijo comparten con `[(valor)]`.",
      "`ng-content` deja que el padre pase HTML; `select` arma varias ranuras.",
      "`viewChild` da acceso a un elemento marcado con `#nombre`, como signal.",
      "Usa `viewChild` para cosas del navegador, no para comunicar componentes.",
    ],
  },
  {
    slug: "angular-servicios-e-inyeccion",
    title: "Servicios e inyección de dependencias",
    summary: "Mueve lógica y estado compartido a un servicio, pídelo con inject() y decide si debe ser único en toda la app o uno por pantalla.",
    skillId: "angular",
    level: "intermedio",
    minutes: 9,
    module: "Componentes que se hablan",
    objective: "mover lógica y estado compartido a un servicio, pedirlo con `inject()` y decidir si es único o por pantalla.",
    blocks: [
      {
        type: "p",
        text: "El contador del ícono del carrito está en el encabezado. Los botones «Agregar» están en las tarjetas de productos. El total está en la página de pago. Son componentes lejanos entre sí, y los tres necesitan el mismo carrito. Pasarlo por inputs y outputs a través de toda la app sería un caos.",
      },
      {
        type: "term",
        term: "Servicio",
        definition: "una clase que guarda lógica o datos que no son de un componente en particular, como el carrito, la sesión o el acceso a una API. Varios componentes la comparten.",
      },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "un sistema en el que un componente pide lo que necesita y Angular se lo entrega, en lugar de crearlo él mismo con `new`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un hotel. Cuando necesitas toallas, no vas a comprarlas: llamas a recepción y te las traen. No sabes de dónde salen ni importa. `inject()` es esa llamada: el componente pide el carrito y Angular le entrega el mismo para todos.",
      },
      { type: "h2", text: "Crear y pedir un servicio" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Injectable, computed, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private readonly _items = signal<Item[]>([]);
  readonly items = this._items.asReadonly();
  readonly cantidad = computed(() => this._items().length);

  agregar(item: Item) { this._items.update((xs) => [...xs, item]); }
}

// En cualquier componente:
export class IconoCarrito {
  carrito = inject(CarritoService);   // plantilla: {{ carrito.cantidad() }}
}`,
        caption: "El servicio guarda el estado; los componentes lo piden con inject().",
      },
      {
        type: "list",
        items: [
          "`@Injectable({ providedIn: 'root' })` registra el servicio para toda la app: hay **una sola instancia**, compartida.",
          "`inject(CarritoService)` pide esa instancia. Todos los componentes reciben la misma.",
          "`private` y `asReadonly()` impiden que otros cambien el carrito directamente: solo pueden usar `agregar`.",
          "Desde Angular 22, `@Service()` es una forma abreviada equivalente a `providedIn: 'root'`.",
        ],
      },
      {
        type: "check",
        question: "`IconoCarrito` y `PaginaPago` hacen `inject(CarritoService)`, y el servicio usa `providedIn: 'root'`. Agregas un producto desde una tarjeta. ¿Qué ve cada uno?",
        options: [
          "Cada uno tiene su propio carrito, así que solo cambia el de la tarjeta.",
          "Los dos ven el producto nuevo: comparten la misma instancia del servicio.",
          "Ninguno lo ve hasta recargar la página, porque el servicio no avisa los cambios.",
        ],
        answer: 1,
        explanation: "Con `providedIn: 'root'` hay una única instancia para toda la app. Como el estado está en signals, cada pantalla que lo lee se actualiza sola.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: llamar a `inject()` dentro de un método, un `setTimeout` o un clic. Solo funciona en un **contexto de inyección**: al declarar un campo de la clase, en el constructor o en funciones que Angular ejecuta, como guards. Fuera de eso verás el error `NG0203`.",
      },
      { type: "h2", text: "Una instancia por pantalla" },
      {
        type: "p",
        text: "No todo estado es de toda la app. Imagina un editor de pedidos que puede abrirse dos veces en la misma pantalla, cada uno con su borrador. Si el servicio del borrador fuera único, los dos editores se pisarían. Para eso declaras el servicio en los `providers` del componente.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Injectable()
export class BorradorPedido { lineas = signal<Linea[]>([]); }

@Component({
  selector: 'app-editor-pedido',
  providers: [BorradorPedido],   // una instancia por cada editor
  template: '<app-lineas /><app-resumen />',
})
export class EditorPedido {}`,
        caption: "@Injectable() sin providedIn: el servicio solo existe donde lo declares en providers. Los hijos del editor comparten su borrador.",
      },
      {
        type: "diagram",
        caption: "Angular busca el servicio desde el componente hacia arriba: primero en sus providers, después en los padres y por último en la raíz.",
        layout: "nested",
        root: {
          label: "Raíz de la app",
          sub: "CarritoService (uno para todos)",
          children: [
            { label: "EditorPedido A", sub: "BorradorPedido propio", highlight: true, children: [{ label: "Lineas y Resumen", sub: "usan el borrador A" }] },
            { label: "EditorPedido B", sub: "BorradorPedido propio", highlight: true, children: [{ label: "Lineas y Resumen", sub: "usan el borrador B" }] },
          ],
        },
      },
      {
        type: "p",
        text: "Cuando el editor se cierra, su borrador desaparece con él y no quedan datos viejos en memoria. Es ideal para formularios de varios pasos, editores y asistentes.",
      },
      {
        type: "try",
        prompt: "Para cada dato, decide si va en un servicio con `providedIn: 'root'` o en los `providers` de un componente: el usuario conectado, el filtro de una tabla que aparece dos veces en el panel, y la configuración de idioma de la app.",
        answer: "Usuario conectado: raíz, es uno solo para toda la app. Filtro de la tabla: providers del componente tabla, para que cada tabla tenga su filtro. Idioma: raíz, toda la app usa el mismo.",
      },
      {
        type: "check",
        question: "Registraste `CarritoService` con `providedIn: 'root'` y además lo agregaste en `providers` de la página de productos. El encabezado y la página muestran cantidades distintas. ¿Por qué?",
        options: [
          "Porque los signals no funcionan dentro de servicios y cada componente guarda su copia.",
          "Porque ahora hay dos instancias: la de la raíz, que usa el encabezado, y otra de la página.",
          "Porque `inject()` está mal escrito y Angular crea un servicio vacío en su lugar.",
        ],
        answer: 1,
        explanation: "Un provider en el componente crea una instancia nueva para ese componente y sus hijos. Si quieres un carrito único, quita el servicio de los `providers` del componente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con servicios y componentes ya puedes armar pantallas completas. En el próximo módulo vas a conectar esas pantallas con URLs usando el router, y a traer datos reales desde una API.",
      },
    ],
    keyTakeaways: [
      "Un servicio guarda lógica y estado que comparten varios componentes.",
      "`inject()` pide un servicio y solo funciona en un contexto de inyección.",
      "`providedIn: 'root'` crea una sola instancia para toda la app.",
      "Un servicio en `providers` de un componente da una instancia por componente.",
    ],
  },
  {
    slug: "angular-router-rutas-y-enlaces",
    title: "El router: una URL para cada pantalla",
    summary: "Define rutas, enlázalas con routerLink, recibe parámetros como inputs, carga pantallas bajo demanda y navega desde el código.",
    skillId: "angular",
    level: "intermedio",
    minutes: 8,
    module: "Navegación y datos del servidor",
    objective: "definir rutas, enlazarlas con `routerLink`, leer parámetros como inputs y cargar pantallas bajo demanda.",
    blocks: [
      {
        type: "p",
        text: "Tu app tiene inicio, lista de productos, detalle de cada producto y carrito. Una persona quiere mandarle a un amigo el enlace de unas zapatillas. Si todo vive en la misma URL, no hay enlace que compartir, y el botón «atrás» del navegador la saca de la app.",
      },
      {
        type: "term",
        term: "Router",
        definition: "la pieza de Angular que relaciona cada URL con una pantalla. Cuando la URL cambia, muestra el componente que corresponde sin recargar la página.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el directorio de un centro comercial. Cada local tiene un número: «Local 12: zapatería». Las rutas son ese directorio: `/productos/12` lleva a la ficha del producto 12. Y el `router-outlet` es la vidriera donde aparece el local al que fuiste.",
      },
      { type: "h2", text: "Definir rutas" },
      {
        type: "code",
        lang: "typescript",
        code: `// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio' },
  { path: 'productos', component: ListaProductos, title: 'Productos' },
  {
    path: 'productos/:id',
    loadComponent: () => import('./productos/detalle').then((m) => m.Detalle),
  },
  { path: '**', component: NoEncontrado },
];`,
        caption: "Cada ruta une un path con un componente; :id es una parte variable.",
      },
      {
        type: "list",
        items: [
          "`path: ''` es la página inicial; `title` cambia el título de la pestaña del navegador.",
          "`:id` marca una parte variable de la URL: `/productos/12` y `/productos/99` usan la misma ruta.",
          "`loadComponent` carga ese componente recién cuando alguien entra a la ruta.",
          "`**` atrapa cualquier URL desconocida. Va siempre al final, porque las rutas se revisan en orden.",
        ],
      },
      {
        type: "term",
        term: "Lazy loading (carga diferida)",
        definition: "descargar el código de una pantalla recién cuando alguien la visita, en lugar de bajar toda la app al principio. La primera carga queda más liviana.",
      },
      {
        type: "check",
        question: "Pusiste la ruta `**` primera en la lista. ¿Qué pasa al entrar a `/productos`?",
        options: [
          "Muestra la lista de productos, porque el router elige la coincidencia más exacta.",
          "Muestra «No encontrado»: el router usa la primera ruta que coincide y `**` coincide con todo.",
          "Da un error de compilación, porque `**` solo se permite al final de la lista.",
        ],
        answer: 1,
        explanation: "El router revisa las rutas de arriba hacia abajo y usa la primera que coincide. Como `**` coincide con cualquier URL, tapa todas las demás. Por eso va al final.",
      },
      { type: "h2", text: "Mostrar, enlazar y leer parámetros" },
      {
        type: "code",
        lang: "html",
        code: `<!-- app.html: el menú y el lugar donde aparecen las pantallas -->
<nav>
  <a routerLink="/" routerLinkActive="activo">Inicio</a>
  <a routerLink="/productos" routerLinkActive="activo">Productos</a>
</nav>
<router-outlet />

<!-- en una tarjeta de producto -->
<a [routerLink]="['/productos', producto().id]">Ver detalle</a>`,
        caption: "routerLink navega sin recargar; routerLinkActive marca el enlace de la página actual.",
      },
      {
        type: "p",
        text: "`routerLink` reemplaza al `href` común: cambia de pantalla sin recargar la página. Para usarlos, el componente importa `RouterOutlet`, `RouterLink` y `RouterLinkActive`. Si activas `withComponentInputBinding()` en `provideRouter`, el parámetro `:id` llega como un input con ese nombre:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// app.config.ts
provideRouter(routes, withComponentInputBinding());

// detalle.ts
export class Detalle {
  id = input.required<string>();          // /productos/12 → '12'
  private router = inject(Router);

  volver() { this.router.navigate(['/productos']); }
}`,
        caption: "El parámetro llega como input (siempre es texto); Router.navigate navega desde el código.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: leer el parámetro una sola vez al crear el componente. Al pasar de `/productos/1` a `/productos/2`, Angular reutiliza el mismo componente y la pantalla queda mostrando el producto viejo. Con el parámetro como input, que es un signal, todo lo que depende de él se actualiza solo.",
      },
      {
        type: "try",
        prompt: "Escribe las rutas de una app de recetas: una página inicial, una lista de recetas, el detalle de cada receta por su identificador y una página para lo que no exista. ¿Cuál cargarías bajo demanda?",
        answer: "Por ejemplo: `{ path: '', component: Inicio }`, `{ path: 'recetas', component: ListaRecetas }`, `{ path: 'recetas/:id', loadComponent: () => import('./recetas/detalle').then((m) => m.DetalleReceta) }` y `{ path: '**', component: NoEncontrado }` al final. Conviene cargar bajo demanda las pantallas pesadas o menos visitadas, como el detalle o un panel de administración.",
      },
      {
        type: "check",
        question: "Después de guardar un producto nuevo quieres llevar a la persona a su ficha. ¿Qué usas?",
        options: [
          "`window.location.href = '/productos/' + id`, que lleva a la ficha y recarga toda la app.",
          "`this.router.navigate(['/productos', id])`, que cambia de pantalla sin recargar.",
          "Un `routerLink` en un botón «Ver ficha» que la persona tenga que tocar.",
        ],
        answer: 1,
        explanation: "`Router.navigate` cambia de pantalla desde el código, sin recargar ni perder el estado de la app. Cambiar `window.location` descarga todo de nuevo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Algunas pantallas no son para todos: el panel de administración o la cuenta del usuario. En la próxima lección vas a proteger rutas con guards y a armar layouts con rutas hijas.",
      },
    ],
    keyTakeaways: [
      "El router relaciona URLs con componentes y los muestra en `router-outlet`.",
      "Las rutas se revisan en orden: `**` va siempre al final.",
      "`loadComponent` carga una pantalla recién cuando alguien entra.",
      "Con `withComponentInputBinding()` los parámetros llegan como inputs.",
    ],
  },
  {
    slug: "angular-guards-y-rutas-anidadas",
    title: "Guards, rutas anidadas y resolvers",
    summary: "Protege rutas con guards funcionales, redirige al login con returnUrl, arma un layout con rutas hijas y entiende por qué un guard no es seguridad.",
    skillId: "angular",
    level: "intermedio",
    minutes: 8,
    module: "Navegación y datos del servidor",
    objective: "proteger rutas con guards funcionales, armar un layout con rutas hijas y explicar por qué un guard no es seguridad.",
    blocks: [
      {
        type: "p",
        text: "Una persona sin sesión escribe `/cuenta` en la barra del navegador. Debería ir al login y, después de ingresar, volver a su cuenta. Y alguien sin permiso de administrador no debería ni ver el panel de administración. ¿Dónde se decide eso?",
      },
      {
        type: "term",
        term: "Guard",
        definition: "una función que el router ejecuta antes de entrar (o salir de) una ruta. Devuelve `true` para dejar pasar o una redirección a otra URL.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el portero de un edificio. Revisa si estás en la lista antes de dejarte subir y, si no estás, te manda a recepción. Pero donde se rompe la analogía es importante: este portero es de cartón. Cualquiera con conocimientos puede saltarlo, porque el código del navegador lo controla la persona.",
      },
      { type: "h2", text: "Un guard funcional" },
      {
        type: "code",
        lang: "typescript",
        code: `import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  if (auth.sesion()) return true;

  return inject(Router).createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};

// app.routes.ts
{ path: 'cuenta', component: Cuenta, canActivate: [authGuard] }`,
        caption: "Si hay sesión deja pasar; si no, redirige al login recordando a dónde quería ir.",
      },
      {
        type: "p",
        text: "Un guard es una función, así que puede usar `inject()` para pedir servicios. `state.url` es la URL a la que se quería entrar. `createUrlTree` arma la redirección a `/login?returnUrl=/cuenta`, y el login puede usar ese dato para devolver a la persona donde estaba.",
      },
      {
        type: "list",
        items: [
          "`canActivate`: se revisa antes de entrar a la ruta.",
          "`canMatch`: decide si la ruta siquiera aplica. Si falla, ni se descarga el código de una ruta lazy.",
          "`canActivateChild`: protege todas las rutas hijas de una vez.",
          "`canDeactivate`: pregunta antes de salir, útil si hay cambios sin guardar.",
        ],
      },
      {
        type: "check",
        question: "Tu panel de administración está protegido con un guard. Un usuario común abre las herramientas del navegador y lo desactiva. ¿Qué evita que vea los datos de otros usuarios?",
        options: [
          "Nada, por eso hay que esconder mejor el guard con nombres difíciles de encontrar.",
          "El backend: cada petición a la API debe verificar los permisos del usuario.",
          "El guard de `canMatch`, que corre en el router y no se puede desactivar desde el navegador.",
        ],
        answer: 1,
        explanation: "Todo el código del navegador se puede leer y modificar. Los guards mejoran la experiencia; la seguridad real es que el servidor no entregue datos a quien no tiene permiso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: redirigir al login con `returnUrl` apuntando al propio login. Después de ingresar, la persona vuelve al login y queda en un bucle. Si la URL empieza con `/login`, usa `/` como destino.",
      },
      { type: "h2", text: "Rutas hijas: un layout compartido" },
      {
        type: "p",
        text: "El panel de administración tiene un menú lateral fijo y, a la derecha, cambia el contenido: usuarios, pedidos, informes. Las rutas `children` resuelven eso: el componente padre tiene su propio `router-outlet` y los hijos aparecen adentro.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `{
  path: 'admin',
  component: LayoutAdmin,              // menú lateral + <router-outlet />
  canActivateChild: [rolGuard('admin')], // guard que revisa el rol
  children: [
    { path: 'usuarios', loadComponent: () => import('./admin/usuarios').then((m) => m.Usuarios) },
    { path: 'pedidos', loadComponent: () => import('./admin/pedidos').then((m) => m.Pedidos) },
    { path: '', pathMatch: 'full', redirectTo: 'usuarios' },
  ],
}`,
        caption: "/admin/usuarios y /admin/pedidos comparten el layout y el guard.",
      },
      {
        type: "diagram",
        caption: "El layout del panel contiene su propio outlet, donde aparece cada ruta hija.",
        layout: "nested",
        root: {
          label: "App",
          sub: "router-outlet principal",
          children: [
            {
              label: "LayoutAdmin",
              sub: "menú lateral + outlet propio",
              highlight: true,
              children: [{ label: "Usuarios", sub: "/admin/usuarios" }, { label: "Pedidos", sub: "/admin/pedidos" }],
            },
          ],
        },
      },
      {
        type: "p",
        text: "Un **resolver** es otra función de ruta: carga datos antes de mostrar la pantalla. Úsalo solo para datos rápidos e imprescindibles, porque la navegación espera a que termine. Para datos lentos es mejor entrar enseguida y mostrar un indicador de carga.",
      },
      {
        type: "try",
        prompt: "Escribe la lógica de un `canDeactivate` para un editor de perfil que tiene un signal `hayCambios`. Si hay cambios sin guardar, debe preguntar antes de salir.",
        answer: "Por ejemplo: `export const salirSinGuardar: CanDeactivateFn<EditorPerfil> = (editor) => !editor.hayCambios() || confirm('Tienes cambios sin guardar. ¿Salir igual?');`. Si no hay cambios devuelve `true` sin preguntar; si hay, la respuesta del cuadro decide.",
      },
      {
        type: "check",
        question: "Quieres que un usuario sin rol de administrador ni siquiera descargue el código del panel, que es pesado. ¿Qué guard usas en la ruta lazy?",
        options: [
          "`canDeactivate`, porque se ejecuta al final y corta la navegación antes de cargar nada.",
          "`canMatch`, porque si falla el router no usa esa ruta y no descarga su código.",
          "Ninguno: el código de una ruta lazy se descarga siempre, con o sin guard.",
        ],
        answer: 1,
        explanation: "Con `canMatch`, la ruta no coincide para quien no cumple la condición, así que su código lazy no se descarga. Igual recuerda: es una mejora de experiencia y rendimiento, no seguridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus pantallas ya tienen URL y protección. Ahora necesitan datos reales: la lista de productos está en un servidor. En la próxima lección vas a pedirla con `httpResource` y `HttpClient`.",
      },
    ],
    keyTakeaways: [
      "Un guard es una función que decide si se entra a una ruta o se redirige.",
      "Redirige al login con `returnUrl` para devolver a la persona donde estaba.",
      "Las rutas `children` comparten un layout con su propio `router-outlet`.",
      "Los guards son experiencia de usuario: la autorización real vive en el backend.",
    ],
    practice: ["angular-guard-de-autenticacion"],
  },
  {
    slug: "angular-httpclient-y-httpresource",
    title: "Hablar con una API: HttpClient y httpResource",
    summary: "Pide datos a una API con httpResource mostrando carga y errores, envía datos con HttpClient y aprende por qué los tipos de una respuesta no se verifican.",
    skillId: "angular",
    level: "intermedio",
    minutes: 8,
    module: "Navegación y datos del servidor",
    objective: "pedir datos a una API con `httpResource` o `HttpClient`, mostrar carga y errores, y no confiar a ciegas en los tipos.",
    blocks: [
      {
        type: "p",
        text: "La lista de productos ya no está escrita en el código: vive en un servidor, en `/api/productos`. Pedirla tarda un poco, a veces falla y cambia cuando la persona elige otra categoría. Tu pantalla tiene que mostrar «Cargando…», los productos o un error, según el caso.",
      },
      {
        type: "term",
        term: "API",
        definition: "la puerta por la que tu app le pide datos a un servidor o le envía cambios, mediante URLs como `/api/productos`. Responde en JSON, un formato de texto para datos.",
      },
      { type: "h2", text: "Leer datos con httpResource" },
      {
        type: "code",
        lang: "typescript",
        code: `import { httpResource } from '@angular/common/http';

export class Catalogo {
  categoria = signal('zapatillas');
  productos = httpResource<Producto[]>(
    () => \`/api/productos?categoria=\${this.categoria()}\`,
  );
}

// Plantilla:
// @if (productos.isLoading()) { <p>Cargando…</p> }
// @else if (productos.error()) { <p>No pudimos cargar los productos.</p> }
// @else if (productos.hasValue()) { @for (p of productos.value(); track p.id) { … } }`,
        caption: "httpResource pide los datos y vuelve a pedirlos cuando cambia un signal de la URL.",
      },
      {
        type: "p",
        text: "`httpResource` recibe una función que arma la URL. Como esa función lee `categoria()`, cuando la categoría cambia, la petición se repite sola. El resultado tiene signals listos para la plantilla: `isLoading()`, `error()`, `hasValue()` y `value()`. También tiene `reload()` para un botón «Reintentar».",
      },
      {
        type: "callout",
        tone: "info",
        text: "Para pedir datos, la app tiene que tener activado `provideHttpClient()` en `app.config.ts`. Los proyectos nuevos ya lo traen; en los viejos es lo primero que revisar si ves un error del tipo «no provider for HttpClient».",
      },
      {
        type: "check",
        question: "La persona cambia la categoría de «zapatillas» a «remeras». ¿Qué tienes que programar para que se carguen las remeras?",
        options: [
          "Nada más: como la URL lee el signal `categoria()`, `httpResource` vuelve a pedir los datos.",
          "Llamar a `productos.reload()` en cada cambio de categoría para repetir la petición.",
          "Recargar la página con la categoría nueva en la URL para que se pidan otra vez.",
        ],
        answer: 0,
        explanation: "`httpResource` sigue los signals que lee al armar la URL, igual que un `computed`. Cuando cambian, repite la petición. `reload()` es para repetir con la misma URL, como después de un error.",
      },
      { type: "h2", text: "Enviar datos con HttpClient" },
      {
        type: "p",
        text: "`httpResource` es para **leer**. Para crear, modificar o borrar (POST, PUT, DELETE) usas `HttpClient`. Sus métodos devuelven un **Observable**: una respuesta que va a llegar más tarde. Ojo: la petición no sale hasta que alguien se suscribe con `subscribe`.",
      },
      {
        type: "term",
        term: "Observable",
        definition: "un objeto que representa valores que llegan con el tiempo, como la respuesta de un servidor. No hace nada hasta que alguien se suscribe para recibirlos.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Injectable({ providedIn: 'root' })
export class PedidosApi {
  private http = inject(HttpClient);
  crear(pedido: NuevoPedido) { return this.http.post<Pedido>('/api/pedidos', pedido); }
}

// En un componente:
confirmar() {
  this.api.crear(this.borrador()).subscribe({
    next: (p) => this.router.navigate(['/pedidos', p.id]),
    error: () => this.mensaje.set('No pudimos crear el pedido. Prueba de nuevo.'),
  });
}`,
        caption: "El servicio arma la petición; el componente se suscribe y maneja la respuesta o el error.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un Observable es como un pedido por teléfono que todavía no hiciste. Tienes el número anotado, pero la pizza no sale hasta que llamas (`subscribe`). Y si llamas dos veces, llegan dos pizzas: cada suscripción hace una petición nueva.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`http.get<Producto[]>()` no verifica nada: el tipo es una promesa que tú haces. Si el servidor devuelve otra forma, TypeScript no se entera y el error aparece lejos, en la plantilla. Con APIs externas o poco estables, valida la respuesta con una librería de esquemas, como Zod.",
      },
      {
        type: "p",
        text: "Los errores llegan como `HttpErrorResponse`. Su `status` te dice qué pasó: `0` es un problema de red (sin conexión o bloqueo del navegador), los `4xx` son errores del pedido (como 404, no existe) y los `5xx`, del servidor.",
      },
      {
        type: "try",
        prompt: "Escribe qué mensaje mostrarías a la persona en cada caso: status 0, status 404 al abrir un producto y status 500 al pagar.",
        answer: "Status 0: «Parece que no tienes conexión. Revisa tu internet e intenta de nuevo». 404: «Este producto ya no existe» con un enlace al catálogo. 500: «Tuvimos un problema al procesar el pago. No se te cobró; intenta en unos minutos». Cada mensaje dice qué pasó y qué puede hacer la persona.",
      },
      {
        type: "check",
        question: "Escribiste `this.api.crear(pedido)` en el botón «Confirmar», sin `subscribe`. El servidor nunca recibe el pedido. ¿Por qué?",
        options: [
          "Porque `HttpClient` solo funciona con GET y para POST hace falta `fetch`.",
          "Porque el Observable no hace la petición hasta que alguien se suscribe.",
          "Porque falta `await` antes de la llamada y la función termina antes de enviar.",
        ],
        answer: 1,
        explanation: "Los Observables de `HttpClient` son perezosos: describen la petición, pero no la envían. Sin `subscribe` (o algo que se suscriba por ti), no sale nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los Observables sirven para mucho más que una respuesta: un buscador que espera a que la persona deje de escribir, o un botón que no debe enviar dos veces. En la próxima lección vas a ver lo esencial de RxJS.",
      },
    ],
    keyTakeaways: [
      "`httpResource` lee datos y da `isLoading()`, `error()` y `value()` como signals.",
      "Si la URL lee un signal, `httpResource` repite la petición cuando cambia.",
      "`HttpClient` devuelve Observables: la petición sale recién con `subscribe`.",
      "El tipo de una respuesta es una promesa tuya: valida las APIs poco confiables.",
    ],
  },
  {
    slug: "angular-rxjs-esencial",
    title: "RxJS esencial: flujos de eventos",
    summary: "Lee y escribe flujos con pipe y operadores, elige entre switchMap, concatMap y exhaustMap, y conviértelos en signals con toSignal.",
    skillId: "angular",
    level: "intermedio",
    minutes: 9,
    module: "Navegación y datos del servidor",
    objective: "leer y escribir un flujo con `pipe` y operadores, y elegir entre `switchMap`, `concatMap` y `exhaustMap`.",
    blocks: [
      {
        type: "p",
        text: "Haces un buscador de productos que consulta la API mientras la persona escribe «zapatillas». Si mandas una petición por cada letra, son once peticiones, y la respuesta de «zap» puede llegar después que la de «zapatillas» y mostrar resultados viejos. Necesitas esperar, descartar y cancelar.",
      },
      {
        type: "term",
        term: "RxJS",
        definition: "la librería que usa Angular para trabajar con Observables. Trae operadores para transformar, filtrar, esperar y combinar valores que llegan con el tiempo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una línea de producción. Los valores llegan por una cinta transportadora, uno detrás de otro. Cada **operador** es una estación: una descarta los repetidos, otra espera a que la cinta se detenga, otra transforma el producto. `pipe` es la cinta que une las estaciones en orden.",
      },
      { type: "h2", text: "pipe y operadores" },
      {
        type: "code",
        lang: "typescript",
        code: `export class Buscador {
  private api = inject(ProductosApi);
  texto = signal('');

  resultados = toSignal(
    toObservable(this.texto).pipe(
      debounceTime(300),            // espera 300 ms sin teclas
      map((q) => q.trim()),
      distinctUntilChanged(),       // ignora si no cambió
      switchMap((q) => q.length < 2 ? of([])
        : this.api.buscar(q).pipe(catchError(() => of([])))),
    ),
    { initialValue: [] },
  );
}`,
        caption: "Del signal al Observable, operadores en orden y de vuelta a un signal. of([]) crea un flujo que emite una lista vacía.",
      },
      {
        type: "list",
        items: [
          "`toObservable(this.texto)` convierte el signal en un flujo que emite cada valor nuevo.",
          "`debounceTime(300)` espera a que la persona deje de escribir 300 ms.",
          "`distinctUntilChanged()` descarta el valor si es igual al anterior.",
          "`switchMap` hace la búsqueda y **cancela** la anterior si llega otro texto.",
          "`toSignal` lo convierte en signal y se desuscribe solo cuando el componente desaparece.",
        ],
      },
      {
        type: "term",
        term: "Operador",
        definition: "una función de RxJS que recibe un flujo de valores y devuelve otro transformado: filtrado, demorado, convertido. Se encadenan dentro de `pipe`.",
      },
      {
        type: "check",
        question: "La persona escribe «zap», espera, y después escribe «zapatillas». La búsqueda de «zap» todavía no respondió. ¿Qué hace `switchMap`?",
        options: [
          "Espera a que termine «zap» y después busca «zapatillas», en orden.",
          "Cancela la búsqueda de «zap» y solo muestra la de «zapatillas».",
          "Muestra las dos respuestas mezcladas, según cuál llegue primero.",
        ],
        answer: 1,
        explanation: "`switchMap` se queda solo con lo último: cancela la petición en curso cuando llega un valor nuevo. Así una respuesta vieja nunca pisa a una nueva.",
      },
      { type: "h2", text: "Elegir el operador correcto" },
      {
        type: "compare",
        caption: "Qué hace cada operador cuando llega un valor nuevo mientras hay una petición en curso",
        columns: ["Qué hace", "Ideal para"],
        rows: [
          { label: "switchMap", values: ["Cancela la anterior", "Búsquedas y autocompletado"] },
          { label: "concatMap", values: ["Encola y ejecuta en orden", "Guardados que no deben mezclarse"] },
          { label: "exhaustMap", values: ["Ignora lo nuevo hasta terminar", "Botón de pagar o enviar"] },
          { label: "mergeMap", values: ["Ejecuta todo en paralelo", "Cargas independientes entre sí"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner `catchError` al final del flujo principal. El primer error de la API termina el flujo y el buscador deja de funcionar para siempre. Ponlo **dentro** del `switchMap`, como en el ejemplo: `this.api.buscar(q).pipe(catchError(() => of([])))`. Así falla solo esa búsqueda y el buscador sigue vivo.",
      },
      {
        type: "check",
        question: "Una persona impaciente toca «Pagar» cinco veces seguidas. ¿Qué operador evita cinco cobros?",
        options: [
          "`mergeMap`, porque procesa los toques en paralelo y termina más rápido.",
          "`exhaustMap`, porque ignora los toques nuevos mientras el primer pago está en curso.",
          "`switchMap`, porque cancela los anteriores y solo deja pasar el último toque.",
        ],
        answer: 1,
        explanation: "`exhaustMap` atiende el primer toque y descarta los demás hasta que termina. `switchMap` cancelaría en el navegador, pero el servidor podría haber recibido varias peticiones igual.",
      },
      { type: "h2", text: "No dejar suscripciones colgadas" },
      {
        type: "p",
        text: "Una suscripción a un flujo que no termina, como mensajes de un websocket o un temporizador, sigue viva aunque el componente desaparezca. Eso gasta memoria y ejecuta código de pantallas que ya no existen. Las salidas: `toSignal`, el pipe `async` en la plantilla o `takeUntilDestroyed()` antes de `subscribe`.",
      },
      {
        type: "try",
        prompt: "Tienes un flujo `notificaciones$` que emite mensajes para siempre. Quieres mostrar un aviso con cada uno mientras el componente exista. Escribe la suscripción en el constructor sin dejarla colgada.",
        answer: "`notificaciones$.pipe(takeUntilDestroyed()).subscribe((n) => this.avisos.mostrar(n.texto));`. `takeUntilDestroyed()` corta el flujo cuando el componente se destruye. Se usa en el constructor porque necesita un contexto de inyección.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Signals y RxJS no compiten. Los signals modelan **estado**: siempre hay un valor actual. RxJS modela **eventos en el tiempo**: esperar, cancelar, combinar. Usa signals por defecto y RxJS cuando el tiempo importa; `toSignal` y `toObservable` los conectan.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cada petición de tu app necesita lo mismo: el token de la sesión, un manejo común de errores, quizás un reintento. En la próxima lección vas a escribirlo una sola vez con interceptores.",
      },
    ],
    keyTakeaways: [
      "RxJS transforma flujos de valores con operadores encadenados en `pipe`.",
      "`switchMap` cancela, `concatMap` encola, `exhaustMap` ignora y `mergeMap` paraleliza.",
      "Pon `catchError` dentro del operador de aplanamiento para no romper el flujo.",
      "Evita suscripciones colgadas con `toSignal`, `async` o `takeUntilDestroyed()`.",
    ],
  },
  {
    slug: "angular-interceptores-http",
    title: "Interceptores: lo que pasa en cada petición",
    summary: "Escribe interceptores funcionales para agregar el token solo a tu API y manejar errores en un lugar, y entiende el orden de la cadena.",
    skillId: "angular",
    level: "intermedio",
    minutes: 8,
    module: "Navegación y datos del servidor",
    objective: "escribir un interceptor funcional que agregue un token solo a tu API y explicar el orden de la cadena.",
    blocks: [
      {
        type: "p",
        text: "Tu API pide un token de sesión en cada petición. Tienes treinta llamadas en diez servicios. Agregar el token a mano en cada una es repetitivo y, el día que te olvidas en una, esa pantalla falla. Lo mismo con los errores: si la sesión venció, todas deberían llevar al login.",
      },
      {
        type: "term",
        term: "Interceptor",
        definition: "una función por la que pasan todas las peticiones de `HttpClient` antes de salir y todas las respuestas al volver. Sirve para agregar datos o reaccionar en un solo lugar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de un aeropuerto. Todos los pasajeros pasan por los mismos puestos en orden: migraciones, seguridad, embarque. Ningún pasajero los organiza: el aeropuerto los pone en el camino. Los interceptores son esos puestos para cada petición de tu app.",
      },
      { type: "h2", text: "Agregar el token" },
      {
        type: "code",
        lang: "typescript",
        code: `import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  if (!token || !req.url.startsWith('/api')) return next(req);

  const conToken = req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } });
  return next(conToken);
};

// app.config.ts
provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]));`,
        caption: "Recibe la petición y next; clona con la cabecera nueva y sigue la cadena.",
      },
      {
        type: "list",
        items: [
          "`req` es la petición. Es **inmutable**: para cambiarla se hace una copia con `req.clone(...)`.",
          "`next(req)` la pasa al siguiente interceptor, o al servidor si no quedan más.",
          "`setHeaders` agrega cabeceras: datos extra que viajan con la petición, como el token.",
          "Si no hay token o la URL no es de tu API, la petición sigue sin cambios.",
        ],
      },
      {
        type: "term",
        term: "Cabecera (header)",
        definition: "un dato extra que viaja con una petición HTTP, aparte de su contenido. `Authorization` es la cabecera que lleva la prueba de que iniciaste sesión.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: agregar el token a **todas** las URLs. En cuanto tu app llama a una API externa, como un mapa o un servicio de pagos, le estás entregando el token de tus usuarios a un tercero. Agrégalo solo a las URLs de tu propia API.",
      },
      {
        type: "check",
        question: "Tu app pide datos a `/api/pedidos` y también al servicio externo `https://maps.ejemplo.com`. ¿A cuál debe agregarle el token el interceptor?",
        options: [
          "A las dos, para que ninguna petición falle por falta de autenticación.",
          "Solo a `/api/pedidos`, que es tu API: el servicio externo no debe recibir el token.",
          "A ninguna: el navegador agrega el token solo a cada petición que sale.",
        ],
        answer: 1,
        explanation: "El token es la llave de la cuenta de la persona. Mandarlo a un dominio ajeno es filtrarlo. Por eso el interceptor revisa la URL antes de agregarlo.",
      },
      { type: "h2", text: "El orden de la cadena" },
      {
        type: "diagram",
        caption: "La petición pasa por los interceptores en el orden del arreglo; la respuesta vuelve en orden inverso.",
        layout: "flow",
        nodes: [
          { label: "Componente", sub: "http.get(...)" },
          { label: "authInterceptor", sub: "primero: agrega el token", highlight: true },
          { label: "errorInterceptor", sub: "segundo: vigila errores" },
          { label: "Servidor", sub: "responde" },
        ],
      },
      {
        type: "p",
        text: "El primer interceptor del arreglo es el más externo: ve la petición primero y la respuesta al final. Un interceptor también puede no llamar a `next`, por ejemplo una caché que responde sin ir al servidor, o llamarlo de nuevo para reintentar.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) router.navigate(['/login']);
      return throwError(() => err);   // el error sigue hacia quien pidió
    }),
  );
};`,
        caption: "Si la sesión venció (401), lleva al login; el error sigue su camino.",
      },
      {
        type: "try",
        prompt: "Quieres un interceptor que, solo para peticiones GET, reintente dos veces si fallan. ¿Por qué no reintentarías también un POST que crea un pedido?",
        answer: "Porque un POST puede haber llegado al servidor aunque la respuesta se haya perdido. Reintentarlo podría crear el pedido dos veces. Los GET solo leen, así que repetirlos no cambia nada. Con RxJS: `next(req).pipe(retry({ count: req.method === 'GET' ? 2 : 0, delay: 500 }))`.",
      },
      {
        type: "check",
        question: "Configuraste `withInterceptors([logInterceptor, authInterceptor])`. `logInterceptor` registra las cabeceras de cada petición. ¿Ve el token?",
        options: [
          "Sí, porque los interceptores se ejecutan todos a la vez sobre la misma petición.",
          "No: `logInterceptor` va primero y ve la petición antes de que se le agregue el token.",
          "Sí, porque `HttpClient` agrega el token antes de que la petición entre a la cadena de interceptores.",
        ],
        answer: 1,
        explanation: "La petición recorre el arreglo en orden. Lo que agrega un interceptor solo lo ven los que vienen después. Si quieres registrar la petición final, el log va al final.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya lee y envía datos con criterio. Falta la otra fuente de datos más común: lo que escribe la persona. En el próximo módulo vas a construir formularios con validación.",
      },
    ],
    keyTakeaways: [
      "Un interceptor procesa todas las peticiones y respuestas de `HttpClient` en un lugar.",
      "Las peticiones son inmutables: se cambian con `req.clone(...)`.",
      "Agrega el token solo a las URLs de tu API, nunca a terceros.",
      "El primer interceptor del arreglo ve la petición primero y la respuesta al final.",
    ],
    practice: ["angular-cadena-de-interceptores"],
  },
];

export default lessons;
