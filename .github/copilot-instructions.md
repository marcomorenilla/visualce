# Contexto del Proyecto

Aplicación web para estudiar la Constitución Española de 1978 con contenido estructurado, elementos interactivos (colapsables, carrusel) y sistema futuro de exámenes y seguimiento de progreso.

# Stack Tecnológico

- **Framework:** Astro (arquitectura de islas, contenido estático/SSG por defecto).
- **UI Interactiva:** React (solo para islas con estado o interacción).
- **Estado Compartido:** Nano Stores para estado entre islas; `useState`/`useReducer` para estado local dentro de una isla.
- **Backend / Auth / DB:** Supabase (`@supabase/supabase-js`) consumido desde cliente en componentes interactivos.
- **Lenguaje:** TypeScript estricto.

# Convenciones de Arquitectura

- **Prioridad estática:** Usa componentes `.astro` para todo contenido textual, artículos, títulos y estructura sin interactividad.
- **Hidratación mínima:** Usa componentes `.tsx` solo cuando sea necesario y elige la directiva adecuada (`client:visible` para carruseles/colapsables bajo el pliegue, `client:load` solo si requiere interacción inmediata). No uses `client:only` salvo estricta necesidad.
- **No uses React Context entre islas:** Cada isla de Astro tiene su propio árbol; usa Nano Stores para compartir sesión de Supabase, filtros o progreso entre islas.
- **Separación de datos:** Mantén el texto estructurado de la Constitución (Títulos, Capítulos, Artículos) desacoplado de la UI (en `src/data/` o colecciones de contenido de Astro).

# Estructura de Carpetas Esperada

- `src/components/astro/` -> Componentes estáticos de presentación y layout.
- `src/components/react/` -> Componentes interactivos (colapsables, carrusel, motor de exámenes).
- `src/data/` -> Datos estructurados de la Constitución Española.
- `src/lib/supabase.ts` -> Cliente tipado de Supabase.
- `src/stores/` -> Estado global ligero con Nano Stores.
- `src/pages/` -> Rutas de Astro.

# Reglas de Código y Estilo

- TypeScript estricto: evita `any`; define interfaces claras para Artículos, Títulos, Preguntas y Resultados.
- Componentes pequeños y con responsabilidad única.
- Accesibilidad (a11y) obligatoria en elementos interactivos: atributos `aria-expanded`, `aria-controls` en colapsables y navegación por teclado en carruseles y exámenes.
- No introduzcas dependencias externas pesadas si se puede resolver de forma nativa o ligera.
- Utiliza etiquetas semánticas evitando anidar divs.
- Aplica modularidad en la estructura del código.
- Los componentes deben ser facilmente mantenibles y desacoplados entre sí.

# Supabase y Seguridad

- Usa exclusivamente variables de entorno públicas (`PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`) en código cliente.
- Asume Row Level Security (RLS) activo en todas las tablas de progreso/exámenes de usuario.
- No almacenes credenciales ni información sensible en el código cliente.
- No envíes información sensible a través de llamadas a APIs públicas.

# Referencias de Diseño

- Las maquetas y código exportado desde Stitch están en `design`. Úsalos como referencia visual y de layout, adaptándolos a componentes `.astro` y `.tsx` limpios según las convenciones del proyecto (no copies estilos innecesarios o código basura tal cual).
