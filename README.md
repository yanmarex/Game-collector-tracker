# 🎮 Video Game Collector Tracker

Tu estantería de videojuegos en un solo archivo HTML: registra lo que juegas, lo que terminaste, lo que espera en el backlog y lo que quieres comprar. Sin cuentas, sin servidor y sin enviar tus datos a ningún sitio.

🌐 [English](README.en.md) · **Español**

## Índice

1. [Primeros pasos](#primeros-pasos)
2. [Registrar un juego](#registrar-un-juego)
3. [Vistas, búsqueda y filtros](#vistas-búsqueda-y-filtros)
4. [Lista de deseados](#lista-de-deseados)
5. [Temporizador y diario de sesiones](#temporizador-y-diario-de-sesiones)
6. [Estadísticas](#estadísticas)
7. [Metas y logros](#metas-y-logros)
8. [Rankings: tier list y top personal](#rankings-tier-list-y-top-personal)
9. [¿Qué juego del backlog? y retos](#qué-juego-del-backlog-y-retos)
   - [Perfil público](#perfil-público-de-solo-lectura)
10. [Listas personalizadas y selección en lote](#listas-personalizadas-y-selección-en-lote)
11. [Copias de seguridad](#copias-de-seguridad)
    - [Deshacer y rehacer](#deshacer-y-rehacer)
12. [Papelera](#papelera)
13. [Idioma](#idioma)
14. [Atajos de teclado](#atajos-de-teclado)
15. [Privacidad y dónde se guardan los datos](#privacidad-y-dónde-se-guardan-los-datos)
16. [Despliegue](#despliegue)
17. [Preguntas frecuentes](#preguntas-frecuentes)

---

## Primeros pasos

1. Abre `game-collector-tracker.html` en tu navegador (doble clic, o desde tu hosting si ya lo desplegaste).
2. Pulsa **+ Nuevo juego** (o la tecla `N`) y registra tu primer juego.
3. Haz clic en el lápiz junto a «El backlog de **Jugador**» para poner tu nombre.
4. En la esquina superior derecha tienes tres botones: **compartir resumen** (copia un texto con tus números), **sonido** (efectos on/off) y **tema claro/oscuro**.

El panel superior (HUD) muestra de un vistazo el total de juegos, completados, jugando, backlog y horas jugadas.

Hay **tema oscuro** y **tema claro**; cámbialo con el botón de la esquina superior derecha.

La app funciona también en el móvil.

---

## Registrar un juego

Pulsa **+ Nuevo juego** (`N`). Solo el **título** es obligatorio; el resto es opcional.

| Campo | Para qué sirve |
|---|---|
| **Título y carátula** | Al escribir el título aparecen sugerencias; puedes buscar la carátula con [RAWG.io](https://rawg.io/apidocs) (necesitas una API key gratuita, solo se pide la primera vez) o dejarla vacía. |
| **Consola / Ownership** | Plataforma y si lo tienes en físico, digital o suscripción. |
| **Rating** | De 1 a 5 estrellas. También puedes puntuar por categorías: historia, jugabilidad, gráficos y música. |
| **Horas jugadas** | Horas «base». Las sesiones que registres se suman aparte. |
| **Duración media estimada** | Se rellena sola al elegir una sugerencia de RAWG; alimenta la sugerencia de «¿Qué juego?». |
| **Estado** | Completado, Jugando, Backlog o Deseado. |
| **Fechas** | Inicio y fin. Al marcar un juego como completado, la fecha de fin se rellena con hoy. |
| **Edición y saga** | Marca si es **edición coleccionista**, si tiene **DLC** o si está **sellado**, y escribe la **saga** a la que pertenece (se sugieren las que ya usas). Ignora mayúsculas y tildes: «zelda» y «Zelda» son la misma saga. |
| **Rejugabilidad (NG+)** | Marca si lo rejugaste y cuántas veces. |
| **Etiquetas y listas** | Géneros, tags libres y listas propias. |
| **Trofeos** | Obtenidos / totales y platino. |
| **Finales** | Cuántos finales tiene el juego y cuáles conseguiste (con fecha, nota y si fue en NG+). |
| **Review** | Texto libre. |

### Aviso de duplicados

Mientras escribes el título, la app avisa si ya tienes (o ya deseas) un juego con el **mismo título y consola**. Al guardar uno nuevo te pide confirmación; el mismo juego en otra consola no cuenta como duplicado.

### La ficha del juego

El botón **Ver** abre una ficha tipo carta con la carátula, el estado y los datos clave. Desde ahí puedes **descargarla como imagen** PNG, iniciar el temporizador, abrir las sesiones o editar el juego.

---

## Vistas, búsqueda y filtros

### Tres vistas

Los botones junto al buscador cambian entre **tarjetas**, **lista compacta** y **tablero (kanban)**. El tablero tiene una columna por estado y puedes **arrastrar** los juegos entre columnas para cambiar su estado o reordenarlos (también hay flechas para hacerlo con teclado o en móvil). El orden dentro de «Backlog» es tu prioridad personal.

### Edición rápida

Sin abrir el formulario, en las tarjetas y en la vista de lista puedes:

- **Cambiar el rating:** pulsa una estrella (pulsa la misma otra vez para quitarlo).
- **Cambiar el estado:** pulsa la etiqueta de estado y elige uno. Al pasar a *Completado* se rellena la fecha de fin con hoy; al salir de *Deseado* se borran sus precios.
- **Sumar horas:** el botón **＋ h** añade una sesión de hoy (+0,5, +1, +2 o las horas que escribas, hasta 24). Si el juego estaba en backlog pasa a *Jugando*.

Cada cambio muestra un aviso con **Deshacer**. En el **tablero** también puedes puntuar y sumar horas desde la propia tarjeta (el estado se cambia arrastrando).

### Buscar y ordenar

- El buscador (`/`) mira título, consola y etiquetas, y **ignora tildes y mayúsculas**: «pokemon» encuentra «Pokémon».
- Ordena por recién añadidos, nombre, rating, horas o **prioridad personal** («el siguiente que juego»).
- Las pestañas **Todos / Completados / Jugando / Backlog / Deseados** y el filtro **Favoritos** acotan la lista.
- Pulsa las etiquetas para filtrar por género; puedes combinar varias.
- La fila **Sagas** muestra cada saga con `completados/que tienes` (por ejemplo «Zelda · 2/3»); pulsa una para ver solo sus juegos. También puedes pulsar la saga en una tarjeta. La búsqueda encuentra juegos por saga.

**Colecciones grandes:** las vistas de tarjetas y lista dibujan los juegos por trozos de 150 y cada columna del tablero por trozos de 60 (se cargan más al llegar al final, o con «Mostrar más»), así que siguen fluidas con miles de juegos. «Todos» en la selección en lote carga todo lo seleccionado.

### Filtros avanzados

El botón **Filtros** permite acotar por **horas** (mínimo y máximo), **rating mínimo**, **año de finalización**, **platino/trofeos** y **finales**. Los filtros activos aparecen como chips que se quitan con un clic.

---

## Lista de deseados

Para los juegos que **aún no tienes**. No cuentan en tu total, estadísticas, logros ni rankings, así que el backlog queda limpio.

1. Crea un juego y elige el estado **Deseado**.
2. Aparecen dos campos: **precio objetivo** (lo máximo que pagarías) y **precio actual** (el último que viste).
3. Si el precio actual es igual o menor que el objetivo, la tarjeta muestra **¡En oferta!** (y 🔥 en el tablero).
4. **Historial de precios:** cada vez que cambias el precio actual se guarda con su fecha (un solo registro por día; si lo corriges el mismo día, se sustituye). En la tarjeta verás **▼/▲ %** frente al registro anterior y la etiqueta **Mínimo** cuando es el precio más bajo que has visto. Al guardar un precio que alcanza tu objetivo o un nuevo mínimo, aparece un aviso.
5. Para anotar un precio sin abrir el formulario, usa el botón **💲** de la tarjeta (o `P` con la tarjeta enfocada). El formulario de edición muestra la lista y una gráfica del historial, con ✓ en los precios que alcanzan tu objetivo, y cada registro se puede quitar con ×.
6. El historial va dentro de la copia JSON. Al pasar el juego a tu colección («¡Ya lo tengo!») se borra, igual que los precios.
7. Cuando lo compres, pulsa **¡Ya lo tengo!**: pasa al backlog (con opción de deshacer).

Detalles útiles:

- Los deseados **no aparecen en «Todos»**, pero **sí en los resultados cuando buscas** algo.
- En Estadísticas verás cuántos deseados tienes, el coste objetivo total y cuáles están en oferta.
- Elige la **moneda** (`$`, `€`, `£`, `Bs`, `¥`, `R$`, `S/`, `CHF`, `CA$`) con el selector que aparece junto a los precios. Cambia solo el símbolo, no convierte cantidades. Se guarda en el navegador y también va en la copia JSON: al importar en una colección vacía (un dispositivo nuevo) o con «Reemplazar todo», se recupera; al combinar con una colección existente se respeta la que ya tienes.

---

## Temporizador y diario de sesiones

Registra cuánto juegas de verdad.

- **Temporizador:** en la ficha de un juego pulsa el reloj, o usa `T`. Si hay uno en marcha, `T` lo detiene y guarda la sesión. Sin juego abierto, `T` inicia el temporizador de tu único juego en «Jugando». El temporizador **sobrevive a recargar la página**.
- **Sesiones a mano:** en el diario de sesiones de cada juego añades fecha, horas y una nota corta (80 caracteres). No se admiten fechas futuras ni sesiones de más de 24 h.
- Las horas de las sesiones se suman a las horas base del juego.

Las sesiones alimentan el calendario de actividad, las rachas, la gráfica de horas por mes y las metas de horas y días.

---

## Estadísticas

Botón **Estadísticas**.

- **Resumen:** horas totales, promedio por juego, completados y rating medio.
- **Calendario de actividad:** un año de sesiones al estilo de «contribuciones», con racha actual, mejor racha, días jugados y tu mejor día. Pulsa un día para ver qué jugaste.
- **Horas por mes:** barras de los últimos 12 meses, con el total, la media y el mes más activo. Solo cuenta horas de **sesiones con fecha**.
- **Sagas y ediciones:** cuántas ediciones coleccionista, sellados y juegos con DLC tienes, y el progreso de cada saga (completados / que tienes, más los deseados). Pulsa una saga para filtrarla.
- **Lista de deseados:** cantidad, coste objetivo y ofertas.
- Tasa de finalización, juego con más horas, completados por consola, tiempo medio de finalización, finales, trofeos y rating por categoría.
- **Tu año jugón:** resumen del año con más juegos terminados, descargable como imagen para compartir.

---

## Metas y logros

Botón **Logros**.

### Metas por periodo

Crea metas con **+ Nueva meta** combinando un tipo y un periodo:

| Tipo | Se calcula con |
|---|---|
| **Completar juegos** | La fecha de finalización de los juegos completados. |
| **Jugar horas** | Tus sesiones registradas. |
| **Jugar días distintos** | Días con al menos una sesión. |

| Periodo | Ejemplo |
|---|---|
| **Esta semana** (lunes a domingo) | «Jugar 15 h esta semana» |
| **Este mes** | «Jugar 10 días este mes» |
| **Este trimestre** | «Completar 3 juegos este trimestre» |
| **Este año** | «Completar 12 juegos este año» |

Cada meta muestra su progreso, cuánto falta y los días que quedan. **Se reinician solas** al empezar cada periodo.

### Logros

31 logros desbloqueables («Primer cartucho», «Platino», «Backlog cero», «Constante»…) con barra de progreso hacia los que te faltan.

**Compartir un logro:** al desbloquear uno, el aviso trae un botón **Compartir** que genera una tarjeta PNG (icono, nombre, descripción, tu progreso `n / 31` y tu nombre). También puedes pulsar 📤 en cualquier logro desbloqueado de la ventana de logros. En el móvil abre el menú de compartir; en el escritorio descarga la imagen.

---

## Rankings: tier list y top personal

Botón **Rankings**.

- **Tier list (S–D):** arrastra juegos a cada fila, o toca un juego y luego la fila destino (útil en móvil). Por defecto ofrece tus completados; puedes ampliarlo a todos tus juegos.
- **Top personal:** tu lista ordenada, por años o de todos los tiempos. **Autorrellenar** añade los juegos con mejor rating hasta completar el top.
- Ambos se **exportan como imagen** PNG.

---

## ¿Qué juego del backlog? y retos

### ¿Qué jugar?

Elige cuánto tiempo tienes (**30 min, 1 hora, 2-3 horas, toda la tarde**) y la app sugiere un juego de tu backlog. Tiene en cuenta la duración estimada, tu prioridad y cuánto lleva esperando. Puedes pedir otra sugerencia, abrirlo o ponerte a jugar con el temporizador.

### Tarjeta de reto

Elige hasta 5 juegos de tu backlog, escribe un mensaje y genera una **imagen** para retar a un amigo a completarlos.

### Perfil público de solo lectura

El botón **Perfil** genera una versión de tu colección para enseñarla a amigos. **Nunca incluye** reseñas, precios, notas, sesiones, fechas ni listas personales.

1. Escribe el **nombre** que aparecerá (por defecto, el de tu backlog).
2. Elige qué juegos incluir (**Completados, Jugando, Backlog**, y opcionalmente **Deseados**, solo con el título) y qué datos mostrar (**valoración, horas, platinos, sagas**). Tu selección se recuerda.
3. Descarga:
   - **Página (HTML):** un único archivo de solo lectura, con carátulas en miniatura, filtros por estado y buscador. Puedes enviarlo o subirlo a cualquier hosting; se adapta al tema claro/oscuro del visitante.
   - **Imagen (PNG):** una cuadrícula de hasta 45 carátulas con tus números, ideal para redes o mensajería. En el móvil se abre el menú de compartir.

La página es una **foto del momento**: no se actualiza sola. Genera una nueva cuando quieras refrescarla.

---

## Listas personalizadas y selección en lote

- **Listas:** con **Gestionar listas** creas colecciones propias («Cooperativos», «Para vacaciones»…). Un juego puede estar en varias y las listas actúan como filtro.
- **Seleccionar** (`S`): marca varios juegos (o **Todos** los visibles) y cambia su estado, consola o formato, añádelos o quítalos de una lista, ponles una etiqueta, márcalos como favoritos o elimínalos en bloque. Las acciones en lote se pueden **deshacer**.

---

## Copias de seguridad

Tus datos viven en el navegador, así que **haz copias**. La app te lo recuerda: tras 7 días sin copia (o antes si has cambiado mucho) aparece un aviso, que se vuelve más insistente a las 3 semanas.

| Botón | Qué hace |
|---|---|
| **JSON** | Descarga una copia completa (juegos, carátulas, metas, listas y rankings). Es el formato para volver a importar. |
| **Compartir copia** | Abre el menú de compartir del móvil (Drive, WhatsApp, correo…). Solo aparece en navegadores que lo permiten. |
| **CSV** | Para abrirlo en Excel o Google Sheets (incluye saga, edición coleccionista, DLC y sellado). Tiene protección contra inyección de fórmulas. |
| **Auto** | Copia automática a un archivo de tu ordenador, cada vez que cambias algo. Solo en navegadores de escritorio compatibles (Chrome, Edge); en el resto el botón no aparece. |
| **Importar** | Carga una copia JSON (ver abajo). |

### Importar sin perder lo que ya tienes

Al elegir un archivo, la app **muestra un resumen antes de tocar nada**:

- Cuántos juegos trae el archivo, cuántos son **nuevos**, cuántos están **duplicados** (mismo id, o mismo título y consola) y cuántos se descartan por no ser válidos.
- Tres modos:
  1. **Combinar: añadir solo los nuevos** (opción por defecto). No toca tu colección.
  2. **Combinar y actualizar repetidos.** Sustituye los duplicados por la versión del archivo.
  3. **Reemplazar todo.** Borra tu colección actual y carga la del archivo; avisa si trae menos juegos que los que tienes.
- Una línea indica el **resultado** («14 juegos (+3)») antes de confirmar.
- Tras importar aparece **Deshacer**, que restaura juegos, metas, rankings y listas.

Límites de seguridad: 150 MB y 5000 juegos por archivo; el contenido importado se sanea antes de guardarse.

---

## Deshacer y rehacer

Los botones **↶ / ↷** de la barra (o `Ctrl`+`Z` y `Ctrl`+`Shift`+`Z`; en Mac, `⌘`) deshacen y rehacen los últimos **30 cambios**. El botón indica qué cambio deshará.

Cubren: altas y ediciones del formulario, edición rápida, favoritos, sesiones y temporizador, movimientos del tablero, **borrados** (vuelven a su sitio, con carátula), **acciones en lote** y **«¡Ya lo tengo!»**.

- **El historial sobrevive a recargar la página**, así que puedes cerrar y seguir deshaciendo. Solo se guarda si es pequeño (hasta unos 400 KB); un cambio enorme, como borrar miles de juegos de golpe, se puede deshacer en esa sesión pero no después de recargar.
- Los avisos «Deshacer» que salen tras cada acción siguen funcionando; si hiciste otro cambio mientras tanto, usa ↶.
- Los atajos no actúan mientras escribes en un campo o hay una ventana abierta.
- Importar, reemplazar o reiniciar la colección vacía el historial.
- Vaciar la papelera o borrar de ella es definitivo y no se puede deshacer.

---

## Papelera

Los juegos eliminados van a la **papelera** (icono de cubo) y se conservan **30 días**. Desde ahí puedes restaurarlos o vaciarla. Al borrar uno se ofrece también «Deshacer».

---

## Idioma

La app está disponible en **español** e **inglés**. Al abrirla por primera vez usa el idioma de tu navegador (español si es español; en cualquier otro caso, inglés). Cambia en cualquier momento con el botón **ES/EN** de la esquina superior derecha: la página se recarga y la elección se recuerda. Tus datos no se traducen: títulos, etiquetas, reviews y listas se quedan como los escribiste.

Para compartir un enlace en un idioma concreto, añade `?lang=en` o `?lang=es` a la dirección (por ejemplo, `https://tu-sitio/index.html?lang=en`).

---

## Atajos de teclado

| Tecla | Acción |
|---|---|
| `N` | Registrar un juego nuevo |
| `/` | Buscar en tu colección |
| `T` | Iniciar o detener el temporizador |
| `S` | Alternar selección en lote |
| `Ctrl`+`Z` / `Ctrl`+`Shift`+`Z` | Deshacer / rehacer |
| `←` `↑` `↓` `→` `Inicio` `Fin` | En tarjetas y lista: moverse entre juegos (se cargan más al llegar al final) |
| `Enter` | En tarjetas y lista: abrir la ficha del juego enfocado |
| `1`–`5` / `0` | En tarjetas y lista: puntuar el juego enfocado / quitar la nota |
| `C` / `H` | En tarjetas y lista: menú de cambiar estado / sumar horas (flechas y `Enter` para elegir, `Esc` para cerrar) |
| `E` / `F` / `Supr` | En tarjetas y lista: editar / favorito / eliminar (con «Deshacer») |
| `←` `↑` `↓` `→` | En el tablero: moverse entre tarjetas (`Enter` abre la tarjeta) |
| `Alt`+`←` `↑` `↓` `→` | En el tablero: cambiar de columna (←/→) o de prioridad (↑/↓) la tarjeta enfocada. Un lector de pantalla anuncia la nueva columna y posición |
| `?` | Mostrar la ayuda de atajos |
| `Esc` | Cerrar ventana / salir de la selección |

Todas las ventanas son accesibles con teclado: el foco queda atrapado dentro mientras están abiertas y se cierran con `Esc`. Al cerrarlas, el foco vuelve al juego (o botón) desde el que las abriste, aunque la lista se haya redibujado al guardar.

---

## Privacidad y dónde se guardan los datos

- **Todo se queda en tu navegador.** No hay servidor, cuentas ni analítica.
- Los juegos, metas, listas y ajustes se guardan en `localStorage`; las carátulas, en `IndexedDB` (así caben muchos más juegos). La app pide además **almacenamiento persistente** para que el navegador no borre tus datos cuando falte espacio.
- Las fuentes están **incrustadas en el archivo**: no se hace ninguna petición a Google Fonts ni a otros sitios.
- La única conexión externa posible es la búsqueda de carátulas, que habla con `api.rawg.io` solo si tú la usas.
- Una política de seguridad (CSP) limita qué puede cargar la página, y todo lo que escribes o importas se escapa antes de mostrarse.
- Los datos son **por navegador y por dirección**: si abres la app en otro navegador, otro dispositivo o desde otra URL, empezará vacía. Usa una copia JSON para moverlos.

---

## Despliegue

Es un único archivo estático. Sirve cualquier hosting de ficheros (GitHub Pages, Netlify, Cloudflare Pages, tu propio servidor):

1. Sube `game-collector-tracker.html` (puedes renombrarlo a `index.html`).
2. Usa **HTTPS**.
3. Si puedes configurar cabeceras, añade `X-Content-Type-Options: nosniff` y `Content-Security-Policy: frame-ancestors 'none'` (esta última no se puede poner dentro del HTML).

---

## Preguntas frecuentes

**Abrí la app y está vacía.** Los datos son por navegador y por URL. Comprueba que usas el mismo navegador y la misma dirección, o importa una copia JSON.

**Aparece un banner diciendo que no se puede guardar.** El navegador tiene el almacenamiento bloqueado (modo privado o ajustes de cookies). La app sigue funcionando en memoria, pero **perderás los datos al cerrar**: exporta una copia antes de salir.

**No veo el botón «Compartir copia» ni «Auto».** Dependen del navegador: «Compartir copia» necesita el menú de compartir del sistema (móviles y algunos navegadores de escritorio) y «Auto» la API de archivos de Chrome/Edge de escritorio.

**La búsqueda de carátulas no funciona.** Necesita una API key gratuita de RAWG (se pide la primera vez) y conexión. Sin ella puedes usar la app con normalidad y dejar las carátulas vacías.

**Un juego deseado no aparece.** Las pestañas lo ocultan en «Todos»; mira en **Deseados** o escribe su nombre en el buscador.

**Importé algo por error.** Pulsa **Deshacer** en el aviso que aparece justo después. Si ya lo cerraste, restaura tu copia JSON anterior con el modo «Reemplazar todo».

**¿Hay límite de juegos?** No hay uno fijo; el importador acepta hasta 5000 juegos por archivo. Las carátulas van aparte (IndexedDB), así que el límite práctico es mucho mayor que el de `localStorage`. Si tienes cientos de carátulas, Estadísticas ofrece un botón para optimizarlas.

---

Hecho con HTML, CSS y JavaScript sin dependencias. Las fuentes (Inter, Chakra Petch y JetBrains Mono) se distribuyen bajo la licencia SIL OFL.
