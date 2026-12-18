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

## MiniReto 2 · Los números del día: recorrer, filtrar y acumular

### Plan en pseudocódigo (antes de programar)

**totalVendido**
```
total ← 0
para cada venta en ventas
    total ← total + venta.cantidad × venta.precio
devolver total
```
Recorro: todas las ventas. Condición: ninguna. Acumulo: el valor. Valor inicial: 0.

**unidadesVendidas**
```
unidades ← 0
para cada venta en ventas
    unidades ← unidades + venta.cantidad
devolver unidades
```

**ventaMayor**
```
mayor ← nulo
para cada venta en ventas
    si mayor es nulo o valor(venta) > valor(mayor)
        mayor ← venta
devolver mayor
```
Patrón máximo. Inicio en nulo (y no en 0) para que con un arreglo vacío devuelva nulo y no un registro falso.

**ticketPromedio**
```
total ← 0 ; validas ← 0
para cada venta en ventas
    si venta.cantidad > 0
        total ← total + valor(venta)
        validas ← validas + 1
si validas = 0 devolver 0
devolver total / validas
```
Patrón contador + acumulador. Condición: cantidad mayor que 0.

**ventasPorCiudad(ventas, ciudad)**
```
buscada ← normalizar(ciudad)
total ← 0
para cada venta en ventas
    si normalizar(venta.ciudad) = buscada
        total ← total + valor(venta)
devolver total
```
`normalizar` = quitar espacios con `trim()` y pasar a minúscula con `toLowerCase()`.

### Decisiones con el arreglo vacío

| Función | Con `[]` devuelve | Por qué |
| --- | --- | --- |
| `totalVendido` | 0 | No se vendió nada. |
| `unidadesVendidas` | 0 | No salió ninguna unidad. |
| `ventaMayor` | `null` | No existe un registro que devolver. |
| `ticketPromedio` | 0 | Evita dividir entre 0, que daría `NaN`. |
| `ventasPorCiudad` | 0 | No hay ventas en ninguna ciudad. |

### Pruebas (`node src/probar-indicadores.js`)

| Función | Muestra completa | Un elemento (venta 1) | Vacío |
| --- | --- | --- | --- |
| `totalVendido` | 985.000 | 84.000 | 0 |
| `unidadesVendidas` | 21 | 2 | 0 |
| `ventaMayor` | venta 10 (168.000) | venta 1 (84.000) | `null` |
| `ticketPromedio` | 89.545,45 | 84.000 | 0 |
| `ventasPorCiudad(…, "Medellín")` | 356.000 | 84.000 | 0 |

### Traza manual 1 · `ventasPorCiudad(ventas, "Medellín")`

| Venta | Ciudad normalizada | ¿Coincide? | total |
| --- | --- | --- | --- |
| 1 | medellín | sí (+84.000) | 84.000 |
| 2 | bogotá | no | 84.000 |
| 3 | cali | no | 84.000 |
| 4 | medellín | sí (+42.000) | 126.000 |
| 5 | medellín (venía `"medellín "`) | sí (+135.000) | 261.000 |
| 6 a 10 | bogotá, bogotá, cali, cali, pereira | no | 261.000 |
| 11 | medellín | sí (+95.000) | 356.000 |
| 12 | bogotá | no | 356.000 |

Resultado manual: 356.000. El programa da 356.000. Coincide, y se ve que la venta 5 sí entra gracias a la normalización.

### Traza manual 2 · `ventaMayor(ventas)`

| Venta | Valor | mayor antes | ¿Reemplaza? | mayor después |
| --- | --- | --- | --- | --- |
| 1 | 84.000 | nulo | sí | 1 |
| 2 | 26.000 | 1 | no | 1 |
| 3 | 95.000 | 1 | sí | 3 |
| 4 | 42.000 | 3 | no | 3 |
| 5 | 135.000 | 3 | sí | 5 |
| 6 | 52.000 | 5 | no | 5 |
| 7 | 120.000 | 5 | no | 5 |
| 8 | 0 | 5 | no | 5 |
| 9 | 90.000 | 5 | no | 5 |
| 10 | 168.000 | 5 | sí | 10 |
| 11 | 95.000 | 10 | no | 10 |
| 12 | 78.000 | 10 | no | 10 |

Resultado manual: venta 10 (168.000). El programa devuelve el registro de la venta 10. Coincide.
