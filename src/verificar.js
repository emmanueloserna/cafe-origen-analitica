// Verifica que cada versión con métodos da exactamente lo mismo que su versión con ciclo.
const { ventas } = require("./datos");
const a = require("./analitica");

const ordenOriginal = ventas.map((venta) => venta.id).join(",");

const pares = [
  ["totalVendido", a.totalVendido(ventas), a.totalVendidoM(ventas)],
  ["unidadesVendidas", a.unidadesVendidas(ventas), a.unidadesVendidasM(ventas)],
  ["ventasPorCiudad Medellín", a.ventasPorCiudad(ventas, "Medellín"), a.ventasPorCiudadM(ventas, "Medellín")],
  ["ventasPorCiudad Bogotá", a.ventasPorCiudad(ventas, "Bogotá"), a.ventasPorCiudadM(ventas, "Bogotá")],
  ["totalVendido (vacío)", a.totalVendido([]), a.totalVendidoM([])],
];

for (const [nombre, conCiclo, conMetodo] of pares) {
  const estado = conCiclo === conMetodo ? "OK" : "DIFERENTE";
  console.log(`${estado.padEnd(9)} ${nombre}: ciclo=${conCiclo} método=${conMetodo}`);
}

console.log("\ntotalPorCiudad:", a.totalPorCiudad(ventas));
console.log("unidadesPorProducto:", a.unidadesPorProducto(ventas));
console.log("topProductosPorValor(3):", a.topProductosPorValor(ventas, 3));

const ordenDespues = ventas.map((venta) => venta.id).join(",");
console.log("\nEl arreglo ventas conserva su orden:", ordenOriginal === ordenDespues ? "OK" : "DIFERENTE");
