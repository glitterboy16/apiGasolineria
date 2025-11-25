import { obtenerProvincias } from "./modules/api.js";

//------- estilo ------

// Obtener preferencia de tema
function obtenerTema() {
  return localStorage.getItem('tema');
}

// Guardar tema
function guardarTema(tema) {
  localStorage.setItem('tema', tema);
}

// Aplicar tema 
function aplicarTemaInicial() {
  const tema = obtenerTema();
  if (tema === 'oscuro') {
    document.body.classList.add('modo-oscuro');
  } else {
    document.body.classList.remove('modo-oscuro');
  }
}

// Actualizar icono
function actualizarIcono() {
  const icono = document.getElementById('icono-tema');
  const tema = obtenerTema();

  if (tema === 'oscuro') {
    icono.textContent = '☼'; // Modo oscuro
  } else {
    icono.textContent = '☾'; // Modo claro 
  }
}

// Cambiar tema
function cambiarTema() {
  document.body.classList.toggle('modo-oscuro');
  const nuevoTema = document.body.classList.contains('modo-oscuro') ? 'oscuro' : 'claro';
  guardarTema(nuevoTema);
  actualizarIcono();
}

// Inicializar tema 
aplicarTemaInicial();
actualizarIcono();

// Evento del botón
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('boton-tema').addEventListener('click', cambiarTema);
});

// ------ Logica api ------

document.addEnventListener("DOMContectLoaded", async () => {

  const datos = await obtenerProvincias();

  console,log(datos);

})