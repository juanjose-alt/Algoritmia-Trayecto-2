RETO 1: 

1. Diagrama del historial médico (nodos y enlaces)

[Atención 1: Vacunación] ---> [Atención 2: Control de peso] ---> [Atención 3: Limpieza dental] ---> null

La cabeza de la lista apunta al primer nodo (nodo1), desde ahí podemos recorrer los demás nodos siguiendo sus enlaces.

2. Experimento: ¿Qué pasa si perdemos un enlace?

Para probar qué sucede, cambiamos la referencia de nodo1.siguiente a null. Con esto rompemos la conexión entre el primer y el segundo nodo.

¿Qué pasa cuando recorremos la lista?

El ciclo while empieza desde cabeza, que apunta al primer nodo. Por eso, inicialmente solo muestra la primera atención. Cuando intenta avanzar al siguiente nodo, encuentra un null y el recorrido termina.

¿Por qué sucede esto?

Esto pasa porque las listas enlazadas funcionan mediante referencias que conectan un nodo con el siguiente. Si eliminamos uno de esos enlaces, los nodos que vienen después quedan desconectados de la lista principal.

Aunque esos nodos siguen existiendo en memoria, ya no podemos acceder a ellos recorriendo la lista desde cabeza.


RETO 2: 

Lista enlazada con cabeza, cola y análisis de complejidad

Diagramas de referencias según el estado de la lista

A. Lista vacía (tamaño = 0)

Cuando la lista está vacía, tanto cabeza como cola tienen el valor null porque todavía no hay ningún nodo.

Si agregamos un nuevo nodo, ya sea al inicio o al final, este pasa a ser tanto la cabeza como la cola de la lista.

B. Lista con un solo nodo (tamaño = 1)

En este caso, cabeza y cola apuntan al mismo nodo.

- Agregar al inicio: el nuevo nodo apunta al que ya estaba en la lista y después se actualiza cabeza para que apunte al nuevo nodo. La cola sigue siendo la misma.

- Agregar al final: el nodo que está en cola apunta al nuevo nodo y luego actualizamos cola para que apunte al nuevo. Cabeza no cambia.

C. Lista con varios nodos (tamaño >= 2)

Cuando ya tenemos varios nodos, las operaciones funcionan de la siguiente manera:

- Agregar al inicio: el nuevo nodo apunta a la cabeza actual y después cabeza se actualiza para que apunte al nuevo nodo. La cola no cambia.

- Agregar al final: el último nodo apunta al nuevo nodo y después actualizamos cola. La cabeza se mantiene igual.

Análisis de complejidad temporal (Big O)

- agregarAlInicio(dato) = O(1)

Esta operación tiene un tiempo constante porque solamente necesitamos cambiar algunas referencias. No importa si la lista tiene 1 o 1000 nodos, el proceso es prácticamente el mismo.

- agregarAlFinal(dato) = O(1)

También tiene tiempo constante porque guardamos una referencia a la cola. Esto nos permite agregar un nodo al final sin tener que recorrer toda la lista.

- recorrer(callback) = O(n)
- aArreglo() = O(n)

Estas dos operaciones tienen complejidad lineal porque necesitan pasar por cada uno de los nodos de la lista para leer sus datos o procesarlos. Por eso, mientras más nodos tenga la lista, más tiempo tardará el recorrido.


RETO 5: 

Cola (Queue) basada en nodos y comparación con arreglos

A. Diagrama de la cola (frente y final)

Primero agregamos a Lola, después a Toby y por último a Mía. Como una cola funciona con el principio FIFO (el primero en entrar es el primero en salir), Lola queda al frente y Mía al final.

Estado inicial:

frente -> [Lola] ---> [Toby] ---> [Mía] <- final

Después de ejecutar desencolar(), Lola sale de la cola y el frente pasa a ser Toby.

Estado después de desencolar():

frente -> [Toby] ---> [Mía] <- final

B. Análisis de complejidad temporal (Big O)

Cola basada en nodos:

- encolar(dato) = O(1)

Agregar un elemento a la cola es rápido porque tenemos una referencia directa al último nodo (final). Así no necesitamos recorrer todos los elementos para agregar uno nuevo.

- desencolar() = O(1)

Para sacar un elemento, simplemente actualizamos la referencia frente para que apunte al siguiente nodo. No necesitamos mover los demás elementos.

Arreglo tradicional (push y shift):

- push(dato) = O(1) amortizado.

Permite agregar elementos al final del arreglo de forma rápida, aunque en algunos casos necesita reorganizar su espacio en memoria.

- shift() = O(n)

Esta operación es más lenta porque al eliminar el primer elemento, todos los demás tienen que desplazarse una posición hacia la izquierda para ocupar su lugar.

Por ejemplo, si tenemos 100.000 elementos, el arreglo debe reorganizar una gran cantidad de posiciones cada vez que eliminamos el primero.

C. Resultados de rendimiento (100.000 turnos)

Al comparar las dos formas de trabajar con una cola, podemos notar una diferencia importante:

- Cola con nodos: tarda aproximadamente entre 5 y 15 milisegundos, por lo que su ejecución es bastante rápida. Esto se debe a que solo necesita actualizar algunas referencias entre los nodos.

- Arreglo con shift(): tarda mucho más tiempo, incluso puede llegar a varios segundos, dependiendo del equipo. Esto ocurre porque cada vez que se elimina un elemento, los demás deben desplazarse.

Conclusión:

La cola basada en nodos resulta más eficiente cuando necesitamos agregar y eliminar muchos elementos constantemente. Aunque los arreglos también permiten trabajar como una cola, utilizar shift() puede afectar bastante el rendimiento cuando tenemos una gran cantidad de datos.


RETO 7: 

Pila (Stack) y sistema de deshacer / rehacer (Undo/Redo)

A. ¿Por qué utilizar una pila?

Para este ejercicio decidimos crear una clase Pila reutilizando la clase Nodo que ya habíamos trabajado anteriormente. También podemos aprovechar la lista enlazada, haciendo que las operaciones se realicen siempre al inicio.

La ventaja de utilizar una pila es que podemos agregar y quitar elementos desde el mismo extremo, llamado tope.

Tanto apilar() como desapilar() tienen una complejidad O(1), ya que no necesitamos recorrer todos los elementos para realizar estas operaciones.

B. Registro de los 8 pasos en las pilas

Estado inicial:

Pila Deshacer: [ ]
Pila Rehacer: [ ]

1. Agregar A:

Se agrega la primera acción a la pila de deshacer.

Pila Deshacer: [Agregar A]
Pila Rehacer: [ ]

2. Agregar B:

Se agrega una nueva acción. Como las pilas funcionan con el principio LIFO (el último en entrar es el primero en salir), B queda en la parte superior.

Pila Deshacer: [Agregar B, Agregar A]
Pila Rehacer: [ ]

3. Eliminar A:

Registramos la acción de eliminar A en la pila de deshacer.

Pila Deshacer: [Eliminar A, Agregar B, Agregar A]
Pila Rehacer: [ ]

4. Deshacer:

Se revierte la última acción, que fue eliminar A. Por lo tanto, A vuelve a aparecer y la acción pasa a la pila de rehacer.

Pila Deshacer: [Agregar B, Agregar A]
Pila Rehacer: [Eliminar A]

5. Deshacer:

Ahora se revierte la acción de agregar B. Esto significa que B se elimina y la acción se guarda en la pila de rehacer.

Pila Deshacer: [Agregar A]
Pila Rehacer: [Agregar B, Eliminar A]

6. Rehacer:

Volvemos a ejecutar la última acción que se había deshecho, que fue agregar B.

Pila Deshacer: [Agregar B, Agregar A]
Pila Rehacer: [Eliminar A]

7. Agregar C:

Se agrega una nueva acción. En este caso, la pila de rehacer se limpia porque al realizar una acción nueva ya no tiene sentido conservar las acciones anteriores que se podían rehacer.

Pila Deshacer: [Agregar C, Agregar B, Agregar A]
Pila Rehacer: [ ]

8. Rehacer:

Intentamos ejecutar rehacer, pero la pila está vacía. Por lo tanto, no ocurre nada y el programa continúa funcionando normalmente.

Pila Deshacer: [Agregar C, Agregar B, Agregar A]
Pila Rehacer: [ ]

Conclusión:

Con este ejercicio entendí mejor cómo funcionan las pilas y cómo se pueden utilizar en situaciones reales, como cuando queremos deshacer o rehacer una acción. Lo importante es que las últimas acciones realizadas son las primeras que podemos revertir, siguiendo el principio LIFO.


RETO 9: 

Funciones recursivas y árboles anidados (Catálogo de servicios)

A. Diseño de las funciones recursivas

1. contarServicios(categoria)

Esta función sirve para contar todos los servicios que hay dentro de una categoría, incluyendo los que están en sus subcategorías.

- Caso base: Si la categoría no tiene más subcategorías, simplemente contamos cuántos servicios tiene en su arreglo servicios y devolvemos ese número.
- Reducción: Revisamos los servicios de la categoría actual y después llamamos nuevamente a la función para revisar cada una de sus subcategorías.
- Combinación: Sumamos los servicios de la categoría actual con los resultados que obtenemos de las subcategorías.

2. listarCatalogo(categoria, nivel)

Esta función permite mostrar el catálogo completo en la consola, organizando las categorías según su nivel dentro del árbol.

- Caso base: Cuando una categoría ya no tiene más subcategorías, se muestran sus servicios y termina el recorrido de esa rama.
- Reducción: Primero mostramos el nombre y los servicios de la categoría actual. Después recorremos sus subcategorías llamando nuevamente a la función y aumentando el nivel en 1.
- Combinación: En este caso no necesitamos sumar ni devolver resultados. La función simplemente se encarga de mostrar la información ordenada en la consola.

3. profundidad(categoria)

Esta función nos permite conocer qué tan profundo es el árbol de categorías.

- Caso base: Si una categoría no tiene subcategorías, su profundidad es 1 porque solo estamos contando el nivel actual.
- Reducción: Llamamos nuevamente a la función para conocer la profundidad de cada una de las subcategorías.
- Combinación: Comparamos los resultados y tomamos el valor más alto. Después le sumamos 1 para contar también la categoría actual.

B. Ejemplo del recorrido recursivo de contarServicios() en la categoría "Cirugías"

Para entender mejor cómo funciona la recursividad, vamos a revisar la categoría Cirugías, que tiene dos subcategorías:

- Esterilización: tiene 2 servicios (Gata y Perra).
- Limpieza dental: tiene 1 servicio (Con anestesia).

En total esperamos obtener 3 servicios.

Recorrido paso a paso:

1. Primero llamamos a contarServicios(Cirugías). Esta categoría no tiene servicios propios, así que empezamos a revisar sus subcategorías.

2. La primera subcategoría es Esterilización, por lo que se ejecuta contarServicios(Esterilización). Esta categoría tiene 2 servicios y no tiene más subcategorías, así que devuelve 2.

3. Regresamos a Cirugías y guardamos ese resultado. Ahora llevamos un total de 2 servicios.

4. Después pasamos a la siguiente subcategoría, Limpieza dental. Se ejecuta contarServicios(Limpieza dental), que encuentra 1 servicio y lo devuelve.

5. Volvemos nuevamente a Cirugías y sumamos el resultado anterior con este nuevo valor. Ahora tenemos 2 + 1 = 3 servicios.

6. Como ya recorrimos todas las subcategorías, la función termina y devuelve 3.

Traza de la pila de llamadas (la pila crece hacia abajo; cada línea es un marco que está esperando):

1. contarServicios(Cirugías)                    -> total = 0 (sin servicios propios)
2.   contarServicios(Esterilización)           -> total = 2, sin subcategorías, devuelve 2
3. contarServicios(Cirugías)                    -> total = 0 + 2 = 2
4.   contarServicios(Limpieza dental)          -> total = 1, sin subcategorías, devuelve 1
5. contarServicios(Cirugías)                    -> total = 2 + 1 = 3
6. contarServicios(Cirugías) termina y devuelve 3

Profundidad máxima de la pila: 2 marcos a la vez (Cirugías y una de sus subcategorías).

Verificación con la subcategoría nueva "Oftalmología" dentro de "Especializada": contarServicios pasó de 9 a 10 y profundidad de 3 a 4 sin cambiar el código de las funciones.

Conclusión:

Con este ejercicio pude entender mejor cómo funciona la recursividad cuando trabajamos con estructuras de tipo árbol. La función se llama a sí misma para recorrer las diferentes categorías y subcategorías hasta llegar a las que ya no tienen más elementos. Después, los resultados se van devolviendo y combinando hasta completar el recorrido.

RETO 10:

Búsquedas recursivas, rutas y paquetes con descuento

A. Resultados de las pruebas (pruebas/busquedas.js)

- Primer nivel, "Rabia": buscarServicio devuelve { nombre: "Rabia", precio: 45000 } y la ruta es ["Patitas", "Vacunas", "Rabia"].
- Nivel más profundo, "Gata": la ruta es ["Patitas", "Cirugías", "Esterilización", "Gata"].
- Inexistente, "Peluquería": buscarServicio y rutaDeServicio devuelven null.
- precioPaquete(Cirugías) = 702.000.
- serviciosEnRango(catalogo, 80000, 150000) devuelve 5 servicios: Consulta a domicilio (90.000), Dermatología (110.000), Cardiología (130.000), Con anestesia (150.000) y Triple felina (85.000).
- Categoría vacía: buscarServicio y rutaDeServicio devuelven null, precioPaquete devuelve 0 y serviciosEnRango devuelve [].

buscarServicio y rutaDeServicio usan retorno temprano: en cuanto una llamada devuelve algo distinto de null, no se revisan más ramas.

B. Análisis del error más común: aplicar el descuento en cada llamada recursiva

¿Cuál es el problema?

Si precioPaquete aplicara el 10 % dentro de la propia función recursiva, cada llamada descontaría el resultado de sus subcategorías y luego volvería a descontar su propio total.

Ejemplo con "Cirugías":

Servicios: Gata 280.000 + Perra 350.000 + Con anestesia 150.000 = 780.000.

Cálculo correcto (descuento una sola vez, al final):
780.000 x 0,90 = 702.000.

Cálculo incorrecto (descuento en cada llamada):
- Esterilización: (280.000 + 350.000) = 630.000 x 0,90 = 567.000
- Limpieza dental: 150.000 x 0,90 = 135.000
- Cirugías: (0 + 567.000 + 135.000) = 702.000 x 0,90 = 631.800

El resultado incorrecto es 631.800 en lugar de 702.000: se cobran 70.200 menos de lo debido. Los servicios de Esterilización y Limpieza dental quedaron con el descuento aplicado dos veces (equivale a 19 % y no a 10 %), y mientras más niveles tenga el catálogo, peor sería el error.

¿Cómo se soluciona?

Se separa la suma del descuento: sumarPrecios(categoria) es la función auxiliar recursiva y solo suma; precioPaquete(categoria) llama una vez a sumarPrecios y aplica el 10 % al final.

RETO 11:

Operaciones recursivas en listas enlazadas y análisis de memoria

A. ¿Cómo funciona imprimirAlReves sin estructuras auxiliares?

La función avanza recursivamente hasta que el nodo es null. Cada llamada queda pendiente en la pila de llamadas (call stack) esperando que termine la siguiente. Cuando se llega al final, las llamadas empiezan a regresar desde la última hasta la primera, y como el console.log está después de la llamada recursiva, los datos se imprimen del último nodo al primero. La pila de llamadas guarda el orden de los nodos por nosotros, así que no hace falta un arreglo ni una Pila propia.

B. Verificación recursivo vs. iterativo

Con los historiales de Lola, Toby y Mía, tamanioRecursivo, costoTotalRecursivo y buscarRecursivo dan el mismo resultado que tamanioIterativo, costoTotalIterativo y buscarIterativo (pruebas/lista-recursiva.js).

C. Experimento con 100.000 atenciones

Al ejecutar tamanioRecursivo() sobre una lista de 100.000 nodos, Node.js lanza:

RangeError: Maximum call stack size exceeded

Causa: cada llamada recursiva ocupa un marco en la pila de llamadas, que tiene un tamaño limitado (en Node.js son unos pocos miles de marcos con la configuración por defecto). Con 100.000 nodos se necesitarían 100.000 marcos a la vez, es decir, memoria O(n) en la pila. La versión iterativa recorre los mismos 100.000 nodos con memoria O(1) y devuelve 100000 sin problema.

D. Tabla comparativa

| Operación | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria |
|---|---|---|---|---|
| Tamaño | O(n) | O(1) | O(n) | O(n) |
| Costo total | O(n) | O(1) | O(n) | O(n) |
| Búsqueda | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) (con pila auxiliar) | O(n) | O(n) | O(n) |

E. Decisión final

- Tamaño, costo total y búsqueda: versión iterativa como oficial. Tiene el mismo tiempo pero memoria O(1), y no se rompe con historiales largos (con 100.000 nodos la recursiva falla).
- Imprimir al revés: versión recursiva como oficial. Es la más simple y no necesita ninguna estructura auxiliar; el límite de la pila solo sería un problema con historiales de decenas de miles de atenciones, algo que no ocurre en el historial de una mascota.

RETO 12: Cierre y resumen del Proyecto Patitas v1.0

A. Resumen de los 12 MiniRetos

1. MiniReto 1 - Nodo: guardar cada atención en un nodo con una referencia al siguiente y recorrer la cadena con while.
2. MiniReto 2 - ListaEnlazada: lista con cabeza y cola para insertar al inicio y al final en O(1).
3. MiniReto 3 - [completa con lo que hiciste en este MiniReto].
4. MiniReto 4 - [completa con lo que hiciste en este MiniReto].
5. MiniReto 5 - Cola: turnos de espera con frente y final, sin los costos de shift() de los arreglos.
6. MiniReto 6 - [completa con lo que hiciste en este MiniReto].
7. MiniReto 7 - Pila y Editor: deshacer y rehacer con dos pilas.
8. MiniReto 8 - [completa con lo que hiciste en este MiniReto].
9. MiniReto 9 - Catálogo recursivo: contarServicios, listarCatalogo y profundidad sobre categorías anidadas.
10. MiniReto 10 - Búsquedas recursivas: buscarServicio, rutaDeServicio, precioPaquete y serviciosEnRango, y el análisis del descuento repetido.
11. MiniReto 11 - Recursión en ListaEnlazada: métodos recursivos, comparación con los iterativos y desbordamiento de pila con 100.000 nodos.
12. MiniReto 12 - Integración: demo.js, pruebas/todo.js, README y organización en src/estructuras y src/dominio.

B. Estructura elegida para cada problema

| Problema | Estructura | Por qué |
|---|---|---|
| Historial de atenciones de una mascota | ListaEnlazada | Se agrega al final en O(1) y el historial solo crece; no se necesitan índices. |
| Turnos de recepción | Cola (y una segunda cola para urgencias) | El primero en llegar es el primero en atenderse; encolar y desencolar son O(1). |
| Deshacer y rehacer | Pila (dos) | La última acción es la primera que se revierte (LIFO). |
| Catálogo de servicios | Árbol de categorías con recursión | Tiene profundidad variable y la recursión no depende de cuántos niveles haya. |
| Operaciones largas sobre la lista | Iteración | Memoria O(1) y sin riesgo de desbordar la pila. |

Reflexión final:

Durante el proyecto vimos que la estructura se elige según el problema y que no basta con que el código funcione: hay que pensar en el tiempo, en la memoria y en los límites de la pila de llamadas.