---
name: Yildiz
description: Una caja de regalo Yildiz abierta sobre la mesa.
colors:
  mesa-crema: "#ECEAE6"
  cafe: "#886761"
  cafe-oscuro: "#6d524d"
  texto: "#4a3a37"
  durazno: "#F3CFB2"
  tinta-durazno: "#5a3329"
  coral: "#FF8D6B"
  turquesa: "#19D3C5"
  verde: "#008984"
  verde-tinta: "#0a3d3a"
typography:
  display:
    fontFamily: "Museo Sans, Mulish, Helvetica Neue, Arial, sans-serif"
    fontSize: "3.052rem"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Museo Sans, Mulish, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.441rem"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Museo Sans, Mulish, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 300
    lineHeight: 1.6
  label:
    fontFamily: "Museo Sans, Mulish, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 300
    lineHeight: 1.5
rounded:
  papel: "3px"
  objeto: "8px"
  pastilla: "999px"
spacing:
  pared: "clamp(10px, 1.6vw, 20px)"
  margen: "clamp(12px, 3.5vw, 48px)"
  seccion: "clamp(48px, 6vw, 88px)"
components:
  button-primary:
    backgroundColor: "{colors.cafe-oscuro}"
    textColor: "{colors.mesa-crema}"
    rounded: "{rounded.pastilla}"
    padding: "14px 26px"
  button-primary-hover:
    backgroundColor: "{colors.texto}"
  nota:
    backgroundColor: "{colors.mesa-crema}"
    textColor: "{colors.texto}"
    rounded: "{rounded.papel}"
    padding: "clamp(28px, 3.4vw, 48px)"
  rotulo:
    backgroundColor: "{colors.mesa-crema}"
    textColor: "{colors.texto}"
    rounded: "{rounded.papel}"
    padding: "8px 14px"
---

# Design System: Yildiz

## Overview

**Creative North Star: "La caja abierta"**

La página es una sola caja de regalo Yildiz vista desde arriba, apoyada en una mesa gris cálido. Las paredes y la tapa son de un color sólido de la marca; por dentro, el papel de estrellas; encima, tarjetas color crema con el texto. Quien visita puede cambiar el color de la caja y toda la caja cambia con las combinaciones de la guía de marca.

Se rechaza a propósito la tienda de joyas típica: foto de modelo grande arriba y cuadrícula de productos debajo. Tampoco hay etiquetas en mayúsculas sobre los títulos, animaciones automáticas por sección ni relieves falsos.

**Key Characteristics:**
- Un solo objeto por página, visto una vez, a una escala.
- El color de la caja es el único elemento llamativo; el resto es tranquilo.
- Todo el texto corrido vive sobre papel crema o sobre un forro con tinta que cumple AA.

## Colors

Paleta de la guía de marca Yildiz; las tintas derivadas solo existen para que el texto sea legible.

### Primary
- **Café** (#886761): pared y tapa de la caja por defecto; logotipo sobre la mesa.
- **Mesa crema** (#ECEAE6): fondo de la página (la mesa) y papel de las tarjetas.

### Secondary
- **Durazno** (#F3CFB2): forro de la caja café y de la caja coral; pared y tapa de la caja durazno.
- **Coral** (#FF8D6B): pared y tapa de la caja coral.
- **Verde** (#008984): pared y tapa de la caja turquesa.
- **Turquesa** (#19D3C5): forro de la caja turquesa; logotipo sobre la tapa verde.

### Neutral
- **Café oscuro** (#6d524d): botones, títulos sobre crema, forro de la caja durazno.
- **Texto** (#4a3a37): texto corrido sobre crema.
- **Tinta durazno** (#5a3329) y **verde tinta** (#0a3d3a): títulos, dibujos y texto sobre el forro durazno y turquesa.

### Named Rules
**The Guide Pairing Rule.** Cada caja usa la combinación de logo y fondo de la guía: crema sobre café y coral, café sobre durazno, turquesa sobre verde.

**The Paper Carries Text Rule.** El texto corrido nunca va en crema sobre café (#ECEAE6 sobre #886761 da 4.2:1); va sobre papel crema o sobre un forro con su tinta propia.

## Typography

**Display / Body:** Museo Sans según la guía de marca, con Mulish de Google Fonts como respaldo web. Una sola familia; la jerarquía sale del peso (900 títulos, 500 controles, 300 texto).

### Hierarchy
- **Display** (900, clamp hasta 3.052rem, 1.04, -0.02em): el titular de la nota.
- **Headline** (900, clamp hasta 2.441rem, 1.1, -0.015em): títulos de sección sobre el forro.
- **Title** (900, 1rem, 1.3): nombre de cada tipo de joya en su rótulo.
- **Body** (300, 1rem a 1.25rem, 1.5–1.6, máx. 44ch): texto de nota, historia y preguntas.
- **Label** (300, 0.8rem): rótulos y notas pequeñas.

## Layout

Base de 17px y escala 1.25. Cabecera y pie sobre la mesa; todo lo demás dentro de la caja, con ancho máximo de 1320px y paredes de clamp(10px, 1.6vw, 20px). La apertura es tapa + nota en dos columnas; el inserto usa cuatro columnas con compartimentos de distinto tamaño (collares 3, aretes 1, anillos 2, pulseras 2). Puntos de quiebre: 900px (una columna, inserto en dos) y 600px (inserto en una columna, navegación oculta).

## Elevation & Depth

Sombras con desplazamiento y desenfoque, nunca halos. La caja proyecta sombra sobre la mesa y sombra interior sobre el forro; el papel proyecta sombra corta; los compartimentos son huecos con sombra interior.

**Shadow Vocabulary:**
- Objeto: `0 22px 40px -22px rgba(52,33,29,.55), 0 4px 10px -4px rgba(52,33,29,.25)` (caja y tapa).
- Papel: `0 10px 22px -14px rgba(52,33,29,.55), 0 2px 4px -2px rgba(52,33,29,.2)` (nota, rótulos, postal, tarjeta del local).
- Hueco: `inset 0 6px 14px -4px rgba(40,24,20,.35)`.

## Shapes

Papel con esquinas casi rectas (3px), objetos de cartón con 8px, botones y muestras de color redondos. La tapa (-3°), la postal (-1.5°) y la tarjeta del local (0.8°) van giradas porque descansan sueltas en la caja; la nota y los rótulos van rectos para leerse bien.

## Components

- **Tapa:** superficie plana del color de la pared con el logotipo grande; se desliza una vez al cargar.
- **Nota:** papel crema con titular, selector de color de caja y acción principal "Cómo llegar a la tienda".
- **Selector de color:** radios de 34px con anillo; marcado con anillo de color texto; foco con contorno verde.
- **Compartimento y rótulo:** hueco del inserto con el dibujo de la joya; rótulo crema abajo a la izquierda.
- **Botón:** pastilla café oscuro; hover color texto; al presionar escala 0.97 en 160ms.

## Do's and Don'ts

### Do:
- **Do** cambiar los dibujos de los compartimentos por fotos reales de las joyas cuando lleguen.
- **Do** usar `cubic-bezier(0.23, 1, 0.32, 1)` para respuestas a la interacción y mantenerlas bajo 300ms.
- **Do** completar dirección, horario y contacto en la tarjeta del local.

### Don't:
- **Don't** poner texto corrido crema sobre café (#886761).
- **Don't** agregar relieves o biseles falsos a la caja o la tapa.
- **Don't** agregar etiquetas en mayúsculas sobre los títulos ni animaciones que se disparen solas al hacer scroll.
