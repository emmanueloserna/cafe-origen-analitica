// Pruebas de mejorSemana (ventana deslizante) y parMasCercano (dos punteros).
const { ventasDiarias } = require("./ventasDiarias");
const { catalogo } = require("./catalogo");
const a = require("./analitica");

console.log("mejorSemanaBruta(septiembre, 7):", a.mejorSemanaBruta(ventasDiarias, 7));
console.log("mejorSemana(septiembre, 7):     ", a.mejorSemana(ventasDiarias, 7));

const dias = [];
for (let i = 0; i < 100000; i++) {
  dias.push(Math.floor(Math.random() * 900) + 100);
}
for (const k of [7, 30, 365]) {
  let inicio = performance.now();
  const bruta = a.mejorSemanaBruta(dias, k);
  const msBruta = performance.now() - inicio;
  inicio = performance.now();
  const ventana = a.mejorSemana(dias, k);
  const msVentana = performance.now() - inicio;
  const iguales = bruta.total === ventana.total && bruta.inicio === ventana.inicio;
  console.log(`100.000 días, k=${k}: ${iguales ? "OK" : "DIFERENTE"} | bruta ${msBruta.toFixed(2)} ms | ventana ${msVentana.toFixed(2)} ms`);
}

for (const presupuesto of [100000, 140000, 40000]) {
  console.log(`parMasCercano(${presupuesto}):`, a.parMasCercano(catalogo, presupuesto));
}
