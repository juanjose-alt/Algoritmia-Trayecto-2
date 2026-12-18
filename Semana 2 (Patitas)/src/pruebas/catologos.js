const { catalogo, contarServicios, listarCatalogo, profundidad } = require('../src/dominio/Catalogo');

console.log("=== CATÁLOGO ORIGINAL ===");
listarCatalogo(catalogo);
console.log("contarServicios:", contarServicios(catalogo)); // 9
console.log("profundidad:", profundidad(catalogo));         // 3

// Se agrega "Oftalmología" dentro de "Especializada" sin tocar las funciones
const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [{ nombre: "Examen de retina", precio: 95000 }],
  subcategorias: []
});

console.log("\n=== CATÁLOGO CON OFTALMOLOGÍA ===");
listarCatalogo(catalogo);
console.log("contarServicios:", contarServicios(catalogo)); // 10
console.log("profundidad:", profundidad(catalogo));         // 4