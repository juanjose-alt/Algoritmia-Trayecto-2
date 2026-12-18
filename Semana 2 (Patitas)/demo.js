const {
  catalogo, listarCatalogo, profundidad, contarServicios,
  buscarServicio, rutaDeServicio, precioPaquete
} = require('./src/dominio/Catalogo');
const Recepcion = require('./src/dominio/Recepcion');
const Editor = require('./src/dominio/Editor');
const RegistroClinico = require('./src/dominio/RegistroClinico');

console.log("==================================================");
console.log("          DEMOSTRACIÓN OFICIAL: PATITAS v1.0       ");
console.log("==================================================");

// 1. Catálogo de servicios con su jerarquía
console.log("\n--- SECCIÓN 1: Catálogo de servicios ---");
listarCatalogo(catalogo);
console.log(`Servicios: ${contarServicios(catalogo)} | Profundidad: ${profundidad(catalogo)} niveles`);

// 2. Simulación de la mañana con urgencias
console.log("\n--- SECCIÓN 2: Simulación de la mañana (Recepción) ---");
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Lola", motivo: "Vacunación" });
recepcion.registrarLlegada({ mascota: "Toby", motivo: "Control" });
recepcion.registrarLlegada({ mascota: "Mía", motivo: "Herida grave" }, true);
recepcion.registrarLlegada({ mascota: "Simón", motivo: "Desparasitación" });
console.log(`Pacientes en espera: ${recepcion.enEspera()}`);
let paciente;
while ((paciente = recepcion.atenderSiguiente()) !== null) {
  console.log(`Atendiendo a ${paciente.mascota} (${paciente.motivo})`);
}

// 3. Corrección con deshacer y rehacer
console.log("\n--- SECCIÓN 3: Deshacer y rehacer (Editor) ---");
const editor = new Editor();
editor.agregar("Lola", { motivo: "Vacunación" });
editor.agregar("Toby", { motivo: "Radiografía" });
console.log("Historial:", editor.obtenerHistorial());
editor.deshacer();
console.log("Tras deshacer:", editor.obtenerHistorial());
editor.rehacer();
console.log("Tras rehacer:", editor.obtenerHistorial());

// 4. Historiales finales
console.log("\n--- SECCIÓN 4: Historiales finales ---");
const lola = new RegistroClinico("Lola", "Carlos");
lola.agregarAtencion({ fecha: "02/02", motivo: "Vacunación", costo: 85000 });
lola.agregarAtencion({ fecha: "15/03", motivo: "Control de peso", costo: 40000 });
lola.agregarAtencion({ fecha: "20/05", motivo: "Limpieza dental", costo: 150000 });
console.log(`Historial de ${lola.mascota} (de la más antigua a la más reciente):`);
lola.imprimirHistorial();
console.log("De la más reciente a la más antigua:");
lola.atenciones.imprimirAlReves();
console.log(`Costo total: $${lola.costoTotal().toLocaleString("es-CO")}`);

// 5. Búsqueda de un servicio con su ruta y precio de paquete
console.log("\n--- SECCIÓN 5: Búsqueda, ruta y paquete ---");
const nombre = "Gata";
console.log(`Servicio '${nombre}':`, buscarServicio(catalogo, nombre));
console.log(`Ruta: ${rutaDeServicio(catalogo, nombre).join(" › ")}`);
const cirugias = catalogo.subcategorias[1];
console.log(`Paquete '${cirugias.nombre}' (10 % de descuento): $${precioPaquete(cirugias).toLocaleString("es-CO")}`);