# Notas del planificador

La página publicada es `index.html` (GitHub Pages).

## 08/12/2026
- Menú: Bitácora primera (amarillo) y "Notas y pendientes" segunda (naranja).
- "Notas y pendientes": notas a la izquierda y lista "Para no olvidar" a la derecha (fecha opcional, "Primero", "Listo", contador en el menú, botón "Pasar a pendiente" en cada nota). Se guardan en `state.pendientes`.
- Bitácora: la semana más nueva aparece arriba y abierta; "+ Agregar semana" quedó arriba.
- Probado en local con datos de prueba. La sincronización entre equipos no se probó.

## 09/12/2026
- La página abre en Bitácora (antes abría en Gantt).
- Versión visible en el menú (`.app-version` en `index.html`). Quedó en "Versión 1 · 09/12/2026". **En cada subida, sumar 1 y poner la fecha** (también `data-corta`).
- Bitácora ya no guarda sola al abrir si no había semanas (para no pisar datos de la nube).

- Corregido: el buscador de Notas ya no pierde el cursor al escribir.
- Versión 2: "Pasar a pendiente" abre una ventana con casillas ya marcadas. Un renglón vacío separa pendientes; un Enter solo sigue en el mismo. Lo que ya está pendiente aparece desmarcado.
- Versión 3: se reemplazó "Primero" y la estrella por prioridad Alta / Media / Baja (`prioridad` en cada pendiente), igual al anotar, al pasar desde una nota y en la lista. Lo viejo marcado como Primero pasa a Alta, el resto a Media.
- Versión 4: los cuadros de la Bitácora se agrandan solos según el texto (`autoGrow`); ya no se estiran a mano.
- Versión 5 (solo celular, hasta 768px): barra fija abajo con Bitácora, Notas y Más (el resto del menú); Notas y Pendientes en dos pestañas. Probado simulando el tamaño, no en un teléfono real.
- Versión 6: botón + (pendiente, nota o bitácora de hoy); íconos en el menú; "Personalizar" con orden de pestañas, hasta 4 en la barra del celular, modo oscuro e instalar. Orden, barra y tema se guardan en cada equipo (no se sincronizan).
- Instalar: `manifest.json`, `sw.js` (siempre pide primero la versión de internet) e íconos `icon-*.png`.
- El modo oscuro no llega a Control de remitos ni al editor 3D (son páginas aparte).
- Sin probar: instalación real en celular y PC.
- Versión 7: nuevo ícono de la aplicación (casillas con barras de colores, fondo azul). Las otras propuestas de ícono quedan fuera del repo, en la carpeta de pruebas.
- Versión 8: en iPhone, "Instalar aplicación" explica los pasos de Safari (con una flecha hacia Compartir) y, si se abrió en Chrome, ofrece "Copiar link" para pegarlo en Safari. Apple no permite instalar con un solo botón.
- Versión 9: los botones de modo claro/oscuro (🌙/☀️) e Instalar (📲) pasaron a la barra de arriba, a la derecha del título, en PC y celular. El de instalar se oculta si ya se usa como aplicación. "Personalizar" queda solo con el orden de pestañas; las instrucciones de instalación salen en una ventana propia.
- Versión 10: el botón Instalar se oculta en cualquier ventana de aplicación (Chrome y Edge la abren con modos distintos: standalone, minimal-ui, etc.); antes en Edge se seguía viendo. Se detecta con "display-mode: browser" (si NO es pestaña normal, ya está instalada).
- Versión 11–12: el enlace "Desinstalar la aplicación" está al final de Personalizar, chico y solo visible dentro de la aplicación instalada. No desinstala solo (los navegadores no lo permiten): muestra dónde está la opción según Edge, Chrome, Android o iPhone y avisa de no marcar "borrar datos".
- Versión 13–14: "🔄 Actualizar" junto a la versión, abajo en el menú lateral (PC y celular; con el menú chico queda solo el ícono). Busca la versión publicada, la descarga y recarga sin tocar los datos. También sale solo el aviso "Hay una versión nueva · Actualizar" al abrir o volver a la app. `sw.js` ahora siempre revalida con internet (antes el navegador podía servir la copia por hasta 10 min, por eso el celular quedaba en una versión vieja).
- Versión 15: (1) el orden de las pestañas y las de la barra de abajo del celular ahora viajan dentro de los datos (`state.menu`) y se sincronizan con Firebase como todo lo demás; la copia en localStorage queda de respaldo. El modo oscuro sigue siendo por equipo. En el equipo donde ya estaba ordenado hay que abrir Personalizar y tocar "Listo" una vez para que se suba. (2) Cada pendiente guarda `dia` (el día en que se anotó; si viene de una nota, el día de la nota; los viejos usan su fecha de creación) y lo muestra chico con 📅. El campo del formulario pasó de "Para el" a "Anotado el" y viene con hoy. Ya no se carga fecha límite al crear (los viejos que la tenían conservan su aviso "Atrasado"/"Para el").
- Versión 16: en el formulario de pendientes, junto a "Anotado el" (hoy por defecto) hay un "Para el (opcional)" para la fecha límite. Las tarjetas muestran "Anotado el <día>" y, si hay límite, "Para el <día>" (con aviso atrasado / para hoy). Todas las fechas de las tarjetas llevan el día de la semana, ej. "miércoles 9 de diciembre de 2026" (`fechaLarga`).
- Versión 17: pendientes con lápiz ✏️ (editar texto, "Anotado el", "Para el", prioridad; botón "Sin fecha límite"). Si el pendiente salió de una nota (se guarda `notaId`; los viejos se enlazan solo si el texto está en una única nota) y se cambia el texto, se cambia también en la nota, salvo que se destilde. La lista se divide en Pendientes / Vencidos (con fecha límite pasada) / Realizados, en lugar de un desplegable abajo. `penTab` guarda la pestaña elegida mientras la página está abierta.
- Versión 18: fechas de las tarjetas más cortas ("Anotado el mié 9 dic", "Para el vie 18 dic"; el año solo si no es el actual; el día completo queda al dejar el mouse encima). En el celular "Anotado" y "Para" van en una sola línea (sin el ícono del calendario: al tocar el campo se abre el selector con showPicker) tanto al agregar como al editar, y las tarjetas usan letra más chica.
- Versión 19: la barra de arriba ahora resume los pendientes ("N pendientes · N completados · N atrasados", atrasado = con fecha límite pasada) en lugar de las tareas del Gantt, en todas las pantallas y también en el celular (`refreshStats`, se actualiza desde `updatePenBadge`). La fecha "Para el" tiene una ✕ dentro de la misma casilla, visible solo cuando hay fecha, para borrarla en el celular (al agregar y al editar; en el celular se oculta el botón "Sin fecha límite").
