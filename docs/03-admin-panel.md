# Panel de administración: propuesta (fase 2)

> Estado: **borrador**. Se ejecuta cuando la tienda (fase 1) esté aprobada.
> Objetivo: que Mandi pueda **subir, editar, acomodar y marcar como vendidas** sus piezas desde el celular, sin tocar código, y que se vea tan cuidado como la tienda.

---

## 1. Qué necesita hacer (casos reales)

| # | Tarea | Frecuencia | Notas |
|---|---|---|---|
| 1 | Subir una pieza nueva con 1–6 fotos | semanal | Desde el celular, recién fotografiada en el taller |
| 2 | Editar la ficha: nombre, tipo, piedras, ley, talla, técnicas, precio, descripción, "sobre la piedra" | semanal | Autocompletar piedras y técnicas |
| 3 | Marcar **vendida** / **disponible** / **apartada** | diario | 1 toque. Vendida pasa al "Archivo" |
| 4 | **Reordenar** fotos y piezas (destacadas, orden en home) | ocasional | Drag & drop |
| 5 | Elegir qué sale en el home ("Las más queridas", "Dijes y amuletos", hero) | mensual | |
| 6 | Editar textos del sitio (anuncios, FAQ, piedras) | ocasional | |
| 7 | Ver pedidos / apartados que llegan del carrito | diario | En v1 llegan por WhatsApp; en v2 por checkout |
| 8 | Importar desde Instagram (pegar link de un post → crea borrador) | semanal | Muy útil: ella ya publica todo en IG |

---

## 2. Opciones

### A) Hacer el nuestro (recomendado)
Next.js (mismo proyecto, ruta `/admin`) + base de datos Postgres + almacenamiento de imágenes + login.

**A favor**
- Se ve como la tienda (mismos tokens, tipografía y botones biselados). Es "algo nice" de verdad, no un CMS genérico.
- Flujo pensado para ella: **"Nueva pieza desde foto"** (sube fotos → elige piedra → precio → publicar) en 3 pantallas, móvil primero.
- Sin dependencias pesadas ni curva de aprendizaje de un CMS.
- El catálogo es chico (cientos de piezas, 1 usuaria): un CMS completo sobra.

**En contra**
- Hay que construir auth, uploads, validación y vista previa (unas 2–3 sesiones de trabajo).

### B) CMS headless open source dentro de Next.js (p. ej. Payload CMS)
- Panel autogenerado a partir de "colecciones" (Productos, Piedras, Páginas), con uploads, roles, borradores y versiones.
- **A favor:** mucho resuelto de inmediato. **En contra:** la UI es genérica (se puede tematizar, pero cuesta), la curva de aprendizaje es mayor y el bundle es pesado.

### C) Plataforma e-commerce headless (Medusa, Saleor, Vendure) o Shopify
- Pensadas para inventario, variantes, multi-moneda y checkout complejo.
- **Sobran** para piezas únicas (stock = 1). Agregan infraestructura y costo.

### Decisión sugerida
**A**, con piezas probadas: ORM tipado (Drizzle), validación con Zod, drag & drop con dnd-kit y recorte de imagen en el cliente.
Los proveedores de BD, almacenamiento y auth se eligen y aprovisionan al iniciar la fase 2 (vía Vercel Marketplace si desplegamos en Vercel). No se usan mocks.

> Antes de arrancar la fase 2: buscar en GitHub *"nextjs ecommerce admin dashboard"* y *"payload ecommerce template"* para copiar patrones de UI (tabla, editor, uploader). Se revisan licencias antes de tomar código.

---

## 3. Modelo de datos (v1)

```ts
Product {
  id, slug, name, type: 'anillo'|'dije'|'brazalete'|'otros',
  status: 'borrador'|'disponible'|'apartada'|'vendida',
  price (MXN, entero), silver: '950'|'925',
  size: string|null, adjustable: bool,
  stones: StoneId[], techniques: string[],
  lead (texto corto), lore (sobre la piedra, markdown),
  images: { url, w, h, alt, position }[],
  featured: bool, homeSlots: ('loved'|'dijes'|'hero'|'stone-to-silver')[],
  sortIndex, igUrl, likes, createdAt, updatedAt, soldAt
}
Stone { id, slug, name, color, note, image, sortIndex }
SiteContent { key, value }   // anuncios, FAQ, textos del home
Order { id, items[], total, contact, channel: 'whatsapp'|'checkout', status, createdAt }
```
La migración inicial importa `src/data/products.json` (88 piezas extraídas de Instagram).

---

## 4. Pantallas

1. **Login**: solo correo con enlace mágico (passwordless). Una o dos usuarias.
2. **Inventario** (`/admin`): grid de tarjetas como la tienda + vista tabla. Filtros por estado y piedra. Toggle rápido "Vendida". Drag & drop para el orden.
3. **Editor de pieza** (`/admin/pieza/[id]`): a la izquierda la ficha, a la derecha la **vista previa en vivo** de la tarjeta y la página de producto.
   - Uploader de fotos: arrastrar, recortar a 4:5, reordenar y elegir portada. Conversión a WebP en el servidor.
   - Chips de piedras y técnicas con autocompletado.
   - Precio con sugerencia según tipo y técnicas (la misma regla que `build_catalog.py`).
4. **Nueva desde Instagram**: pegar URL → trae caption + fotos → prellena la ficha (reutiliza el parser de `research/`).
5. **Home**: elegir piezas para cada sección; arrastrar para ordenar.
6. **Piedras**: editar el Herbario.
7. **Textos**: anuncios, FAQ, "Nosotros".
8. **Pedidos / apartados**.

UI: mismos tokens (`--musgo`, `--hueso`, Instrument Serif para títulos, botones biselados). Móvil primero, con la barra de acciones abajo.

---

## 5. Integración con la tienda
- La tienda lee de la BD con caché (`use cache` + `cacheTag('products')`); al guardar en el admin se invalida con `revalidateTag` / `updateTag` y los cambios salen al instante.
- Las imágenes se suben al almacenamiento y se sirven con `next/image`.
- Carrito v2: checkout real (Mercado Pago o Stripe) que marca la pieza como **apartada** y luego **vendida** al confirmarse el pago.

---

## 6. Fases
1. BD + migración del JSON + lectura en la tienda (la tienda sigue igual).
2. Auth + inventario + editor + uploader.
3. Home, piedras y textos editables.
4. Importar desde Instagram.
5. Checkout y pedidos.
