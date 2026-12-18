# Café Origen: motor de analítica de ventas

Café Origen es una tienda de café de especialidad que vende en Medellín, Bogotá, Cali y Pereira. Este proyecto toma su registro de ventas y responde preguntas del negocio con JavaScript (Node.js), sin librerías externas.

## Cómo ejecutar

Necesitas Node.js 18 o superior.

```bash
node src/explorar.js            # mira los datos tal como llegan
node src/probar-indicadores.js  # prueba los indicadores con datos completos, un elemento y vacío
node src/verificar.js           # compara las versiones con ciclo y con métodos
node src/reporte.js             # reporte general, un día con ventas y un día sin ventas
node src/medir.js               # operaciones de cada función con 100 a 100.000 ventas
node src/medir-recurrentes.js   # tiempo de clientesRecurrentes al duplicar n
node src/comparar-cadena.js     # total de una ciudad: cadena de métodos vs. una pasada
```

El análisis de complejidad está en `RENDIMIENTO.md`.

## Preguntas que responde

- ¿Cuánto vendimos en total y cuántas unidades?
- ¿Cuál fue la venta más grande y cuál es el ticket promedio?
- ¿Cuánto vendió cada ciudad?
- ¿Cuántas unidades salieron de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Cómo fue un día específico, incluso si no hubo ventas?

## Estructura

```
src/
  datos.js               ventas de ejemplo (12 registros, con sus errores originales)
  analitica.js           funciones de análisis
  explorar.js            exploración de los datos
  probar-indicadores.js  pruebas de los indicadores
  verificar.js           ciclo vs. métodos de arreglo
  reporte.js             reporte en consola
  generador.js           genera n ventas para medir
  medir.js               cuenta operaciones
  medir-recurrentes.js   mide tiempos de clientesRecurrentes
  comparar-cadena.js     compara dos formas de sumar una ciudad
bitacora.md              proceso, decisiones y depuración
RENDIMIENTO.md           complejidad y tiempos
```
