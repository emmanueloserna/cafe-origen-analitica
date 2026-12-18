// Genera n ventas falsas con la misma estructura de datos.js, para medir con muchos datos.
const productos = [
  { nombre: "Origen Nariño 250 g", precio: 26000 },
  { nombre: "Origen Huila 500 g", precio: 42000 },
  { nombre: "Origen Sierra 500 g", precio: 45000 },
  { nombre: "Prensa francesa", precio: 95000 },
  { nombre: "Molino manual", precio: 120000 },
];
const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

function aleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generarVentas(n) {
  const ventas = [];
  const maxClientes = Math.max(1, Math.floor(n / 3));
  for (let i = 1; i <= n; i++) {
    const producto = productos[aleatorio(0, productos.length - 1)];
    const dia = aleatorio(1, 30);
    ventas.push({
      id: i,
      fecha: `2026-09-${String(dia).padStart(2, "0")}`,
      cliente: "C" + String(aleatorio(1, maxClientes)).padStart(2, "0"),
      producto: producto.nombre,
      ciudad: ciudades[aleatorio(0, ciudades.length - 1)],
      cantidad: aleatorio(1, 5),
      precio: producto.precio,
    });
  }
  return ventas;
}

module.exports = { generarVentas };
