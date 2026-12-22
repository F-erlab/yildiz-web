---
name: Yildiz
description: El mostrador de la joyería, con las joyas en bandejas de terciopelo café.
colors:
  crema: "#ECEAE6"
  cafe: "#886761"
  durazno: "#F3CFB2"
  coral: "#FF8D6B"
  coral-hover: "#ffa388"
  turquesa: "#19D3C5"
  verde: "#008984"
  terciopelo: "#5d413c"
  bandeja: "#4c332e"
  tinta: "#3f2823"
  tinta-suave: "#674842"
  fondo-cajas: "#dbd6cf"
  fondo-nombre: "#6a443d"
typography:
  display:
    fontFamily: "Museo Sans, Mulish, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.35rem, 1.3rem + 4.1vw, 4.9rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Museo Sans, Mulish, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 1.35rem + 2.1vw, 3.1rem)"
    fontWeight: 900
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Museo Sans, Mulish, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Museo Sans, Mulish, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  papel: "3px"
  muestra: "5px"
  bandeja: "14px"
  pastilla: "99px"
spacing:
  margen: "clamp(16px, 3.4vw, 56px)"
  hueco: "clamp(10px, 1.5vw, 24px)"
  aire: "clamp(72px, 9vw, 136px)"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pastilla}"
    padding: "14px 30px"
  button-primary-hover:
    backgroundColor: "{colors.coral-hover}"
  button-tinta:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.crema}"
    rounded: "{rounded.pastilla}"
    padding: "14px 30px"
  etiqueta:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.papel}"
    padding: "8px 14px 9px"
---

# Design System: Yildiz

## Overview

**Creative North Star: "La vitrina"**

La página es el mostrador de la joyería. Las joyas descansan en bandejas hundidas de terciopelo café, con su etiqueta de papel, y se toman de ahí para ponerlas en el pedido. El pedido es una caja Yildiz del color elegido.

**Key Characteristics:**
- La joya es lo más brillante de la pantalla; todo lo demás es mate.
- Bandejas de tamaños distintos, nunca una cuadrícula de tarjetas iguales.
- El coral significa comprar.

## Colors

Los colores de la guía son fijos; terciopelo, bandeja y tintas son tonos más oscuros del café de la marca.

- **Terciopelo** (#5d413c) y **bandeja** (#4c332e): mostrador, cabecera y pie, con grano fino.
- **Crema** (#ECEAE6): texto sobre terciopelo, etiquetas y panel del pedido.
- **Coral** (#FF8D6B): solo acciones de compra y el contador con piezas.
- **Turquesa** (#19D3C5): confirmación de "Agregado" y caja turquesa.
- **Durazno** (#F3CFB2): fondo de la tienda y nombres de las bandejas.
- **Café, durazno, coral y verde**: tapas de las cuatro cajas.

**The Coral Buys Rule.** Si no agrega, abre el catálogo o envía el pedido, no es coral.

## Typography

Una sola familia, Museo Sans según la guía, con Mulish como respaldo web. Peso 900 en títulos, acciones y datos; 600 en navegación; 400 en texto.

## Layout

Primera pantalla en escritorio: collar grande, anillo sobre pulsera, aretes altos; debajo, titular a la izquierda y acción a la derecha. En teléfono el titular y la acción van primero. El catálogo usa cinco columnas: bandejas de dos y de tres huecos alternadas. En teléfono, las bandejas de tres se deslizan de lado.

Puntos de quiebre: 1240px, 1000px y 640px.

## Elevation & Depth

Las bandejas se hunden (sombra interior arriba e izquierda, filo claro abajo). Las etiquetas y la tapa del pedido proyectan una sombra corta. La sombra de cada joya viene en su imagen, con la luz desde arriba a la izquierda.

## Shapes

Papel casi recto (3px), muestras de caja 5px, bandejas 14px, botones en pastilla.

## Components

- **Pieza:** foto, etiqueta con nombre y precio, y botón "Agregar". Al pasar el ratón la joya se levanta 7px.
- **Selector de caja:** muestras cuadradas en dos tonos, tapa y forro; el mismo valor en la sección Cajas y en el pedido.
- **Pedido:** panel lateral en escritorio, hoja inferior en teléfono. La cabecera es la tapa de la caja elegida.
- **Tallas:** ventana centrada en escritorio, hoja inferior en teléfono. Tallas en casillas de 48px, la elegida en tinta; guía para medir en casa plegada debajo y acción fija al pie.

## Motion

- **Agregar:** la joya vuela en arco hasta el contador (620ms) y el contador late. No ocurre con teclado ni con movimiento reducido.
- **Entrada:** las cuatro joyas se posan una vez al cargar (700ms, desfase de 35 a 60ms).
- **Pedido:** entra en 420ms con `cubic-bezier(0.32, 0.72, 0, 1)` y sale en 260ms. En teléfono se cierra arrastrando la tapa; un tirón rápido basta.
- **Presionar:** escala de 0.94 a 0.97 en 160ms con `cubic-bezier(0.23, 1, 0.32, 1)`.
- Los efectos de puntero solo se activan con puntero fino.

## Do's and Don'ts

### Do:
- **Do** usar fotos cuadradas con fondo transparente y luz desde arriba a la izquierda.
- **Do** marcar como ejemplo toda imagen que no sea una joya real.

### Don't:
- **Don't** poner texto corrido crema sobre el café de la guía (#886761): da 4.2:1.
- **Don't** inventar precios, materiales ni condiciones de entrega.
- **Don't** agregar animaciones que se disparen al hacer scroll.
