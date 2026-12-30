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

## 11/12/2026
- Análisis de diseño con Impeccable (critique), en compu y celular: 18 de 40. Lo mejor: el botón + para anotar rápido. Lo que falta, por importancia: (1) Importar reemplaza todo sin preguntar ni copia (y con sincronización pisa los otros equipos); (2) Bitácora sin "hoy" marcado y hay que agregar semana por semana; (3) números y palabras distintos entre la barra de arriba y las pestañas (atrasados/Vencidos, completados/Realizados); (4) menú con 14 secciones (hecho en v20); (5) botones chicos en el celular ("Agregar", lápiz del Gantt, "Copiar"); (6) Enter hace cosas distintas en la lista y en el +; (7) amarillo y naranja del menú tapan cuál está abierta; (8) palabras raras y datos de ejemplo en Gantt/Dashboard; (9) no se ve si lo anotado se guardó o queda solo en ese equipo; (10) detalles: letras del Gantt, textos chicos, Esc, Deshacer, filtro de fecha sin nombre.
- Versión 20: menú agrupado. Arriba el título "Mi día" (fijo, no se pliega) con Bitácora y Notas; después Links suelto; el resto en grupos que se abren y cierran: Proyecto (Gantt, Tablero, Listado, Equipo), Depósito (Stock y remitos, Control de remitos, Plantilla, Alertas) y Otros (Indicadores, Dashboard, Diseños 3D). Qué grupos quedan abiertos se guarda en cada equipo (`planificador_grupos_abiertos`); el grupo de la sección abierta se abre solo. Con el menú chico (solo íconos) se ven todos los íconos, separados por rayitas. En el celular, un grupo que está todo en la barra de abajo no aparece en "Más". Personalizar sigue ordenando dentro de cada grupo. Probado en el navegador de Claude (compu y celular simulado). Sin subir todavía.
- Versión 21: nueva sección "Materiales por obra" (grupo Depósito, `materiales-obra.html` en un iframe como Control de remitos). No se suben fotos de nuevo: lee las transcripciones de Control de remitos de la misma sala (`controlRemitos/<sala>/remitos`) y las fotos de `imagenes/`. Por cada línea: usado = salió − volvió. "Volvió" sale de la cantidad devuelta; si hay marca o fecha de devolución sin cantidad, se toma que volvió todo; si no hay nada, se toma como consumido todo. Las herramientas (rubro herramientas_equipos) no cuentan como consumidas: van a la pestaña "Herramientas sin devolver" con los días que pasaron.
- Materiales por obra tiene tres pestañas: Informe por obra (materiales agrupados por nombre y unidad, tocando uno se ven los remitos de donde sale), Verificar remitos (foto al lado, se corrige material, salió, volvió, unidad y obra, y se tilda ✓) e Herramientas sin devolver. Filtros por obra, fechas, material y "solo lo verificado". Botón Informe (imprimir o guardar como PDF) y Excel (CSV con resumen y detalle por remito).
- Las correcciones no tocan lo que guarda Control de remitos: van aparte en `controlRemitos/<sala>/obras_materiales/ajustes/<remito>/<línea>` (y `_remito/obra` para la obra de todo el remito). Lo verificado en Control de remitos cuenta como verificado; "Corregir" lo vuelve a poner para revisar (`ok:false`).
- `materiales-obra.html?demo=1` muestra datos de ejemplo sin conexión (para probar). Probado así en el navegador de Claude, en compu y celular simulado, y dentro del planificador sin sincronización (muestra el aviso). Sin probar: con la sala real de Firebase (lectura de remitos y fotos, guardado de correcciones; si las reglas de Firebase no dejan escribir `obras_materiales`, no se guardan) y la impresión en papel.
- 12/12/2026: cargados en la sala real 19 remitos de la obra Cancha Terry (Tilcara), 136 líneas con foto, carpeta "Obra Cancha Terry". Los transcribió Claude desde Drive (no Gemini) y quedaron sin verificar. Los gabinetes gt1, gt2 y gt3 del remito 329 figuran como devueltos porque salen a obra en el 364 y el 365 (lo aclara la nota del papel). Lo cancelado quedó solo en la observación del remito.
- Versión 22 (12/12/2026): arreglado el guardado de Materiales por obra. En la v21 las correcciones y los ✓ no se guardaban: Firebase responde "Permission denied" en `controlRemitos/<sala>/obras_materiales`. Ahora van dentro de cada remito, en `remitos/<id>/materiales_obra/<línea>` (y `_remito/obra`). Control de remitos no pisa ese dato al editar, pero si se elimina la transcripción se pierde con ella.
- Versión 22: si el renglón no tiene fecha propia se usa la del encabezado del remito (antes decía "sin fecha" y el filtro por fechas no lo encontraba).
- Probado con la sala real (solo esta sección, en la compu): lectura de los 19 remitos, corregir una cantidad, ✓, recargar y ver que quedó; la prueba se deshizo. Sin probar: desde el celular con la sala real y la impresión en papel.
- Versión 23 (12/12/2026), Materiales por obra: (1) **Suma repetidos**: el mismo material escrito distinto se junta (orden de palabras, coma o punto, "2,5MM" o "2,5 MM", plurales); función `claveMaterial`. Las medidas y los códigos tienen que ser iguales (4x10 no se junta con 4x6). Si a un cable, manguera o soga le pusieron los metros en la descripción ("cable 2,5mm 3metros"), esos metros son la cantidad; "2 rollos x 100 m" = 200 m. Los nombres parecidos no se suman solos: aparece "¿Son el mismo material?" con Sí, unir / No (el "No" queda solo en ese navegador). (2) **Por fecha**: todo va por fecha y número de remito, y en el Informe hay una vista "Por remito (por fecha)". (3) **Actualizar foto**: botón en cada remito; lee la foto nueva con las claves de Gemini de Control de remitos, la compara con lo cargado y muestra los cambios y los renglones nuevos para tildar antes de guardar. La foto nueva reemplaza a la anterior y lo que cambia queda sin verificar. Si Gemini no anda, deja cambiar solo la foto.
- Versión 23, cuidado con Gemini: con la misma foto lee distinto cada vez (puso 1 donde dice 10 y 11) y toma una tilde en devolución como "volvió todo". Por eso solo quedan tildados una devolución con cantidad donde no había ninguna y los renglones nuevos que no se parecen a otro; lo que salió nunca se tilda solo.
- Versión 23, probado: totales de los 100 remitos reales antes y después, y "Actualizar foto" con las fotos reales de los remitos 317, 349 y 363 sin guardar (los datos de la sala quedaron iguales). Sin probar: guardar de verdad una foto actualizada en la sala y la cámara de un celular real.
- Versión 24 (12/12/2026), Materiales por obra: botón **➕ Agregar** en cada remito (vista "Por remito" y Verificar remitos) para cargar a mano los renglones que la lectura no tomó. Muestra la foto al lado (se toca para agrandar), material con sugerencias de lo ya usado, salió, unidad, volvió y si es herramienta; "Guardar y agregar otro" para cargar varios seguidos. Avisa si ese material ya está en el remito. Se guarda como un renglón más en `remitos/<id>/lines` (también se ve en Control de remitos) y en `materiales_obra/<línea>` con `manual: true`, ya verificado. Lo agregado a mano tiene 🗑️ Quitar; lo leído de la foto no.
- Versión 24, probado: datos de ejemplo en compu y celular simulado, y con el remito 317 real sin guardar. Sin probar: guardar de verdad en la sala.

## 17/12/2026
- Versión 25: nueva sección **Ropa y EPP** (grupo Depósito, `ropa-epp.html` en un iframe como Materiales por obra). Control de entregas de ropa de trabajo y EPP: a los 6 meses de la última entrega de cada cosa a cada persona toca entregar de nuevo (pedido de Franco: vale para todo el EPP, también arneses y cascos). Constantes `MESES = 6` y `PRONTO = 30` (días para "le toca pronto").
- Se carga con **📷 Subir planilla** (foto de la planilla de entrega: la lee Gemini con las claves de Control de remitos y se revisa antes de guardar; si Gemini falla, se carga a mano mirando la foto) o **➕ Cargar a mano**. Se pueden corregir y borrar en "Todas las entregas". También suma lo de EPP de los remitos (rubro "EPP y sujeción", sin sogas, eslingas ni lo devuelto); se puede sacar con "Sumar lo de los remitos".
- Dónde se guarda: `controlRemitos/<sala>/remitos/epp-<id>` = `{tipo:"ropa_epp", creado, foto, filas:{f<id>:{persona, prenda, talle, cantidad, fecha AAAA-MM-DD}}}` y la foto en `imagenes/epp-<id>`. Las reglas de Firebase no dejan escribir en otro lado (`ropa_epp` da Permission denied). No tienen `version: 1` y el id no empieza con "r", así que Control de remitos y Materiales por obra no las muestran.
- "Próximas entregas" agrupa por persona y por tipo (pantalón, camisa, botines, guantes, casco, arnés, etc.; lista `TIPOS`); vale la última entrega. Ordena por fecha o por persona; los cuadros de arriba filtran (ya les toca / pronto / al día). Informe para imprimir y Excel.
- Probado: datos de ejemplo (`ropa-epp.html?demo=1`) en compu y celular simulado (subir planilla, cargar a mano, corregir, borrar), y con los remitos reales sin guardar (la nube quedó igual), y el botón dentro del planificador. Sin probar: leer una planilla real con Gemini y guardar de verdad. Con los remitos viejos (2021 a 2024) aparecen 14 cosas que "ya les toca".
- Ajuste pedido por Franco: **la fuente es la planilla** (lo que quiere saber es cuándo y cuánto se le dio a cada uno). El stock del depósito debería coincidir, pero puede que no se haya descontado, así que no se compara. Cambios: "Sumar también el EPP de los remitos" viene **destildado**; "Próximas entregas" e informe tienen la columna **Cant.** (si el mismo día se le dio la misma cosa en varias filas, se suman). Probado con datos de ejemplo.
- Versión 26: **resaltar con colores en Notas y pendientes** (pedido de Franco). Se marca el texto en la nota y aparece una barrita con 5 colores (amarillo, verde, celeste, rosa, naranja) y "Sin color". También en la ventana de editar nota: marcar en el cuadro y tocar el color; abajo muestra "Así se ve". En el texto guardado queda `⟦am:texto⟧` (am, ve, ce, ro, na). Buscar, pasar a pendiente y el cambio de texto desde un pendiente usan el texto sin marcas (`sinMarcas`). Ojo: una versión vieja del planificador (sin actualizar) muestra las marcas tal cual. Probado en el navegador sin sincronización: pintar, sacar color, buscar y pasar a pendiente.
- Versión 27 (Ropa y EPP, pedido de Franco: "que lea mejor las fotos, que dé vuelta las chuecas y que Corimayooctavio y Corimayo Octavio sean la misma persona"):
  - **Foto girada:** Gemini devuelve `giro` (0/90/180/270). Si no es 0, se endereza la foto y se lee de nuevo (una sola vez; si la derecha también parece girada, queda la primera lectura). Botón **↻ Girar foto** en la ventana de carga: gira 90° y vuelve a leer.
  - **Leer mejor:** primero `gemini-3.8-flash` (si la clave no lo tiene, el automático), foto de 2000 px calidad .9, el pedido le dice que lea renglón por renglón sin saltear y que marque "dudoso". Devuelve `renglones`: si leyó menos, avisa. Los renglones dudosos o con [ilegible] quedan en amarillo.
  - **Nombres:** `unirPersonas` junta la misma persona escrita junta, separada o en otro orden, y un nombre corto dentro de uno largo ("Corimayo Octavio" en "Corimayo Octavio Enrique") solo si hay un único largo así. Se muestra el nombre con más palabras. Al leer una planilla, si el nombre ya existe escrito de otra forma, se pone el que ya está. No junta nombres con una letra distinta (ej. Arrojo / Arroyo Joaquin, que está en los remitos).
  - Probado con datos de ejemplo (`?demo=1&girada=1` simula una foto girada) y con los datos reales en solo lectura. Sin probar con una planilla real.

- Carga de las planillas reales (17/12/2026, pedido de Franco): Claude pasó a texto mirando las fotos 20 planillas (están en Drive, carpeta "REGISTRO EPP PLANILLAS", con nombre por persona) y guardó 19 en la sala real (276 entregas, con su foto derecha; campo `carga: "planillas-epp-2026-12-17"`). La de **Corimayo** (planilla 3) no se cargó porque ya estaba, subida hoy desde la app (`epp-109fd91f…`, 20 filas). Esa lectura de Gemini tiene errores: puso "Campera" donde dice mentonera y corrió fechas (botín 09/06 en vez de 14/07, campera térmica 14/07 en vez de 18/08, camisa y pantalón 18/09 en vez de 18/08).
  - Quedan 13 personas y 296 entregas en total. Anotado con "· devuelto" en el texto: Castillo, guante de baja 06/07/26; Pérez Darío, chaleco 15/09/25; Tolaba Saúl, chaleco verde 11/12/25. No se cargó lo marcado "No se entregó" (botín de Nevado; camisa y pantalón de Tolaba Saúl del 26/11/25).
  - Hoja 17: es **Saiquita Ancelmo** (lo confirmó Franco; corregido en la sala y en Drive). Hoja 2 de Castillo: camisa y pantalón con fecha 02/08/26 escrita entre las del 25/08 y 02/09. Hoja 13 de Tapia: la camisa jeans del último renglón no tiene fecha, se le puso la del pantalón (29/05/26). Hoja 8 de Valerio: fechas corridas al final (22/08 y 24/08 después del 03/09), se cargaron como están.
  - Se ve el problema de `TIPOS`: "Mentonera p/ casco" cuenta como Casco (por eso hay casco cant. 2), "Pantalón p/ lluvia" como Pantalón, "Cinturón de espalda protector lumbar" y "Faja lumbar" no caen en Faja (falta LUMBAR) y "Antiparras" no cae en Anteojos. Arreglo propuesto para una v28.
- Versión 28 (Ropa y EPP, `TIPOS`): lo puntual va primero. "Mentonera" y "Tira p/ mentonera" son su propio grupo (antes contaban como casco); "p/ lluvia", "capa" y "piloto" van a Ropa de lluvia antes que Pantalón; "impermeable" solo cae ahí si no es campera; "Camperón" es Campera; LUMBAR es Faja; ANTIPARR y OCULAR son Anteojos. Probado con todas las prendas distintas de la sala real (todas caen en un grupo) y la pantalla en solo lectura.
- Corimayo (17/12/2026, con OK de Franco): se borró la planilla que había leído Gemini (`epp-109fd91f…`, con fechas corridas) y se cargó la pasada a mano (`epp-ccda734f…`, 20 filas, foto derecha). Ahora hay 20 planillas y 296 entregas, todas con `carga: "planillas-epp-2026-12-17"`.
- Tolaba Saúl, hoja 2 (foto que mandó Franco después): cargada como planilla 21 (19 filas, `epp-a056ccca…`), con camisa y pantalón jean T40 del 27/08/2026. Se sacaron las dos filas "dato de Franco" que se habían puesto a mano. Ahora hay 21 planillas y 315 entregas. Las fechas del final de la hoja están un poco corridas: se asignaron en orden (botín 27/08, campera 09/09, guantes 21/09 y 13/10).
- Pedido de Franco: revisar todas las fotos bajadas hoy en Descargas (43 archivos, 37 distintos) para que no falte ninguna planilla. Faltaban 15 planillas: se cargaron como planillas 22 a 36 (209 entregas, `carga: "planillas-epp-2026-12-17b"`) y sus fotos (y la hoja 2 de Tolaba Saúl) se subieron a Drive con el mismo número. Personas nuevas: Flores Moisés Milton, Gutierrez Cristian, Mendoza Julián, Maldonado Diego, Mamaní Franklin (2 hojas), Maza Estefano, Pérez Pedro (2 hojas; Franco confirmó que es otra persona que Paez Pedro), Saavedra Luis Cornelio, Quispe Salvador, Poclava Gonzalo; y hojas que faltaban de Castillo (2025-2026) y Saiquita (hoja 2). Total: 36 planillas, 524 entregas, 23 personas.
  - Dudas: Saavedra tiene dos hojas con los renglones 1 a 13 iguales y distinto final; de la segunda (planilla 34) solo se cargaron los renglones 14 a 16 (botín con puntera, camisa y pantalón del 15 y 16/06/26). Pérez Pedro hoja 1: el último renglón (guantes vaqueta Canon) no tiene fecha y no se cargó. Maldonado: el renglón 19 dice "tiene que devolver" (va junto al botín del 24/10/26). Varias hojas tienen las fechas corridas respecto de los renglones: se asignaron en orden.

## v29 (17/12/2026, publicada): informe con fechas, 2 juegos y corrección
- Filtro nuevo **Qué mostrar**: todo / solo ropa (camisa, pantalón y botines) / ropa con campera y lluvia / solo EPP. Lo recuerda el navegador. El informe impreso dice qué se eligió.
- Informe, vista nueva **Una fila por persona**: una columna por cosa, con "Se entregó" y "Le toca". Las otras vistas dicen "Se le entregó" y "Le toca de nuevo".
- **Más de uno el mismo día** (misma prenda, sin contar marca: guante de vaqueta + licrado NO cuenta): fila en naranja con "2 juegos el mismo día", botón "Solo más de uno el mismo día" y columna en el Excel. También en Todas las entregas, para las entregas viejas. En las 36 planillas reales hay 3 casos (guantes de Castillo y Pérez Darío), ninguno de ropa.
- Pestaña **✏️ Corregir una planilla**: elegir la planilla (por nombre de archivo), foto al lado, corregir cada renglón, cambiar el nombre en toda la hoja, agregar un renglón que falta y borrar la planilla entera.
- Probado con ?demo y con los datos reales (solo mirar, sin cambiar nada): sin errores.


## v30 (18/12/2026, publicada): informe formal con membrete
- El botón 🖨️ Informe abre un cuadro: **Personal que necesita reposición** o **Estado de las entregas**, y qué cosas incluir (atajo "Camisa, pantalón y botines"). Para reposición: sumar o no a quienes les toca en 30 días y a quienes no tienen ninguna entrega registrada de eso.
- Se imprime un documento aparte (`#doc`), con membrete de RPM (`logo-rpm.png`, sacado del logo de stocc.html), letra Arial, tabla de datos (fecha, alcance, elementos, criterio, resultado), resumen por elemento con talles (para pedir la ropa), detalle por persona numerado, nota de origen de los datos, firmas "Elaboró / Revisó" y pie con número de página.
- "Protector endoaural" ahora cuenta como Protector auditivo.
- Filtro **Elementos que quiero ver** (reemplaza a "Qué mostrar"): lista para tildar cada elemento, con atajos Todos / Camisa, pantalón y botines / Ropa con campera y lluvia / Solo EPP / Ninguno. Vale para la pantalla, el Excel y viene tildado igual en el cuadro del informe. Se recuerda en el navegador (localStorage ropaEpp.elem).
- Probado con los datos reales (solo mirar): reposición de camisa, pantalón y botines = 10 personas, 16 elementos. Sin errores.


## v31 (18/12/2026, publicada): cuánto pasó desde la última entrega
- Pedido de Franco por Castillo Guillermo (botines del 02/12/2025: "vencida hace 6 meses" confundía porque pasó más de un año). Debajo de cada "Última entrega" ahora dice "hace 1 año", "hace 8 meses", etc. (`haceEntrega`), en la pantalla, en la vista de una fila por persona y en los dos informes impresos. La situación sigue contando desde la fecha en que correspondía reponer.


## v32 (18/12/2026, publicada): situación contada desde la última entrega
- Pedido de Franco: el informe de reposición ya no trae "Resultado" ni "Resumen por elemento" (talles). La columna "Correspondía el" se llama "Vencía el".
- "Vencida hace 6 meses" (contado desde el vencimiento) confundía: ahora dice **"Vencida: 1 año sin entrega"**, contado desde la última entrega (`sinEntrega`), en la pantalla y en los dos informes. En los impresos se sacó el "hace …" debajo de la fecha porque ya lo dice la situación.


## v33 (18/12/2026, publicada): personal de baja
- Pedido de Franco: que no salga el personal que está de baja. Botón **👤 Personal de baja** (en los filtros): lista de personas para tildar. Se guarda en `remitos/epp-bajas` = `{tipo:'ropa_epp_bajas', creado, personas:{p<clave>:{pkey, nombre, desde}}}` (no es `ropa_epp`, así que no cuenta como entrega; Control de remitos y Materiales por obra no lo ven porque no tiene version 1).
- Quien está de baja no sale en la pantalla, las cuentas, los informes impresos ni el Excel. Se ve de nuevo con la casilla "Ver también al personal de baja" o eligiéndolo en "Persona" (sale "(de baja)"). Sus entregas no se borran.
- Probado con ?demo. Todavía nadie marcado de baja en los datos reales: lo marca Franco.


## Personal activo (lista de Franco, 18/12/2026)
- 20 activos. Con planilla cargada: 17. **Sin planilla de EPP (falta la foto):** Cano Arnaldo, Cano José Pablo, Arroyo Joaquín.
- Cargados que **no están en la lista de activos** (candidatos a "de baja"): Nevado Fernando, Quispe Salvador, Poclava Gonzalo, Flores Moisés Milton, Saavedra Luis Cornelio, García Virgilio.

- 18/12/2026: con el OK de Franco se marcaron de baja esas 6 personas (`remitos/epp-bajas`). Ropa y EPP queda con 17 personas y 415 entregas a la vista (las 524 siguen guardadas).
- Corrección de Franco (18/12/2026): Nevado, Quispe, Poclava, Saavedra y García **sí están activos** (faltaban en su lista). Solo queda de baja **Flores Moisés Milton**. Ropa y EPP: 22 personas, 513 entregas a la vista.

- Planillas que faltaban (fotos del 18/12/2026, pedido de Franco): cargadas como planillas 37 a 41 (65 entregas, `carga: "planillas-epp-2026-12-18"`) y fotos subidas a Drive ("REGISTRO EPP PLANILLAS") con el mismo número: 37 Arroyo Joaquín, 38 Aguilar Andrea (no estaba en la lista de activos, pero Franco confirmó que está activa), 39 y 40 Cano José (hoja 1 y hoja 2: un mameluco), 41 Cano Arnaldo. Total: 41 planillas, 589 entregas, 27 personas (1 de baja).
  - Dudas: Aguilar Andrea, capa y pantalón p/ lluvia N°6 del 19/01/26 dicen "(no retira)": no se cargaron. Cano José y Cano Arnaldo: lo del 25/08/26 es "otra muda autorizada p/ taller Palpalá" (anotado en el texto). Marcas leídas a ojo: Wondertex, Ferrowyx/Ferrawyy, Moretex, Voron, L39, Vcc.

## v34 (18/12/2026, publicada): membrete siempre en el impreso
- Franco: "falta el membrete en el informe". Causa: se abría la impresión a los 150 ms, antes de que cargara `logo-rpm.png`. Ahora el logo se precarga al abrir la página y se espera a que esté cargado (máx. 4 s) antes de imprimir (`imprimirCuandoCargue`).
- Si se imprime con Ctrl+P (sin el botón 🖨️ Informe), la hoja también lleva el membrete (`beforeprint` llena `#printHead`).


## v35 (18/12/2026, publicada): pie del informe
- Pedido de Franco: la nota del pie dice "Datos tomados de las planillas de entrega firmadas por el personal." (sin "y cargadas en el planificador"). Firmas: **Entregó** y Revisó (antes Elaboró y Revisó). En los dos informes.

- Pedido de Franco: que en los bordes de la hoja no salgan la fecha y hora ni otra vez "Ropa de trabajo y EPP" (los pone el navegador). Ahora `@page{margin:0}` (el navegador no pone nada) y el margen lo dan el relleno de `.doc` y una tabla `.d-pag` con filas vacías arriba y abajo que se repiten en cada hoja. Se sacó el pie propio "Página X de Y" (necesitaba margen de página). Probado en PDF con datos reales: 1 hoja (reposición) y 9 hojas (estado).

## Pendiente: pasar el plano de AutoCAD al editor 3D (anotado el 22/12/2026)
- Nada empezado. Primero Franco termina los detalles en el plano y avisa.
- Plano a usar: `RPM-Depositos-Architecture-2027-Metros.dwg` (29/11, PC principal, `Escritorio/PRUEBAS/work/rpm-architecture/`; hay otra copia en `Documentos/Codex/2026-11-27/.../outputs/`). Preguntar en cuál de las dos hizo los cambios.
- Tiene 26 paredes, 8 puertas, 11 ventanas, 4 aberturas y 988 sólidos (estantes, bobinas, escalera, entrepiso), en metros. Al lado está `modelo-medido.json` con las medidas usadas para armarlo.
- Referencia en 2D: `deposito rpm CON REFERENCIAS 2.dwg` (01/12, en Descargas), unas 25.000 líneas sueltas.
- Cómo leerlo: `accoreconsole.exe` de AutoCAD 2027 (sin ventana), siempre sobre una copia. Probado el 22/12: lee paredes, puertas y ventanas. No hace falta MCP.
- Pasos: 1) leer medidas; 2) mostrar qué cambió contra el 3D actual; 3) Franco elige qué partes pasan; 4) armar un JSON para "Abrir diseño" de `editor3d.html` y probarlo antes de reemplazar nada.
- El editor no tiene bobinas: habría que agregar ese elemento.

## v36 (29/12/2026, publicada): Ropa y EPP con fechas y varias fotos
- Pedido de Franco: sacar foto a las planillas, ver ordenado todo lo que entrega y filtrar por fechas y por persona. La planilla es la misma constancia de entrega de ropa y EPP que ya se leía, así que no se hizo una sección nueva.
- Filtros **Desde / Hasta**: al elegir una fecha se abre "Todas las entregas". No tocan "Próximas entregas" (ahí vale siempre la última entrega real). También valen para la lista del Excel.
- Informe nuevo **Entregas por fecha** (`docFechas`).
- **📷 Subir planilla** acepta varias fotos: se revisan y guardan de a una ("foto 1 de 3").
- Como la misma hoja se sigue completando, al leerla de nuevo avisa los renglones que parecen ya cargados (misma persona, tipo y fecha) y hay un botón para sacarlos. Ojo: dos guantes distintos del mismo día también se marcan.
- Probado con ?demo=1. Sin probar: una planilla real con Gemini y los datos reales.

## v37 (29/12/2026, publicada): planilla actualizada y copia en Drive
- Pedido de Franco: que las fotos que sube por el planificador queden también en Drive ("REGISTRO EPP PLANILLAS", subcarpeta "AAAA-MM-DD - Subidas desde el planificador", separada de lo que ya estaba) y que avise si la foto es de una planilla ya cargada con más datos, para reemplazarla con su OK. Lee Gemini; revisa Franco.
- **Planilla actualizada** (`buscarPlanilla`, `casar`): compara persona, tipo y fecha, renglón por renglón. Si coincide el 70% o más, propone "Es la misma"; si hay dudas (o el nombre no coincide), no elige nada y obliga a elegir. Al reemplazar: cambia la foto, suma solo los renglones nuevos y no toca los de antes. Siempre pide confirmar.
- **Copia en Drive:** botón ☁️. Franco pega una vez un Apps Script (lo genera la página con la clave adentro) y su link /exec. La conexión se guarda en `remitos/epp-drive` (`tipo: 'ropa_epp_drive'`), nunca en el código. Cada planilla guarda `drive: {id, fecha}` o `{pendiente: true}`; "Copiar ahora" reintenta.
- Al reemplazar, la foto anterior que copió el planificador va a la papelera de Drive. Las planillas viejas de la carpeta principal no se tocan nunca.
- Probado con ?demo=1 y con Drive simulado. Sin probar: Gemini, la sala real y el Drive real.

- Falta: que Franco conecte Drive (botón ☁️) y probar con una planilla real.

## v38 (29/12/2026, publicada): fotos por revisar
- Pedido de Franco: cargar todas las fotos primero y que se lean después. Con 2 o más fotos, **📷 Subir planilla** las guarda en `remitos/epp-<id>` (`tipo: 'ropa_epp_cola'`, `estado: espera / leyendo / lista / error`) y la foto en `imagenes/epp-<id>`. Con una sola foto sigue como antes (se lee en el momento).
- Pestaña **📥 Fotos por revisar** (sale solo si hay). Gemini las lee de a una con la página abierta. Si se corta, a los 5 minutos la retoma cualquier equipo. Si se acaba el cupo, prueba 2 veces más cada 2 minutos y queda en pausa con "Seguir leyendo".
- No cuentan como entregas hasta que se revisan. Al guardar se borra de la lista y pasa a la próxima lista.
- Franco avisó el 29/12 que ya conectó Drive (en Drive todavía no había fotos).
- Probado con ?demo=1. Sin probar: Gemini real, la pausa por cupo y guardar en la sala real.

## v39 (29/12/2026, publicada): Gemini saturado (error 503)
- Franco subió fotos reales y todas dieron "Gemini respondió con error 503" (Gemini sobrecargado, no es la foto ni la clave). Ahora `pedirGemini` reintenta a los 4 y 12 segundos; si sigue, prueba con `gemini-3.5-flash-lite` y avisa "Revisá con más cuidado".
- Si todo falla, la foto queda en espera y se prueba de nuevo sola cada 2 minutos (hasta 15 veces). Las que ya habían quedado con error 503 vuelven solas a la espera.
- Probado con errores simulados (`?demo=1&satura=2`). Sin probar con Gemini real.
- Botón **🔄 Leer todas de nuevo** en "Fotos por revisar" (pedido de Franco): vuelve a leer toda la lista; si hay fotos ya listas, pregunta antes.

## v40 (29/12/2026, publicada): mejor uso de las claves de Gemini
- A Franco le salió "Las claves de Gemini están en pausa o agotadas por hoy". Ya pasaba de una clave a otra, pero solo con `gemini-3.8-flash`, y salteaba las que Control de remitos había marcado en pausa (con otro modelo).
- Ahora prueba todas las claves con el modelo bueno y, si ninguna puede, todas con `gemini-3.5-flash-lite` (avisa "Revisá con más cuidado"). Los frenos se recuerdan por clave y modelo (`frenadas`). El aviso dice cuántas claves hay y a qué hora se renueva el límite.
- Ojo: dos claves del mismo proyecto de Google comparten el límite. Una foto girada gasta dos lecturas.
- Probado con respuestas simuladas. Sin probar con Gemini real.

## v41 (30/12/2026, publicada): girar sin releer, orden A-Z e historial por persona
- Pedido de Franco. **Girar** ahora solo gira: no llama a Gemini ni toca las filas. Los grados se guardan en `remitos/<id>/giro` (también en las planillas ya cargadas; la foto guardada no cambia). Está en la ventana de revisar, al tocar "Foto" y en Corregir una planilla. **🔄 Leer de nuevo** es un botón aparte.
- Fotos por revisar: botón **↻ Girar todas** (un cuarto de vuelta), y al abrir una foto hay ← Anterior / Siguiente →.
- La lista se ordena sola de la A a la Z por lo que leyó; sin nombre y sin leer van al final. "Revisar" sigue ese mismo orden.
- Todas las entregas abre en **Historial por persona** (solo lectura: fecha, qué, talle, cantidad y foto). La tabla de antes quedó en "Lista para corregir".
- Probado con datos de ejemplo (?demo=1). Sin probar: guardar el giro en la sala real y el celular.
- **Copia en Drive apenas se suben** (Franco vio la carpeta vacía: hasta la v40 se copiaba recién al revisar y guardar). `copiarLoQueFalta` copia de a una, con la página abierta, lo de "Fotos por revisar" que no esté en Drive, también lo subido antes. Va a la subcarpeta del día en que se subió, como "Sin revisar - …"; al guardar, la copia corregida la reemplaza (`drive.clave` = id de la foto en la cola). Si falla 3 veces, espera 5 minutos. No hace falta cambiar el Apps Script. Una sola foto suelta se copia al guardarla.
- Si se reemplaza una planilla que ya tenía copia en Drive con una foto de la cola, la copia vieja queda y se avisa en ☁️.
- Mirado en la sala real el 30/12: Drive conectado, 69 fotos en la cola (del 29/12, todas con su foto en la nube) y ninguna guardada todavía.
- Probado con Drive simulado (subir, falla, reintento, guardar, reemplazar). Sin probar con el Drive real.
- Falta: que Franco abra la v41 y ver que las 69 fotos lleguen al Drive real.

## v42 (30/12/2026, publicada): comparar con la planilla parecida
- Pedido de Franco: al revisar avisaba que había una parecida, pero no mostraba qué decía la otra. Ahora hay una **comparación lado a lado** (`comparar`, `tablaComparar`): igual / cambia / solo en esta / solo en la otra. Se actualiza al corregir las filas.
- **Contra lo ya cargado:** además de "Es la misma" y "Es otra", botón "Descartar esta foto y dejar la que ya está". Al elegir "Es la misma", lo que dice "Cambia" queda como estaba cargado.
- **Entre fotos de la lista** (`buscarEnCola`, antes no se comparaban): muestra hasta 3 parecidas entre las ya leídas, con "Quedarme con esta y descartar la otra" y "Descartar esta y seguir con la otra". Pregunta antes y avisa si se pierden renglones. La copia de Drive de la descartada queda (el script no borra).
- Los renglones en amarillo por "ya está cargado" ahora dicen cuál es (persona, prenda, talle, cantidad y fecha).
- Probado con datos de ejemplo, compu y celular simulado. Sin probar: descartar en la sala real.
- v41 en la sala real (30/12): la copia a Drive anda, 60 de 69 fotos copiadas al momento de mirar.
