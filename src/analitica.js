// Funciones de análisis del motor de Café Origen.
// Cada función recibe el arreglo de ventas como parámetro y no usa variables globales.

// Deja la ciudad en un formato comparable: sin espacios sobrantes y en minúscula.
function normalizarCiudad(ciudad) {
  return ciudad.trim().toLowerCase();
}

// Valor de una venta: cantidad × precio. Todas las demás funciones la usan.
function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

// ---------- Indicadores con ciclos (MiniReto 2) ----------

// Acumulador: suma el valor de todas las ventas.
function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total += valorVenta(venta);
  }
  return total;
}

// Acumulador: suma las unidades de todas las ventas.
function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades += venta.cantidad;
  }
  return unidades;
}

// Máximo: devuelve el registro completo de la venta de mayor valor.
// Con un arreglo vacío devuelve null porque no hay ningún registro que devolver.
function ventaMayor(ventas) {
  let mayor = null;
  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

// Total ÷ cantidad de ventas válidas (cantidad > 0).
// Si no hay ventas válidas devuelve 0 en lugar de dividir entre 0 (que daría NaN).
function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      validas++;
    }
  }
  if (validas === 0) {
    return 0;
  }
  return total / validas;
}

// Total vendido en una ciudad, ignorando mayúsculas y espacios sobrantes.
function ventasPorCiudad(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizarCiudad(venta.ciudad) === buscada) {
      total += valorVenta(venta);
    }
  }
  return total;
}

module.exports = {
  normalizarCiudad,
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
};
