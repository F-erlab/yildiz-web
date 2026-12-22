# Yildiz · Página web

Sitio estático de la joyería **Yildiz**, publicado con GitHub Pages. HTML, CSS y un script propio, sin librerías.

Abre `index.html` en el navegador para verlo.

- `index.html`: estructura, contenido y catálogo
- `styles.css`: estilos; los colores de la guía están como variables en `:root`
- `pedido.js`: pedido, panel y mensaje de WhatsApp (el número está en la primera línea del script)
- `img/`: logotipo, isotipo y fotografías de marca
- `img/ejemplo/`: joyas de ejemplo generadas en 3D para este sitio; no son productos reales
- `PRODUCT.md`: qué es Yildiz y qué debe lograr la web
- `DESIGN.md`: el sistema de diseño ("La vitrina")

## Cambiar una joya

Cada joya es un `<li class="pieza">`. Las cuatro de la portada también aparecen en las bandejas de abajo, así que cámbialas en los dos lugares.

- `data-nombre` y el título visible: el nombre
- `data-precio`: precio en guaraníes, sin puntos (`data-precio="150000"`). Vacío muestra "Precio a confirmar"
- `data-talla`: solo en anillos; hace que se pida la talla al agregarlos. Las tallas van de 8 a 28 (contorno en mm menos 40); para cambiar el rango, edita `TALLA_MIN` y `TALLA_MAX` en `pedido.js` y las opciones en `index.html`
- `src`: la foto; cuadrada y con fondo transparente (PNG o WebP) para que se apoye en el terciopelo

## Pendiente

- Fotos, nombres y precios reales de las joyas. Al ponerlos, quitar los dos avisos de "imágenes de ejemplo".
- Pago en línea: hace falta contratar una pasarela de pago y un servidor que confirme los cobros.
- Enlaces a redes sociales.
