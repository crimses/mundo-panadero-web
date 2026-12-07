# El Mundo del Panadero

Sitio web de El Mundo del Panadero, distribuidor oficial Calsa de insumos para panadería y pastelería (venta mayorista y minorista) desde 1985.

Sitio estático en HTML + CSS + JS, sin build ni frameworks, pensado para alojarse en Cloudflare Pages.

## Estructura

- `index.html`, `productos.html`, `contacto.html`: páginas del sitio. "Nosotros" y "Recetas" son secciones dentro de `index.html` (no páginas aparte).
- `css/styles.css`: sistema de diseño completo (tokens, componentes, utilidades).
- `js/main.js`: interacciones del sitio (menú, revelado al scroll, hero con GSAP, catálogo, lightbox de recetas, formulario de contacto).
- `js/products-data.js`: catálogo de productos y categorías. Editable sin tocar HTML.
- `js/recetas-data.js`: contenido del recetario. Editable sin tocar HTML.
- `assets/`: carpeta destino para logo, imágenes y video reales (ver lista de assets entregada junto con este proyecto).

## Cómo verlo localmente

Abrí `index.html` en el navegador, o servilo con cualquier servidor estático (por ejemplo la extensión "Live Server" de VS Code).

## Datos pendientes de completar

Buscá en el código los campos entre corchetes (`[WHATSAPP]`, `[DIRECCIÓN]`, `[HORARIOS]`, `[INSTAGRAM]`, `[FORMSPREE_ID]`) y completalos con la información real del cliente antes de publicar.
