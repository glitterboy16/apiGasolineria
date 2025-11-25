// Piensa en una API como un edificio lleno de puertas.
// Cada puerta lleva a una sala distinta con información diferente.

// Un endpoint = una puerta concreta dentro de esa API.

 if(respuesta.ok) {
        throw new Error("Error al conectar con la API")
    }

// ¿Qué es .ok?
// es nativo de JavaScript.

// respuesta.ok es true si la respuesta HTTP fue:
// 200 OK
// 201 Created
// 204 No content

// Es false si:
// 404 Not found
// 500 Server error
// Cualquier error HTTP

// fetchAPI es la función base de este ejercicio, y es la ue hace las llamas GET