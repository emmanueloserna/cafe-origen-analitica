// Reporte de ventas de Café Origen.
// Uso: node src/reporte.js
const { ventas } = require("./datos");
const a = require("./analitica");

function pesos(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}

function linea(etiqueta, valor) {
  console.log("  " + etiqueta.padEnd(28) + String(valor).padStart(14));
}

function titulo(texto) {
  console.log("\n" + texto);
  console.log("-".repeat(44));
}

function imprimirReporte(listaVentas, nombre) {
  console.log("\n==============================================");
  console.log(" " + nombre);
  console.log("==============================================");

  if (listaVentas.length === 0) {
    console.log("\n  No hay ventas registradas para este periodo.");
    linea("Total vendido", pesos(0));
    linea("Unidades vendidas", 0);
    linea("Ticket promedio", pesos(0));
    return;
  }

  titulo("Resumen general");
  linea("Número de ventas", listaVentas.length);
  linea("Total vendido", pesos(a.totalVendidoM(listaVentas)));
  linea("Unidades vendidas", a.unidadesVendidasM(listaVentas));
  linea("Ticket promedio", pesos(a.ticketPromedio(listaVentas)));
  const mayor = a.ventaMayor(listaVentas);
  linea("Venta mayor", `#${mayor.id} ${pesos(a.valorVenta(mayor))}`);

  titulo("Ventas por ciudad");
  for (const [ciudad, total] of Object.entries(a.totalPorCiudad(listaVentas))) {
    linea(ciudad, pesos(total));
  }

  titulo("Unidades por producto");
  for (const [producto, unidades] of Object.entries(a.unidadesPorProducto(listaVentas))) {
    linea(producto, unidades);
  }

  titulo("Top 3 productos por valor");
  a.topProductosPorValor(listaVentas, 3).forEach((producto, i) => {
    console.log(`  ${i + 1}. ${producto}`);
  });
}

imprimirReporte(ventas, "Reporte general: todas las ventas");
imprimirReporte(a.ventasDelDia(ventas, "2026-09-03"), "Reporte del día 2026-09-03");
imprimirReporte(a.ventasDelDia(ventas, "2026-09-07"), "Reporte del día 2026-09-07");
