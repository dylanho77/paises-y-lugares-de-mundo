# Prompt para Claude Code: Web de los Lugares y Países Más Bellos del Mundo

## Objetivo principal
Crea una aplicación web moderna, rápida y responsiva usando **React** y **Vite** que muestre **los lugares más bellos del mundo** y **los países más bellos**, con una identidad visual basada en **negro y naranja**.

## Identidad visual y estilo (Negro y Naranja)
- **Fondo principal:** Negro profundo y tonos carbón/grafito (`#09090b`, `#111111`, `#18181b`) para dar contraste y elegancia.
- **Color de acento principal:** Naranja vibrante (`#f97316` / `#ea580c`) para botones, bordes activos, etiquetas, indicadores, resaltados y efectos hover sutiles.
- **Textos:** Blanco nítido (`#ffffff`) para títulos, gris claro (`#d4d4d8` / `#a1a1aa`) para descripciones y etiquetas secundarias.
- **Estética:** Diseño editorial/visual moderno, tarjetas con bordes sutiles, transiciones suaves, diseño *mobile-first* y completamente adaptable a escritorio, tablet y móvil.

## Estructura y funcionalidades requeridas

### 1. Navegación y Hero Section
- Barra de navegación limpia con el nombre del proyecto, enlaces a las secciones (**Lugares**, **Países**, **Explorar**) y un contador o filtro rápido.
- Sección principal (*Hero*) impactante sobre fondo oscuro con acentos naranjas, título llamativo, subtítulo y botón principal (*CTA*) para ir directo a explorar.

### 2. Sección: Los Lugares Más Bellos del Mundo
- Catálogo curado de destinos icónicos/naturales/arquitectónicos (por ejemplo: Patagonia, Dolomitas, Kioto, Islandia, Gran Cañón, Machu Picchu, Santorini, Ha Long Bay, etc.).
- Filtros interactivos por categoría (por ejemplo: *Todos*, *Naturaleza*, *Montañas*, *Costas y Playas*, *Arquitectura / Cultura*) y barra de búsqueda por nombre o región.
- Cada tarjeta debe incluir:
  - Imagen de alta calidad (con manejo seguro de carga o fallback visual si falla alguna imagen).
  - Nombre del lugar, país/región y categoría.
  - Descripción breve y atractiva.
  - Botón o acción para abrir un **modal o panel de detalle** con más información (mejor época para visitar, dato destacado y continente).

### 3. Sección: Los Países Más Bellos del Mundo
- Galería o listado destacado de países reconocidos por su diversidad paisajística y cultural.
- Filtros por continente (por ejemplo: *Todos*, *América*, *Europa*, *Asia*, *África / Oceanía*).
- Cada tarjeta de país debe mostrar:
  - Nombre del país y continente.
  - 2 o 3 lugares emblemáticos dentro de ese país.
  - Etiquetas o highlights (paisajes, cultura, aventura) y vista de detalle al seleccionar.

### 4. Favoritos / Lista personal (Opcional pero muy útil)
- Permitir marcar o guardar lugares o países favoritos con un ícono en acento naranja y persistirlos en `localStorage`, mostrando un contador o filtro para ver los guardados.

### 5. Footer
- Pie de página sobrio en negro/carbón con detalles naranjas, resumen del proyecto y navegación rápida.

## Requisitos técnicos y organización del código
- Inicializar el proyecto con **Vite + React** (indica los comandos exactos si el proyecto aún no está creado).
- Organizar el código de forma limpia y modular:
  - `src/data/` con datos estructurados y limpios para lugares y países.
  - `src/components/` con componentes reutilizables (Navbar, Hero, Filters, PlaceCard, CountryCard, DetailModal, Footer).
  - Estilos organizados y consistentes (Tailwind CSS o CSS modular, manteniendo coherencia en todo el proyecto).
- Asegurar que no haya errores de consola, que los estados de búsqueda y filtros funcionen combinados sin conflictos y que el proyecto compile limpiamente con `npm run build`.

## Instrucciones de ejecución para Claude Code
1. Revisa si ya existe un proyecto Vite + React en el directorio actual o créalo si está vacío.
2. Planifica la arquitectura de archivos y componentes antes de escribir código.
3. Crea los datos, componentes y estilos con la paleta naranja y negra.
4. Verifica que todo funcione sin errores y resume al final los archivos creados y cómo iniciar el servidor de desarrollo.
