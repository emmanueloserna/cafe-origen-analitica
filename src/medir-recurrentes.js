// Mide el tiempo de clientesRecurrentes cuando n se duplica.
// Uso: node src/medir-recurrentes.js        (de 1.000 a 16.000)
//      node src/medir-recurrentes.js 100000 (un solo tamaño)
const { generarVentas } = require("./generador");
const { ventas } = require("./datos");
const { clientesRecurrentes } = require("./analitica");

console.log("Con los 12 datos del día 1:", clientesRecurrentes(ventas));

const tamanos = process.argv[2] ? [Number(process.argv[2])] : [1000, 2000, 4000, 8000, 16000];
const filas = [];
let anterior = null;
for (const n of tamanos) {
  const datos = generarVentas(n);
  const inicio = performance.now();
  clientesRecurrentes(datos);
  const ms = performance.now() - inicio;
  filas.push({
    n,
    comparaciones: (n * (n - 1)) / 2,
    "tiempo (ms)": Math.round(ms),
    "veces el anterior": anterior ? (ms / anterior).toFixed(1) : "-",
  });
  anterior = ms;
}
console.table(filas);
