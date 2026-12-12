# Hero en video: "Encender la señal"

Reemplaza el escudo flotante. El hero muestra el Mapa de Señales vivo: una retícula oscura (la operación), un barrido de luz (el Diagnóstico) y tres puntos que se encienden en azul (los frenos encontrados) unidos por una línea plata (el plan ordenado). En 4 segundos cuenta lo que hace Beaconex sin una palabra. La vista previa *Hero loop* en Componentes muestra el movimiento con código.

## Guion del loop (4 s, sin audio)

| Tiempo | Qué pasa | Qué significa |
| --- | --- | --- |
| 0.0 – 0.8 s | Estado inicial: 3 puntos encendidos y líneas plata. Se apagan suavemente. | La operación vuelve a verse "igual". |
| 0.8 – 2.0 s | Un barrido de luz azul cruza la retícula de izquierda a derecha. | El Diagnóstico revisa todo. |
| 2.0 – 3.0 s | Al pasar el barrido, los 3 puntos se encienden uno tras otro con un pulso. | Encontramos los frenos. |
| 3.0 – 4.0 s | Las líneas plata se dibujan entre los puntos y todo queda como el primer frame. | Plan priorizado, listo. Loop. |

Composición: la mitad izquierda queda oscura y vacía para el titular. Toda la acción ocurre en el 55% derecho. En móvil (9:16) la acción va en el tercio inferior.

## Cómo generarlo en Higgsfield

Dos pasos. El primero fija el look; el segundo lo anima usando la misma imagen como primer y último frame, que es lo que hace que el loop sea perfecto.

**Costo cotizado el 12 dic 2026** (plan Ultra): 4 variantes de imagen = **4 créditos**; video 4 s 1080p sin audio en Seedance 2.5 = **64 créditos**. Una pasada completa ≈ **68 créditos**. Versión móvil 9:16: otros ≈ 68.

### Paso 1 — Fotograma clave (modelo: auto / GPT Image, 16:9, 4 variantes)

```text
Wide 16:9 cinematic abstract render, premium tech brand hero. Deep near-black navy background #06061A. A perfectly regular grid of small matte dark-blue dots (#1C2740) extends across the frame, seen from a slightly low angle so it recedes gently into the distance, like a quiet control-room floor at night. In the right half of the frame exactly three dots glow electric blue #0066FF with a soft round halo; the nearest one is a little brighter. Thin brushed-silver lines (#C8D2E1) connect the three glowing dots in a clean ordered path. The left 45% of the frame is calm, dark, empty negative space for headline text. Minimal, precise, technical, quiet confidence. Only navy, electric blue and silver. Subtle film grain, shallow depth of field. No text, no logos, no people, no shields, no pastel colors, no purple.
```

### Paso 2 — Animación (modelo: Seedance 2.5, modo omni_reference, 4 s, 1080p, audio apagado)

Medios: la imagen elegida del paso 1 como `start_image` **y** como `end_image`.

```text
Seamless 4-second loop that starts and ends on the exact same frame. Locked-off camera, no camera shake, at most an imperceptible slow push-in. 0.0-0.8s: the three glowing electric-blue dots and the silver lines between them gently dim into the dark grid. 0.8-2.0s: a soft beam of electric blue light sweeps across the dot grid from left to right, like a lighthouse beacon scanning the floor. 2.0-3.0s: as the beam passes, the same three dots ignite one after another, each with a single soft pulse of blue light. 3.0-4.0s: thin brushed-silver lines draw themselves between the three lit dots, settling into exactly the opening frame. Calm, slow, precise motion. No flicker, no new objects, no text, no particles, no color other than navy, electric blue #0066FF and silver.
```

### Versión móvil (9:16)

Mismo flujo cambiando en el paso 1: `Vertical 9:16 ... the three glowing dots sit in the lower third of the frame; the top 55% is dark empty space for headline text.`

## Alternativa B — "Revelado del BX"

Para redes y la intro de videos, no para el hero de la web. Requiere subir `Beaconex_BX_Transparent_HD.png` como referencia.

```text
Seamless 4-second loop. The metallic BX monogram (reference image: blue B, brushed-silver X) floats centered over a deep navy #06061A background with a faint dot grid. A thin band of white-blue light slowly sweeps across the metal from left to right, catching the silver X, while a soft electric-blue halo behind the B breathes once. Locked camera, no rotation, no distortion of the letters, ends on the exact first frame. No text, no extra objects.
```

## Implementación en la web

- Exportar MP4 (H.264) + WebM, 1920×1080, sin audio, menos de 2.5 MB. Poster = el fotograma del paso 1.
- `<video autoplay muted loop playsinline preload="metadata" poster="...">`. El componente Hero actual ya hace crossfade entre dos videos: con un loop de primer = último frame basta un solo `<video loop>`.
- Con `prefers-reduced-motion`, mostrar solo el poster.
- Alternativa sin créditos: este concepto es geométrico y se puede construir en canvas/SVG (como la vista previa). Pesa menos de 10 KB, se ve nítido en cualquier pantalla y el loop es exacto. Vale la pena considerarlo si el video IA sale con imprecisiones en la retícula.
