// Mide cuántas operaciones hace cada función cuando crecen los datos.
const { generarVentas } = require("./generador");
const a = require("./analitica");

const tamanos = [100, 1000, 10000, 100000];
const funciones = [
  ["totalVendido", a.totalVendidoContado],
  ["ventaMayor", a.ventaMayorContado],
  ["totalPorCiudad", a.totalPorCiudadContado],
  ["primeraVenta", a.primeraVenta],
];

const filas = [];
for (const n of tamanos) {
  const ventas = generarVentas(n);
  const fila = { n };
  for (const [nombre, funcion] of funciones) {
    const contador = { operaciones: 0 };
    funcion(ventas, contador);
    fila[nombre] = contador.operaciones;
  }
  filas.push(fila);
}
console.table(filas);
