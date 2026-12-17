# Portafolio de Mantenimiento Predictivo e integración con SAP PM — Unidad P-077J

Portafolio académico en formato de sitio web de una sola página (*One Page*). Presenta una estrategia de Mantenimiento Predictivo basada en riesgo para una bomba crítica de inyección de agua y su integración conceptual con un sistema EAM (SAP PM).

> **Confidencialidad.** Los nombres del activo (P-077J) y de la instalación (DELTA) son seudónimos. Los datos técnicos corresponden al equipo real. Se omitieron el operador, los contratistas, los códigos internos, los identificadores de tableros, la arquitectura de red y los valores de ajuste de las protecciones.

## Contexto académico

| Campo | Dato |
|---|---|
| Universidad | Universidad Santo Tomás, seccional Tunja |
| Programa | Especialización en Gerencia de Mantenimiento y Gestión de Activos |
| Asignatura | Gerencia de Mantenimiento |
| Actividad | 3.1 — Portafolio «Plan de Mantenimiento Predictivo e integración con un Sistema EAM» |
| Docente | Dr. Óscar Rodolfo Bohórquez Becerra |
| Estudiante | James Alirio Chavez Sandoval |
| Fecha | Diciembre de 2026 |
| Versión | 1.1 · 17 de diciembre de 2026 |

## Contenido del sitio

| N.º | Sección | Ancla | Apartado de la actividad |
|---|---|---|---|
| 01 | Inicio: portada y presentación | `#inicio` | a) Portada y presentación |
| 02 | Contexto: introducción, activo y criticidad | `#contexto` | b) Introducción |
| 03 | FMEA: modos de falla y prioridad de riesgo | `#fmea` | c) Desarrollo técnico |
| 04 | Predictivo: técnicas, matriz de monitoreo y análisis de datos | `#predictivo` | c) Desarrollo técnico |
| 05 | EAM: SAP PM, flujo de trabajo, arquitectura y Gantt | `#eam` | c) Desarrollo técnico |
| 06 | Resultados: KPIs, datos reales, escenario simulado y recomendaciones | `#resultados` | d) Resultados y recomendaciones |
| 07 | Referencias: bibliografía APA 7 y uso de IA generativa | `#referencias` | e) Referencias |

### Convención de evidencia

Cada dato lleva una etiqueta que indica su naturaleza:

| Etiqueta | Significado |
|---|---|
| Documentado | Tomado de documentación técnica del activo |
| Cálculo | Operación hecha solo con datos documentados |
| Inferencia | Conclusión técnica que requiere validación |
| Propuesta | Decisión de ingeniería del autor |
| Simulado | Serie o valor construido para ilustrar el método; no es una medición |
| Esperado | Meta o beneficio proyectado; no es un resultado obtenido |

## Estructura de archivos

```
index.html            Página única con las siete secciones
css/styles.css        Estilos (pantalla e impresión)
js/main.js            Menú móvil, sección activa, botón de volver al inicio, aparición discreta y filtro del FMEA
assets/logo.svg       Marca del portafolio
assets/activo-critico.svg   Esquema de la cadena electromecánica
assets/imagenes/      Fotografías tratadas del activo y logo institucional
README.md             Este archivo
```

## Tecnologías

HTML5, CSS3, JavaScript vanilla y SVG. No hay frameworks, bibliotecas, fuentes externas ni servicios de terceros: el sitio no hace ninguna petición fuera de su propia carpeta. Usa las fuentes del sistema.

El contenido académico se lee completo sin JavaScript; el script solo añade comodidades de navegación. Se respeta la preferencia de movimiento reducido del sistema operativo.

## Ver el sitio en local

Todas las rutas son relativas. Basta con abrir `index.html` en un navegador actual. También puede servirse la carpeta con cualquier servidor estático.

## Publicación

El sitio es estático y funciona en cualquier alojamiento de archivos estáticos (por ejemplo, GitHub Pages, Netlify o Cloudflare Pages). Se publica la carpeta tal como está, con `index.html` en la raíz. No requiere compilación.

Antes de cada publicación:

1. Comprobar que solo se suben los archivos listados en «Estructura de archivos».
2. Buscar en los archivos identificadores reales del activo, de la instalación o del operador; no debe aparecer ninguno.
3. Verificar que las imágenes no tengan metadatos EXIF ni GPS.
4. Abrir el enlace publicado y revisar la navegación, los enlaces externos y la versión móvil.

## Mantenimiento

- **Fotografías.** Las imágenes web se generan a partir de los originales, que se conservan fuera del sitio. Se redimensionan, se recomprimen sin metadatos y se pixelan las etiquetas, los logotipos de terceros, las pantallas y los rótulos. Para reemplazar una foto, conservar el mismo nombre de archivo, o actualizar el `src`, el `alt` y las dimensiones en `index.html`.
- **Referencias.** Siguen APA 7. Cada obra de la lista debe tener al menos una cita en el texto, y cada cita debe tener su obra en la lista.
- **Datos.** No se publican datos sin su etiqueta de evidencia. Los escenarios simulados y los resultados esperados deben seguir marcados como tales.
- **Estilo.** La paleta y los componentes están definidos como variables al inicio de `css/styles.css`. La hoja de impresión (`@media print`) permite guardar el sitio como PDF desde el navegador.
- **Accesibilidad.** Mantener el contraste AA, el foco visible, los textos alternativos y la estructura de encabezados.

## Versiones

La versión aparece en la portada, después de la fecha. Un cambio de contenido o de estilo sube el segundo número (1.1, 1.2…); una reestructuración del sitio sube el primero (2.0).

| Versión | Fecha | Cambios principales |
|---|---|---|
| 1.0 | 15 de diciembre de 2026 | Primera publicación |
| 1.1 | 17 de diciembre de 2026 | Valoración con la matriz RAM corporativa; respaldo cuantitativo del cambio al Predictivo; comparación entre las alarmas del PLC y la alerta predictiva; integración del Agente de IA en el flujo con SAP PM; ajustes de redacción y de estilo |

## Uso de inteligencia artificial generativa

El sitio se desarrolló con apoyo de Claude (Anthropic). El alcance de ese apoyo y la responsabilidad del autor se describen al final de la sección de referencias.

## Derechos

Trabajo académico individual. Las marcas comerciales citadas pertenecen a sus titulares y se mencionan solo para identificar los equipos. El logo de la Universidad Santo Tomás se usa con fines académicos.
