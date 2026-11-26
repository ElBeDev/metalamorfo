# Metal Amorfo

Tienda en línea de **Metal Amorfo**: joyería artesanal en plata .950 con piedras naturales, hecha a mano en México por Mandi Land ([@metal_amorfo](https://www.instagram.com/metal_amorfo/)).

Next.js 16 (App Router) + Tailwind CSS v4. Listo para desplegar en Vercel desde la raíz del repo.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
```

## Estructura

| Ruta | Qué hay |
|---|---|
| `src/app/` | Páginas: inicio, `/tienda`, `/pieza/[slug]`, `/piedras`, `/encargos`, `/nosotros` |
| `src/components/` | Header, carrito, tarjetas, galería, animaciones |
| `src/lib/` | Catálogo, piedras y datos de contacto (`site.ts`) |
| `src/data/` | `products.json` (88 piezas) y `media.json`, generados desde Instagram |
| `public/piezas`, `public/img` | Fotos optimizadas en WebP |
| `docs/` | 01 marca y contenido · 02 integración de diseño · 03 panel admin (fase 2) |
| `research/` | Scripts que generan el catálogo a partir de Instagram |

## Regenerar el catálogo

Requiere los datos crudos de Instagram en `research/ig/` (no se versionan por tamaño):

```bash
python3 -I research/build_assets.py research .
```

## Pendiente (confirmar con la dueña)

- Precios reales (los actuales son de referencia).
- Número de WhatsApp en `src/lib/site.ts`.
- Qué piezas siguen disponibles.
