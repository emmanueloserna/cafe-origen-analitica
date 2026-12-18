// Verifica que las 3 versiones de clientes recurrentes den lo mismo y compara tiempos.
const { generarVentas } = require("./generador");
const { ventas } = require("./datos");
const a = require("./analitica");

function ordenado(lista) {
  return [...lista].sort().join(",");
}

function verificar(nombre, datos) {
  const original = ordenado(a.clientesRecurrentes(datos));
  const conSet = ordenado(a.clientesRecurrentesSet(datos));
  const conMap = ordenado(a.clientesRecurrentesMap(datos));
  const iguales = original === conSet && conSet === conMap;
  console.log(`${iguales ? "OK" : "DIFERENTE"} ${nombre}`);
}

console.log("Día 1:", a.clientesRecurrentesSet(ventas), a.comprasPorCliente(ventas));
verificar("datos del día 1", ventas);
verificar("5.000 ventas generadas", generarVentas(5000));

function medir(funcion, datos) {
  const inicio = performance.now();
  funcion(datos);
  return Math.round((performance.now() - inicio) * 100) / 100;
}

const filas = [];
for (const n of [1000, 10000, 100000]) {
  const datos = generarVentas(n);
  filas.push({
    n,
    "original O(n²) ms": n <= 10000 ? medir(a.clientesRecurrentes, datos) : "~61.000 (MiniReto 6)",
    "Set O(n) ms": medir(a.clientesRecurrentesSet, datos),
    "Map O(n) ms": medir(a.clientesRecurrentesMap, datos),
  });
}
console.table(filas);
