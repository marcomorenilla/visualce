# VisualCE

Aplicación para consultar y estudiar la Constitución Española de 1978, con búsqueda por número y un esquema desplegable por títulos, capítulos, secciones y artículos.

## Desarrollo

Requisitos: Node.js `>=22.23.4` y pnpm.

```sh
pnpm install
pnpm dev
```

## Supabase

La aplicación lee los 169 artículos de `public.articles` al iniciar y los mantiene en memoria mientras se navega. Configura las credenciales públicas del proyecto en `.env`:

```sh
PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
PUBLIC_SUPABASE_ANON_KEY=<publishable-or-anon-key>
```

El cliente solo hace consultas de lectura, sujetas a RLS. No uses una clave `service_role` en el navegador. El esquema y los datos de referencia están en [db/db.sql](./db/db.sql); el frontend no ejecuta ese script.

El script activa RLS, crea la política de lectura pública y concede `SELECT` a `anon`. Asegúrate también de que `public.articles` esté expuesta en la configuración de Data API de Supabase; los GRANT y las políticas RLS son controles separados. Si falta acceso, la app informa del error y no muestra datos de ejemplo.

Si la configuración falta o la consulta no devuelve exactamente los artículos 1–169, la aplicación mostrará un error y permitirá reintentar.

## Producción

```sh
pnpm build
pnpm preview
```
