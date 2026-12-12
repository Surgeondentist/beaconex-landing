# Beaconex

Soluciones tecnológicas · Medellín. Sistema de marca v1 (diciembre 2026).

Este documento es la fuente única de verdad para todo lo que lleva el nombre Beaconex: la landing, las propuestas, el Diagnóstico, los reportes, las redes y el video. Si algo no está aquí, se decide con la regla más cercana; si sigue la duda, se agrega aquí antes de usarlo.

## 1. La idea de marca: la señal en la oscuridad

Un *beacon* es una baliza: la luz que te dice dónde está el problema cuando todo lo demás está oscuro. Eso es exactamente lo que vende Beaconex: entrar a una operación llena de trabajo manual, encontrar el freno que más cuesta y arreglarlo a precio fijo.

Todo el sistema sale de esa imagen:

- **Noche** (`noche`): la operación tal como está, densa y difícil de leer.
- **Retícula de puntos**: los procesos del negocio, todos iguales a primera vista.
- **Señal** (`senal`): el punto que se enciende, el hallazgo. Es el único color que pide atención.
- **Plata** (`plata`): la estructura que queda después del arreglo, sólida y ordenada.

Concepto en una frase: **Beaconex enciende la señal sobre lo que te frena.**

### Objeto firma: el Mapa de Señales

Cada marca sólida tiene una pieza que se reconoce sola. La de Beaconex es el **Mapa de Señales**, el entregable del Diagnóstico: una retícula con los procesos del cliente donde los frenos aparecen encendidos en azul, ordenados por horas o pesos recuperables, cada uno con su precio fijo. Aparece en el hero, en el PDF del Diagnóstico, en los posts y en las propuestas. Si alguien ve una retícula oscura con tres puntos azules encendidos, debe pensar en Beaconex.

## 2. Voz y tono

Hablamos como el consultor que ya vio tu bodega: directo, concreto, sin jerga.

| Somos | No somos |
| --- | --- |
| Claros: números y plazos, no adjetivos | Vendedores de "transformación digital" |
| Cercanos: tuteamos, en español de Colombia | Coloquiales de más ("parce", emojis en textos de venta) |
| Honestos: decimos qué no vale la pena arreglar | Exagerados ("revolucionamos tu negocio") |
| Técnicos cuando sirve, nunca para impresionar | Un acrónimo sin explicar |

Reglas de escritura:

- Una cifra concreta vale más que tres adjetivos. "De 29 s a 2 s" en lugar de "mucho más rápido".
- Verbos de acción: encontrar, priorizar, arreglar, medir.
- Pesos colombianos siempre con punto de miles y sin decimales: `$890.000`. Si el contexto es internacional, `COP $890.000`.
- Títulos en Big Shoulders van en MAYÚSCULAS y cortos (máximo 7 palabras).
- Nunca: "soluciones integrales", "sinergia", "innovador", "de vanguardia", "partner estratégico".

Palabras de la marca: *señal, freno, arreglo, precio fijo, hallazgo, Mapa de Señales, Diagnóstico.*

## 3. Color

La paleta sale del brand board original ("Metallic Signal") y se reduce a funciones claras. Ver los tokens para los valores exactos en claro y oscuro.

| Token | Hex | Nombre | Uso |
| --- | --- | --- | --- |
| `noche` | `#06061A` | Noche | Marca, fondos oscuros, texto principal |
| `superficie-noche` | `#0C1422` | Superficie | Tarjetas sobre Noche |
| `senal` | `#0066FF` | Azul Señal | Acción y hallazgo |
| `senal` (oscuro) | `#3385FF` | Señal media | Texto y links azules sobre Noche |
| `plata` | `#C8D2E1` | Plata metálica | Estructura, texto secundario sobre Noche |
| `fondo` | `#F4F6FB` | Papel | Fondo claro de web y reportes |
| `destello` | `#FFC83D` | Destello | Marcador de cifra clave, una vez por vista |
| `positivo` / `critico` | `#0E8A66` / `#D23B40` | Estados | Solo datos (reportes, dashboards) |

### Proporción 60 · 30 · 10 · 1

- **60%** Noche o Papel (el escenario).
- **30%** Superficie, Plata, tinta y líneas (la estructura).
- **10%** Señal (lo que importa).
- **1%** Destello (el hallazgo estrella).

Reglas:

1. Señal es una sola cosa por bloque: el botón principal **o** la cifra hallada, no ambos compitiendo.
2. Destello nunca es fondo de sección ni de tarjeta. Es un marcador detrás de una cifra o una etiqueta "Recomendado".
3. Nada de pasteles, lavandas, violetas ni amarillo mantequilla: no son de la marca.
4. Sin degradados decorativos. El único degradado permitido es el brillo de la Señal (azul a transparente) y el metálico del logo.
5. Contraste mínimo 4.5:1 para texto. `#0066FF` como texto sobre Noche no pasa: usar `#3385FF`.

## 4. Tipografía

| Rol | Familia | Cuándo |
| --- | --- | --- |
| Display | **Big Shoulders Bold 700**, MAYÚSCULAS | H1, H2, cifras grandes, portada de reportes |
| Texto | **Instrument Sans** 400/600 | Párrafos, H3, botones, formularios |
| Datos | **Geist Mono** 400/500 | Etiquetas de sección, tablas, precios en tablas, metadatos |

Escala: `display-xl` 96, `h1` 64, `h2` 44, `cifra` 56, `h3` 22, `body-lg` 19, `body` 17, `small` 14, `label` 12 mono mayúsculas con 0.12em.

Reglas: un solo titular en display por vista. Nunca Big Shoulders en minúsculas ni en párrafos. Nunca más de tres pesos en una página. Las tres fuentes son de Google Fonts y gratuitas para web, PDF y documentos (en Google Docs: Big Shoulders e Instrument Sans están disponibles).

## 5. Logo

Marca: el monograma **BX** (B en Azul Señal, X en Plata) + el logotipo **BEACONEX** en Big Shoulders. Ver el grupo de assets *Logos*.

- **Versión principal**: BX + BEACONEX sobre Noche.
- **Sobre claro**: BX en su cuadro Noche + BEACONEX en tinta Noche.
- **Ícono solo** (favicon, avatar de redes, WhatsApp): BX en cuadro Noche.
- **Área de respeto**: alrededor del logo, el alto de la B.
- **Tamaño mínimo**: ícono 24 px; logo horizontal 120 px de ancho.
- El brillo y el metal del BX son para piezas de presencia (avatar, portada, video). En UI, documentos y tamaños pequeños se usa la **versión plana**: B `#0066FF`, X `#C8D2E1`, sin glow. *(Pendiente: exportar la versión plana en SVG.)*

No hacer: reemplazar el BX por otro símbolo (estrella, escudo), girarlo, ponerlo sobre fotos sin cuadro Noche, recolorear la X en azul, usar el logo con sombra sobre fondo claro.

## 6. Forma, patrón e imagen

- **Patrón Señal**: retícula de puntos a 24 px (`space-4`), puntos en `linea` (claro) o `superficie-noche` (oscuro). Uno a tres puntos encendidos en `senal` con halo. Es el fondo del hero, de portadas de reporte y de posts.
- **Esquinas**: tarjetas 12 px, marcos 20 px, etiquetas 4 px. Lo técnico es casi recto.
- **Bordes, no sombras**: 1 px `linea`. Sombra solo en el halo de la Señal.
- **Íconos**: línea de 1.5 px, terminales rectas, 24 px, color `tinta` o `plata`; el ícono activo en `senal`.
- **Imágenes**: capturas reales del trabajo (antes/después, dashboards, sitios), enmarcadas en dispositivos o tarjetas. Nada de stock de gente sonriendo frente a laptops ni objetos 3D pastel.
- **Movimiento**: lento y con propósito. Un pulso de Señal de 0.6 s, barridos de luz, nada que rebote.

## 7. Aplicaciones

- **Landing**: hero Noche con el Mapa de Señales en video loop (ver sección *Hero en video*), secciones alternando Papel y Noche, una sola CTA azul por vista.
- **Reportes, propuestas y el Diagnóstico**: ver sección *Reportes y plantillas*.
- **Redes**: fondo Noche con patrón Señal, titular en Big Shoulders, una cifra en Destello, logo BX abajo a la derecha.
- **Firma de correo**: nombre en Instrument Sans 600, cargo en `tinta-suave`, ícono BX 32 px, sin imágenes de banners.

## 8. Checklist antes de publicar cualquier pieza

1. ¿Hay un solo protagonista en azul Señal?
2. ¿El titular está en Big Shoulders mayúsculas y tiene menos de 7 palabras?
3. ¿Hay una cifra concreta?
4. ¿El logo es el BX (no otro símbolo) y respeta su área?
5. ¿Hay algún color que no esté en esta paleta? Quítalo.
