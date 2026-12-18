// Compara totalCiudadCadena y totalCiudadUnaPasada con datos generados.
const { generarVentas } = require("./generador");
const { ventas } = require("./datos");
const a = require("./analitica");

console.log("Día 1, Medellín:", a.totalCiudadCadena(ventas, "Medellín"), a.totalCiudadUnaPasada(ventas, "Medellín"));

for (const n of [10000, 100000]) {
  const datos = generarVentas(n);
  let inicio = performance.now();
  const cadena = a.totalCiudadCadena(datos, "Bogotá");
  const msCadena = performance.now() - inicio;
  inicio = performance.now();
  const unaPasada = a.totalCiudadUnaPasada(datos, "Bogotá");
  const msUnaPasada = performance.now() - inicio;
  console.log(`n=${n} | mismo valor: ${cadena === unaPasada ? "OK" : "DIFERENTE"} (${cadena}) | cadena ${msCadena.toFixed(2)} ms | una pasada ${msUnaPasada.toFixed(2)} ms`);
}
