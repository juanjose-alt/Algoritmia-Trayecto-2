const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

console.log("=== RECURSIVO vs ITERATIVO (Lola, Toby y Mía) ===");

const historiales = {
  Lola: [
    { fecha: "02/02", motivo: "Vacunación", costo: 85000 },
    { fecha: "15/03", motivo: "Control de peso", costo: 40000 }
  ],
  Toby: [
    { fecha: "10/01", motivo: "Radiografía", costo: 120000 },
    { fecha: "05/04", motivo: "Control", costo: 40000 },
    { fecha: "21/06", motivo: "Vacunación", costo: 85000 }
  ],
  Mía: [
    { fecha: "20/05", motivo: "Limpieza dental", costo: 150000 }
  ]
};

for (const [mascota, atenciones] of Object.entries(historiales)) {
  const lista = new ListaEnlazada();
  for (const a of atenciones) lista.agregarAlFinal(a);

  const condicion = a => a.costo === 40000;
  const igual =
    lista.tamanioRecursivo() === lista.tamanioIterativo() &&
    lista.costoTotalRecursivo() === lista.costoTotalIterativo() &&
    lista.buscarRecursivo(condicion) === lista.buscarIterativo(condicion);

  console.log(`\n${mascota}: tamaño ${lista.tamanioRecursivo()}, costo $${lista.costoTotalRecursivo()} -> ${igual ? "OK" : "FALLA"}`);
  console.log("Historial al revés:");
  lista.imprimirAlReves();
}

console.log("\n=== PRUEBA DE ESTRÉS: 100.000 ATENCIONES ===");
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ id: i, costo: 1 });
}
console.log("Iterativo:", grande.tamanioIterativo());
try {
  console.log("Recursivo:", grande.tamanioRecursivo());
} catch (error) {
  console.log(`Recursivo falló -> ${error.name}: ${error.message}`);
}