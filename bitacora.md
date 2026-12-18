# Bitácora · Café Origen

## MiniReto 1 · Primer tueste: el repositorio y los datos

### Diccionario de datos

| Propiedad | Tipo | Significado |
| --- | --- | --- |
| `id` | number | Identificador único de la venta. |
| `fecha` | string (`AAAA-MM-DD`) | Día en que se hizo la venta. |
| `cliente` | string | Código del cliente que compró (por ejemplo `C01`). |
| `producto` | string | Nombre del producto vendido. |
| `ciudad` | string | Ciudad a la que se despachó la venta. |
| `cantidad` | number | Unidades vendidas en esa venta. |
| `precio` | number | Precio unitario en pesos colombianos. |

El valor de una venta no viene en los datos: se calcula como `cantidad × precio`.

### Casos borde detectados

1. **Ciudad escrita distinto.** La venta 5 dice `"medellín "` (minúscula y con un espacio al final) y las demás dicen `"Medellín"`. Si comparo el texto tal cual, Medellín quedaría partida en dos grupos.
   **Decisión:** antes de comparar o agrupar, normalizar la ciudad con `trim()` y `toLowerCase()`. Los datos originales no se modifican.
2. **Venta con cantidad 0.** La venta 8 tiene `cantidad: 0`. Su valor es 0 y no aporta al total, pero sí contaría como una venta si cuento registros.
   **Decisión:** se suma normalmente (aporta 0) en totales y unidades, pero no cuenta como venta válida en el ticket promedio ni en los análisis de "qué se vendió".
3. **Clientes que se repiten.** `C01` aparece 3 veces y `C02` y `C03` 2 veces. Contar registros no es lo mismo que contar clientes.
   **Decisión:** cuando la pregunta sea por clientes, agrupar por el código de cliente en lugar de contar filas.
4. **Arreglo vacío o de un solo elemento.** No pasa en la muestra, pero un día sin ventas sí puede pasar.
   **Decisión:** cada función debe definir qué devuelve con `[]` (0 o `null`) y no puede fallar ni devolver `NaN`.

### Exploración

`node src/explorar.js` muestra 12 registros; el primero es la venta 1 (C01, Medellín) y el último la venta 12 (C08, Bogotá). El registro en la posición 4 es `Origen Sierra 500 g`, que justamente es la venta con la ciudad mal escrita.
