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

// ---------- Versiones con métodos de arreglo (MiniReto 3) ----------

function totalVendidoM(ventas) {
  return ventas.reduce((total, venta) => total + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
  return ventas.reduce((unidades, venta) => unidades + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  return ventas
    .filter((venta) => normalizarCiudad(venta.ciudad) === buscada)
    .reduce((total, venta) => total + valorVenta(venta), 0);
}

// Agrupación: objeto { ciudad: total } con las ciudades normalizadas.
function totalPorCiudad(ventas) {
  return ventas.reduce((grupos, venta) => {
    const ciudad = normalizarCiudad(venta.ciudad);
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
    return grupos;
  }, {});
}

// Agrupación: objeto { producto: unidades }.
function unidadesPorProducto(ventas) {
  return ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + venta.cantidad;
    return grupos;
  }, {});
}

// Ranking: los k productos que más dinero generaron, de mayor a menor (solo los nombres).
// Se ordena una copia, así el arreglo original de ventas no cambia.
function topProductosPorValor(ventas, k) {
  const valorPorProducto = ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + valorVenta(venta);
    return grupos;
  }, {});
  const pares = [...Object.entries(valorPorProducto)];
  pares.sort((a, b) => b[1] - a[1]);
  return pares.slice(0, k).map(([producto]) => producto);
}

// ---------- Reporte (MiniReto 4) ----------

// Devuelve solo las ventas de una fecha ("AAAA-MM-DD"). Si no hay, devuelve [].
function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha);
}

// ---------- Versiones instrumentadas (MiniReto 5) ----------
// Reciben un objeto contador y le suman 1 por cada visita o comparación.

function totalVendidoContado(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones++;
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorContado(ventas, contador) {
  let mayor = null;
  for (const venta of ventas) {
    contador.operaciones++;
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

function totalPorCiudadContado(ventas, contador) {
  const grupos = {};
  for (const venta of ventas) {
    contador.operaciones++;
    const ciudad = normalizarCiudad(venta.ciudad);
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
  }
  return grupos;
}

// Siempre mira una sola posición, sin importar el tamaño del arreglo.
function primeraVenta(ventas, contador) {
  contador.operaciones++;
  return ventas.length > 0 ? ventas[0] : null;
}

// ---------- Clientes recurrentes, versión original (MiniReto 6) ----------
// Compara cada venta con todas las que vienen después (i < j).
// Si encuentra el mismo cliente y todavía no está en la lista, lo agrega.
function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

// ---------- Total de una ciudad: cadena vs. una pasada (MiniReto 7) ----------

// Cuatro recorridos y tres arreglos intermedios: map -> filter -> map -> reduce.
function totalCiudadCadena(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  return ventas
    .map((venta) => ({ ...venta, ciudad: normalizarCiudad(venta.ciudad) }))
    .filter((venta) => venta.ciudad === buscada)
    .map((venta) => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

// Un solo recorrido y ningún arreglo intermedio.
function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizarCiudad(venta.ciudad) === buscada) {
      total += valorVenta(venta);
    }
  }
  return total;
}

// ---------- Clientes recurrentes optimizados (MiniReto 9) ----------

// Un recorrido: si el cliente ya estaba en "vistos", es recurrente.
function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }
  return [...recurrentes];
}

// Cuenta cuántas compras tiene cada cliente: Map { cliente => compras }.
function comprasPorCliente(ventas) {
  const conteo = new Map();
  for (const venta of ventas) {
    conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  }
  return conteo;
}

// Recurrentes a partir del conteo: los que tienen más de una compra.
function clientesRecurrentesMap(ventas) {
  const recurrentes = [];
  for (const [cliente, compras] of comprasPorCliente(ventas)) {
    if (compras > 1) {
      recurrentes.push(cliente);
    }
  }
  return recurrentes;
}

// ---------- Combos y búsquedas con Map (MiniReto 10) ----------

// Fuerza bruta: prueba todos los pares. O(n²).
function comboRegaloBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i].producto, catalogo[j].producto];
      }
    }
  }
  return null;
}

// Una pasada: para cada producto busco si ya vi su complemento (valor - precio). O(n).
function comboRegalo(catalogo, valor) {
  const vistos = new Map(); // precio => producto
  for (const item of catalogo) {
    const complemento = valor - item.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento), item.producto];
    }
    vistos.set(item.precio, item.producto);
  }
  return null;
}

// Producto que aparece en más ventas en cada ciudad.
// Ignora las ventas con cantidad 0. Si hay empate, gana el que apareció primero.
function productoEstrellaPorCiudad(ventas) {
  const conteoPorCiudad = new Map(); // ciudad => Map(producto => apariciones)
  for (const venta of ventas) {
    if (venta.cantidad <= 0) {
      continue;
    }
    const ciudad = normalizarCiudad(venta.ciudad);
    if (!conteoPorCiudad.has(ciudad)) {
      conteoPorCiudad.set(ciudad, new Map());
    }
    const conteo = conteoPorCiudad.get(ciudad);
    conteo.set(venta.producto, (conteo.get(venta.producto) || 0) + 1);
  }

  const estrellas = {};
  for (const [ciudad, conteo] of conteoPorCiudad) {
    let mejor = null;
    let maximo = 0;
    for (const [producto, apariciones] of conteo) {
      if (apariciones > maximo) {
        mejor = producto;
        maximo = apariciones;
      }
    }
    estrellas[ciudad] = mejor;
  }
  return estrellas;
}

// Primer cliente (en orden de ventas) que compró una sola vez. Dos pasadas: contar y buscar.
function primerClienteUnico(ventas) {
  const compras = comprasPorCliente(ventas);
  for (const venta of ventas) {
    if (compras.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }
  return null;
}

// ---------- Ventana deslizante y dos punteros (MiniReto 11) ----------

// Fuerza bruta: para cada inicio suma los k días desde cero. O(n·k).
function mejorSemanaBruta(dias, k) {
  if (k <= 0 || dias.length < k) {
    return null;
  }
  let mejor = { total: -Infinity, inicio: 0 };
  for (let inicio = 0; inicio <= dias.length - k; inicio++) {
    let total = 0;
    for (let i = inicio; i < inicio + k; i++) {
      total += dias[i];
    }
    if (total > mejor.total) {
      mejor = { total, inicio };
    }
  }
  return mejor;
}

// Ventana deslizante: suma la primera ventana y luego, al moverla,
// resta el día que sale y suma el día que entra. O(n).
function mejorSemana(dias, k) {
  if (k <= 0 || dias.length < k) {
    return null;
  }
  let ventana = 0;
  for (let i = 0; i < k; i++) {
    ventana += dias[i];
  }
  let mejor = { total: ventana, inicio: 0 };
  for (let i = k; i < dias.length; i++) {
    ventana = ventana - dias[i - k] + dias[i];
    if (ventana > mejor.total) {
      mejor = { total: ventana, inicio: i - k + 1 };
    }
  }
  return mejor;
}

// Dos productos distintos cuya suma sea la mayor posible sin pasarse del presupuesto.
// Ordena una copia por precio (O(n log n)) y luego usa dos punteros (O(n)).
function parMasCercano(catalogo, presupuesto) {
  const ordenado = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenado.length - 1;
  let mejor = null;
  while (izquierda < derecha) {
    const suma = ordenado[izquierda].precio + ordenado[derecha].precio;
    if (suma > presupuesto) {
      derecha--;
    } else {
      if (mejor === null || suma > mejor.total) {
        mejor = { productos: [ordenado[izquierda].producto, ordenado[derecha].producto], total: suma };
      }
      izquierda++;
    }
  }
  return mejor;
}

module.exports = {
  normalizarCiudad,
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  totalVendidoContado,
  ventaMayorContado,
  totalPorCiudadContado,
  primeraVenta,
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  comboRegaloBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};
