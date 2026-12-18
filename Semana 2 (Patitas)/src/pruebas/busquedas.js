const {
  catalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango
} = require('../src/dominio/Catalogo');

console.log("=== BÚSQUEDAS, RUTAS Y PAQUETES ===");

// Primer nivel (Rabia), nivel más profundo (Gata) e inexistente (Peluquería)
for (const nombre of ["Rabia", "Gata", "Peluquería"]) {
  console.log(`\n'${nombre}'`);
  console.log("  buscarServicio:", buscarServicio(catalogo, nombre));
  console.log("  rutaDeServicio:", rutaDeServicio(catalogo, nombre));
}

const cirugias = catalogo.subcategorias[1];
console.log("\nprecioPaquete(Cirugías):", precioPaquete(cirugias)); // 702000

console.log("\nserviciosEnRango(80000, 150000):");
for (const s of serviciosEnRango(catalogo, 80000, 150000)) {
  console.log(`  - ${s.nombre}: ${s.precio}`);
}

// Casos borde: categoría vacía
const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
console.log("\nCategoría vacía:");
console.log("  buscarServicio:", buscarServicio(vacia, "Gata"));
console.log("  rutaDeServicio:", rutaDeServicio(vacia, "Gata"));
console.log("  precioPaquete:", precioPaquete(vacia));
console.log("  serviciosEnRango:", serviciosEnRango(vacia, 0, 1000000));