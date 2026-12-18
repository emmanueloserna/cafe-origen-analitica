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

## MiniReto 3: Del ciclo al método

### Las 5 preguntas por función

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| totalVendidoM | todas las ventas | nada | cada venta en su valor (cantidad × precio) | la suma de valores (`reduce`) | no agrupo |
| unidadesVendidasM | todas las ventas | nada | cada venta en su cantidad | la suma de cantidades (`reduce`) | no agrupo |
| ventasPorCiudadM | todas las ventas | solo las de la ciudad pedida, ya normalizada (`filter`) | cada venta en su valor | la suma de valores (`reduce`) | no agrupo |
| totalPorCiudad | todas las ventas | nada | la ciudad (trim + minúscula) y el valor | un objeto con un total por ciudad (`reduce`) | por ciudad normalizada |
| unidadesPorProducto | todas las ventas | nada | cada venta en su cantidad | un objeto con unidades por producto (`reduce`) | por nombre de producto |
| topProductosPorValor | todas las ventas y luego los pares del objeto | me quedo con los primeros k (`slice`) | cada par [producto, valor] en solo el nombre (`map`) | el valor por producto (`reduce`) | por producto, y después ordeno de mayor a menor |

### Verificación

`node src/verificar.js` compara cada versión con ciclo contra su versión con métodos:

| Par | Ciclo | Método | Resultado |
|---|---|---|---|
| totalVendido | 985000 | 985000 | OK |
| unidadesVendidas | 21 | 21 | OK |
| ventasPorCiudad Medellín | 356000 | 356000 | OK |
| ventasPorCiudad Bogotá | 276000 | 276000 | OK |
| totalVendido con [] | 0 | 0 | OK |

`totalPorCiudad` devuelve exactamente 4 ciudades: medellín 356000, bogotá 276000, cali 185000 y pereira 168000. La venta 5 ("medellín " en minúscula y con espacio) quedó sumada en Medellín y no aparece como una quinta ciudad.

`topProductosPorValor(ventas, 3)` devuelve Origen Huila 500 g (294000), Origen Sierra 500 g (225000) y Prensa francesa (190000).

### Sobre no mutar el arreglo original

`sort` cambia el arreglo sobre el que se llama. Por eso no ordeno `ventas`: armo un objeto nuevo con el valor por producto, saco sus pares con `Object.entries`, hago una copia con `[...]` y ordeno esa copia. El script imprime al final que el orden de `ventas` sigue igual (OK).

## MiniReto 4: Reporte v0.1

### Depuración

#### Error 1: Bogotá aparecía dos veces en ventas por ciudad

- **Síntoma:** al agrupar por ciudad sin limpiar el texto, el resultado traía 6 llaves en lugar de 4. Bogotá salía dos veces (`Bogotá` con 276000 y `bogotá` con 26000) y Medellín también (`Medellín` 221000 y `medellín ` 135000).
- **Entrada que lo produce:** los 12 registros de `datos.js` más un registro de prueba con la ciudad escrita `"bogotá"` en minúscula, igual a como llegó la venta 5 de Medellín.
- **Hipótesis:** el objeto usa el texto de la ciudad como llave, y para JavaScript `"Bogotá"` y `"bogotá"` son llaves diferentes.
- **Prueba:** imprimí el objeto agrupado con `venta.ciudad` tal cual y salieron 6 llaves. Luego probé `"Bogotá" === "bogotá"` en la consola y dio `false`.
- **Causa:** la llave se armaba con `venta.ciudad` sin quitar espacios ni pasar a minúscula.
- **Corrección:** la llave ahora sale de `normalizarCiudad(venta.ciudad)` (trim + toLowerCase). Con el registro de prueba quedan 4 ciudades y Bogotá suma 302000 (276000 + 26000). Con los datos reales quedan medellín 356000, bogotá 276000, cali 185000 y pereira 168000.

#### Error 2: ticket promedio NaN en un día sin ventas

- **Síntoma:** el reporte del día 2026-09-07 mostraba `Ticket promedio $NaN`.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-07")`, que devuelve un arreglo vacío porque ese día no hubo ventas.
- **Hipótesis:** el promedio divide el total entre la cantidad de ventas válidas, y con un arreglo vacío esa cantidad es 0.
- **Prueba:** imprimí el total y el divisor justo antes de dividir: total 0 y divisor 0. En JavaScript `0 / 0` da `NaN`.
- **Causa:** `ticketPromedio` no revisaba el caso de cero ventas válidas antes de dividir.
- **Corrección:** si no hay ventas válidas la función devuelve 0. Además el reporte revisa si la lista está vacía y muestra el mensaje "No hay ventas registradas para este periodo" con los indicadores en cero. Ya no aparece ningún `NaN` ni `undefined`.

### Prueba del reporte

- `node src/reporte.js` imprime el reporte general, un día con ventas (2026-09-03: 2 ventas, $187.000) y un día sin ventas (2026-09-07: mensaje claro y ceros).
- Los valores en pesos usan `toLocaleString("es-CO")`, por eso se ven como `$985.000`.

## MiniReto 5: ¿Cuánto trabaja el código?

### Predicción antes de medir

Antes de correr `medir.js` escribí lo que esperaba:

- `totalVendido`, `ventaMayor` y `totalPorCiudad` visitan cada venta una vez. Si n se multiplica por 10, las operaciones también se multiplican por 10.
- `primeraVenta` solo mira la posición 0. Si n se multiplica por 10, las operaciones siguen siendo 1.

### Cómo medí

- `src/generador.js` crea n ventas con la misma estructura de `datos.js`: productos, ciudades y precios de listas fijas, cliente al azar entre 1 y n/3 (mínimo 1) y cantidad entre 1 y 5, así todas son válidas.
- Hice copias de `totalVendido`, `ventaMayor` y `totalPorCiudad` que reciben un objeto `contador` y le suman 1 por cada venta que visitan. No cambié las funciones originales.
- `src/medir.js` corre cada función con 100, 1.000, 10.000 y 100.000 ventas.

### Resultados

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---|---|---|---|---|
| 100 | 100 | 100 | 100 | 1 |
| 1.000 | 1.000 | 1.000 | 1.000 | 1 |
| 10.000 | 10.000 | 10.000 | 10.000 | 1 |
| 100.000 | 100.000 | 100.000 | 100.000 | 1 |

### Clasificación

| Función | Big O | Por qué |
|---|---|---|
| totalVendido | O(n) | un ciclo que pasa una vez por cada venta |
| ventaMayor | O(n) | un ciclo; en cada venta hace una sola comparación |
| totalPorCiudad | O(n) | un ciclo; guardar en el objeto cuesta lo mismo sin importar cuántas ventas haya |
| primeraVenta | O(1) | lee una posición fija |

La predicción se cumplió: al multiplicar n por 10, las tres funciones lineales hicieron 10 veces más operaciones y `primeraVenta` se quedó en 1. Ninguna de estas funciones es O(n²) porque ninguna tiene un ciclo dentro de otro ciclo.

## MiniReto 6: El ciclo dentro del ciclo

### Qué hace `clientesRecurrentes`

Toma cada venta (i) y la compara con todas las que vienen después (j > i). Si las dos son del mismo cliente y ese cliente todavía no está en la lista, lo agrega. Con los 12 datos del día 1 devuelve `["C01", "C02", "C03"]`.

### Traza con 5 ventas

Uso las 5 primeras ventas: C01, C02, C03, C01, C04.

| i | cliente i | j recorre | comparaciones | ¿encuentra repetido? |
|---|---|---|---|---|
| 0 | C01 | 1, 2, 3, 4 | 4 | sí, en j = 3 (C01) y lo agrega |
| 1 | C02 | 2, 3, 4 | 3 | no |
| 2 | C03 | 3, 4 | 2 | no |
| 3 | C01 | 4 | 1 | no (C04) |
| 4 | C04 | ninguno | 0 | no |

Total: 4 + 3 + 2 + 1 + 0 = 10 comparaciones, que es n(n−1)/2 = 5 × 4 / 2 = 10. Resultado: `["C01"]`.

### Medición con console.time / performance.now

`node src/medir-recurrentes.js`:

| n | comparaciones | tiempo (ms) | veces el anterior |
|---|---|---|---|
| 1.000 | 499.500 | 5 | - |
| 2.000 | 1.999.000 | 13 | 2,6 |
| 4.000 | 7.998.000 | 51 | 3,9 |
| 8.000 | 31.996.000 | 254 | 5,0 |
| 16.000 | 127.992.000 | 1.167 | 4,6 |

Cuando n se duplica, el tiempo se multiplica más o menos por 4. Eso es lo que se espera de O(n²): (2n)² = 4n². Con tamaños pequeños el número salta un poco porque Node todavía está "calentando" el código.

### Estimación y prueba con 100.000

- De 16.000 a 100.000 el tamaño crece 6,25 veces, así que el tiempo debería crecer 6,25² ≈ 39 veces: 1,17 s × 39 ≈ 46 s.
- Como era menos de 2 minutos, lo corrí: `node src/medir-recurrentes.js 100000` tardó **61 s** (61.405 ms). Un poco más de lo estimado, pero del mismo orden.
- Para 1.000.000 de ventas serían 100 veces lo de 100.000: unos 6.100 s, es decir, cerca de **1 hora y 40 minutos**. Ese no lo corrí.

### El costo escondido de `includes`

`includes` también recorre la lista de recurrentes por dentro. Entonces, en el peor caso, además de los dos ciclos hay un tercer recorrido sobre `recurrentes`. En estos datos la lista es corta y casi no se nota, pero es trabajo que no se ve a simple vista en el código.

### Conclusión para el gerente

Hoy, con unas pocas ventas, la lista de clientes que vuelven a comprar sale al instante. El problema es cómo crece: cada vez que las ventas se duplican, este cálculo tarda cuatro veces más. Con 100.000 ventas ya tarda un minuto y con un millón tardaría casi dos horas. Antes de que el negocio crezca hay que cambiar la forma de calcularlo.

## MiniReto 7: Tiempo y espacio

### Dos formas de sacar el total de una ciudad

- `totalCiudadCadena` encadena `map → filter → map → reduce`.
- `totalCiudadUnaPasada` usa un solo `for...of` con un `if` y un acumulador.

Con los datos del día 1 las dos dan 356000 para Medellín. Con 10.000 y 100.000 ventas generadas las dos dan el mismo valor (OK).

| Versión | Recorridos | Arreglos intermedios | Tiempo | Espacio extra |
|---|---|---|---|---|
| totalCiudadCadena | 4 (map, filter, map, reduce) | 3 (copia normalizada, filtrado, valores) | O(4n), que se simplifica a O(n) | O(n) |
| totalCiudadUnaPasada | 1 | 0 | O(n) | O(1) |

Medición (`node src/comparar-cadena.js`): con 10.000 ventas la cadena tardó 2,02 ms y la de una pasada 1,75 ms; con 100.000, 11,01 ms contra 7,43 ms.

O(4n) y O(n) son la misma clase porque las constantes se quitan: si n se duplica, las dos tardan el doble. La diferencia real está en la memoria: la cadena crea tres arreglos nuevos del tamaño de los datos, y la de una pasada solo guarda un número.

**Decisión:** se queda `totalCiudadUnaPasada` para el reporte, porque hace el mismo trabajo con un recorrido y sin memoria extra. La versión en cadena queda en el código como comparación.

### Espacio de las demás funciones

| Función | Espacio extra | Por qué |
|---|---|---|
| totalVendido, unidadesVendidas, ventaMayor, ticketPromedio | O(1) | solo guardan uno o dos números o una referencia |
| ventasPorCiudadM | O(n) | `filter` crea un arreglo nuevo con las ventas de la ciudad |
| totalPorCiudad | O(c), con c = número de ciudades | el objeto tiene una llave por ciudad; aquí c = 4 |
| unidadesPorProducto | O(p), con p = número de productos | una llave por producto |
| topProductosPorValor | O(p) para agrupar y O(k) para el resultado | guarda el valor por producto, lo copia para ordenar y devuelve k nombres |
| ventasDelDia | O(n) en el peor caso | `filter` devuelve las ventas del día |
| clientesRecurrentes | O(r), con r = clientes recurrentes | la lista de recurrentes |

## MiniReto 8: Informe de rendimiento v0.2

El informe completo está en `RENDIMIENTO.md`: tabla de complejidad de todas las funciones con operaciones y tiempo para 10.000 ventas, proyección a 1.000.000, riesgos ordenados y plan de optimización.

Lo más importante que encontré:

- Todas las funciones del reporte son O(n) u O(1), menos `clientesRecurrentes`, que es O(n²).
- Con 10.000 ventas `clientesRecurrentes` tarda 396 ms, mientras las demás tardan alrededor de 1 ms. Es casi 400 veces más lenta.
- El plan es usar un `Set` de clientes vistos para pasarla a O(n). Eso se hace en la v1.0.

### Revisión de un compañero

> Pendiente: pedirle a un compañero que lea `RENDIMIENTO.md` y anotar aquí su nombre, qué entendió, qué le pareció confuso y qué cambié después de su revisión.

## MiniReto 9: De O(n²) a O(n) con Set y Map

### Método de resolución

1. **Entender el problema:** quiero los clientes que aparecen en más de una venta. No importa cuántas veces, solo si se repiten.
2. **Ejemplos y casos borde:** con el día 1 la respuesta es C01, C02 y C03. Con un arreglo vacío la respuesta es `[]`. Si todos los clientes son distintos, también `[]`. Si un cliente compra 3 veces (C01), debe salir una sola vez.
3. **Fuerza bruta y su complejidad:** la versión original compara cada venta con todas las siguientes. Es O(n²): con 100.000 ventas tarda 61 s.
4. **Idea de optimización:** no necesito comparar pares. Basta con recordar qué clientes ya vi. Si aparece uno que ya estaba en la memoria, es recurrente. Buscar en un `Set` o un `Map` cuesta lo mismo sin importar cuántos elementos tenga.
5. **Implementar:** `clientesRecurrentesSet` (un Set de vistos y otro de recurrentes) y `comprasPorCliente` (un Map que cuenta compras por cliente), con `clientesRecurrentesMap` que se queda con los que tienen más de 1 compra.
6. **Probar:** `node src/comparar-recurrentes.js` compara las 3 versiones ordenando los resultados.

### Verificación

| Datos | Resultado |
|---|---|
| Día 1 (12 ventas) | OK: las tres dan C01, C02, C03 |
| 5.000 ventas generadas | OK: las tres dan la misma lista |

`comprasPorCliente` con el día 1: C01 → 3, C02 → 2, C03 → 2 y del C04 al C08 → 1.

### Tiempos

| n | Original O(n²) | Set O(n) | Map O(n) |
|---|---|---|---|
| 1.000 | 2,83 ms | 0,13 ms | 0,17 ms |
| 10.000 | 388,1 ms | 2,4 ms | 1,92 ms |
| 100.000 | ~61.000 ms (medido en el MiniReto 6, no lo volví a correr) | 18,45 ms | 19,05 ms |

Con 100.000 ventas pasamos de un minuto a menos de 20 milisegundos.

### Tiempo contra memoria

La versión original casi no usaba memoria extra, pero gastaba mucho tiempo. Las versiones nuevas guardan en memoria los clientes vistos, así que usan espacio O(n) en el peor caso (si todos los clientes son distintos). Es un buen cambio: un poco más de memoria a cambio de que el cálculo sea miles de veces más rápido.

**Decisión:** el reporte usa `clientesRecurrentesSet`. La versión con Map queda porque `comprasPorCliente` también sirve para saber cuántas veces compró cada cliente.

## MiniReto 10: Más preguntas con Map

Tres preguntas nuevas del negocio, todas resueltas recorriendo los datos una vez y guardando lo visto en un `Map`.

### Combo regalo: dos productos que sumen el valor exacto del bono

- **Fuerza bruta (`comboRegaloBruta`):** probar todos los pares del catálogo. O(m²).
- **Con Map (`comboRegalo`):** para cada producto calculo su complemento (`bono - precio`). Si ese precio ya está en el Map de vistos, encontré el par. Si no, guardo el precio actual. O(m) en tiempo y O(m) en espacio.

Traza con el bono de $87.000:

| Producto | Precio | Complemento | ¿Está en vistos? | Vistos después |
|---|---|---|---|---|
| Origen Nariño 250 g | 26.000 | 61.000 | no | 26.000 |
| Origen Huila 500 g | 42.000 | 45.000 | no | 26.000, 42.000 |
| Origen Sierra 500 g | 45.000 | 42.000 | **sí** (Origen Huila 500 g) | → devuelve el par |

### Producto estrella por ciudad

`productoEstrellaPorCiudad` usa un Map de ciudades y, dentro, un Map de producto → número de ventas. Ignora las ventas con cantidad 0 y normaliza la ciudad (por el error de "Bogotá" escrito de dos formas del MiniReto 4). Si hay empate, gana el producto que apareció primero.

### Cliente para el cupón

`primerClienteUnico` reutiliza `comprasPorCliente` (MiniReto 9) y luego recorre las ventas en orden hasta encontrar el primer cliente con una sola compra. Son dos recorridos, O(n).

### Resultados (`node src/probar-mapas.js`)

| Prueba | Resultado | ¿Igual a la fuerza bruta? |
|---|---|---|
| comboRegalo($87.000) | Origen Huila 500 g + Origen Sierra 500 g | sí |
| comboRegalo($61.000) | Origen Nariño 250 g + Taza de cerámica | sí |
| comboRegalo($10.000), menos que el producto más barato | null | sí |
| productoEstrellaPorCiudad (día 1) | Medellín y Pereira: Origen Huila 500 g · Bogotá: Origen Nariño 250 g · Cali: Prensa francesa | — |
| primerClienteUnico (día 1) | C04 | — |
| primerClienteUnico([]) | null | — |

## MiniReto 11: Ventana deslizante y dos punteros

### Mejor semana de septiembre (ventana deslizante)

- **Fuerza bruta (`mejorSemanaBruta`):** para cada día de inicio suma los k días desde cero. O(n·k).
- **Ventana deslizante (`mejorSemana`):** sumo la primera ventana una vez. Al moverla un día, resto el día que sale y sumo el que entra: `ventana = ventana - dias[i - k] + dias[i]`. Cada día se suma una vez y se resta una vez: O(n) en tiempo y O(1) en espacio.
- **Casos borde:** si k ≤ 0 o hay menos días que k, devuelve null.

Con septiembre (30 días) y k = 7 las dos versiones dan lo mismo: la mejor semana empieza en la posición 23, es decir del día 24 al 30, con $3.670.000.

Tiempos de `node src/probar-ventanas.js` con 100.000 días (los resultados de las dos versiones coinciden en los tres casos):

| k | Bruta | Ventana |
|---|---|---|
| 7 | 1,86 ms | 0,45 ms |
| 30 | 6,04 ms | 0,15 ms |
| 365 | 25,70 ms | 0,16 ms |

La bruta empeora cuando k crece. La ventana no depende de k.

### Mejor par para un presupuesto (dos punteros)

`parMasCercano` busca dos productos distintos que sumen lo más posible sin pasarse del presupuesto. Ordena una copia del catálogo por precio (no toca el original) y pone un puntero en el más barato y otro en el más caro:

- Si la suma se pasa, el caro no sirve con nadie más barato: muevo `derecha` a la izquierda.
- Si la suma cabe, la guardo si es la mejor y muevo `izquierda` a la derecha para intentar una suma mayor.

Traza con presupuesto de $100.000 (precios en miles, ordenados: 18, 26, 35, 42, 45, 79, 95, 120):

| izquierda | derecha | Suma | Acción | Mejor |
|---|---|---|---|---|
| 18 Filtros | 120 Molino | 138 | se pasa → derecha-- | — |
| 18 Filtros | 95 Prensa | 113 | se pasa → derecha-- | — |
| 18 Filtros | 79 Huila 1 kg | 97 | cabe → izquierda++ | 97 |
| 26 Nariño | 79 Huila 1 kg | 105 | se pasa → derecha-- | 97 |
| 26 Nariño | 45 Sierra | 71 | cabe → izquierda++ | 97 |
| 35 Taza | 45 Sierra | 80 | cabe → izquierda++ | 97 |
| 42 Huila 500 g | 45 Sierra | 87 | cabe → izquierda++ | 97 |

Los punteros se cruzan y termina: Filtros de papel x100 + Origen Huila 1 kg = $97.000. Complejidad: O(m log m) por el ordenamiento, y los punteros recorren el catálogo una sola vez, O(m).

Otros casos: con $140.000 da Origen Sierra 500 g + Prensa francesa (justo $140.000). Con $40.000 devuelve null, porque los dos más baratos ya suman $44.000.

**Verificación:** comparé `parMasCercano` contra probar todos los pares en cada presupuesto de $0 a $700.000, de $1.000 en $1.000. Coinciden en todos.

## MiniReto 12: Reporte optimizado, v1.0

`src/reporte.js` ahora usa solo las funciones optimizadas y agrega las secciones nuevas: clientes recurrentes con `clientesRecurrentesSet`, producto estrella por ciudad, combo regalo para un bono de $87.000, mejor par para $100.000, cliente para cupón y mejor semana de septiembre.

`src/medir-reporte.js` arma las mismas secciones con las funciones originales y con las optimizadas para comparar:

| Ventas | Con funciones originales | Con funciones optimizadas (v1.0) |
|---|---|---|
| 10.000 | 536 ms | 8 ms |
| 100.000 | 59.216 ms (casi 1 minuto) | 78 ms |

El detalle de cada función y su complejidad está en `RENDIMIENTO.md`. El reporte final no usa ninguna función O(n²) y con 100.000 ventas tarda menos de un segundo.
