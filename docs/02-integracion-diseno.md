# Integración de diseño: estilo Eden Garden → Metal Amorfo

> Referencia: [edengardenjewelry.com](https://edengardenjewelry.com/) (Shopify, tema **Broadcast 5.8.3**, muy personalizado).
> Analizada el 2026-11-26 en navegador: home, colección "All products" y página de producto.
> Su sitio bloquea bots (Cloudflare + robots.txt). Se estudió **solo como referencia visual**: no se copia código, textos ni imágenes. Usamos su **sistema** (ritmo, jerarquía, interacción) con el contenido y la identidad de Metal Amorfo.

---

## 1. Qué hace que Eden Garden se vea así

1. **Dos fondos que se alternan**: bosque oscuro `#2F3529` ↔ hueso/papel `#EDEBE0` / `#FDFBF7`. Cada sección cambia de fondo, así se lee como un libro con capítulos.
2. **Titulares serif condensados en MAYÚSCULAS, enormes** (Canela Condensed, 70–85 px), con una línea corta de texto sans debajo. Nada más.
3. **La naturaleza como argumento**: "From a leaf to a ring" muestra la planta → el boceto → el anillo con polaroids rotadas y notas escritas a mano.
4. **Botones con esquinas biseladas** (octágono con `clip-path`) y un relleno que barre al hacer hover.
5. **Fotografía de producto sobre piedra oscura o fondo neutro**, todo en 4:5. Hover → 2.ª foto.
6. **Mucho aire**: secciones de unos 900 px de alto, contenido centrado a 1300 px máximo.
7. **Precio en dorado apagado** `#9E8859`, en negrita.
8. **Animaciones atadas al scroll** (ramas que crecen desde los lados, polaroids que rotan y se asientan) y no simples fade-ins.

Metal Amorfo encaja casi 1:1: plata, **piedras naturales, roca volcánica, plantas** y un proceso artesanal documentado (piedra en bruto → boceto → pieza).

---

## 2. Design tokens

### Color
| Token | Eden Garden (medido) | Metal Amorfo | Uso |
|---|---|---|---|
| `--musgo` | `#2F3529` | `#2F3529` | Secciones oscuras, barra de anuncios, footer |
| `--hueso` | `#EDEBE0` | `#EDEBE0` | Fondo base del body, texto sobre oscuro |
| `--papel` | `#FDFBF7` | `#FBFAF6` | Secciones claras alternas |
| `--tinta` | `#212121` / `#262626` / `#333333` | `#232421` | Texto, botón sólido |
| `--salvia` | `#C9C4B4` | `#C9C4B4` | Texto secundario sobre oscuro, eyebrows |
| `--laton` | `#9E8859` (precios) | `#9E8859` | Precios, acento, flechas |
| `--crema` | `#F2ECE0` | `#F2ECE0` | Tarjetas sobre oscuro, polaroids |
| `--tierra` | `#4A3F30` aprox. (banner consulta) | `#43392C` | Banner "platiquemos" |
| `--plata` | — | `#A7ABA3` | Nuevo: detalles plata/pavonado, bordes |
| `--linea` | `rgba(0,0,0,.12)` | `rgba(35,36,33,.12)` | Divisores, acordeones |

Las fotos de Mandi ya traen verdes de follaje, roca gris y madera, así que la paleta las abraza sin competir con el color de cada piedra.

### Tipografía
| Rol | Eden Garden | Metal Amorfo (Google Fonts, libre) | Specs |
|---|---|---|---|
| Display (H1/H2) | Canela Condensed 500, MAYÚSCULAS | **Instrument Serif** 400 | H1 `clamp(2.9rem, 5.7vw, 5.4rem)` / lh 0.96 · H2 `clamp(2.4rem, 4.7vw, 4.5rem)` / lh 1.05 · ls 0.01em · uppercase |
| Display itálica (notas) | Canela Condensed italic | **Instrument Serif Italic** | "Turquesa → Anillo…" |
| Nombre de producto (cards) | Canela Condensed 34px | Instrument Serif | `clamp(1.5rem, 2.2vw, 2.1rem)`, capitalización normal |
| Body | Source Sans 3 400, 19px@1512 | **Source Sans 3** | `clamp(1rem, .85rem+.35vw, 1.1875rem)` / lh 1.4 |
| Eyebrow | Source Sans 3 500, 13px, ls 0.1em | Source Sans 3 500 | `.8125rem`, uppercase, ls .1em, color `--salvia` |
| Nav | Source Sans 3 400, 16.6px uppercase | Source Sans 3 | `1rem` uppercase |
| Botones | Figtree 400 uppercase | **Figtree** | 15–18px uppercase |
| Notas a mano | script tipo lápiz | **Caveat** 400 | 1.25rem, rotadas -4°…6° |
| Precio | Source Sans 3 700 / 500, `#9E8859` | igual | |

### Espaciado y layout
- Contenedor: `max-width: 1320px`, gutter `clamp(16px, 3vw, 48px)`.
- Altura de sección: padding vertical `clamp(72px, 10vw, 140px)`.
- Grid de productos: **4 col** desktop · 3 tablet · **2 col** móvil, gap 14 px (Eden usa un gap muy fino).
- Imágenes de producto: **4:5**. Hero: 100svh − header.
- Radio: casi cero (cards 4 px, polaroids 2 px). Los botones no llevan radio: van biselados.

### Botón (firma visual)
```css
.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;
  height:56px;padding:0 1.5em;font:400 1rem/1 Figtree;text-transform:uppercase;letter-spacing:.04em;
  color:var(--hueso);isolation:isolate;overflow:hidden;
  clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),
    calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px),0 10px);}
.btn::before{content:"";position:absolute;inset:0;background:var(--tinta);z-index:-2}
.btn::after{content:"";position:absolute;inset:0 auto 0 -60px;width:calc(100% + 120px);
  background:#1a1a1a;transform:translateX(-100%) skewX(-20deg);z-index:-1;
  transition:transform .5s cubic-bezier(.33,0,0,1)}           /* medido en Eden */
.btn:hover::after{transform:translateX(0) skewX(-20deg)}
```
Variantes: `--claro` (fondo hueso, texto tinta, sobre hero/oscuro), `--outline` (borde 1px), `--laton` (acento dorado para "Cotiza tu pieza").

---

## 3. Animaciones e interacción

| Elemento | Eden Garden | Implementación Metal Amorfo |
|---|---|---|
| Barra de anuncios | Mensajes rotando con flechas ‹ › | Carrusel con fade/slide de 5 s: "Envíos a todo México", "Cada pieza es única", "Encargos personalizados por WhatsApp" |
| Header | 2 filas (utilidades + logo centrado / nav). Al hacer scroll se colapsa a **una sola fila** sticky con nav + iconos | Igual. `position:sticky`, la fila del logo se oculta tras 120 px |
| Hero | Video full-bleed + degradado inferior al color de la siguiente sección | Imagen (o loop de reel) con **Ken Burns** lento (scale 1.08→1, 12 s) y degradado a `--musgo` |
| "From a leaf to a ring" | Animación **atada al scroll**: ramas entran desde los costados rotando ~6°, polaroids pasan de opacity 0 + rotación a su sitio, caption se desliza | Hook `useScrollProgress` (rAF + `getBoundingClientRect`) que interpola `translate/rotate/opacity` por tarjeta. Sin GSAP |
| Reveal general | Entradas suaves | `IntersectionObserver` → `.reveal` (`opacity 0→1`, `translateY 24px→0`, `.9s cubic-bezier(.33,0,0,1)`, stagger 80 ms) |
| Card de producto | Hover: 2.ª imagen con fade | Cross-fade `.5s`, más `scale(1.03)` en la imagen |
| Botones | Barrido del fill, `.5s cubic-bezier(.33,0,0,1)` | Igual (ver CSS) |
| FAQ | Acordeón con icono circular ⊖ | `<details>` animado con `grid-template-rows 0fr→1fr` |
| Producto | Barra sticky inferior "Nombre · Precio" al pasar el botón de compra | Igual + botón "Agregar" |
| Popup "Seeking the right ring?" | Modal con CTA dorado | **No** al entrar (molesta). Se pone un *pill* flotante "Cotiza tu pieza" abajo a la derecha, como el suyo |
| `prefers-reduced-motion` | — | Desactiva scrub, Ken Burns y reveals |

---

## 4. Mapa de secciones: Home

| # | Eden Garden | Metal Amorfo | Contenido real (IG #) |
|---|---|---|---|
| 0 | Announcement + header 2 filas | Igual. Izq: "Escríbenos" · "Cotiza tu pieza". Centro: logotipo **METAL AMORFO** con "MÉXICO · HECHO A MANO" arriba y "JOYERÍA EN PLATA" abajo. Der: buscar, favoritos, carrito | — |
| 1 | Hero video "YOUR UNION BLESSED AND PROTECTED BY NATURE" + "FIND YOUR RING" | **"UN TRIBUTO A LA BELLEZA INDÓMITA DE LA NATURALEZA"** + VER PIEZAS | Foto 102 / 010 / 115 (pieza sobre roca volcánica y plantas) |
| 2 | "FROM A LEAF TO A RING" (oscuro, polaroids planta + boceto + anillo) | **"DE LA PIEDRA A LA PLATA"**: *"Cada pieza nace de una piedra. La escucho, la dibujo y la forjo a mano; nunca invento una forma que la tierra no haya dibujado."* Par 1: lote de turquesas (095) + boceto (163) + Anillo Ancho Turquesa (072) → nota "Turquesa: millones de años de agua y cobre". Par 2: ópalos en la palma (138) + taller (062) + Anillo Galaxia (110) | 095, 163, 072, 138, 062, 110 |
| 3 | "RING STYLES TURNED INTO LEGENDS": 4 niveles de precio | **"CUATRO FORMAS DE LA PLATA"**: Sencillos · Con detalle (alambre, pavonado) · Anchos y escultóricos · Dijes y amuletos. Cada card: foto, swatches de piedras, "+N piezas", nombre + precio, VER TODAS | — |
| 4 | "CREATE YOUR OWN RING IN SECONDS" (3 pasos) | **"TU PIEZA, HECHA PARA TI"**: 1) Elige tu piedra 2) Elige el diseño y la talla 3) Mandi la forja (2–3 semanas). CTA "COTIZA POR WHATSAPP". Es su modelo real de venta | 164 (piedras disponibles), 163 (boceto), 177 (fundiendo) |
| 5 | "MOST LOVED BY OUR COUPLES" | **"LAS MÁS QUERIDAS"**: top 4 por likes de IG | likes reales |
| 6 | "EARRINGS AND PENDANTS" (oscuro) | **"DIJES Y AMULETOS"** (oscuro): 4 dijes, badge "NUEVO" | 005, 030, 070, 044 |
| 7 | "ANY STONE. CUT TO ANY SHAPE" (grid de piedras recortadas) | **"EL HERBARIO DE PIEDRAS"**: grid circular de ~14 piedras → cada una filtra la tienda + ficha mineral | Recortes circulares de las fotos de piedras |
| 8 | "BEHIND EDEN GARDEN JEWELRY" (split oscuro + 3 datos) | **"DETRÁS DE METAL AMORFO"**: foto de Mandi, cita, 3 datos: *Hecho a mano* · *Plata .950* · *Piezas únicas* | 076, 144 |
| 9 | "LET'S TALK BEFORE YOU DECIDE" (banner tierra) | **"PLATIQUEMOS ANTES DE DECIDIR"**: DM / WhatsApp, ayuda con talla y piedra | 177 (taller) |
| 10 | "OUR HAPPY COUPLES WORLDWIDE" (UGC + estrellas) | **"EN MANOS DE QUIEN LAS ELIGE"**: fotos de piezas puestas (sin inventar reseñas ni estrellas) + "Síguenos @metal_amorfo" | Fotos en mano: 004, 020, 031, 038, 049, 059 |
| 11 | "QUESTIONS, ANSWERED" | **"PREGUNTAS FRECUENTES"**: tiempos, tallas, plata 950 vs 925, cuidados, envíos | — |
| 12 | Footer oscuro 5 columnas + pagos | Igual: Contacto · Tienda · Nosotros · Ayuda · Legal + redes | — |

### Mapa: Colección (`/tienda`)
- H1 centrado "TODAS LAS PIEZAS" + 2 líneas de intro.
- **Carrusel de círculos** (Eden: anillos destacados) → **círculos por piedra** (Ópalo, Turquesa, Verdes, Lunares, Fuego, Violetas, Fósiles).
- Barra sticky: `MOSTRAR FILTROS` (tipo, piedra, ley, disponibilidad, precio) · chips `TODAS / DISPONIBLES / MÁS QUERIDAS / ARCHIVO` · `ORDENAR`.
- Grid 4/2, card: imagen 4:5 con hover a la 2.ª, badges (`PIEZA ÚNICA`, `VENDIDA · ENCARGA UNA SIMILAR`, `MÁS QUERIDA`), corazón, "**Nombre** · Anillo", piedras en gris, precio dorado.

### Mapa: Producto (`/pieza/[slug]`)
- Galería izquierda: **grid de 2 columnas** de imágenes grandes (como Eden). En móvil, slider con puntos.
- Columna derecha **sticky**:
  1. "**Anillo Galaxia** · Anillo"
  2. Piedras subrayadas (link a la piedra) · Plata .950
  3. Precio dorado
  4. Caja "Pieza única, hecha a mano por Mandi" (o "Vendida: podemos hacer una similar").
  5. Talla (si es ajustable: "Ajustable 6–7.5")
  6. `AGREGAR AL CARRITO` (sólido) + `ENCARGAR UNA SIMILAR` (outline) + links WhatsApp / Instagram
  7. "Otras piezas de ópalo": 4 miniaturas
  8. Acordeones: **Detalles de la pieza** (técnicas) · **Sobre la piedra** (ficha mineral del caption) · Envíos · Cuidados de la plata · Guía de tallas
- Banner "Platiquemos" + "También te puede gustar".
- Barra sticky inferior "Nombre · $precio · AGREGAR".

### Páginas adicionales
- `/piedras` y `/piedras/[slug]`: "Herbario" con ficha y piezas.
- `/nosotros`: historia (timeline 2021 → 2026), taller, ferias.
- `/encargos`: proceso de pieza personalizada + piedras disponibles.
- `/carrito`: drawer lateral; checkout v1 = **pedido por WhatsApp** (mensaje prellenado); v2 = Mercado Pago / Stripe.

---

## 5. Stack de implementación
- **Next.js 16 (App Router) + Tailwind v4**, TypeScript. La app vive en la raíz del repo.
- Fuentes con `next/font/google`: Instrument Serif, Source Sans 3, Figtree, Caveat.
- Imágenes: `public/piezas/*` optimizadas a WebP (1600 px y 800 px) + `next/image`.
- Datos v1: `src/data/products.json` generado desde Instagram (`research/build_catalog.py`). v2: base de datos + panel admin (ver `03-admin-panel.md`).
- Carrito: React context + `localStorage`, drawer lateral.
- Animaciones: CSS + 2 hooks (`useReveal`, `useScrollProgress`), sin librerías.
- Accesibilidad: contraste AA (hueso sobre musgo = 10.4:1), foco visible, `prefers-reduced-motion`.

---

## 6. Reglas móviles (revisado a 390 px)
- **Header**: en móvil nunca desaparece. Al hacer scroll se compacta a una línea (☰ · logo · buscar/favoritos/carrito).
- **Secciones de 3–4 tarjetas** ("Cuatro formas", "3 pasos") pasan a **carrusel deslizable** con snap, mostrando un trozo de la siguiente tarjeta. El herbario del home es una fila deslizable de círculos de 92 px.
- **Tarjeta de producto**: nombre → precio → piedras, apilados. En desktop el precio va a la derecha. El badge "Vendida" se acorta.
- **Producto**: galería deslizable con puntos indicadores; la barra fija inferior muestra nombre y precio en dos líneas.
- **CTAs**: a ancho completo (máx. 320 px) y apilados.
- **Botón flotante "Cotiza tu pieza"**: en móvil es solo un ícono de 48 px; sube cuando aparece la barra de compra.
- **Paneles** (menú, filtros, carrito): bloquean el scroll del fondo y respetan la zona segura del iPhone.
- **Hover** solo en dispositivos con mouse (`@media (hover:hover)`). En táctil hay feedback con `:active`.
- **Inputs y selects** a 16 px (evita el zoom automático de iOS); `theme-color` #2F3529 y `viewport-fit=cover`.
- **Grids con hijos deslizables**: siempre `grid-cols-1` + `min-w-0`, para que el carrusel no ensanche la página.

## 7. Lo que NO copiamos
- Textos, nombres de colecciones, fotos, logotipo y fuentes con licencia (Canela).
- El configurador 3D y el popup al entrar.
- Reseñas con estrellas: no existen, así que no se inventan. Se usa UGC real de Instagram.
