# Patitas - Motor de Historial Clínico (v1.0)

Motor para una clínica veterinaria llamada Patitas. Organiza historiales médicos, turnos de recepción, correcciones con deshacer/rehacer y el catálogo de servicios usando estructuras de datos creadas desde cero en JavaScript (sin dependencias).

## Estructuras implementadas y su uso en Patitas

**Nodo** (`src/estructuras/Nodo.js`): guarda un dato y una referencia al siguiente nodo. Es la base de las demás estructuras.

**ListaEnlazada** (`src/estructuras/ListaEnlazada.js`): guarda los historiales de atenciones. Tiene referencias a cabeza y cola, inserción al inicio y al final, y operaciones recursivas e iterativas (tamaño, costo total, búsqueda e impresión al revés).

**Cola** (`src/estructuras/Cola.js`): turnos de espera, primero en entrar, primero en salir (FIFO).

**Pila** (`src/estructuras/Pila.js`): acciones del editor para deshacer y rehacer, último en entrar, primero en salir (LIFO).

**Catálogo** (`src/dominio/Catalogo.js`): árbol de categorías y subcategorías con servicios, recorrido con funciones recursivas (contar, listar, profundidad, buscar, ruta, precio de paquete y servicios por rango de precio).

**Dominio** (`src/dominio/`): `RegistroClinico` (historial de una mascota sobre una lista enlazada), `Recepcion` (turnos normales y urgencias sobre dos colas) y `Editor` (deshacer y rehacer sobre dos pilas).

## Estructura del proyecto

```
demo.js
bitacora.md
pruebas/
  todo.js
  (nodos.js, lista.js, colas.js, editores.js, lista-recursiva.js, catalogo.js, busquedas.js)
src/
  estructuras/  Nodo.js, ListaEnlazada.js, Cola.js, Pila.js
  dominio/      RegistroClinico.js, Recepcion.js, Editor.js, Catalogo.js
```

## Cómo ejecutar

Requiere Node.js.

Demostración completa (cinco secciones):

```
node demo.js
```

Pruebas finales (cada una muestra OK o FALLA):

```
node pruebas/todo.js
```

## Complejidad de las estructuras

n = número de elementos (nodos, servicios o categorías según el caso); h = profundidad del catálogo.

| Estructura | Operación | Tiempo | Memoria extra |
|---|---|---|---|
| Nodo | Crear | O(1) | O(1) |
| ListaEnlazada | agregarAlInicio | O(1) | O(1) |
| ListaEnlazada | agregarAlFinal | O(1) | O(1) |
| ListaEnlazada | recorrer / aArreglo | O(n) | O(1) / O(n) |
| ListaEnlazada | tamanioIterativo / costoTotalIterativo / buscarIterativo | O(n) | O(1) |
| ListaEnlazada | tamanioRecursivo / costoTotalRecursivo / buscarRecursivo | O(n) | O(n) (pila de llamadas) |
| ListaEnlazada | imprimirAlReves | O(n) | O(n) (pila de llamadas) |
| Cola | encolar | O(1) | O(1) |
| Cola | desencolar | O(1) | O(1) |
| Cola | verFrente | O(1) | O(1) |
| Pila | apilar | O(1) | O(1) |
| Pila | desapilar | O(1) | O(1) |
| Pila | verTope | O(1) | O(1) |
| Recepcion | registrarLlegada / atenderSiguiente | O(1) | O(1) |
| Editor | agregar | O(1) | O(1) |
| Editor | eliminar | O(n) (busca el registro) | O(1) |
| Editor | deshacer / rehacer | O(1) al manejar las pilas; O(n) si la acción revertida busca un registro | O(1) |
| RegistroClinico | agregarAtencion | O(1) | O(1) |
| RegistroClinico | costoTotal | O(n) | O(1) |
| Catálogo | contarServicios, listarCatalogo, sumarPrecios / precioPaquete | O(n) | O(h) |
| Catálogo | buscarServicio, rutaDeServicio | O(n) en el peor caso | O(h) |
| Catálogo | serviciosEnRango | O(n) | O(h + resultados) |
| Catálogo | profundidad | O(n) | O(h) |