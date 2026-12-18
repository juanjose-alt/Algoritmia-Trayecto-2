const ListaEnlazada = require('../estructuras/ListaEnlazada');

class RegistroClinico {
  constructor(mascota, tutor) {
    this.mascota = mascota;
    this.tutor = tutor;
    this.atenciones = new ListaEnlazada();
  }

  agregarAtencion(atencion) {
    this.atenciones.agregarAlFinal(atencion);
  }

  costoTotal() {
    return this.atenciones.costoTotalIterativo();
  }

  // Muestra el historial de la atención más antigua a la más reciente
  imprimirHistorial() {
    this.atenciones.recorrer(a => {
      console.log(` * [${a.fecha}] ${a.motivo} - $${a.costo.toLocaleString("es-CO")}`);
    });
  }
}

module.exports = RegistroClinico;