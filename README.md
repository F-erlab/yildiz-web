# Yildiz · Página web

Sitio estático de la joyería **Yildiz**, publicado con GitHub Pages. HTML, CSS y un script propio, sin librerías.

Abre `index.html` en el navegador para verlo.

- `index.html`: estructura, contenido y catálogo
- `styles.css`: estilos; los colores de la guía están como variables en `:root`
- `pedido.js`: pedido, panel y mensaje de WhatsApp (el número está en la primera línea del script)
- `privacidad.html` y `terminos.html`: textos legales; los datos por completar están entre [corchetes] y resaltados
- `404.html`: página para direcciones que no existen
- `consentimiento.js`: aviso de cookies y hueco para la analítica; apagado mientras no haya herramienta
- `sitemap.xml` y `robots.txt`: para los buscadores
- `img/`: logotipo, isotipo y fotografías de marca. La web usa las versiones `.webp`; los `.png` y `.jpg` son los originales
- `img/ejemplo/`: joyas de ejemplo generadas en 3D para este sitio; no son productos reales
- `PRODUCT.md`: qué es Yildiz y qué debe lograr la web
- `DESIGN.md`: el sistema de diseño ("La vitrina")

## Cambiar una joya

Cada joya es un `<li class="pieza">`. Las cuatro de la portada también aparecen en las bandejas de abajo, así que cámbialas en los dos lugares.

- `data-nombre` y el título visible: el nombre
- `data-precio`: precio en guaraníes (`data-precio="150000"` o `"150.000"`). Un valor que no sea un entero positivo se ignora. Mientras todos estén vacíos no se muestra nada en cada joya y el encabezado avisa que los precios se confirman por WhatsApp. Cuando alguna tenga precio, las vacías muestran "Precio a confirmar"
- `data-talla`: solo en anillos; hace que se pida la talla al agregarlos. Las tallas van de 8 a 28 (contorno en mm menos 40); para cambiar el rango, edita `TALLA_MIN` y `TALLA_MAX` en `pedido.js` y las opciones en `index.html`
- `src` y `srcset`: la foto en 600 y 900 px; cuadrada y con fondo transparente (WebP o PNG) para que se apoye en el terciopelo. Si solo tienes un tamaño, ponlo en `src` y borra `srcset` y `sizes`
- `alt`: describe la joya en una frase; quita "imagen de ejemplo" cuando la foto sea real

## Seguridad

- La web no tiene servidor, cuentas ni cobros. El pedido es un mensaje de WhatsApp que el cliente puede editar: **confirma siempre precio, cantidad y total antes de cobrar**.
- No pongas claves en estos archivos: todo lo que está aquí es público. Una pasarela de pago necesita un servidor propio que calcule el total y reciba la confirmación firmada del pago.
- Cada página tiene una etiqueta `Content-Security-Policy` que solo permite scripts propios. Si agregas un servicio externo, añade ahí su dirección.

## Si cambias de dominio

Reemplaza `https://f-erlab.github.io/yildiz-web/` en las páginas, `sitemap.xml` y `robots.txt`, y la ruta `/yildiz-web/` en `404.html`.

## Pendiente

- Fotos, nombres y precios reales de las joyas. Al ponerlos, quitar los dos avisos de "imágenes de ejemplo".
- Pago en línea: hace falta contratar una pasarela de pago y un servidor que confirme los cobros.
- Datos entre [corchetes] de los textos legales.
- Enlaces a redes sociales.
