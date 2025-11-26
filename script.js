
// Variables globales DOM
let provinciaSelect = document.getElementById("provincia");
let municipioSelect = document.getElementById("municipio");
let combustibleSelect = document.getElementById("combustible");
let soloAbiertasCheckbox = document.getElementById("soloAbiertas");
let resultadoDiv = document.getElementById("resultado");

// Endpoint
const apiBase = "https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes";


// ------ estilo ------
function getTemaGuardado() {
  let tema = localStorage.getItem("tema");
  if (!tema) {
    tema = "claro";
  }
  return tema;
}

function guardarTema(tema) {
  localStorage.setItem("tema", tema);
}

function aplicarTema() {
  let temaActual = getTemaGuardado();
  if (temaActual == "oscuro") {
    document.body.classList.add("modo-oscuro");
  }
}

aplicarTema();

let botonTema = document.getElementById("boton-tema");
botonTema.addEventListener("click", function() {
  document.body.classList.toggle("modo-oscuro");
  let esOscuro = document.body.classList.contains("modo-oscuro");
  if (esOscuro) {
    guardarTema("oscuro");
  } else {
    guardarTema("claro");
  }
});

// ------ Tarea ------

// Cargar las provincias apenas inicio
async function cargarProvincias() {
  let response = await fetch(apiBase + "/Listados/Provincias");
  let data = await response.json();
  data.forEach(function(prov) {
    let option = document.createElement("option");
    option.value = prov.IDPovincia;
    option.text = prov.Provincia;
    provinciaSelect.appendChild(option);
  });
}

// cargar todos los municipios cuando se elige una provincia
async function cargarMunicipios(idProv) {
  let response = await fetch(apiBase + "/Listados/MunicipiosPorProvincia/" + idProv);
  let data = await response.json();
  municipioSelect.innerHTML = "<option value=''>Elige un municipio</option>";
  data.forEach(mun => {
    let opt = document.createElement("option");
    opt.value = mun.IDMunicipio;
    opt.textContent = mun.Municipio;
    municipioSelect.appendChild(opt);
  });
}

// Cargar los tipos de combustible
async function cargarCombustibles() {
  let res = await fetch(apiBase + "/Listados/ProductosPetroliferos");
  let info = await res.json();
  info.forEach(prod => {
    let opcion = document.createElement("option");
    opcion.value = prod.IDProducto;
    opcion.textContent = prod.NombreProducto;
    combustibleSelect.appendChild(opcion);
  });
}

// función para buscar las gasolineras
async function buscarGasolineras() {
  let provId = provinciaSelect.value;
  let munId = municipioSelect.value;
  let combId = combustibleSelect.value;
  let soloAbiertas = soloAbiertasCheckbox.checked;

  if (combId === "") {
    return;
  }

  let url = "";
  if (munId != "") {
    url = apiBase + "/EstacionesTerrestres/FiltroMunicipioProducto/" + munId + "/" + combId;
  } else if (provId != "") {
    url = apiBase + "/EstacionesTerrestres/FiltroProvinciaProducto/" + provId + "/" + combId;
  } else {
    return;
  }

  let respuesta = await fetch(url);
  let datos = await respuesta.json();
  mostrarGasolineras(datos.ListaEESSPrecio, soloAbiertas);
}

// Mostrar las gasolineras en el div
function mostrarGasolineras(gasolineras, soloAbiertas) {
  resultadoDiv.innerHTML = "";
  gasolineras.forEach(function(gas) {
    if (soloAbiertas && !gas.Horario.includes("24")) {
      return;
    }
    let card = document.createElement("div");
    card.className = "gasolinera-card";
    card.innerHTML = "<strong>" + gas.Rótulo + "</strong><br>" +
                     gas.Dirección + "<br>" +
                     "Horario: " + gas.Horario + "<br>" +
                     "Precio: " + (gas.PrecioProducto || "No hay precio disponible");
    resultadoDiv.appendChild(card);
  });
}

// los eventos
provinciaSelect.addEventListener("change", function() {
  let valor = provinciaSelect.value;
  if (valor != "") {
    cargarMunicipios(valor);
  }
});

municipioSelect.addEventListener("change", buscarGasolineras);
combustibleSelect.addEventListener("change", buscarGasolineras);
soloAbiertasCheckbox.addEventListener("change", buscarGasolineras);

// iniciar cargando provincias y combustibles
cargarProvincias();
cargarCombustibles();