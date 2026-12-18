// Reporte de ventas de Café Origen (v1.0).
// Uso: node src/reporte.js          -> reporte con los 12 datos del día 1
//      node src/reporte.js 100000   -> reporte con 100.000 ventas generadas
const { ventas: ventasDia1 } = require("./datos");
const { generarVentas } = require("./generador");
const { catalogo } = require("./catalogo");
const { ventasDiarias } = require("./ventasDiarias");
const a = require("./analitica");

const VALOR_BONO = 87000;
const PRESUPUESTO = 100000;

function pesos(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}

function linea(etiqueta, valor) {
  console.log("  " + etiqueta.padEnd(28) + String(valor).padStart(16));
}

function titulo(texto) {
  console.log("\n" + texto);
  console.log("-".repeat(46));
}

// Calcula todo lo que va en el reporte. Solo usa funciones O(n) o mejores.
function construirReporte(ventas) {
  return {
    numeroVentas: ventas.length,
    total: a.totalVendido(ventas),
    unidades: a.unidadesVendidas(ventas),
    ticket: a.ticketPromedio(ventas),
    mayor: a.ventaMayor(ventas),
    porCiudad: a.totalPorCiudad(ventas),
    porProducto: a.unidadesPorProducto(ventas),
    top3: a.topProductosPorValor(ventas, 3),
    recurrentes: a.clientesRecurrentesSet(ventas),
    estrellas: a.productoEstrellaPorCiudad(ventas),
    clienteCupon: a.primerClienteUnico(ventas),
    combo: a.comboRegalo(catalogo, VALOR_BONO),
    parPresupuesto: a.parMasCercano(catalogo, PRESUPUESTO),
    mejorSemana: a.mejorSemana(ventasDiarias, 7),
  };
}

function imprimirReporte(r, nombre) {
  console.log("\n================================================");
  console.log(" " + nombre);
  console.log("================================================");

  if (r.numeroVentas === 0) {
    console.log("\n  No hay ventas registradas para este periodo.");
    linea("Total vendido", pesos(0));
    linea("Unidades vendidas", 0);
    linea("Ticket promedio", pesos(0));
    return;
  }

  titulo("Resumen general");
  linea("Número de ventas", r.numeroVentas.toLocaleString("es-CO"));
  linea("Total vendido", pesos(r.total));
  linea("Unidades vendidas", r.unidades.toLocaleString("es-CO"));
  linea("Ticket promedio", pesos(r.ticket));
  linea("Venta mayor", `#${r.mayor.id} ${pesos(a.valorVenta(r.mayor))}`);

  titulo("Ventas por ciudad");
  for (const [ciudad, total] of Object.entries(r.porCiudad)) {
    linea(ciudad, pesos(total));
  }

  titulo("Unidades por producto");
  for (const [producto, unidades] of Object.entries(r.porProducto)) {
    linea(producto, unidades.toLocaleString("es-CO"));
  }

  titulo("Top 3 productos por valor");
  r.top3.forEach((producto, i) => console.log(`  ${i + 1}. ${producto}`));

  titulo("Clientes recurrentes");
  const muestra = r.recurrentes.slice(0, 10).join(", ");
  const resto = r.recurrentes.length > 10 ? ` y ${r.recurrentes.length - 10} más` : "";
  console.log(`  ${r.recurrentes.length.toLocaleString("es-CO")} clientes: ${muestra}${resto}`);

  titulo("Producto estrella por ciudad");
  for (const [ciudad, producto] of Object.entries(r.estrellas)) {
    linea(ciudad, producto);
  }

  titulo(`Combo regalo sugerido (bono de ${pesos(VALOR_BONO)})`);
  console.log(r.combo ? `  ${r.combo.join(" + ")}` : "  Ningún par de productos suma ese valor.");

  titulo(`Mejor par para un presupuesto de ${pesos(PRESUPUESTO)}`);
  console.log(r.parPresupuesto ? `  ${r.parPresupuesto.productos.join(" + ")} = ${pesos(r.parPresupuesto.total)}` : "  Ningún par cabe en ese presupuesto.");

  titulo("Cliente para cupón (primera compra única)");
  console.log(`  ${r.clienteCupon || "Todos los clientes ya repitieron."}`);

  titulo("Mejor semana de septiembre (7 días)");
  const desde = r.mejorSemana.inicio + 1;
  console.log(`  Del día ${desde} al día ${desde + 6}: ${pesos(r.mejorSemana.total * 1000)}`);
}

const n = Number(process.argv[2]);
const inicio = performance.now();

if (n > 0) {
  const ventas = generarVentas(n);
  imprimirReporte(construirReporte(ventas), `Reporte con ${n.toLocaleString("es-CO")} ventas generadas`);
} else {
  imprimirReporte(construirReporte(ventasDia1), "Reporte general: ventas del día 1");
  imprimirReporte(construirReporte(a.ventasDelDia(ventasDia1, "2026-09-03")), "Reporte del día 2026-09-03");
  imprimirReporte(construirReporte(a.ventasDelDia(ventasDia1, "2026-09-07")), "Reporte del día 2026-09-07");
}

console.log(`\nReporte generado en ${Math.round(performance.now() - inicio)} ms`);

module.exports = { construirReporte };
