# Reportes y plantillas

Todo lo que Beaconex entrega a un cliente se ve igual, para que el cliente reconozca un documento Beaconex sin leer el logo. La vista previa *Plantilla de reporte* (en Componentes) muestra cómo se arma una página.

## Familia de documentos

| Documento | Cuándo | Portada |
| --- | --- | --- |
| **Mapa de Señales** (Diagnóstico) | Al cerrar el Diagnóstico | Noche + patrón Señal + nombre del cliente |
| **Propuesta de arreglo** | Antes de cada fase | Papel + banda Noche arriba |
| **Reporte de avance** (semanal o quincenal) | Durante un arreglo o sprint | Papel + banda Noche arriba |
| **Cierre de arreglo** | Al entregar una fase | Noche + cifra antes → después en Destello |
| **Cotización** | Respuesta rápida | Papel, una página |

## Anatomía de una página (A4 o Carta, vertical)

1. **Banda superior Noche** (72 px de alto en pantalla, ~18 mm en papel): ícono BX a la izquierda, tipo de documento en `label` mono Plata, a la derecha cliente · fecha · versión en mono.
2. **Título** en Big Shoulders `h1`/`h2` MAYÚSCULAS, tinta Noche.
3. **Barra de cifras**: 3 o 4 tarjetas con `cifra` en Big Shoulders y su etiqueta en `label` mono. La cifra estrella lleva marcador Destello; las demás en tinta.
4. **Cuerpo** en Instrument Sans `body`. Máximo 70 caracteres por línea.
5. **Tablas**: encabezado en `label` mono sobre `fondo`, filas con línea 1 px `linea`, números alineados a la derecha en Geist Mono. Estado con punto de color: `positivo`, `senal` (en curso), `critico`.
6. **Pie**: "Beaconex S.A.S. · beaconex-solutions.com · página X de Y" en mono 10 px `tinta-suave`.

## Reglas

- Márgenes 20 mm. Retícula de 12 columnas.
- Un solo color de estado por fila. Nunca semáforo completo decorativo.
- Gráficas: barras y líneas en `senal`, comparativo en `plata`, nunca más de tres series. El dato que importa en `senal`, el resto en `plata`.
- Las cifras de plata siempre en pesos con punto de miles: `$1.240.000`.
- La tabla del Mapa de Señales siempre tiene estas columnas: **#**, **Freno**, **Horas/mes**, **Impacto anual**, **Precio fijo**, **Prioridad**.
- Exportar siempre a PDF con las fuentes incrustadas.

## Dónde construirlas

Recomendación: armar las plantillas en Google Docs / Google Slides (fuentes de Google disponibles) o como plantilla HTML → PDF si se automatizan desde Notion. Una vez exista la primera plantilla real, súbela como asset a este sistema en el grupo *Plantillas*.
