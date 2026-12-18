const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};

// ---------- MiniReto 9 ----------

// Cuenta los servicios de la categoría y de todas sus subcategorías.
// Caso base implícito: sin subcategorías el for...of no itera.
function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

// Imprime el catálogo con sangría según el nivel de profundidad.
function listarCatalogo(categoria, nivel = 0) {
  const sangria = " ".repeat(nivel * 4);
  console.log(`${sangria}${categoria.nombre}`);
  for (const servicio of categoria.servicios) {
    console.log(`${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`);
  }
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

// Devuelve cuántos niveles tiene la categoría (ella misma cuenta como 1).
function profundidad(categoria) {
  let maxHija = 0;
  for (const sub of categoria.subcategorias) {
    maxHija = Math.max(maxHija, profundidad(sub));
  }
  return 1 + maxHija;
}

// ---------- MiniReto 10 ----------

// Devuelve el servicio encontrado o null. Se detiene al encontrarlo.
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado; // retorno temprano
    }
  }
  return null;
}

// Devuelve la ruta completa como arreglo, o null si no existe.
function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }
  for (const sub of categoria.subcategorias) {
    const rutaHija = rutaDeServicio(sub, nombre);
    if (rutaHija !== null) {
      return [categoria.nombre, ...rutaHija];
    }
  }
  return null;
}

// Auxiliar recursiva: solo suma, sin descuento.
function sumarPrecios(categoria) {
  let suma = 0;
  for (const servicio of categoria.servicios) {
    suma += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    suma += sumarPrecios(sub);
  }
  return suma;
}

// Función principal: aplica el 10 % de descuento una sola vez, al final.
function precioPaquete(categoria) {
  const total = sumarPrecios(categoria);
  return total - total * 0.10;
}

// Devuelve todos los servicios con precio entre min y max, a cualquier nivel.
function serviciosEnRango(categoria, min, max) {
  let resultado = [];
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultado.push(servicio);
    }
  }
  for (const sub of categoria.subcategorias) {
    resultado = resultado.concat(serviciosEnRango(sub, min, max));
  }
  return resultado;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
};