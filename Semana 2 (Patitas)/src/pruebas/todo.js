const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const Editor = require('../src/dominio/Editor');
const Recepcion = require('../src/dominio/Recepcion');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const {
  catalogo, contarServicios, profundidad, buscarServicio,
  rutaDeServicio, precioPaquete, serviciosEnRango
} = require('../src/dominio/Catalogo');

let fallas = 0;
function probar(nombre, condicion) {
  if (condicion) {
    console.log(`OK     ${nombre}`);
  } else {
    console.log(`FALLA  ${nombre}`);
    fallas++;
  }
}

console.log("=== PRUEBAS FINALES: PATITAS v1.0 ===\n");

// Nodo
const nodo = new Nodo("dato");
probar("Nodo (normal): guarda el dato", nodo.dato === "dato");
probar("Nodo (borde): siguiente inicia en null", nodo.siguiente === null);

// ListaEnlazada
const lista = new ListaEnlazada();
lista.agregarAlFinal("A");
lista.agregarAlInicio("B");
probar("ListaEnlazada (normal): inicio y final en orden", lista.aArreglo().join() === "B,A");
const vacia = new ListaEnlazada();
probar("ListaEnlazada (borde): vacía -> tamaño 0 y búsqueda null",
  vacia.estaVacia() && vacia.tamanioRecursivo() === 0 && vacia.buscarRecursivo(() => true) === null);
const una = new ListaEnlazada();
una.agregarAlFinal({ costo: 5 });
probar("ListaEnlazada (borde): un nodo -> cabeza y cola iguales", una.cabeza === una.cola);
probar("ListaEnlazada (normal): recursivo = iterativo",
  una.costoTotalRecursivo() === una.costoTotalIterativo() && una.tamanioRecursivo() === una.tamanioIterativo());

// Cola
const cola = new Cola();
cola.encolar(1);
cola.encolar(2);
probar("Cola (normal): sale primero el que entró primero", cola.desencolar() === 1);
cola.desencolar();
probar("Cola (borde): vacía -> desencolar da null y final null", cola.desencolar() === null && cola.final === null);

// Pila
const pila = new Pila();
pila.apilar(1);
pila.apilar(2);
probar("Pila (normal): sale primero el último en entrar", pila.desapilar() === 2);
pila.desapilar();
probar("Pila (borde): vacía -> desapilar da null", pila.desapilar() === null);

// Catálogo
probar("Catálogo (normal): contarServicios = 9", contarServicios(catalogo) === 9);
probar("Catálogo (normal): profundidad = 3", profundidad(catalogo) === 3);
probar("Catálogo (normal): ruta de Gata",
  rutaDeServicio(catalogo, "Gata").join() === "Patitas,Cirugías,Esterilización,Gata");
probar("Catálogo (normal): paquete Cirugías = 702000", precioPaquete(catalogo.subcategorias[1]) === 702000);
probar("Catálogo (normal): 5 servicios entre 80000 y 150000", serviciosEnRango(catalogo, 80000, 150000).length === 5);
probar("Catálogo (borde): servicio inexistente -> null",
  buscarServicio(catalogo, "Peluquería") === null && rutaDeServicio(catalogo, "Peluquería") === null);
const catVacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
probar("Catálogo (borde): categoría vacía", contarServicios(catVacia) === 0 && precioPaquete(catVacia) === 0 && profundidad(catVacia) === 1);

// Editor (silencia los mensajes de consola del editor durante la prueba)
const logOriginal = console.log;
console.log = () => {};
const editor = new Editor();
editor.agregar("Lola", { motivo: "Control" });
editor.deshacer();
const trasDeshacer = editor.obtenerHistorial().length;
editor.rehacer();
const trasRehacer = editor.obtenerHistorial().length;
const vacio = new Editor();
vacio.deshacer();
vacio.rehacer();
console.log = logOriginal;
probar("Editor (normal): deshacer y rehacer", trasDeshacer === 0 && trasRehacer === 1);
probar("Editor (borde): deshacer/rehacer sin acciones no falla", vacio.obtenerHistorial().length === 0);

// Recepción
const recepcion = new Recepcion();
recepcion.registrarLlegada("Normal");
recepcion.registrarLlegada("Urgente", true);
probar("Recepcion (normal): la urgencia se atiende primero", recepcion.atenderSiguiente() === "Urgente");
recepcion.atenderSiguiente();
probar("Recepcion (borde): sin pacientes -> null", recepcion.atenderSiguiente() === null);

// RegistroClinico
const registro = new RegistroClinico("Lola", "Carlos");
probar("RegistroClinico (borde): sin atenciones -> costo 0", registro.costoTotal() === 0);
registro.agregarAtencion({ fecha: "02/02", motivo: "Vacunación", costo: 85000 });
registro.agregarAtencion({ fecha: "15/03", motivo: "Control", costo: 40000 });
probar("RegistroClinico (normal): costo total = 125000", registro.costoTotal() === 125000);

console.log(fallas === 0 ? "\nTODAS LAS PRUEBAS: OK" : `\nSE DETECTARON ${fallas} FALLAS`);