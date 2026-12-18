// Compara el tiempo de armar el reporte con las versiones originales y con las optimizadas.
// Uso: node src/medir-reporte.js 10000
const { generarVentas } = require("./generador");
const { catalogo } = require("./catalogo");
const { ventasDiarias } = require("./ventasDiarias");
const a = require("./analitica");

function reporteOriginal(ventas) {
  a.totalVendido(ventas);
  a.totalCiudadCadena(ventas, "Medellín");
  a.totalPorCiudad(ventas);
  a.topProductosPorValor(ventas, 3);
  a.clientesRecurrentes(ventas); // O(n²)
  a.comboRegaloBruta(catalogo, 87000);
  a.mejorSemanaBruta(ventasDiarias, 7);
}

function reporteOptimizado(ventas) {
  a.totalVendido(ventas);
  a.totalCiudadUnaPasada(ventas, "Medellín");
  a.totalPorCiudad(ventas);
  a.topProductosPorValor(ventas, 3);
  a.clientesRecurrentesSet(ventas); // O(n)
  a.comboRegalo(catalogo, 87000);
  a.mejorSemana(ventasDiarias, 7);
}

const n = Number(process.argv[2]) || 10000;
const ventas = generarVentas(n);
for (const [nombre, funcion] of [["original", reporteOriginal], ["optimizado", reporteOptimizado]]) {
  const inicio = performance.now();
  funcion(ventas);
  console.log(`n=${n} ${nombre}: ${Math.round(performance.now() - inicio)} ms`);
}
