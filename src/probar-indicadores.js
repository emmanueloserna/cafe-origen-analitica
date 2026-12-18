// Prueba cada indicador con tres entradas: la muestra completa, un solo elemento y un arreglo vacío.
const { ventas } = require("./datos");
const a = require("./analitica");

const entradas = {
  completa: ventas,
  unElemento: [ventas[0]],
  vacia: [],
};

for (const [nombre, datos] of Object.entries(entradas)) {
  console.log(`\n--- Entrada: ${nombre} (${datos.length} ventas) ---`);
  console.log("totalVendido:", a.totalVendido(datos));
  console.log("unidadesVendidas:", a.unidadesVendidas(datos));
  const mayor = a.ventaMayor(datos);
  console.log("ventaMayor:", mayor === null ? null : `venta ${mayor.id} (${a.valorVenta(mayor)})`);
  console.log("ticketPromedio:", a.ticketPromedio(datos));
  console.log("ventasPorCiudad Medellín:", a.ventasPorCiudad(datos, "Medellín"));
}
