# Café Origen: motor de analítica de ventas

Café Origen es una tienda de café de especialidad que vende en Medellín, Bogotá, Cali y Pereira. Este proyecto lee su registro de ventas y responde preguntas del negocio con JavaScript (Node.js), sin librerías externas. La versión 1.0 genera el reporte completo con 100.000 ventas en menos de un segundo.

## Cómo ejecutar

Necesitas Node.js 18 o superior. No hay que instalar nada.

```bash
node src/reporte.js             # reporte con los datos del día 1, un día con ventas y un día sin ventas
node src/reporte.js 100000      # reporte con 100.000 ventas generadas
```

Otros scripts del proceso:

```bash
node src/explorar.js              # mira los datos tal como llegan
node src/probar-indicadores.js    # indicadores con datos completos, un elemento y vacío
node src/verificar.js             # versiones con ciclo vs. con métodos de arreglo
node src/medir.js                 # operaciones de cada función con 100 a 100.000 ventas
node src/medir-recurrentes.js     # tiempo de la versión O(n²) de clientes recurrentes
node src/comparar-cadena.js       # total de una ciudad: cadena de métodos vs. una pasada
node src/comparar-recurrentes.js  # las 3 versiones de clientes recurrentes
node src/probar-mapas.js          # combo regalo, producto estrella y cliente para cupón
node src/probar-ventanas.js       # mejor semana y mejor par para un presupuesto
node src/medir-reporte.js 10000   # reporte con funciones originales vs. optimizadas
```

## Preguntas que responde

- ¿Cuánto vendimos, cuántas unidades, cuál fue la venta más grande y cuál es el ticket promedio?
- ¿Cuánto vendió cada ciudad y cuántas unidades salieron de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Qué clientes volvieron a comprar?
- ¿Cuál es el producto estrella de cada ciudad?
- ¿Qué dos productos regalar con un bono de valor exacto?
- ¿Qué par de productos aprovecha mejor un presupuesto?
- ¿A qué cliente que compró una sola vez le damos un cupón?
- ¿Cuál fue la mejor semana de septiembre?

## Estructura

```
src/
  datos.js                 ventas del día 1 (12 registros, con sus errores originales)
  catalogo.js              productos y precios
  ventasDiarias.js         ventas de cada día de septiembre (en miles)
  analitica.js             todas las funciones de análisis
  generador.js             genera n ventas para medir
  reporte.js               reporte en consola (acepta n como argumento)
  explorar.js, probar-*.js, verificar.js   pruebas
  medir*.js, comparar-*.js                 mediciones de tiempo y operaciones
bitacora.md                proceso, decisiones, trazas y depuración de los 12 MiniRetos
RENDIMIENTO.md             complejidad, tiempos, riesgos y optimizaciones
```

## Versiones

- **v0.1:** reporte de ventas con ciclos y métodos de arreglo.
- **v0.2:** análisis de rendimiento y Big O.
- **v1.0:** optimizaciones con Set, Map, ventana deslizante y dos punteros.
