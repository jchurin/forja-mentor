import type { Lesson } from "../../types";

/** Angular (formato guiado): lecciones 1–8. Ver docs/curriculum/angular.md */
const lessons: Lesson[] = [
  {
    slug: "angular-que-es-angular",
    title: "Qué es Angular y cuándo elegirlo",
    summary: "Entiende qué problema resuelve Angular con un caso real: una app grande, un equipo de muchas personas y la necesidad de que todo el código se parezca.",
    skillId: "angular",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve un framework como Angular y cuándo conviene elegirlo frente a una librería.",
    blocks: [
      {
        type: "p",
        text: "Imagina el home banking de un banco: login, cuentas, transferencias, tarjetas, préstamos y un panel para empleados. Lo construyen veinte personas durante años. Si cada una arma su parte a su manera, con herramientas distintas, al tiempo nadie entiende el código de nadie.",
      },
      {
        type: "p",
        text: "Las páginas web así ya no son documentos: son aplicaciones. Tienen pantallas, navegación, formularios con validaciones, datos que llegan de un servidor y permisos según quién entra. Escribir todo eso con JavaScript suelto es posible, pero cada equipo termina inventando su propia forma de hacerlo.",
      },
      {
        type: "term",
        term: "SPA (aplicación de una sola página)",
        definition: "una web que el navegador descarga una vez y que después cambia de pantalla sin recargar la página entera, como Gmail o el panel de un banco.",
      },
      { type: "h2", text: "Librería o framework" },
      {
        type: "p",
        text: "Para construir una SPA hay dos caminos. Con una **librería**, como React, eliges una pieza para la interfaz y sumas otras para navegar, pedir datos o validar formularios. Con un **framework**, como Angular, todas esas piezas vienen juntas y pensadas para encajar.",
      },
      {
        type: "term",
        term: "Framework",
        definition: "un conjunto de herramientas que ya trae una forma de organizar tu app: tú completas las partes y el framework decide cómo se conectan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como cocinar. Con una librería compras cada ingrediente y eliges tu receta. Con un framework te llega una caja de comida con todo medido y las instrucciones. Tienes menos libertad, pero cualquier persona que abra la caja sabe qué hacer. Donde se rompe la analogía: en Angular igual puedes sumar librerías externas cuando las necesitas.",
      },
      {
        type: "compare",
        caption: "Qué trae cada opción para una app con login, pantallas y formularios",
        columns: ["Angular (framework)", "Librería de interfaz"],
        rows: [
          { label: "Navegar entre pantallas", values: ["Incluido: el router", "Eliges y sumas una librería"] },
          { label: "Formularios y validación", values: ["Incluidos", "Eliges y sumas una librería"] },
          { label: "Pedir datos a un servidor", values: ["Incluido: HttpClient", "Usas fetch o sumas una librería"] },
          { label: "Herramientas de tests", values: ["Configuradas al crear el proyecto", "Las configuras tú"] },
          { label: "Dos proyectos de equipos distintos", values: ["Se parecen mucho", "Pueden ser muy diferentes"] },
        ],
      },
      {
        type: "check",
        question: "Una empresa va a construir un sistema interno de gestión que van a mantener cuatro equipos durante muchos años. ¿Por qué Angular puede ser una buena elección?",
        options: [
          "Porque es el único framework que permite hacer formularios con validaciones complejas y reutilizables.",
          "Porque trae las piezas principales integradas y una forma común de organizar el código entre equipos.",
          "Porque las apps de Angular no necesitan un servidor, así que no hay infraestructura que mantener.",
        ],
        answer: 1,
        explanation: "Formularios se pueden hacer con cualquier herramienta. La ventaja de Angular es la consistencia: todos usan el mismo router, los mismos formularios y la misma estructura, y eso facilita mantener el código durante años.",
      },
      { type: "h2", text: "Cómo se ve Angular" },
      {
        type: "p",
        text: "Una app Angular se arma con **componentes**: piezas de pantalla con su HTML y su lógica. Se escriben en TypeScript, que es JavaScript con tipos: anotaciones como `: string` que avisan si usas mal un dato antes de ejecutar nada. No hace falta entenderlo todo ahora; mira la forma:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-saludo',
  template: \`<h1>Hola, {{ nombre }}</h1>\`,
})
export class Saludo {
  nombre = 'Lucía';
}`,
        caption: "Un componente: una clase con datos y una plantilla HTML que los muestra.",
      },
      {
        type: "p",
        text: "La clase `Saludo` guarda el dato `nombre` y la plantilla lo muestra con `{{ nombre }}`. Si el dato cambia, la pantalla se actualiza sola. Esa es la idea central de Angular: tú describes qué mostrar y el framework se ocupa de mantener la pantalla al día.",
      },
      { type: "h2", text: "Cuándo no es la mejor opción" },
      {
        type: "p",
        text: "Para una página simple, como la landing de un evento o un blog, Angular es demasiado. Ahí alcanza con HTML y CSS, o con una herramienta pensada para sitios de contenido. Angular brilla en aplicaciones con muchas pantallas, lógica y personas trabajando a la vez.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Si viste Angular hace años, quizás recuerdes `NgModule`, Zone.js y mucho código repetido. El Angular actual es más simple: componentes independientes, signals y plantillas con `@if` y `@for`. Esta ruta enseña la forma moderna, la de Angular 22.",
      },
      {
        type: "try",
        prompt: "Piensa en tres apps que uses. Para cada una decide: ¿es un documento que se lee (un blog, una noticia) o una aplicación con pantallas y datos que cambian (un banco, una app de delivery)?",
        answer: "Por ejemplo: un diario online es mayormente contenido; el panel de tu banco y la app de pedidos de un supermercado son aplicaciones, con login, navegación y formularios. Las segundas son el tipo de proyecto donde Angular encaja bien.",
      },
      {
        type: "check",
        question: "Un amigo quiere publicar la página de su panadería: horarios, dirección y fotos. ¿Le recomendarías Angular?",
        options: [
          "Sí, siempre conviene usar un framework completo, aunque el sitio sea chico y casi no tenga lógica.",
          "No: es una página de contenido simple, y Angular está pensado para apps con muchas pantallas.",
          "Sí, porque sin un framework como Angular no se pueden mostrar fotos ni mapas.",
        ],
        answer: 1,
        explanation: "Angular suma estructura y herramientas que una página informativa no necesita. Elegir la herramienta según el problema es parte del trabajo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En la próxima lección vas a crear tu primer proyecto con el CLI de Angular, levantarlo en tu computadora y recorrer los archivos que lo hacen arrancar.",
      },
    ],
    keyTakeaways: [
      "Angular es un framework: trae router, formularios, HTTP y tests integrados.",
      "Su gran ventaja es la consistencia: proyectos de equipos distintos se parecen mucho.",
      "Una app Angular se arma con componentes escritos en TypeScript.",
      "Para páginas simples de contenido, Angular suele ser demasiado.",
    ],
  },
  {
    slug: "angular-tu-primer-proyecto",
    title: "Tu primer proyecto con el CLI",
    summary: "Crea un proyecto Angular con ng new, levántalo con ng serve y recorre los archivos que hacen arrancar la app: main.ts, app.config.ts y app.ts.",
    skillId: "angular",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un proyecto con `ng new`, levantarlo con `ng serve` y ubicar los archivos que arrancan la app.",
    blocks: [
      {
        type: "p",
        text: "Quieres empezar una app para gestionar los turnos de un consultorio. Antes de escribir una sola pantalla necesitas un proyecto configurado: TypeScript, un servidor para probar en tu compu, la forma de generar la versión final y las herramientas de tests. Armar todo eso a mano llevaría horas.",
      },
      {
        type: "term",
        term: "CLI",
        definition: "un programa que usas escribiendo comandos en la terminal. El de Angular se llama `ng` y crea, levanta, prueba y empaqueta tu proyecto.",
      },
      { type: "h2", text: "Crear y levantar el proyecto" },
      {
        type: "p",
        text: "Con Node.js instalado, instalas el CLI una vez y después creas proyectos con `ng new`. El comando te hace algunas preguntas, como qué tipo de estilos usar y si quieres renderizado en servidor. Para empezar, responde CSS y no.",
      },
      {
        type: "code",
        lang: "bash",
        code: `npm install -g @angular/cli   # instala el comando ng
ng new turnos                 # crea la carpeta turnos/
cd turnos
ng serve                      # http://localhost:4200
ng generate component pacientes/lista   # crea un componente`,
        caption: "Los comandos que vas a usar todos los días.",
      },
      {
        type: "p",
        text: "`ng serve` compila la app y la deja en `http://localhost:4200`. Cuando guardas un archivo, la página se actualiza sola. `ng generate component` crea los archivos de un componente nuevo con la estructura correcta, así no los escribes desde cero.",
      },
      {
        type: "check",
        question: "Cambiaste un texto en un componente con `ng serve` corriendo, pero no lo ves en el navegador. ¿Qué revisas primero?",
        options: [
          "Que guardaste el archivo y que la terminal de `ng serve` no muestra un error de compilación.",
          "Que reinstalaste el CLI con `npm install -g`, porque cada cambio necesita una versión nueva.",
          "Que creaste un proyecto nuevo con `ng new`, ya que el anterior deja de recompilar.",
        ],
        answer: 0,
        explanation: "`ng serve` recompila al guardar. Si hay un error de TypeScript o de plantilla, lo muestra en la terminal y en el navegador, y la página no se actualiza hasta que lo corrijas.",
      },
      { type: "h2", text: "Los archivos que arrancan la app" },
      {
        type: "diagram",
        caption: "Así arranca la app: main.ts toma el componente raíz y la configuración, y Angular lo dibuja en index.html.",
        layout: "flow",
        nodes: [
          { label: "index.html", sub: "contiene la etiqueta app-root" },
          { label: "main.ts", sub: "bootstrapApplication", highlight: true },
          { label: "app.config.ts", sub: "router, HTTP y más" },
          { label: "app.ts", sub: "el componente raíz" },
        ],
      },
      {
        type: "p",
        text: "El navegador carga `index.html`, que tiene una etiqueta vacía `app-root`. Después corre `main.ts`, que le pide a Angular arrancar con el componente raíz `App` y una configuración. Angular dibuja `App` dentro de esa etiqueta.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));

// src/app/app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient()],
};`,
        caption: "main.ts arranca la app; app.config.ts activa las piezas que usa toda la app.",
      },
      {
        type: "term",
        term: "Provider",
        definition: "una instrucción que le dice a Angular cómo entregar una herramienta a quien la pida. `provideRouter` y `provideHttpClient` activan el router y el cliente HTTP para toda la app.",
      },
      {
        type: "p",
        text: "En `app.config.ts` vive la lista de providers globales. Por ahora basta con saber que, si quieres usar el router o pedir datos a un servidor, primero se activa acá. Lo vas a ver con calma en las lecciones de servicios y de router.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en abrir un local. `index.html` es el edificio vacío, `main.ts` es quien abre la puerta el primer día, `app.config.ts` es la lista de servicios contratados (luz, internet, alarma) y `App` es el local con su vidriera.",
      },
      {
        type: "try",
        prompt: "Abre `src/app/app.ts` en un proyecto nuevo y busca la palabra `selector`. ¿Qué valor tiene? Después busca ese mismo texto en `src/index.html`.",
        answer: "El selector es `app-root`, y en `index.html` aparece la etiqueta `app-root`. Así se conecta todo: Angular busca en la página la etiqueta que coincide con el selector del componente raíz y lo dibuja ahí.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: copiar código de tutoriales viejos que usan `AppModule`, `NgModule` o `app.component.ts`. Los proyectos actuales no tienen módulos y el componente raíz se llama `app.ts`. Si un tutorial empieza creando un `AppModule`, está desactualizado.",
      },
      {
        type: "check",
        question: "Quieres usar el router de Angular en tu app. ¿Dónde lo activas?",
        options: [
          "En `index.html`, con una etiqueta script que cargue el router antes que la app.",
          "En la lista de providers de `app.config.ts`, con `provideRouter(routes)`.",
          "En cada componente, importando y configurando el router por separado.",
        ],
        answer: 1,
        explanation: "Las piezas que usa toda la app se activan una vez en `app.config.ts`. El proyecto nuevo ya trae `provideRouter` configurado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un proyecto que arranca. En la próxima lección vas a entender qué es exactamente un componente y cómo se usa uno dentro de otro para armar una pantalla.",
      },
    ],
    keyTakeaways: [
      "El CLI `ng` crea, levanta, genera y empaqueta proyectos Angular.",
      "`ng serve` deja la app en `localhost:4200` y la recompila al guardar.",
      "`main.ts` arranca la app con el componente raíz y la configuración de `app.config.ts`.",
      "Los providers globales, como el router y HTTP, se activan en `app.config.ts`.",
    ],
  },
  {
    slug: "angular-componentes-standalone",
    title: "Componentes: las piezas de la pantalla",
    summary: "Aprende la anatomía de un componente standalone: selector, plantilla, estilos e imports, y cómo usar un componente dentro de otro.",
    skillId: "angular",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear un componente standalone, usarlo desde otro con su selector y declarar lo que necesita en `imports`.",
    blocks: [
      {
        type: "p",
        text: "Mira la pantalla de una app de delivery: arriba un buscador, después una lista de restaurantes y cada restaurante en una tarjeta con foto, nombre y tiempo de entrega. Si escribes todo en un solo archivo, quedan cientos de líneas mezcladas. Y la tarjeta se repite veinte veces.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en bloques de construcción. Fabricas una pieza «tarjeta de restaurante» una vez y la encastras donde quieras: en la lista, en favoritos, en las ofertas. Cada componente es una de esas piezas: tiene su forma, su contenido y no se mezcla con las demás.",
      },
      {
        type: "term",
        term: "Componente",
        definition: "una pieza de la pantalla con su propio HTML, su estilo y su lógica. Se usa como si fuera una etiqueta HTML nueva.",
      },
      { type: "h2", text: "Anatomía de un componente" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Component } from '@angular/core';
@Component({
  selector: 'app-tarjeta-restaurante',
  template: \`
    <article class="tarjeta">
      <h3>{{ nombre }}</h3>
      <p>Llega en {{ minutos }} min</p>
    </article>
  \`,
  styles: \`.tarjeta { padding: 1rem; border-radius: 8px; }\`,
})
export class TarjetaRestaurante {
  nombre = 'Pizzería Don Tito';
  minutos = 25;
}`,
        caption: "Un componente standalone: el decorador describe la pieza y la clase guarda sus datos.",
      },
      {
        type: "term",
        term: "Decorador",
        definition: "una anotación que empieza con `@` y se pone sobre una clase para darle un papel. `@Component` convierte una clase común en un componente de Angular.",
      },
      {
        type: "list",
        items: [
          "`selector`: el nombre de la etiqueta con la que se usa el componente, por ejemplo `app-tarjeta-restaurante`.",
          "`template`: el HTML que dibuja. También puede ir en un archivo aparte con `templateUrl`.",
          "`styles`: el CSS del componente. Solo afecta a este componente, no al resto de la página.",
          "La clase: guarda los datos (`nombre`, `minutos`) y las funciones que usa la plantilla.",
        ],
      },
      {
        type: "check",
        question: "En el CSS de `TarjetaRestaurante` pusiste `h3 { color: red; }`. ¿Qué títulos se ponen rojos?",
        options: [
          "Todos los `h3` de la página, porque el CSS de cualquier componente es global.",
          "Solo los `h3` que están dentro de la plantilla de `TarjetaRestaurante`.",
          "Ninguno: Angular no permite estilos en componentes, solo en `styles.css`.",
        ],
        answer: 1,
        explanation: "Angular encapsula los estilos: reescribe los selectores CSS para que solo apliquen a ese componente. Así una tarjeta no rompe el diseño del resto de la app.",
      },
      { type: "h2", text: "Usar un componente dentro de otro" },
      {
        type: "p",
        text: "Para usar la tarjeta en la pantalla de inicio hacen falta dos cosas: escribir su etiqueta en la plantilla y declararla en `imports`. Cada componente dice qué otras piezas usa; por eso se llaman **standalone**: no dependen de un módulo que los agrupe.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { Component } from '@angular/core';
import { TarjetaRestaurante } from './tarjeta-restaurante';

@Component({
  selector: 'app-inicio',
  imports: [TarjetaRestaurante],
  template: \`
    <h1>Restaurantes cerca</h1>
    <app-tarjeta-restaurante />
    <app-tarjeta-restaurante />
  \`,
})
export class Inicio {}`,
        caption: "Inicio usa la tarjeta dos veces: la importa y escribe su etiqueta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir la etiqueta de un componente y olvidarte de agregarlo a `imports`. El compilador te avisa con un error del tipo «no es un elemento conocido». Léelo con calma: casi siempre indica qué falta importar.",
      },
      {
        type: "try",
        prompt: "La pantalla de un carrito tiene: un encabezado con el logo, la lista de productos (cada uno con foto, nombre, precio y botón de quitar) y un resumen con el total. Divídela en componentes. ¿Cuál se repite?",
        answer: "Una división razonable: `Encabezado`, `ListaCarrito`, `ItemCarrito` y `ResumenCarrito`. El que se repite es `ItemCarrito`, uno por producto. Una buena pista: si una parte se repite o tiene un nombre claro, merece su propio componente.",
      },
      { type: "h2", text: "Cómo organizar los archivos" },
      {
        type: "p",
        text: "En los proyectos actuales cada componente suele vivir en archivos con nombres cortos: `tarjeta-restaurante.ts` para la clase, `.html` para la plantilla y `.css` para los estilos. Conviene agruparlos por funcionalidad (`restaurantes/`, `carrito/`, `cuenta/`) y no por tipo de archivo.",
      },
      {
        type: "check",
        question: "Tu plantilla de `Inicio` muestra `<app-buscador />`, pero el navegador no dibuja nada y el compilador da un error. El componente `Buscador` existe. ¿Qué falta?",
        options: [
          "Agregar `Buscador` a `imports` en el decorador de `Inicio`.",
          "Copiar el HTML del buscador dentro de la plantilla de `Inicio`.",
          "Registrar `Buscador` con una etiqueta script en `index.html`.",
        ],
        answer: 0,
        explanation: "Cada componente standalone declara en `imports` las piezas que usa su plantilla. Sin eso, Angular no sabe qué es `app-buscador`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu tarjeta siempre muestra el mismo restaurante. En la próxima lección vas a ver cómo la plantilla muestra datos de la clase, cambia propiedades del HTML y reacciona a clics.",
      },
    ],
    keyTakeaways: [
      "Un componente es una pieza de pantalla con plantilla, estilos y una clase con datos.",
      "`@Component` define el `selector`, la plantilla, los estilos y los `imports`.",
      "Para usar un componente en otro, escribes su etiqueta y lo agregas a `imports`.",
      "Los estilos de un componente solo afectan a ese componente.",
    ],
  },
  {
    slug: "angular-plantillas-y-bindings",
    title: "Plantillas y bindings: datos y eventos",
    summary: "Conecta la clase con la plantilla: interpolación con {{ }}, property binding con [ ], event binding con ( ) y referencias con #.",
    skillId: "angular",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "mostrar datos con interpolación, asignar propiedades con `[ ]` y reaccionar a eventos con `( )`.",
    blocks: [
      {
        type: "p",
        text: "En una tienda online, el botón «Agregar al carrito» tiene que mostrar el precio del producto, desactivarse si no hay stock y, al hacer clic, sumar el producto. Todo eso depende de datos que están en la clase del componente. ¿Cómo los conecta la plantilla?",
      },
      {
        type: "term",
        term: "Binding",
        definition: "una conexión entre un dato de la clase y la plantilla. Cuando el dato cambia, Angular actualiza la pantalla; cuando pasa algo en la pantalla, Angular avisa a la clase.",
      },
      { type: "h2", text: "Tres formas de conectar" },
      {
        type: "code",
        lang: "html",
        code: `<!-- 1. Interpolación: muestra un dato como texto -->
<h3>{{ producto.nombre }}</h3>
<p>Precio: {{ producto.precio }}</p>

<!-- 2. Property binding: asigna una propiedad del elemento -->
<img [src]="producto.foto" [alt]="producto.nombre" />
<button [disabled]="producto.stock === 0">Agregar</button>

<!-- 3. Event binding: ejecuta código cuando pasa algo -->
<button (click)="agregar()">Agregar al carrito</button>`,
        caption: "Llaves dobles para texto, corchetes para propiedades y paréntesis para eventos.",
      },
      {
        type: "list",
        items: [
          "`{{ expresión }}` muestra el resultado como texto. Nunca lo interpreta como HTML.",
          "`[propiedad]=\"expresión\"` asigna una propiedad del elemento: `[disabled]`, `[src]`, `[value]`.",
          "`(evento)=\"código\"` escucha un evento, como `(click)` o `(input)`, y ejecuta lo que indiques.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los corchetes como una flecha que entra al HTML: el dato va de la clase hacia la pantalla. Los paréntesis son una flecha que sale: el evento va de la pantalla hacia la clase. Las llaves dobles son una ventanita para mirar un dato.",
      },
      {
        type: "check",
        question: "Quieres que el botón «Pagar» quede desactivado cuando el carrito está vacío. ¿Qué escribes?",
        options: [
          "`<button disabled=\"carrito.length === 0\">Pagar</button>`",
          "`<button [disabled]=\"carrito.length === 0\">Pagar</button>`",
          "`<button (disabled)=\"carrito.length === 0\">Pagar</button>`",
        ],
        answer: 1,
        explanation: "Con corchetes, Angular evalúa la expresión y asigna el resultado. Sin corchetes, el atributo recibe el texto literal y el botón queda siempre desactivado. Los paréntesis son para eventos, no para propiedades.",
      },
      { type: "h2", text: "Clases, estilos y el evento" },
      {
        type: "p",
        text: "Hay bindings especiales muy usados: `[class.agotado]=\"stock === 0\"` agrega o quita una clase CSS, `[style.width.px]=\"ancho\"` cambia un estilo con unidad y `[attr.aria-label]=\"etiqueta\"` asigna atributos de accesibilidad.",
      },
      {
        type: "p",
        text: "En un evento, `$event` trae la información de lo que pasó. Con `#nombre` creas una referencia a un elemento de la plantilla para leerlo sin pasar por la clase, algo práctico en casos simples:",
      },
      {
        type: "code",
        lang: "html",
        code: `<input #cupon placeholder="Código de descuento" />
<button (click)="aplicarCupon(cupon.value)">Aplicar</button>

<p [class.error]="mensajeError">{{ mensajeError ?? 'Sin errores' }}</p>
<p>Ciudad: {{ usuario?.direccion?.ciudad }}</p>`,
        caption: "#cupon da acceso al input; ?. evita errores si un dato todavía no existe.",
      },
      {
        type: "p",
        text: "El operador `?.` evita un error cuando un dato todavía no llegó: si `usuario` es `null`, muestra vacío en lugar de romper. Y `??` da un valor por defecto. Angular revisa los tipos de las plantillas al compilar, así que te avisa si accedes a algo que podría no existir.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: llamar a funciones pesadas desde la plantilla, como `{{ calcularTotal() }}` recorriendo mil productos. La plantilla se vuelve a evaluar seguido, y esa cuenta se repite. En la lección de `computed` vas a ver cómo calcularlo una sola vez.",
      },
      {
        type: "try",
        prompt: "Escribe la plantilla de un interruptor de modo oscuro: un botón que muestre «Activar» u «Oscuro activado» según un dato `oscuro`, que tenga la clase `activo` cuando `oscuro` es verdadero y que al hacer clic llame a `alternar()`.",
        answer: "Una solución: `<button [class.activo]=\"oscuro\" (click)=\"alternar()\">{{ oscuro ? 'Oscuro activado' : 'Activar' }}</button>`. Usa los tres tipos de binding: clase con corchetes, evento con paréntesis y texto con llaves dobles.",
      },
      {
        type: "check",
        question: "Un comentario de un usuario dice `<b>hola</b>`. Lo muestras con `{{ comentario }}`. ¿Qué ve la gente?",
        options: [
          "La palabra hola en negrita.",
          "El texto tal cual, con los símbolos `<b>` visibles.",
          "Nada, porque Angular borra el comentario al detectar HTML.",
        ],
        answer: 1,
        explanation: "La interpolación siempre muestra texto, nunca HTML. Es una protección de seguridad: así un usuario no puede inyectar código en tu página. Lo vas a ver a fondo en la lección de seguridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conectas datos y eventos. Ahora falta mostrar cosas solo a veces (un mensaje si el carrito está vacío) y repetir otras (una tarjeta por producto). Eso es el control flow, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`{{ }}` muestra datos como texto, nunca como HTML.",
      "`[propiedad]` lleva un dato de la clase al elemento; `(evento)` lleva un evento a la clase.",
      "`[class.x]`, `[style.x]` y `[attr.x]` cambian clases, estilos y atributos.",
      "`?.` y `??` evitan errores con datos que todavía no llegaron.",
    ],
  },
  {
    slug: "angular-control-flow-if-y-for",
    title: "Mostrar, ocultar y repetir: @if, @for y @switch",
    summary: "Muestra contenido según condiciones con @if y @switch, recorre listas con @for y track, y evita el error de usar track $index en listas que cambian.",
    skillId: "angular",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "mostrar contenido según una condición y recorrer listas con un `track` correcto.",
    blocks: [
      {
        type: "p",
        text: "La pantalla de pedidos de una app de delivery cambia según la situación: si está cargando, muestra un indicador; si no tienes pedidos, un mensaje; si tienes, una fila por pedido con su estado. La plantilla necesita decidir qué mostrar y repetir partes.",
      },
      {
        type: "term",
        term: "Control flow",
        definition: "los bloques de la plantilla que deciden qué se dibuja: `@if` para mostrar según una condición, `@for` para repetir y `@switch` para elegir entre varias opciones.",
      },
      { type: "h2", text: "Mostrar u ocultar con @if" },
      {
        type: "code",
        lang: "html",
        code: `@if (cargando) {
  <p>Cargando pedidos…</p>
} @else if (pedidos.length === 0) {
  <p>Todavía no hiciste pedidos.</p>
} @else {
  <p>Tienes {{ pedidos.length }} pedidos.</p>
}`,
        caption: "Solo se dibuja la rama cuya condición se cumple.",
      },
      {
        type: "p",
        text: "Lo que no cumple la condición no se oculta: directamente no existe en la página. Si un componente está dentro de un `@if` falso, ni siquiera se crea. Los bloques `@if`, `@for` y `@switch` vienen con Angular y no hace falta importarlos.",
      },
      {
        type: "check",
        question: "Quieres mostrar «Bienvenida, Ana» si hay usuario y un botón «Ingresar» si no. ¿Cuál es la forma correcta?",
        options: [
          "Dos `@if` separados, uno con `usuario` y otro con `usuario` también.",
          "Un `@if (usuario)` con el saludo y un `@else` con el botón.",
          "Un `@for` sobre el usuario.",
        ],
        answer: 1,
        explanation: "`@if` con `@else` expresa exactamente «una cosa u otra». Dos `@if` con la misma condición mostrarían las dos cosas juntas o ninguna.",
      },
      { type: "h2", text: "Repetir con @for" },
      {
        type: "code",
        lang: "html",
        code: `<ul>
  @for (pedido of pedidos; track pedido.id; let i = $index) {
    <li>{{ i + 1 }}. {{ pedido.restaurante }}: {{ pedido.estado }}</li>
  } @empty {
    <li>No hay pedidos.</li>
  }
</ul>`,
        caption: "Una fila por pedido; @empty se muestra si la lista está vacía.",
      },
      {
        type: "p",
        text: "`@for` dibuja el bloque una vez por elemento. `let i = $index` te da la posición, y `@empty` es lo que se ve si la lista está vacía. La parte más importante es `track`, que es obligatoria.",
      },
      {
        type: "term",
        term: "track",
        definition: "lo que identifica a cada elemento de una lista entre una actualización y otra, por ejemplo su `id`. Con eso Angular sabe qué fila es cuál.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un aula. Si la maestra identifica a cada alumno por el banco donde se sienta, cuando alguien se cambia de lugar confunde a todos. Si los identifica por su nombre, no importa dónde se sienten. `track pedido.id` es identificar por nombre; `track $index` es identificar por el banco.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `track $index` en una lista que se edita o se reordena. Si borras el primer pedido, Angular cree que cambiaron todos los demás y puede dejar datos de una fila en otra. Usa siempre un identificador estable del dato.",
      },
      { type: "h2", text: "Elegir entre varias opciones y variables locales" },
      {
        type: "p",
        text: "Cuando un valor puede tener varios estados, `@switch` es más claro que muchos `@if`. Y `@let` guarda un resultado en una variable de la plantilla para no repetir una expresión larga:",
      },
      {
        type: "code",
        lang: "html",
        code: `@let total = carrito.items.length;
<p>{{ total }} productos</p>

@switch (pedido.estado) {
  @case ('preparando') { <span>👩‍🍳 En cocina</span> }
  @case ('en-camino') { <span>🛵 En camino</span> }
  @default { <span>✅ Entregado</span> }
}`,
      },
      {
        type: "try",
        prompt: "Tienes una lista de notificaciones `notificaciones`, cada una con `id`, `texto` y `leida`. Escribe un `@for` que muestre cada texto, agregue la palabra «Nueva» solo en las no leídas y muestre «Estás al día» si no hay ninguna.",
        answer: "Una solución: `@for (n of notificaciones; track n.id) { <p>{{ n.texto }} @if (!n.leida) { <strong>Nueva</strong> }</p> } @empty { <p>Estás al día</p> }`. Fíjate en el `track n.id` y en el `@if` dentro del `@for`.",
      },
      {
        type: "check",
        question: "Una lista de tareas se puede reordenar arrastrando. Cada tarea tiene un `id` y un campo de texto editable. ¿Qué `track` usas?",
        options: [
          "`track $index`, porque es más simple y la posición identifica bien cada fila.",
          "`track tarea.id`, porque identifica a cada tarea aunque cambie de posición.",
          "`track tarea.texto`, porque es lo que se ve y distingue bien una tarea de la otra.",
        ],
        answer: 1,
        explanation: "El `id` no cambia cuando la tarea se mueve ni cuando editas su texto. Con `$index` las filas se confunden al reordenar, y el texto puede repetirse o cambiar mientras escribes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta acá los datos de tus componentes son fijos. En el próximo módulo vas a ver los **signals**: la forma en que Angular sabe que un dato cambió y qué parte de la pantalla actualizar.",
      },
    ],
    keyTakeaways: [
      "`@if` con `@else` muestra una rama u otra; lo que no se cumple no existe en la página.",
      "`@for` repite un bloque y `@empty` cubre la lista vacía.",
      "`track` es obligatorio: usa un identificador estable como `id`, no `$index` en listas que cambian.",
      "`@switch` elige entre varios estados y `@let` evita repetir expresiones.",
    ],
  },
  {
    slug: "angular-signals-estado-reactivo",
    title: "Signals: datos que avisan cuando cambian",
    summary: "Guarda estado en un signal, léelo llamándolo como función, cámbialo con set y update, y evita el error de mutar objetos y arrays.",
    skillId: "angular",
    level: "principiante",
    minutes: 8,
    module: "Datos que cambian",
    objective: "guardar estado en un signal, leerlo y cambiarlo con `set` y `update` sin mutarlo.",
    blocks: [
      {
        type: "p",
        text: "Tu botón «Agregar al carrito» suma productos, pero el contador del ícono del carrito no cambia. El dato cambió en la clase, pero Angular no se enteró. Para que la pantalla se actualice, Angular necesita saber **qué** dato cambió y **quién** lo está mostrando.",
      },
      {
        type: "term",
        term: "Signal",
        definition: "una caja que guarda un valor y avisa a quienes lo leen cuando cambia. Angular usa ese aviso para actualizar solo la parte de la pantalla que lo muestra.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un grupo de WhatsApp de la familia. Si cambias la fecha del asado en el grupo, todos los que están en él se enteran. Un signal es ese grupo: quien lo lee queda suscripto, y cuando el valor cambia, Angular avisa a cada parte de la pantalla que lo usa.",
      },
      { type: "h2", text: "Crear, leer y cambiar un signal" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Component, signal } from '@angular/core';
@Component({
  selector: 'app-contador-carrito',
  template: \`
    <span>🛒 {{ cantidad() }}</span>
    <button (click)="agregar()">Agregar</button>
    <button (click)="vaciar()">Vaciar</button>
  \`,
})
export class ContadorCarrito {
  cantidad = signal(0);

  agregar() { this.cantidad.update((n) => n + 1); }
  vaciar() { this.cantidad.set(0); }
}`,
        caption: "signal(0) crea la caja; cantidad() la lee; set y update la cambian.",
      },
      {
        type: "list",
        items: [
          "`signal(0)` crea un signal con valor inicial 0.",
          "`cantidad()` lo lee: se llama como una función, también en la plantilla.",
          "`set(0)` reemplaza el valor por otro.",
          "`update((n) => n + 1)` calcula el nuevo valor a partir del anterior.",
        ],
      },
      {
        type: "check",
        question: "En la plantilla escribiste `{{ cantidad }}` en lugar de `{{ cantidad() }}`. ¿Qué pasa?",
        options: [
          "Funciona igual: en las plantillas los paréntesis de un signal son opcionales.",
          "No muestra el número: estás mostrando la caja, no su contenido. Hay que llamarlo con `()`.",
          "Funciona, porque el compilador de Angular agrega los paréntesis automáticamente.",
        ],
        answer: 1,
        explanation: "Un signal es una función. Sin paréntesis no lo lees, y el compilador suele avisarte del error. Leerlo con `()` es también lo que le permite a Angular saber que esa parte de la pantalla depende de él.",
      },
      { type: "h2", text: "Objetos y arrays: no mutes, reemplaza" },
      {
        type: "p",
        text: "Un signal avisa cuando recibe un valor **distinto**. Con números o textos es fácil. Con arrays y objetos hay una trampa: si cambias algo adentro del array, sigue siendo el mismo array, y el signal no avisa a nadie.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `productos = signal<string[]>([]);

// ❌ Mal: modifica el mismo array; nadie se entera
agregarMal(p: string) { this.productos().push(p); }

// ✅ Bien: crea un array nuevo con lo anterior más el producto
agregar(p: string) { this.productos.update((lista) => [...lista, p]); }

// ✅ Quitar: filter también devuelve un array nuevo
quitar(p: string) { this.productos.update((lista) => lista.filter((x) => x !== p)); }`,
        caption: "signal<string[]> indica el tipo: un array de textos.",
      },
      {
        type: "p",
        text: "`signal<string[]>([])` le dice a TypeScript que el signal guarda un array de textos. `[...lista, p]` copia los elementos en un array nuevo y suma `p` al final. Esa forma de trabajar, crear copias en lugar de modificar, se llama **inmutabilidad**.",
      },
      {
        type: "term",
        term: "Mutar",
        definition: "modificar un objeto o array existente por dentro, por ejemplo con `push` o cambiando una propiedad. El objeto sigue siendo el mismo, aunque su contenido cambie.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Mutar un array o un objeto dentro de un signal es el error número uno al empezar. La pantalla no se actualiza y parece un bug de Angular. Si usas `push`, `splice` o asignas una propiedad directamente, cámbialo por `update` con una copia.",
      },
      {
        type: "try",
        prompt: "Tienes `usuario = signal({ nombre: 'Ana', ciudad: 'Lima' })`. Escribe cómo cambiar la ciudad a «Quito» sin mutar el objeto.",
        answer: "`this.usuario.update((u) => ({ ...u, ciudad: 'Quito' }))`. El `...u` copia todas las propiedades en un objeto nuevo y `ciudad: 'Quito'` reemplaza esa sola. Los paréntesis alrededor de las llaves hacen que la flecha devuelva el objeto.",
      },
      {
        type: "check",
        question: "Tu lista de favoritos usa `favoritos().push(nuevo)`. El dato se agrega (lo ves en la consola), pero la pantalla no cambia. ¿Por qué?",
        options: [
          "Porque `push` es lento y Angular no espera a que termine antes de redibujar la pantalla.",
          "Porque el array sigue siendo el mismo: el signal no recibió un valor nuevo y no avisó.",
          "Porque los signals no pueden guardar arrays, solo números, textos y objetos simples.",
        ],
        answer: 1,
        explanation: "El signal compara el valor nuevo con el anterior. Con `push` es el mismo array, así que no hay aviso. `favoritos.update((l) => [...l, nuevo])` crea un array nuevo y la pantalla se actualiza.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos datos se calculan a partir de otros: el total del carrito sale de los productos. En la próxima lección vas a ver `computed` para esos valores y `effect` para avisarle al mundo exterior que algo cambió.",
      },
    ],
    keyTakeaways: [
      "Un signal guarda un valor y avisa a quien lo lee cuando cambia.",
      "Se lee llamándolo, `cantidad()`, y se cambia con `set` o `update`.",
      "Con arrays y objetos, crea copias nuevas: mutar no avisa a nadie.",
      "Si la pantalla no se actualiza, busca primero un `push` o una asignación directa.",
    ],
  },
  {
    slug: "angular-computed-y-effect",
    title: "computed, effect y linkedSignal",
    summary: "Deriva valores con computed, sincroniza con el exterior usando effect, reinicia una selección con linkedSignal y evita copiar signals con effect.",
    skillId: "angular",
    level: "principiante",
    minutes: 9,
    module: "Datos que cambian",
    objective: "derivar valores con `computed`, sincronizar con el exterior usando `effect` y elegir cuál corresponde en cada caso.",
    blocks: [
      {
        type: "p",
        text: "El carrito tiene productos, y la pantalla muestra el subtotal, el costo de envío (gratis desde cierto monto) y el total. Podrías guardar esos tres números en signals y actualizarlos a mano cada vez que agregas algo. Hasta que un día te olvidas de uno y el total no coincide.",
      },
      {
        type: "term",
        term: "Valor derivado",
        definition: "un dato que se calcula a partir de otros y no se guarda por separado, como el total de un carrito a partir de sus productos.",
      },
      { type: "h2", text: "computed: calcular a partir de otros signals" },
      {
        type: "code",
        lang: "typescript",
        code: `import { computed, signal } from '@angular/core';

interface Item { nombre: string; precio: number; cantidad: number }

export class Carrito {
  items = signal<Item[]>([]);

  subtotal = computed(() =>
    this.items().reduce((suma, i) => suma + i.precio * i.cantidad, 0),
  );
  envio = computed(() => (this.subtotal() >= 30000 ? 0 : 2500));
  total = computed(() => this.subtotal() + this.envio());
}`,
        caption: "interface describe la forma de un item; computed calcula y se actualiza solo.",
      },
      {
        type: "p",
        text: "`interface Item` describe qué campos tiene cada producto, para que TypeScript avise si escribes mal uno. `computed` recibe una función que lee otros signals. Angular recuerda qué signals leyó y recalcula solo cuando alguno cambia. Nunca más te olvidas de actualizar el total.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una planilla de cálculo. En la celda del total escribes una fórmula que suma otras celdas. Cuando cambias un precio, el total se actualiza solo. `computed` es esa fórmula; los signals que lee son las celdas.",
      },
      {
        type: "p",
        text: "Además, `computed` es **perezoso** y **guarda el resultado**: no calcula hasta que alguien lo lee, y si sus signals no cambiaron, devuelve el valor guardado sin repetir la cuenta. Por eso es la forma correcta de evitar funciones pesadas en la plantilla.",
      },
      {
        type: "check",
        question: "La plantilla muestra `{{ total() }}` en tres lugares y nadie cambió el carrito. ¿Cuántas veces se ejecuta la suma?",
        options: [
          "Tres veces, una por cada lugar de la plantilla donde aparece `total()`.",
          "Una sola vez: `computed` guarda el resultado y lo reutiliza mientras sus signals no cambien.",
          "Ninguna: un `computed` no calcula nada hasta que llamas a una función que lo actualice.",
        ],
        answer: 1,
        explanation: "La primera lectura calcula y guarda el valor. Las siguientes lo reutilizan. Solo cuando cambia `items` el total se marca como viejo y se recalcula en la próxima lectura.",
      },
      { type: "h2", text: "effect: avisar al mundo exterior" },
      {
        type: "p",
        text: "A veces un cambio tiene que salir de Angular: guardar el carrito en el almacenamiento del navegador, registrar una métrica o actualizar una librería de mapas. Para eso existe `effect`: una función que se ejecuta de nuevo cada vez que cambian los signals que lee.",
      },
      {
        type: "term",
        term: "Efecto secundario",
        definition: "algo que tu código hace fuera de su propio cálculo: guardar en el navegador, escribir en la consola, llamar a otra librería.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { effect } from '@angular/core';

constructor() {
  effect(() => {
    // Se ejecuta al inicio y cada vez que cambia items()
    localStorage.setItem('carrito', JSON.stringify(this.items()));
  });
}`,
        caption: "Un effect se crea en el constructor y se apaga solo cuando el componente desaparece.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `effect` para copiar un signal en otro, como `effect(() => this.total.set(...))`. Eso es un valor derivado y debe ser un `computed`. Usar `effect` para esto genera actualizaciones de más y estados intermedios incorrectos.",
      },
      { type: "h2", text: "linkedSignal y untracked" },
      {
        type: "p",
        text: "Un caso intermedio: el método de envío elegido depende de la lista de métodos disponibles, pero la persona también puede cambiarlo. `linkedSignal` es un signal que puedes editar y que vuelve a calcularse cuando cambia su fuente. Y `untracked(() => x())` lee un signal sin quedar suscripto a él.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `metodos = signal(['Estándar', 'Exprés', 'Retiro en local']);
elegido = linkedSignal(() => this.metodos()[0]);

// La persona elige otro: this.elegido.set('Exprés')
// Si cambia la lista de métodos, elegido vuelve al primero`,
      },
      {
        type: "compare",
        caption: "Cuál usar en cada caso",
        columns: ["Herramienta", "Para qué"],
        rows: [
          { label: "Dato que cambia", values: ["signal", "Estado propio: el carrito, el filtro, el usuario"] },
          { label: "Cálculo a partir de otros", values: ["computed", "Total, cantidad de items, lista filtrada"] },
          { label: "Calculado pero editable", values: ["linkedSignal", "Opción elegida que se reinicia si cambia la lista"] },
          { label: "Salir de Angular", values: ["effect", "Guardar en el navegador, métricas, librerías externas"] },
        ],
      },
      {
        type: "try",
        prompt: "Tienes `productos` (un signal con una lista) y `busqueda` (un signal con texto). Quieres mostrar solo los productos cuyo nombre incluye la búsqueda. ¿Usas `computed` o `effect`? Escríbelo.",
        answer: "`computed`, porque es un valor derivado: `filtrados = computed(() => this.productos().filter((p) => p.nombre.toLowerCase().includes(this.busqueda().toLowerCase())))`. Se recalcula solo cuando cambian los productos o la búsqueda.",
      },
      {
        type: "check",
        question: "Cada vez que cambia el tema (claro u oscuro) quieres guardarlo en `localStorage` para recordarlo la próxima visita. ¿Qué usas?",
        options: [
          "Un `computed` que devuelve el tema y de paso lo escribe en `localStorage`.",
          "Un `effect` que lee el signal del tema y lo guarda en `localStorage`.",
          "Un `linkedSignal` del tema, que se sincroniza solo con `localStorage`.",
        ],
        answer: 1,
        explanation: "Guardar en `localStorage` es un efecto secundario: sale de Angular hacia el navegador. Para eso está `effect`. `computed` debe ser un cálculo puro, sin efectos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya calculas valores, pero falta presentarlos bien: un precio como `$ 32.500,00` o una fecha como «12 de marzo». Eso hacen los pipes, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`computed` calcula un valor a partir de otros signals y se actualiza solo.",
      "`computed` es perezoso y guarda el resultado mientras sus dependencias no cambien.",
      "`effect` es para efectos hacia fuera de Angular, no para copiar signals.",
      "`linkedSignal` es un derivado editable; `untracked` lee sin suscribirse.",
    ],
    practice: ["angular-signals-y-computed"],
  },
  {
    slug: "angular-pipes-formatear-datos",
    title: "Pipes: formatear datos en la plantilla",
    summary: "Formatea fechas, monedas y textos con los pipes de Angular y escribe un pipe puro propio para truncar títulos largos.",
    skillId: "angular",
    level: "principiante",
    minutes: 7,
    module: "Datos que cambian",
    objective: "formatear fechas, monedas y textos con pipes integrados y escribir un pipe puro propio.",
    blocks: [
      {
        type: "p",
        text: "Tu app muestra el precio `32500` y la fecha `2026-03-12T14:30:00Z`. Son datos correctos, pero nadie quiere leerlos así. La persona espera ver «$ 32.500» y «12 mar 2026». No quieres cambiar el dato: quieres cambiar cómo se muestra.",
      },
      {
        type: "term",
        term: "Pipe",
        definition: "una función que se usa en la plantilla con el símbolo `|` para transformar un valor antes de mostrarlo, sin modificar el dato original.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el envoltorio de un regalo. El regalo (el dato) no cambia; el envoltorio (el pipe) cambia cómo se presenta. Y puedes poner un envoltorio sobre otro: primero el papel, después el moño.",
      },
      { type: "h2", text: "Pipes que ya trae Angular" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Component, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-resumen-pedido',
  imports: [CurrencyPipe, DatePipe],
  template: \`
    <p>Total: {{ total() | currency: 'ARS' : 'symbol-narrow' }}</p>
    <p>Pedido el {{ fecha() | date: 'd MMM y, HH:mm' }}</p>
  \`,
})
export class ResumenPedido {
  total = signal(32500);
  fecha = signal(new Date('2026-03-12T14:30:00'));
}`,
        caption: "Los pipes se importan como cualquier pieza de la plantilla y reciben opciones después de los dos puntos.",
      },
      {
        type: "p",
        text: "Después del `|` va el nombre del pipe, y después de cada `:` una opción. `currency` recibe la moneda y cómo mostrar el símbolo; `date` recibe el formato. Otros muy usados: `uppercase`, `lowercase`, `percent` y `json`. Para que usen el idioma y los separadores de tu país, la app se configura con un idioma, por ejemplo `es-AR`.",
      },
      {
        type: "check",
        question: "Usas `{{ precio() | currency: 'ARS' }}` en la plantilla. ¿Qué pasa con el valor de `precio`?",
        options: [
          "Se convierte en texto y queda guardado así en el signal.",
          "No cambia: el pipe solo transforma lo que se muestra.",
          "Se redondea para siempre.",
        ],
        answer: 1,
        explanation: "Un pipe no modifica el dato. El signal sigue guardando el número, y puedes seguir sumándolo o comparándolo.",
      },
      { type: "h2", text: "Tu propio pipe" },
      {
        type: "p",
        text: "Los títulos de los productos a veces son larguísimos y rompen el diseño de las tarjetas. Quieres algo como `{{ titulo | truncar: 20 }}` que corte el texto y agregue «…». Un pipe propio es una clase con un método `transform`:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'truncar' })
export class TruncarPipe implements PipeTransform {
  transform(valor: string | null, limite = 20): string {
    if (!valor) return '';
    const letras = Array.from(valor);
    if (letras.length <= limite) return valor;
    return letras.slice(0, limite).join('').trimEnd() + '…';
  }
}`,
        caption: "name es lo que escribes en la plantilla; transform recibe el valor y las opciones.",
      },
      {
        type: "list",
        items: [
          "`@Pipe({ name: 'truncar' })` le da al pipe su nombre para la plantilla.",
          "`transform(valor, limite)` recibe el valor de la izquierda del `|` y las opciones.",
          "`string | null` dice que el valor puede ser texto o nulo, porque los datos a veces no llegaron.",
          "`Array.from(valor)` separa el texto en caracteres reales, así un emoji no se corta a la mitad.",
        ],
      },
      {
        type: "term",
        term: "Pipe puro",
        definition: "un pipe que, con la misma entrada, siempre devuelve el mismo resultado y no cambia nada afuera. Angular lo vuelve a ejecutar solo cuando cambia su entrada.",
      },
      {
        type: "p",
        text: "Los pipes son puros por defecto, y eso los hace eficientes: si el título no cambió, Angular reutiliza el resultado. Por eso un pipe no debe depender de cosas externas, como la hora actual, ni modificar datos: haría que la pantalla muestre valores viejos o inconsistentes.",
      },
      {
        type: "try",
        prompt: "¿Qué devuelve `transform('Zapatillas urbanas', 10)` con el pipe de arriba? Cuenta las letras con cuidado.",
        answer: "Las primeras 10 letras son «Zapatillas» (justo 10). Como el texto original es más largo, agrega «…» y queda «Zapatillas…». Si el corte cayera después de un espacio, `trimEnd()` lo quitaría para no dejar «Zapatillas …».",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un pipe es la mejor opción cuando la misma transformación se usa en muchas plantillas. Si el cálculo es propio de un solo componente o depende de varios signals, un `computed` suele ser más claro.",
      },
      {
        type: "check",
        question: "Quieres un pipe que muestre «hace 5 minutos» a partir de una fecha, y que cambie solo con el paso del tiempo. ¿Por qué no alcanza con un pipe puro?",
        options: [
          "Porque los pipes no pueden recibir fechas como entrada, solo textos y números.",
          "Porque un pipe puro solo se recalcula cuando cambia su entrada, y lo que cambia es la hora actual.",
          "Porque los pipes puros solo sirven para textos y «hace 5 minutos» necesita un componente.",
        ],
        answer: 1,
        explanation: "El resultado depende de algo externo (la hora), no solo de la entrada. Para eso conviene un signal con la hora actual que se actualice cada minuto y un `computed`, en lugar de un pipe puro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus componentes ya muestran datos que cambian. Pero cada uno tiene sus propios datos fijos. En el próximo módulo vas a ver cómo un componente padre le pasa datos a sus hijos y cómo los hijos le avisan al padre.",
      },
    ],
    keyTakeaways: [
      "Un pipe transforma cómo se muestra un valor con `|`, sin cambiar el dato.",
      "Angular trae pipes como `currency`, `date` y `uppercase`; se importan en `imports`.",
      "Un pipe propio es una clase con `@Pipe` y un método `transform`.",
      "Los pipes son puros: misma entrada, mismo resultado, sin efectos afuera.",
    ],
    practice: ["angular-pipe-truncar"],
  },
];

export default lessons;
