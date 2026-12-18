# Rendimiento de Café Origen

Análisis de complejidad de todas las funciones del motor. Las operaciones y tiempos son con **10.000 ventas** generadas con `src/generador.js` en Node.js 22. Los tiempos cambian un poco entre una corrida y otra.

## Tabla de complejidad (v0.2)

| Función | Qué hace | Temporal | Espacial | Justificación | Operaciones (n = 10.000) | Tiempo (ms) |
|---|---|---|---|---|---|---|
| valorVenta | cantidad × precio de una venta | O(1) | O(1) | una multiplicación | 1 | ~0 |
| primeraVenta | devuelve la venta en la posición 0 | O(1) | O(1) | lee una posición fija | 1 | 0,12 |
| totalVendido | suma el valor de todas las ventas | O(n) | O(1) | un ciclo y un acumulador | 10.000 | 0,78 |
| unidadesVendidas | suma las cantidades | O(n) | O(1) | un ciclo y un acumulador | 10.000 | 0,90 |
| ventaMayor | busca la venta de mayor valor | O(n) | O(1) | un ciclo con una comparación por venta | 10.000 | 0,61 |
| ticketPromedio | total ÷ ventas válidas | O(n) | O(1) | un ciclo y dos acumuladores | 10.000 | 0,62 |
| ventasPorCiudad | total de una ciudad | O(n) | O(1) | un ciclo con un if | 10.000 | 1,51 |
| totalPorCiudad | total de cada ciudad | O(n) | O(c) | un recorrido; el objeto tiene una llave por ciudad | 10.000 | 0,97 |
| unidadesPorProducto | unidades de cada producto | O(n) | O(p) | un recorrido; una llave por producto | 10.000 | 0,60 |
| topProductosPorValor | k productos que más dinero dejan | O(n + p log p) | O(p) | un recorrido para agrupar y un sort sobre p productos | 10.000 + ordenar 5 | 1,00 |
| ventasDelDia | ventas de una fecha | O(n) | O(n) | `filter` recorre todo y crea un arreglo nuevo | 10.000 | 0,27 |
| totalCiudadCadena | total de una ciudad con map → filter → map → reduce | O(n) (4 recorridos) | O(n) | crea 3 arreglos intermedios | ~40.000 | 1,12 |
| totalCiudadUnaPasada | total de una ciudad en un ciclo | O(n) | O(1) | un recorrido, sin arreglos nuevos | 10.000 | 1,04 |
| **clientesRecurrentes** | clientes que compraron más de una vez | **O(n²)** | O(r) | ciclo dentro de ciclo (i < j), más `includes` por dentro | 49.995.000 | **396,50** |

c = ciudades, p = productos distintos, r = clientes recurrentes, k = tamaño del top.

## Proyección a 1.000.000 de ventas

- Las funciones O(n) hacen 100 veces más trabajo que con 10.000: pasan de alrededor de 1 ms a alrededor de 100 ms. Siguen siendo rápidas.
- `clientesRecurrentes` es O(n²): 100 veces más datos significa 10.000 veces más trabajo. Medido: 1,17 s con 16.000 ventas y 61 s con 100.000. Con 1.000.000 serían cerca de 6.100 s, más o menos **1 hora y 40 minutos**.
- `totalCiudadCadena` con 1.000.000 crearía 3 arreglos de hasta un millón de elementos cada uno, solo para obtener un número.

## Riesgos (del más grave al menos grave)

1. **clientesRecurrentes, O(n²).** Es la única función cuadrática. Ya con 100.000 ventas tarda un minuto y bloquea todo el reporte.
2. **totalCiudadCadena, O(n) en memoria.** No es lenta, pero gasta memoria de más con datos grandes. Por eso el reporte usa la versión de una pasada.
3. **ventasDelDia y ventasPorCiudadM, O(n) en memoria.** Crean un arreglo nuevo con `filter`. Está bien mientras el resultado sea pequeño.
4. **topProductosPorValor, ordenar.** Ordena solo los productos distintos (p), no las ventas; con un catálogo pequeño no es un problema.

## Plan de optimización

Para `clientesRecurrentes`: en lugar de comparar cada venta con todas las demás, recorrer las ventas una sola vez y anotar en un `Set` (o un objeto) los clientes ya vistos. Si un cliente aparece y ya estaba en "vistos", es recurrente. Así cada venta se mira una vez y la función pasa de O(n²) a O(n), a cambio de guardar en memoria los clientes vistos.
