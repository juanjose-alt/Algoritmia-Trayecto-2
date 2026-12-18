const Cola = require('../estructuras/Cola');

class Recepcion {
  constructor() {
    this.turnos = new Cola();
    this.urgencias = new Cola();
  }

  registrarLlegada(paciente, esUrgencia = false) {
    if (esUrgencia) {
      this.urgencias.encolar(paciente);
    } else {
      this.turnos.encolar(paciente);
    }
  }

  // Las urgencias se atienden primero; devuelve null si no hay nadie
  atenderSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    return this.turnos.desencolar();
  }

  enEspera() {
    return this.urgencias.obtenerTamanio() + this.turnos.obtenerTamanio();
  }
}

module.exports = Recepcion;