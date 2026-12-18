// Pruebas de comboRegalo, productoEstrellaPorCiudad y primerClienteUnico.
const { ventas } = require("./datos");
const { catalogo } = require("./catalogo");
const a = require("./analitica");

for (const valor of [87000, 61000, 10000]) {
  console.log(`comboRegalo(${valor}):`, a.comboRegalo(catalogo, valor), "| fuerza bruta:", a.comboRegaloBruta(catalogo, valor));
}
console.log("productoEstrellaPorCiudad:", a.productoEstrellaPorCiudad(ventas));
console.log("primerClienteUnico:", a.primerClienteUnico(ventas));
console.log("primerClienteUnico([]):", a.primerClienteUnico([]));
