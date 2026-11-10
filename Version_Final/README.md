# SFIT — Instituto Tecnológico de San Fransokyo

Sitio académico de seis páginas inspirado en Grandes Héroes. Versión 2.0: rediseño institucional, tipografía local, navegación por capítulos, campus interactivo y catálogo conceptual. HTML, CSS y JavaScript sin framework ni dependencias de ejecución externas.

## Ejecutar

Necesitas Node.js. Abre una terminal en esta carpeta y ejecuta:

```bash
npm start
```

También puedes usar `node server.js`. Abre http://127.0.0.1:5173. Para detener el servidor, pulsa Ctrl+C. No necesitas `npm install`.

Si el puerto está ocupado, en Linux/macOS usa `PORT=5188 node server.js`; en PowerShell, `$env:PORT='5188'` y después `node server.js`. Abre el puerto que indique la terminal.

Las páginas también pueden abrirse desde `index.html`, pero se recomienda el servidor local para usar los folios de forma consistente. Los registros pertenecen al navegador y origen donde se crearon: cambiar de puerto, navegador o borrar sus datos cambia el espacio de almacenamiento.

## Estructura

- `index.html`: misión, visión, valores, FODA, objetivos, estrategias, plan de acción y recorrido interactivo.
- `organizacion.html`: organigrama navegable, buscador, áreas, responsabilidades y equipo.
- `forma-de-trabajar.html`: cultura, liderazgo, comunicación, motivación y colaboración.
- `compromiso.html`: estándares, indicadores y mejora continua.
- `productos.html`: catálogo filtrable, fichas y condiciones de los diez productos.
- `atencion.html`: contacto, formulario, seguimiento de folios y preguntas frecuentes.
- `content.js`: contenido institucional original y datos del campus/equipo.
- `catalogo.js`: nombres, precios, descripciones y comportamiento del catálogo.
- `atencion.js`: registro local, consulta y comprobante descargable.
- `app.js`, `inicio.js`, `institucional.js`: interacciones compartidas y por página.
- `design.css`: sistema visual del rediseño, ordenado por componentes y tamaños de pantalla; se carga al final para respetar las reglas funcionales anteriores.
- `tema-oscuro.css`: paleta oscura original aplicada al rediseño; modifica solo colores, bordes y sombras.
- `design.js`: navegación por capítulos, selectores del campus, progreso de lectura, retorno al inicio y preferencia de movimiento.
- `styles.css`, `pages.css`, `interacciones.css`, `comercial.css`, `ajustes.css`: estilos funcionales y base de las páginas.
- `interacciones.js`, `escenas.js`: controles de movimiento y recursos de ilustración.
- `assets/`: imágenes, emblema y tipografías locales. La licencia de Inter está en `assets/fonts/LICENSE.txt`.
- `imagenes/`: imágenes originales de los diez productos.
- `server.js`: servidor local sin dependencias.

## Diseño y experiencia

La portada usa fotografía arquitectónica, títulos amplios y una acción principal visible desde la primera visita. La paleta oscura original combina azul profundo, paneles azul petróleo y texto claro. El cian destaca las acciones y el FODA; el naranja se conserva como acento secundario.

Las páginas interiores entran directamente a la información. La navegación por capítulos permite saltar entre apartados. El campus ofrece tanto puntos visuales como botones con los nombres de las áreas. Las condiciones de las fichas son desplegables y conservan su texto íntegro.

Las animaciones son breves, respetan `prefers-reduced-motion` y pueden pausarse desde el pie del sitio. La preferencia de pausa se recuerda entre páginas. Los diálogos admiten Escape y devuelven el foco al control que los abrió. El menú, el organigrama y el formulario funcionan con teclado.

## Datos y alcance académico

Se mantienen íntegros el contenido institucional y los diez productos, con sus nombres, precios, descripciones y condiciones. No se procesan pagos, compras, envíos ni mensajes a una empresa. El correo es ficticio. El formulario guarda únicamente folio, tipo y fecha en este navegador; nombre, correo, producto y mensaje se incluyen solo en el comprobante descargado. La incorporación adicional de Baymax al catálogo sigue pendiente por indicación del usuario.

## Verificación

Ejecuta `npm run check` para comprobar la sintaxis de todos los scripts.

Se verificaron las seis páginas en Chrome a 320, 390, 768, 1024 y 1440 píxeles, con ausencia de desbordamientos horizontales. Se probaron filtros y fichas, enlaces de consulta, registro y persistencia de folios, descarga y contenido del comprobante, búsqueda y despliegue del organigrama, selección de equipo, FODA, campus, menú móvil, foco de diálogos y preferencia de movimiento. Se revisaron capturas de escritorio y móvil. No se realizó una auditoría formal de accesibilidad ni una prueba en todos los navegadores.

## Créditos

Proyecto académico de fans inspirado en Grandes Héroes. Personajes y universo pertenecen a sus titulares. Imágenes proporcionadas por el proyecto; procedencia en `assets/SOURCE.md`. Inter se incluye con su licencia abierta. Las guías de ejecución históricas se conservan como referencia; estas instrucciones corresponden a la versión actual.
