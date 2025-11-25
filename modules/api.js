
// Endpoints
const URL_PROVINCIAS = "https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/Listados/Provincias/"

export async function fetchAPI(url) {
    const respuesta = await fetch(url);

    if(!respuesta.ok) {
        throw new Error("Error al conectar con la API")
    }

    return await respuesta.json();
    
}

export async function obtenerProvincias() {

    return await fetchAPI(URL_PROVINCIAS);
}