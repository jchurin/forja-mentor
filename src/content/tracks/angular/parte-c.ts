import type { Lesson } from "../../types";

/** Angular (formato guiado): lecciones 17–24. Ver docs/curriculum/angular.md */
const lessons: Lesson[] = [
  {
    slug: "angular-formularios-reactivos",
    title: "Formularios reactivos: el modelo en TypeScript",
    summary: "Construye un formulario de registro tipado con FormBuilder y Validators, conéctalo a la plantilla y muestra los errores en el momento justo.",
    skillId: "angular",
    level: "intermedio",
    minutes: 8,
    module: "Formularios",
    objective: "construir un formulario reactivo tipado con validadores integrados y mostrar errores en el momento justo.",
    blocks: [
      {
        type: "p",
        text: "El registro de una app de turnos pide nombre, email y clave. El email tiene que tener formato válido, la clave al menos 12 caracteres y nada puede quedar vacío. Además, el botón no debería enviar nada inválido y los errores tienen que aparecer en el momento justo, no mientras la persona recién empieza a escribir.",
      },
      {
        type: "term",
        term: "Formulario reactivo",
        definition: "un formulario cuyo modelo (los campos, sus valores y sus reglas) se define en TypeScript, y la plantilla solo se conecta a él. Es el enfoque más usado en equipos con Angular.",
      },
      {
        type: "term",
        term: "Control",
        definition: "cada campo del formulario: guarda su valor, sus reglas de validación y su estado, por ejemplo si es válido o si la persona ya lo tocó. Un grupo de controles es un `FormGroup`.",
      },
      { type: "h2", text: "El modelo en TypeScript" },
      {
        type: "code",
        lang: "typescript",
        code: `import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({ selector: 'app-registro', imports: [ReactiveFormsModule], templateUrl: './registro.html' })
export class Registro {
  private fb = inject(FormBuilder).nonNullable;
  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.maxLength(60)]],
    email: ['', [Validators.required, Validators.email]],
    clave: ['', [Validators.required, Validators.minLength(12)]],
  });

  enviar() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const datos = this.form.getRawValue();  // { nombre: string; email: string; clave: string }
  }
}`,
        caption: "Cada campo: valor inicial y lista de validadores. El tipo de los datos sale solo.",
      },
      {
        type: "list",
        items: [
          "`FormBuilder` es un ayudante para armar grupos y controles con menos código.",
          "`nonNullable` hace que al reiniciar el formulario los campos vuelvan a su valor inicial en lugar de `null`.",
          "`Validators.required`, `email`, `minLength` y `maxLength` son reglas que ya trae Angular.",
          "`getRawValue()` devuelve los datos tipados: TypeScript sabe que `email` es un texto.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una planilla de inscripción en papel con un empleado que la revisa. La planilla (la plantilla HTML) es solo donde se escribe. El empleado (el modelo en TypeScript) sabe qué casilleros son obligatorios y qué formato llevan, y marca los errores.",
      },
      {
        type: "check",
        question: "La persona toca «Crear cuenta» con el email vacío. ¿Qué hace `enviar()`?",
        options: [
          "Envía los datos igual y deja que el servidor decida si el email vacío es válido.",
          "Ve que el formulario es inválido, marca los campos como tocados para mostrar los errores y no envía.",
          "Borra todos los campos y vuelve a mostrar el formulario vacío desde el principio.",
        ],
        answer: 1,
        explanation: "`markAllAsTouched()` hace visibles los errores de todos los campos, incluso los que la persona no tocó. Así sabe qué completar.",
      },
      { type: "h2", text: "Conectar la plantilla" },
      {
        type: "code",
        lang: "html",
        code: `<form [formGroup]="form" (ngSubmit)="enviar()">
  <label for="email">Email</label>
  <input id="email" type="email" formControlName="email" autocomplete="email" />

  @let email = form.controls.email;
  @if (email.touched && email.hasError('required')) {
    <p class="error">El email es obligatorio.</p>
  } @else if (email.touched && email.hasError('email')) {
    <p class="error">Revisa el formato del email.</p>
  }

  <button type="submit">Crear cuenta</button>
</form>`,
        caption: "formGroup conecta el form; formControlName conecta cada campo por su nombre.",
      },
      {
        type: "p",
        text: "`[formGroup]` une la etiqueta `form` con el modelo y `formControlName` une cada campo por su nombre. `(ngSubmit)` llama a `enviar()` al enviar. `hasError('required')` pregunta si falla una regla concreta, y `touched` dice si la persona ya pasó por el campo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Muestra los errores cuando el campo está `touched` o después de intentar enviar. Mostrar «Email inválido» mientras la persona todavía escribe la primera letra frustra y no ayuda.",
      },
      {
        type: "p",
        text: "Si la cantidad de campos depende de la persona, como varios teléfonos o las líneas de un pedido, se usa `FormArray`: una lista de controles a la que sumas o quitas elementos con `push` y `removeAt`.",
      },
      {
        type: "try",
        prompt: "Agrega al formulario un campo `edad` obligatorio, que sea un número de al menos 18. ¿Qué validadores usas y cuál es el valor inicial?",
        answer: "Por ejemplo: `edad: [0, [Validators.required, Validators.min(18)]]`. `Validators.min` compara números (`minLength` es para el largo de un texto). Con `nonNullable`, el valor inicial 0 hace que el tipo sea `number`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La validación del navegador es experiencia de usuario, no seguridad. Cualquiera puede llamar a tu API sin pasar por el formulario. El servidor siempre tiene que validar de nuevo cada dato.",
      },
      {
        type: "check",
        question: "Quieres que la clave tenga al menos 12 caracteres. ¿Qué validador va en el campo?",
        options: [
          "`Validators.min(12)`, que cuenta los caracteres del texto",
          "`Validators.minLength(12)`, que mide el largo del texto",
          "`Validators.required(12)`, que exige al menos 12 caracteres",
        ],
        answer: 1,
        explanation: "`minLength` mide el largo de un texto. `min` compara el valor como número, así que con una clave no sirve. `required` solo exige que no esté vacío.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los validadores integrados cubren lo básico. Pero falta revisar que la clave y su confirmación coincidan o que el email no esté ya registrado. En la próxima lección vas a escribir tus propios validadores.",
      },
    ],
    keyTakeaways: [
      "En un formulario reactivo, los campos y sus reglas se definen en TypeScript.",
      "`FormBuilder.nonNullable` arma grupos tipados que se reinician a su valor inicial.",
      "`formGroup` y `formControlName` conectan la plantilla con el modelo.",
      "Muestra errores tras `touched` o al intentar enviar; el servidor valida siempre.",
    ],
  },
  {
    slug: "angular-validadores-propios",
    title: "Validadores propios: de campo, de grupo y asíncronos",
    summary: "Escribe validadores como funciones puras, compara dos campos con un validador de grupo y consulta al servidor sin saturarlo con un validador asíncrono.",
    skillId: "angular",
    level: "intermedio",
    minutes: 8,
    module: "Formularios",
    objective: "escribir un validador como función pura, validar reglas entre campos y consultar al servidor sin saturarlo.",
    blocks: [
      {
        type: "p",
        text: "Tu registro necesita reglas que Angular no trae: el usuario no puede tener espacios, la clave y su confirmación tienen que coincidir y el email no puede estar ya registrado. La tercera, además, solo la sabe el servidor.",
      },
      {
        type: "term",
        term: "Validador",
        definition: "una función que recibe un control y devuelve `null` si el valor es válido, o un objeto que describe el error, por ejemplo `{ sinEspacios: true }`.",
      },
      { type: "h2", text: "Un validador de campo" },
      {
        type: "code",
        lang: "typescript",
        code: `import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function sinEspacios(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value as string;
    if (!valor) return null;                 // vacío: eso lo decide required
    return /\\s/.test(valor) ? { sinEspacios: true } : null;
  };
}

// Uso: usuario: ['', [Validators.required, sinEspacios()]]`,
        caption: "Una función que devuelve el validador: así puede recibir opciones si las necesita.",
      },
      {
        type: "p",
        text: "El validador es una **función pura**: con el mismo valor, siempre da el mismo resultado y no cambia nada afuera. Por eso se prueba sin navegador: le pasas un control con un valor y miras qué devuelve. La expresión `/\\s/` busca cualquier espacio en el texto.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Convención de Angular: los validadores como `minLength` o `email` **ignoran los valores vacíos**. Decir que un campo es obligatorio es trabajo de `required`. Así cada regla hace una sola cosa y se combinan sin pisarse.",
      },
      {
        type: "check",
        question: "Un campo tiene `[Validators.required, Validators.minLength(8)]` y la persona lo deja vacío. ¿Qué errores tiene el control?",
        options: [
          "`{ required: true, minlength: {...} }`, porque falla las dos reglas.",
          "Solo `{ required: true }`, porque `minLength` ignora los valores vacíos.",
          "Ninguno, porque un campo vacío siempre es válido hasta que se envía el formulario.",
        ],
        answer: 1,
        explanation: "Angular junta los errores de todos los validadores del control, pero `minLength` no opina sobre un valor vacío. Así la persona ve un solo mensaje claro: «Este campo es obligatorio».",
      },
      { type: "h2", text: "Reglas entre campos: validador de grupo" },
      {
        type: "p",
        text: "Que la clave y la confirmación coincidan no es una regla de un campo: depende de dos. Por eso el validador se pone en el **grupo**, y recibe el grupo entero:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `export const coincidenClaves: ValidatorFn = (grupo) => {
  const clave = grupo.get('clave')?.value;
  const confirmar = grupo.get('confirmar')?.value;
  return clave && confirmar && clave !== confirmar ? { clavesDistintas: true } : null;
};

form = this.fb.group(
  { clave: ['', Validators.required], confirmar: ['', Validators.required] },
  { validators: [coincidenClaves] },
);
// Plantilla: @if (form.hasError('clavesDistintas')) { … }`,
        caption: "El error queda en el grupo, no en un campo: se consulta con form.hasError.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un control de equipaje. Cada valija se revisa por separado (validadores de campo). Pero «el pasajero lleva como máximo dos valijas» solo se puede revisar mirando todas juntas: eso es un validador de grupo.",
      },
      { type: "h2", text: "Preguntar al servidor: validador asíncrono" },
      {
        type: "term",
        term: "Validador asíncrono",
        definition: "un validador que necesita esperar una respuesta, como preguntarle al servidor si un email ya existe. Devuelve un Observable o una promesa con el error o `null`.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `export function emailDisponible(): AsyncValidatorFn {
  const api = inject(UsuariosApi);
  return (control) =>
    timer(400).pipe(                              // espera a que deje de escribir
      switchMap(() => api.existeEmail(control.value)),
      map((existe) => (existe ? { emailEnUso: true } : null)),
      catchError(() => of(null)),                 // si falla la red, no bloquea
    );
}

// Uso: email: ['', [Validators.required, Validators.email], [emailDisponible()]]`,
        caption: "Los asíncronos van en una tercera posición y solo corren si los síncronos pasan.",
      },
      {
        type: "p",
        text: "Mientras espera la respuesta, el control queda en estado `PENDING`: puedes mostrar «Comprobando…» y desactivar el envío con `form.pending`. El `timer(400)` evita una consulta por letra: si la persona sigue escribiendo, Angular cancela la validación anterior y empieza otra.",
      },
      {
        type: "try",
        prompt: "Escribe un validador `soloLetras()` que devuelva `{ soloLetras: true }` si el valor tiene algo que no sea una letra o un espacio, y que ignore los vacíos. Pista: `/^[\\p{L} ]+$/u` acepta letras de cualquier idioma, con acentos y ñ.",
        answer: "`export function soloLetras(): ValidatorFn { return (c) => !c.value || /^[\\p{L} ]+$/u.test(c.value) ? null : { soloLetras: true }; }`. Si está vacío devuelve `null` (eso es trabajo de `required`); si todo son letras o espacios, también; si no, el error.",
      },
      {
        type: "check",
        question: "Tu validador asíncrono consulta al servidor en cada letra y la API recibe cientos de pedidos. ¿Cuál es la mejor corrección?",
        options: [
          "Quitar el validador y confiar solo en lo que diga el servidor al enviar el formulario.",
          "Esperar un momento antes de consultar (como `timer(400)`) para preguntar cuando deja de escribir.",
          "Consultar cada 5 segundos aunque no cambie nada, así la cantidad de pedidos es fija.",
        ],
        answer: 1,
        explanation: "Esperar un poco antes de consultar, y cancelar si llega otro valor, reduce las peticiones a una por pausa. Otra opción es validar recién al salir del campo, con `updateOn: 'blur'`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Desde Angular 22 hay una forma nueva y estable de hacer formularios basada en signals. En la próxima lección vas a verla y a decidir cuándo conviene cada enfoque.",
      },
    ],
    keyTakeaways: [
      "Un validador es una función pura que devuelve `null` o un objeto de error.",
      "Los validadores ignoran vacíos: lo obligatorio lo decide `required`.",
      "Las reglas entre campos van en un validador de grupo.",
      "Los asíncronos consultan al servidor, dejan el control en `PENDING` y conviene demorarlos.",
    ],
    practice: ["angular-validadores-componibles"],
  },
  {
    slug: "angular-signal-forms",
    title: "Signal Forms: formularios con signals",
    summary: "Crea un formulario con form(), un modelo en un signal y reglas de validación con mensajes, y decide entre Signal Forms y formularios reactivos.",
    skillId: "angular",
    level: "intermedio",
    minutes: 7,
    module: "Formularios",
    objective: "crear un formulario con `form()` y reglas de validación, y decidir entre Signal Forms y formularios reactivos.",
    blocks: [
      {
        type: "p",
        text: "En los formularios reactivos, los valores viven en controles y los cambios llegan como Observables. El resto de tu app, en cambio, ya usa signals. Combinar los dos mundos pide conversiones. Signal Forms propone otra cosa: el formulario es un signal más.",
      },
      {
        type: "term",
        term: "Signal Forms",
        definition: "la API de formularios de Angular basada en signals, estable desde Angular 22. Partes de un signal con los datos y le agregas reglas de validación.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario de papel con un calco debajo. Lo que escribes arriba queda copiado al instante en la hoja de abajo (el modelo). Y el revisor marca los errores directamente sobre el calco. En Signal Forms, el modelo es ese calco: un signal que siempre tiene lo que la persona escribió.",
      },
      { type: "h2", text: "Crear el formulario" },
      {
        type: "code",
        lang: "typescript",
        code: `import { Component, signal } from '@angular/core';
import { form, FormField, required, email, minLength } from '@angular/forms/signals';
@Component({
  selector: 'app-login',
  imports: [FormField],
  templateUrl: './login.html',
})
export class Login {
  modelo = signal({ email: '', clave: '' });
  login = form(this.modelo, (campo) => {
    required(campo.email, { message: 'Ingresa tu email' });
    email(campo.email, { message: 'Ese email no parece válido' });
    minLength(campo.clave, 8, { message: 'Usa al menos 8 caracteres' });
  });
}`,
        caption: "El modelo es un signal común; form() le suma las reglas con su mensaje.",
      },
      {
        type: "p",
        text: "`modelo` es un signal con los datos iniciales. `form()` recibe ese signal y una función donde declaras las reglas: `campo.email` apunta al campo email. Cada regla lleva su mensaje, así la plantilla no tiene que traducir códigos de error.",
      },
      {
        type: "check",
        question: "La persona escribe su email en el campo conectado al formulario. ¿Dónde queda ese valor?",
        options: [
          "Solo en el elemento HTML del campo, hasta que la persona envía el formulario.",
          "En el signal `modelo`: el formulario lo mantiene sincronizado con lo que se escribe.",
          "En una copia interna del formulario que hay que pedir con `getRawValue()`.",
        ],
        answer: 1,
        explanation: "En Signal Forms el modelo es la fuente de verdad. Lo que se escribe actualiza `modelo`, y si cambias `modelo` desde el código, los campos lo muestran.",
      },
      { type: "h2", text: "La plantilla y el estado de cada campo" },
      {
        type: "code",
        lang: "html",
        code: `<form (submit)="entrar($event)">
  <input type="email" [formField]="login.email" />
  @if (login.email().touched() && login.email().invalid()) {
    @for (error of login.email().errors(); track error.kind) {
      <p class="error">{{ error.message }}</p>
    }
  }
  <input type="password" [formField]="login.clave" />
  <button type="submit">Entrar</button>
</form>`,
        caption: "[formField] conecta un input con su campo; login.email() da su estado como signals.",
      },
      {
        type: "p",
        text: "`[formField]` conecta el input con el campo. Al llamar `login.email()` obtienes su estado: `value()`, `touched()`, `invalid()` y `errors()`, todos signals. En `entrar(evento)` llamas a `evento.preventDefault()` para que el navegador no recargue la página y revisas `this.login().valid()` antes de enviar.",
      },
      {
        type: "p",
        text: "Para reglas propias existe `validate(campo, ...)`, que recibe el valor y devuelve un error con `kind` y `message`, o `null`. Es la misma idea de función pura que en la lección anterior.",
      },
      {
        type: "compare",
        caption: "Qué enfoque elegir",
        columns: ["Formularios reactivos", "Signal Forms"],
        rows: [
          { label: "Dónde están los datos", values: ["En controles, con valueChanges como Observable", "En un signal de modelo"] },
          { label: "Proyectos existentes", values: ["La gran mayoría del código actual", "Código nuevo desde Angular 22"] },
          { label: "Mensajes de error", values: ["Los arma la plantilla según el código de error", "Vienen con cada regla"] },
          { label: "Ecosistema", values: ["Muchas librerías y ejemplos", "Más nuevo, crece rápido"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: mezclar los dos enfoques en el mismo formulario o migrar todos los formularios viejos de golpe. En un equipo, sigue la convención del proyecto. Si arrancas uno nuevo con Angular 22 o posterior, Signal Forms es una muy buena opción.",
      },
      {
        type: "try",
        prompt: "Agrega al formulario de login un campo `recordarme` (verdadero o falso) sin reglas. ¿Qué cambias en el modelo y qué en la plantilla?",
        answer: "En el modelo: `signal({ email: '', clave: '', recordarme: false })`. En la plantilla: `<input type=\"checkbox\" [formField]=\"login.recordarme\" />`. No hace falta tocar la función de reglas, porque el campo no tiene validaciones.",
      },
      {
        type: "check",
        question: "Entras a un equipo cuya app tiene treinta formularios reactivos funcionando. Te piden uno nuevo de contacto. ¿Qué haces?",
        options: [
          "Migras los treinta a Signal Forms antes de empezar, para que todo quede moderno.",
          "Sigues la convención del equipo, o lo conversas antes de introducir Signal Forms.",
          "Lo haces con JavaScript sin Angular, así no tienes que elegir entre ninguno de los enfoques.",
        ],
        answer: 1,
        explanation: "Los dos enfoques son válidos. En un equipo, la consistencia vale más que la novedad: una migración grande se decide en conjunto y se hace de a poco.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes construir una app completa. El último módulo es sobre llevarla a producción: cómo decide Angular qué redibujar, renderizado en servidor, tests, seguridad y despliegue.",
      },
    ],
    keyTakeaways: [
      "Signal Forms parte de un signal de modelo y le suma reglas con `form()`.",
      "Cada regla lleva su mensaje; cada campo expone su estado como signals.",
      "`[formField]` conecta un input con su campo.",
      "En un equipo, sigue la convención del proyecto antes de cambiar de enfoque.",
    ],
  },
  {
    slug: "angular-deteccion-de-cambios",
    title: "Detección de cambios: OnPush y zoneless",
    summary: "Entiende cuándo Angular actualiza la pantalla en el modo actual sin Zone.js y con OnPush, por qué una vista no se refresca y cómo medir.",
    skillId: "angular",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "explicar cuándo Angular actualiza la pantalla, por qué una vista no se refresca y cómo medir qué se renderiza de más.",
    blocks: [
      {
        type: "p",
        text: "Copias de un tutorial un reloj que actualiza la hora cada segundo con `setInterval`. En tu proyecto la hora queda congelada. Otro compañero dice que en su proyecto viejo funcionaba. Ninguno de los dos está loco: Angular cambió cómo decide cuándo redibujar.",
      },
      {
        type: "term",
        term: "Detección de cambios",
        definition: "el proceso con el que Angular revisa qué datos cambiaron y actualiza las partes de la pantalla que los muestran.",
      },
      { type: "h2", text: "Antes y ahora" },
      {
        type: "p",
        text: "Durante años Angular usó **Zone.js**, una librería que se enteraba de cada temporizador, clic o respuesta del servidor y, después de cada uno, revisaba todos los componentes. Era cómodo, pero pesado. Hoy los proyectos nuevos son **zoneless**: Angular redibuja solo cuando recibe un aviso concreto.",
      },
      {
        type: "term",
        term: "Zoneless",
        definition: "el modo de Angular sin Zone.js, el predeterminado en proyectos nuevos desde Angular 21. La pantalla se actualiza cuando algo avisa, sobre todo un signal.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Antes, Angular era un guardia que recorría todo el edificio después de cada ruido, por si acaso. Ahora es un guardia que espera en su puesto y va solo a la puerta donde tocan el timbre. Los signals son los timbres.",
      },
      {
        type: "list",
        items: [
          "Cambia un signal que la plantilla lee.",
          "Ocurre un evento enlazado en la plantilla, como un `(click)`.",
          "Llega un input nuevo desde el padre.",
          "Emite un Observable mostrado con el pipe `async`, o alguien llama a `markForCheck()`.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `// ❌ La vista no se entera: nadie avisa a Angular
export class Reloj {
  hora = new Date();
  constructor() { setInterval(() => (this.hora = new Date()), 1000); }
}

// ✅ El signal avisa; DestroyRef limpia el intervalo al cerrar
export class RelojSignal {
  hora = signal(new Date());
  constructor() {
    const id = setInterval(() => this.hora.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }
}`,
        caption: "La propiedad común no avisa; el signal sí. Y el intervalo se apaga con el componente.",
      },
      {
        type: "check",
        question: "Un componente asigna `this.mensaje = 'Listo'` dentro de un `setTimeout`. En un proyecto zoneless, el texto no aparece. ¿Cuál es la corrección más idiomática?",
        options: [
          "Volver a instalar Zone.js en el proyecto para que detecte el temporizador.",
          "Guardar `mensaje` en un signal y hacer `this.mensaje.set('Listo')`.",
          "Recargar la página después del `setTimeout` para que se vea el texto nuevo.",
        ],
        answer: 1,
        explanation: "En zoneless, lo que avisa son los signals. Una propiedad común cambiada desde un temporizador no notifica a nadie. Convertirla en signal resuelve el problema de raíz.",
      },
      { type: "h2", text: "OnPush: revisar solo lo necesario" },
      {
        type: "p",
        text: "Con la estrategia **OnPush**, Angular solo revisa un componente cuando le llega uno de esos avisos, y no por cualquier cambio en otra parte de la app. Desde Angular 22 es la estrategia por defecto. Los proyectos que migran desde versiones viejas marcan los componentes antiguos con `ChangeDetectionStrategy.Eager`, el comportamiento anterior.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con OnPush, mutar un array que llega como input (`pedidos.push(nuevo)`) no actualiza la vista, porque el input sigue siendo el mismo array. Es la misma regla de los signals: crea copias nuevas en lugar de modificar.",
      },
      {
        type: "p",
        text: "En desarrollo, Angular revisa dos veces para asegurarse de que nada cambió durante el dibujo. Si un valor cambia entre las dos pasadas verás el error `NG0100`. No lo tapes con un `setTimeout`: avisa de un flujo de datos incorrecto, y casi siempre se arregla con un `computed`.",
      },
      { type: "h2", text: "Medir antes de optimizar" },
      {
        type: "p",
        text: "La extensión **Angular DevTools** tiene un profiler que muestra cuántas veces se dibuja cada componente y cuánto tarda. Las mejoras que más rinden suelen ser simples: `track` correcto en listas, paginar o virtualizar listas muy largas y mover cálculos repetidos a `computed`.",
      },
      {
        type: "term",
        term: "Virtualizar una lista",
        definition: "dibujar solo los elementos que se ven en pantalla y reemplazarlos al hacer scroll. Una lista de diez mil filas pasa a tener unas veinte dibujadas a la vez.",
      },
      {
        type: "try",
        prompt: "Una tabla de pedidos con 5.000 filas tarda mucho en aparecer y cada filtro congela la pantalla. Antes de tocar código, ¿qué revisarías y qué cambios probarías?",
        answer: "Primero mediría con el profiler de Angular DevTools. Después revisaría que el `@for` use `track pedido.id`, que el filtro sea un `computed` y no una función llamada desde la plantilla, y si las 5.000 filas hacen falta: paginación o una lista virtual (el CDK de Angular trae `ScrollingModule`) las reducen a las visibles.",
      },
      {
        type: "check",
        question: "Un compañero propone «optimizar» todos los componentes con trucos manuales sin haber medido nada. ¿Qué le respondes?",
        options: [
          "Que sí: cuanto más optimizado esté cada componente desde el principio, mejor.",
          "Que primero mida con el profiler: optimizar a ciegas suma complejidad sin garantía de mejora.",
          "Que mejor vuelva a Zone.js, que es más rápido que zoneless en la mayoría de las apps.",
        ],
        answer: 1,
        explanation: "Sin medir no sabes dónde está el problema. El profiler señala los componentes que se dibujan de más; ahí conviene concentrar el esfuerzo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La pantalla ya se actualiza de forma eficiente. Pero la primera carga sigue siendo una página en blanco hasta que llega el JavaScript. En la próxima lección vas a ver el renderizado en servidor.",
      },
    ],
    keyTakeaways: [
      "En zoneless, Angular redibuja al recibir avisos: signals, eventos, inputs, `async`.",
      "Una propiedad común cambiada desde un temporizador no avisa: usa un signal.",
      "OnPush es la estrategia por defecto desde Angular 22; `Eager` es la anterior.",
      "Mide con Angular DevTools antes de optimizar; `NG0100` indica un flujo de datos incorrecto.",
    ],
  },
  {
    slug: "angular-ssr-e-hidratacion",
    title: "SSR, prerender e hidratación",
    summary: "Elige por ruta entre prerender, servidor y cliente, entiende la hidratación incremental y evita los errores de código que corre en el servidor.",
    skillId: "angular",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "elegir por ruta entre prerender, servidor y cliente, y evitar los errores típicos de código que corre en el servidor.",
    blocks: [
      {
        type: "p",
        text: "Compartes por WhatsApp el enlace de un producto de tu tienda y la vista previa sale vacía. Google tampoco muestra bien tus páginas. ¿El motivo? El navegador recibe un HTML casi vacío y recién después de bajar y ejecutar el JavaScript aparece el contenido. Quien no ejecuta JavaScript ve una página en blanco.",
      },
      {
        type: "term",
        term: "SSR (renderizado en servidor)",
        definition: "generar el HTML completo de cada página en el servidor, para que el navegador lo muestre apenas llega, antes de que corra el JavaScript.",
      },
      {
        type: "term",
        term: "Hidratación",
        definition: "el paso en el que Angular toma el HTML que llegó del servidor y le conecta la lógica (clics, signals) sin volver a dibujarlo desde cero.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mueble que llega armado en lugar de en caja. Lo ves y lo usas como estante enseguida (el HTML del servidor). Después llega el técnico y le instala las luces y los cajones automáticos (la hidratación). Sin SSR, te llegan las piezas sueltas y tienes que esperar a que alguien lo arme.",
      },
      { type: "h2", text: "Un modo para cada ruta" },
      {
        type: "code",
        lang: "typescript",
        code: `// app.routes.server.ts (lo crea ng new --ssr o ng add @angular/ssr)
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },          // HTML fijo, generado en el build
  { path: 'productos/:id', renderMode: RenderMode.Server }, // HTML en cada visita
  { path: 'cuenta/**', renderMode: RenderMode.Client },     // solo en el navegador
  { path: '**', renderMode: RenderMode.Server },
];`,
        caption: "Prerender para lo estable, Server para lo dinámico que debe aparecer en buscadores (SEO), Client para lo privado.",
      },
      {
        type: "compare",
        caption: "Los tres modos de renderizado",
        columns: ["Cuándo se genera el HTML", "Ideal para"],
        rows: [
          { label: "Prerender", values: ["Una vez, al hacer el build", "Inicio, páginas institucionales, artículos"] },
          { label: "Server", values: ["En cada visita, en un servidor Node", "Productos con stock y precio que cambian"] },
          { label: "Client", values: ["En el navegador, como una SPA", "Área de cuenta y paneles con login"] },
        ],
      },
      {
        type: "check",
        question: "La página «Quiénes somos» cambia una vez por año. ¿Qué modo conviene?",
        options: [
          "Server, para que se genere en cada visita y esté siempre actualizada.",
          "Prerender: se genera una vez en el build y se sirve como archivo.",
          "Client, porque es más simple y el contenido casi nunca cambia.",
        ],
        answer: 1,
        explanation: "Si el contenido no cambia por visita, generarlo en cada una solo gasta servidor. Prerender lo genera una vez y un CDN (una red de servidores repartidos por el mundo que entregan archivos) lo sirve rapidísimo. Client la dejaría en blanco para buscadores.",
      },
      { type: "h2", text: "Hidratación incremental" },
      {
        type: "p",
        text: "Hidratar toda la página de una vez obliga a bajar el JavaScript de todo. Con **hidratación incremental**, activa por defecto desde Angular 22, cada bloque `@defer` se muestra con el HTML del servidor y recién baja su código cuando hace falta. Además, Angular guarda los clics que ocurren antes de hidratar y los repite después.",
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
        caption: "Las reseñas se hidratan al verse; la calculadora, cuando alguien la toca.",
      },
      { type: "h2", text: "El servidor no es un navegador" },
      {
        type: "p",
        text: "En el servidor no existen `window`, `document` ni `localStorage`. Si un componente los usa al crearse, el render en el servidor falla. Para código que necesita el navegador real usa `afterNextRender`, que solo corre en el navegador, o inyecta `DOCUMENT` en lugar de usar el global.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: mostrar `new Date()` o un número aleatorio en la plantilla. El servidor genera un valor y el navegador otro, el HTML no coincide y Angular reporta un error de hidratación (`NG0500`). Calcula esos valores de forma fija o muéstralos después de `afterNextRender`.",
      },
      {
        type: "try",
        prompt: "Un componente lee el tema guardado con `localStorage.getItem('tema')` al declararse. Con SSR, el servidor falla. ¿Cómo lo reescribes?",
        answer: "Mueve la lectura a `afterNextRender(() => this.tema.set(localStorage.getItem('tema') ?? 'claro'))` dentro del constructor, con `tema` como signal con un valor inicial. El servidor dibuja el tema por defecto y el navegador aplica el guardado al hidratar.",
      },
      {
        type: "check",
        question: "Activas SSR en todas las rutas, incluida el área privada de la cuenta. ¿Qué costo tiene?",
        options: [
          "Ninguno: SSR siempre es gratis porque el HTML se genera una sola vez al compilar.",
          "Un servidor Node que procesa cada visita, para páginas que los buscadores no van a indexar.",
          "Que el área de la cuenta deja de funcionar sin internet y se pierde lo que la persona estaba haciendo.",
        ],
        answer: 1,
        explanation: "SSR necesita un servidor que gasta CPU en cada visita. Para zonas con login, donde no importa aparecer en buscadores, el modo Client evita ese costo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con todo lo que construiste, necesitas una red de seguridad para cambiar código sin miedo. En la próxima lección vas a escribir tests de componentes, servicios HTTP y guards.",
      },
    ],
    keyTakeaways: [
      "SSR genera el HTML en el servidor; la hidratación le conecta la lógica en el navegador.",
      "Elige por ruta: Prerender para lo estable, Server para lo dinámico que deben ver los buscadores, Client para lo privado.",
      "`@defer (hydrate on ...)` hidrata bloques recién cuando hacen falta.",
      "En el servidor no hay `window`: usa `afterNextRender` y evita valores que cambian entre servidor y navegador.",
    ],
  },
  {
    slug: "angular-testing-con-testbed",
    title: "Testing: TestBed, inputs y HTTP falso",
    summary: "Escribe tests de un componente con setInput y whenStable, de un servicio HTTP con HttpTestingController y reemplaza dependencias con providers.",
    skillId: "angular",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "escribir tests de un componente, de un servicio HTTP y de un guard, sustituyendo los bordes del sistema.",
    blocks: [
      {
        type: "p",
        text: "Cambias cómo se calcula el envío del carrito y, sin darte cuenta, rompes el selector de cantidad. Te enteras por un cliente enojado. Con tests, te enterabas en segundos, antes de publicar. Angular viene preparado para eso: `ng test` ya funciona en un proyecto nuevo, con Vitest como herramienta por defecto.",
      },
      {
        type: "term",
        term: "TestBed",
        definition: "un entorno de Angular en miniatura para tests: crea componentes y servicios con sus dependencias, y te deja reemplazar las que quieras por versiones falsas.",
      },
      {
        type: "list",
        items: [
          "**Funciones puras** (validadores, pipes): tests directos, sin TestBed. Son los más rápidos.",
          "**Componentes**: los dibujas, interactúas como una persona y revisas lo que se ve.",
          "**Servicios con HTTP**: con un servidor falso que controlas.",
          "**Flujos críticos** (login, pago): tests de punta a punta con Playwright, en la ruta de Testing.",
        ],
      },
      { type: "h2", text: "Probar un componente" },
      {
        type: "code",
        lang: "typescript",
        code: `import { TestBed } from '@angular/core/testing';
import { Cantidad } from './cantidad';

describe('Cantidad', () => {
  it('no baja del mínimo', async () => {
    const fixture = TestBed.createComponent(Cantidad);
    fixture.componentRef.setInput('min', 2);
    fixture.componentRef.setInput('valor', 2);
    await fixture.whenStable();

    const [menos] = fixture.nativeElement.querySelectorAll('button');
    expect(menos.disabled).toBe(true);
  });
});`,
        caption: "setInput pasa inputs como lo haría un padre; whenStable espera a que la vista se actualice.",
      },
      {
        type: "p",
        text: "`createComponent` dibuja el componente. `setInput` le pasa inputs: no puedes asignarlos directamente porque son signals de solo lectura. `whenStable()` espera a que la pantalla se actualice. Después buscas el botón como lo vería una persona y revisas si está desactivado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un control de calidad de una fábrica de licuadoras. No abren el motor para mirar cada cable: la enchufan, aprietan los botones y miran si licúa. Un buen test de componente hace lo mismo: toca botones y mira la pantalla, no los detalles internos.",
      },
      {
        type: "check",
        question: "Un test llama directamente al método privado `calcular()` del componente y revisa su resultado. Al reorganizar el código, el test falla aunque la pantalla funciona igual. ¿Qué cambiarías?",
        options: [
          "Nada: es normal que los tests fallen cada vez que reorganizas el código.",
          "Probar el comportamiento visible: usar la plantilla y revisar lo que se muestra.",
          "Borrar el test, porque si la pantalla funciona igual ya no aporta nada.",
        ],
        answer: 1,
        explanation: "Un test atado a detalles internos falla con cada reorganización y no protege lo que importa. Probar lo que ve y hace la persona sobrevive a los cambios internos y falla solo cuando algo se rompe de verdad.",
      },
      { type: "h2", text: "HTTP sin servidor real" },
      {
        type: "code",
        lang: "typescript",
        code: `beforeEach(() => TestBed.configureTestingModule({
  providers: [provideHttpClient(), provideHttpClientTesting()],
}));

it('pide los pedidos del usuario', () => {
  const api = TestBed.inject(PedidosApi);
  const http = TestBed.inject(HttpTestingController);

  api.listar().subscribe((pedidos) => expect(pedidos.length).toBe(1));
  const req = http.expectOne('/api/pedidos');
  expect(req.request.method).toBe('GET');
  req.flush([{ id: 1 }]);   // responde como si fuera el servidor
  http.verify();            // falla si quedó alguna petición inesperada
});`,
        caption: "provideHttpClientTesting cambia el servidor real por uno que respondes tú.",
      },
      {
        type: "p",
        text: "`HttpTestingController` atrapa las peticiones: `expectOne` verifica que se pidió esa URL y `flush` responde con los datos que elijas. El orden importa: `provideHttpClientTesting()` va después de `provideHttpClient()`. Los guards e interceptores, que usan `inject()`, se prueban dentro de `TestBed.runInInjectionContext(() => ...)`.",
      },
      { type: "h2", text: "Reemplazar lo que no controlas" },
      {
        type: "p",
        text: "Usa versiones reales de tu propia lógica (servicios con signals, validadores) y reemplaza los **bordes**: HTTP, almacenamiento, la fecha actual. Para inyectar algo que no es una clase, como «la hora actual», se crea un `InjectionToken`:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `export const AHORA = new InjectionToken<() => Date>('AHORA', {
  providedIn: 'root',
  factory: () => () => new Date(),
});

// En el test: una hora fija, siempre la misma
TestBed.configureTestingModule({
  providers: [{ provide: AHORA, useValue: () => new Date('2026-03-12T10:00:00Z') }],
});`,
        caption: "El código pide inject(AHORA); en producción da la hora real y en el test, una fija.",
      },
      {
        type: "try",
        prompt: "Un servicio decide si un local de comida está abierto usando `new Date()` adentro. ¿Por qué ese test fallaría a algunas horas del día? ¿Cómo lo arreglas?",
        answer: "Porque el resultado depende de la hora en que corre el test: de día pasa y de noche falla. Se arregla pidiendo la hora con `inject(AHORA)` en lugar de `new Date()`, y en el test se provee una hora fija con `useValue`. Así el test da siempre el mismo resultado.",
      },
      {
        type: "check",
        question: "Un bug llegó a producción: el envío gratis no se aplicaba con montos exactos. ¿Cuál es el mejor orden de trabajo?",
        options: [
          "Corregir el código y publicar rápido, y después agregar un test si queda tiempo.",
          "Escribir primero un test que reproduzca el bug, corregir el código y ver que el test pasa.",
          "Agregar un comentario en el código que explique el caso de los montos exactos.",
        ],
        answer: 1,
        explanation: "El test que falla demuestra que entendiste el bug, y queda para siempre como protección: si alguien lo reintroduce, el test lo avisa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tests prueban que la app hace lo que debe. Falta asegurarte de que no haga lo que no debe: ejecutar código de un atacante. Eso es la próxima lección, de seguridad.",
      },
    ],
    keyTakeaways: [
      "TestBed arma un entorno de Angular para tests; `ng test` usa Vitest por defecto.",
      "Pasa inputs con `setInput` y espera la vista con `whenStable()`.",
      "`HttpTestingController` reemplaza el servidor: `expectOne`, `flush` y `verify`.",
      "Usa lógica real y reemplaza los bordes, como HTTP o la hora, con providers.",
    ],
  },
  {
    slug: "angular-seguridad-xss-y-xsrf",
    title: "Seguridad: XSS, sanitización y XSRF",
    summary: "Entiende qué hace Angular contra XSS, por qué bypassSecurityTrust es peligroso, cómo protege HttpClient contra XSRF y dónde guardar los tokens.",
    skillId: "angular",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "mostrar contenido de usuarios sin abrir un XSS, revisar un `bypassSecurityTrust` y explicar qué protege Angular por ti.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda deja que las personas escriban reseñas. Alguien publica una reseña con un pedacito de código escondido. Si tu página lo ejecuta, ese código corre con la sesión de cada visitante: puede leer sus datos, hacer compras en su nombre o robar su token.",
      },
      {
        type: "term",
        term: "XSS (cross-site scripting)",
        definition: "un ataque en el que alguien logra que tu página ejecute su código JavaScript, normalmente metiéndolo en un texto que tu app muestra.",
      },
      { type: "h2", text: "Lo que Angular hace por ti" },
      {
        type: "p",
        text: "Angular trata **todo dato como no confiable**. La interpolación `{{ }}` siempre muestra texto, nunca HTML. Y cuando enlazas a lugares peligrosos, como `[innerHTML]` o `[href]`, pasa el valor por un sanitizador que quita scripts, atributos como `onclick` y enlaces `javascript:`.",
      },
      {
        type: "term",
        term: "Sanitizar",
        definition: "limpiar un contenido quitándole las partes que podrían ejecutar código, y dejar solo las inofensivas, como negritas o párrafos.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `@Component({
  selector: 'app-resena',
  template: \`
    <p>{{ texto() }}</p>                    <!-- siempre texto -->
    <div [innerHTML]="htmlConFormato()"></div> <!-- HTML sanitizado -->
    <a [href]="sitioWeb()">Sitio del autor</a> <!-- javascript: bloqueado -->
  \`,
})
export class Resena {
  texto = input.required<string>();
  htmlConFormato = input.required<string>();
  sitioWeb = input.required<string>();
}`,
        caption: "Los tres bindings son seguros por defecto: Angular escapa o sanitiza.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la aduana de un aeropuerto. Todo lo que entra se revisa, y lo peligroso queda afuera. `bypassSecurityTrust` es un pase diplomático: lo que lo lleva entra sin revisión. Útil en casos muy contados, desastroso si se lo das a cualquiera.",
      },
      {
        type: "check",
        question: "Muestras el nombre de un usuario con `{{ usuario().nombre }}` y alguien se puso de nombre un script. ¿Qué pasa?",
        options: [
          "El script se ejecuta en la página de todos.",
          "Se ve el texto del script tal cual, sin ejecutarse.",
          "Angular detecta el script y borra la cuenta del usuario.",
        ],
        answer: 1,
        explanation: "La interpolación siempre inserta texto. Los símbolos se muestran pero no se interpretan como HTML, así que no hay nada que ejecutar.",
      },
      { type: "h2", text: "Cómo se abre un agujero" },
      {
        type: "code",
        lang: "typescript",
        code: `// ❌ XSS: el usuario controla el contenido
this.html = this.sanitizer.bypassSecurityTrustHtml(resena.html);

// ✅ Solo para un recurso concreto y validado
const ID_VIDEO = /^[A-Za-z0-9_-]{11}$/;
urlVideo(id: string) {
  if (!ID_VIDEO.test(id)) throw new Error('ID de video inválido');
  return this.sanitizer.bypassSecurityTrustResourceUrl(
    \`https://www.youtube-nocookie.com/embed/\${id}\`);
}`,
        caption: "bypassSecurityTrust apaga la protección: solo con valores validados de forma estricta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Busca `bypassSecurityTrust` en cada revisión de código y pide una justificación. También esquivan la protección `nativeElement.innerHTML = ...` y las librerías que escriben HTML en la página por su cuenta. Si necesitas mostrar HTML de usuarios, límpialo con una librería como DOMPurify en el servidor y enlázalo con `[innerHTML]`.",
      },
      {
        type: "try",
        prompt: "En una revisión de código ves `this.sanitizer.bypassSecurityTrustHtml(this.comentario())`, donde el comentario lo escribe cualquier usuario. ¿Qué le propones al autor?",
        answer: "Quitar el `bypassSecurityTrust` y enlazar el comentario con `[innerHTML]` para que Angular lo sanitice, o mostrarlo con `{{ }}` si no necesita formato. Si hace falta formato (negritas, listas), limpiarlo además con una lista blanca estricta en el servidor al guardarlo.",
      },
      { type: "h2", text: "XSRF y dónde guardar el token" },
      {
        type: "term",
        term: "XSRF (o CSRF)",
        definition: "un ataque en el que otra página hace que tu navegador envíe una petición a tu app usando tu sesión, por ejemplo una transferencia, sin que te des cuenta.",
      },
      {
        type: "p",
        text: "Si tu API usa cookies de sesión, `HttpClient` ayuda: lee la cookie `XSRF-TOKEN` y la envía en la cabecera `X-XSRF-TOKEN` en las peticiones que modifican datos hacia tu propio dominio. El servidor tiene que emitir esa cookie y verificar la cabecera. Las cookies de sesión deben ser `HttpOnly`, `Secure` y `SameSite`.",
      },
      {
        type: "p",
        text: "No guardes tokens de larga duración en `localStorage`: cualquier XSS los lee al instante. Y mantén Angular actualizado: el equipo publica parches de seguridad para las versiones con soporte. Una política de seguridad de contenido (CSP) suma una segunda barrera; la ves en la ruta de Seguridad.",
      },
      {
        type: "check",
        question: "Tu app guarda el token de sesión en `localStorage` y tiene un XSS en una página poco visitada. ¿Qué puede hacer un atacante?",
        options: [
          "Nada, porque la página es poco visitada y los atacantes buscan las más populares.",
          "Leer el token de `localStorage` desde su script y usar la cuenta de cada visitante.",
          "Solo cambiar los colores y textos de esa página, sin ningún acceso a datos de la cuenta.",
        ],
        answer: 1,
        explanation: "Un script inyectado puede leer todo `localStorage`. Con una cookie `HttpOnly`, el JavaScript no puede leer el token, y el daño de un XSS queda más acotado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app está probada y protegida. Falta el último paso: generar la versión final, hacer que cargue rápido y publicarla. Eso es la última lección, junto con los errores más comunes.",
      },
    ],
    keyTakeaways: [
      "Angular escapa la interpolación y sanitiza `[innerHTML]`, `[href]` y `[src]`.",
      "`bypassSecurityTrust` apaga la protección: solo con valores validados estrictamente.",
      "`HttpClient` envía el token XSRF; el servidor debe emitirlo y verificarlo.",
      "No guardes tokens en `localStorage`; la autorización real vive en el servidor.",
    ],
  },
  {
    slug: "angular-build-despliegue-y-errores-comunes",
    title: "Build, despliegue y errores comunes",
    summary: "Genera el build de producción, achica la carga inicial con @defer y rutas lazy, publica la app sin errores 404 y reconoce los errores más comunes.",
    skillId: "angular",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "generar el build, achicar la carga inicial con `@defer`, desplegar la app y reconocer los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: "Tu app funciona en `localhost:4200`. Ahora tiene que estar en internet, cargar rápido en un celular con datos móviles y no romperse cuando alguien recarga la página en `/productos/12`. Lo que corre `ng serve` no es lo que se publica.",
      },
      {
        type: "term",
        term: "Build",
        definition: "la versión final de la app, generada con `ng build`: archivos optimizados y comprimidos, listos para publicar en un servidor.",
      },
      { type: "h2", text: "Generar y achicar el build" },
      {
        type: "code",
        lang: "bash",
        code: `ng build                          # genera dist/tienda/browser
ng build --base-href /tienda/     # si la app vive en una subcarpeta`,
      },
      {
        type: "p",
        text: "`ng build` genera archivos listos en `dist/`. El proyecto trae **presupuestos** de tamaño en `angular.json`: si el JavaScript inicial crece demasiado, el build avisa o falla. Tómalo en serio: cada kilobyte se descarga en celulares con mala conexión.",
      },
      {
        type: "p",
        text: "Las dos herramientas para achicar la carga inicial ya las conoces en parte: las rutas con `loadComponent` y los bloques `@defer`, que separan una parte de la plantilla en otro archivo y la bajan recién cuando hace falta.",
      },
      {
        type: "code",
        lang: "html",
        code: `@defer (on viewport) {
  <app-comentarios [productoId]="id()" />
} @placeholder {
  <p>Comentarios…</p>
} @loading (minimum 300ms) {
  <app-spinner />
} @error {
  <p>No pudimos cargar los comentarios.</p>
}`,
        caption: "Los comentarios se descargan cuando aparecen en pantalla; mientras tanto, se ve el placeholder.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una mudanza. No necesitas llevar todo el primer día: llevas la cama y la cocina, y las cajas del altillo llegan cuando las necesitas. `@defer` y las rutas lazy son esas cajas que llegan después.",
      },
      {
        type: "check",
        question: "La ficha de producto tiene un mapa pesado al final de la página, que mucha gente nunca ve. ¿Qué haces?",
        options: [
          "Nada: todo el código de la ficha debe cargar al principio para que no haya saltos.",
          "Envolver el mapa en `@defer (on viewport)` para que su código baje cuando se ve.",
          "Borrar el mapa, porque cualquier componente pesado frena toda la página.",
        ],
        answer: 1,
        explanation: "Con `@defer`, quien nunca llega al final no descarga el código del mapa. La primera carga queda más liviana para todos.",
      },
      { type: "h2", text: "Publicar sin errores 404" },
      {
        type: "p",
        text: "Sin SSR, el build es un conjunto de archivos estáticos que puedes subir a cualquier hosting estático o CDN. Hay un detalle clave: si alguien recarga `/productos/12`, el servidor busca un archivo con ese nombre, no lo encuentra y responde 404. Hay que configurarlo para que devuelva `index.html` en las rutas de la app.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nada de lo que está en el frontend es secreto. Los archivos de configuración y las variables del build terminan en el JavaScript que cualquiera descarga. Las claves de APIs privadas van en tu backend, nunca en la app Angular.",
      },
      {
        type: "p",
        text: "Con SSR, el build incluye además un servidor Node que hay que ejecutar (por ejemplo, `node dist/tienda/server/server.mjs`) en una plataforma que soporte procesos Node. Las páginas en modo Prerender igual pueden servirse desde un CDN.",
      },
      { type: "h2", text: "Errores que vas a ver" },
      {
        type: "compare",
        caption: "Errores comunes, qué significan y cómo se arreglan",
        columns: ["Qué significa", "Cómo se arregla"],
        rows: [
          { label: "«no es un elemento conocido»", values: ["Usas un componente que no importaste", "Agrégalo a `imports` del componente"] },
          { label: "NG0203", values: ["`inject()` fuera de un contexto de inyección", "Llámalo en un campo o el constructor"] },
          { label: "La pantalla no se actualiza", values: ["Mutaste un array u objeto, o no usas un signal", "Crea copias con `update` y usa signals"] },
          { label: "NG0100", values: ["Un valor cambió durante el dibujo", "Pasa ese cálculo a un `computed`"] },
          { label: "404 al recargar una ruta", values: ["El hosting no conoce las rutas de la app", "Que devuelva `index.html` en esas rutas"] },
        ],
      },
      {
        type: "try",
        prompt: "Publicaste la app en `https://ejemplo.com/tienda/`. La página carga en blanco y la consola dice que no encuentra `main.js`, que busca en `https://ejemplo.com/main.js`. ¿Qué pasó?",
        answer: "La app vive en una subcarpeta, pero se generó pensando que estaba en la raíz. Hay que hacer el build con `ng build --base-href /tienda/`, para que los archivos se busquen dentro de `/tienda/`.",
      },
      {
        type: "check",
        question: "Un compañero quiere poner la clave privada de la API de pagos en la configuración de Angular «porque el build la esconde». ¿Qué le dices?",
        options: [
          "Que está bien: el build comprime y renombra el código, así que nadie puede encontrarla.",
          "Que cualquier valor del frontend se puede leer en el navegador: la clave va en el backend.",
          "Que mejor la guarde en `localStorage`, donde no queda escrita dentro de los archivos del build.",
        ],
        answer: 1,
        explanation: "El build optimiza el código, pero no lo cifra: cualquiera puede abrir los archivos descargados y leer la clave. Las operaciones con claves privadas se hacen en el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes construir, probar, proteger y publicar una app Angular como en un equipo real. Para seguir, practica con los ejercicios y profundiza en las rutas de Testing y Seguridad.",
      },
    ],
    keyTakeaways: [
      "`ng build` genera la versión final; los presupuestos avisan si crece demasiado.",
      "`@defer` y las rutas lazy bajan código recién cuando hace falta.",
      "En hosting estático, las rutas de la app deben devolver `index.html`.",
      "Nada del frontend es secreto: las claves privadas viven en el backend.",
    ],
  },
];

export default lessons;
