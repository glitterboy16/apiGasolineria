#!/bin/bash

read -p "Introduce el nombre del proyecto: " projectName
mkdir -p "./$projectName"

indexFile="./$projectName/index.html"
touch "$indexFile"

echo "<!DOCTYPE html>
<html lang='es'>
<head>
  <meta charsoet='UTF-8'>
  <meta name='viewport' content='width=device-width, initial-scale=1.0'>
  <link rel='stylesheet' href='style.css'>
  <script src='script.js' defer></script>
  <title>$projectName</title>
</head>
<body>

  <!-- Botón de tema arriba a la derecha -->
  <button id='boton-tema' class='boton-tema'>
    <span id='icono-tema'>☾</span>
  </button>

  <h1>$projectName</h1>

<footer class="footer">
    &copy; 2025 Angel Andres Villorina. Todos los derechos reservados.
</footer>
</body>
</html>
" >> "$indexFile"

styleFile="./$projectName/style.css"
touch "$styleFile"

echo "
/* Estilos base */
:root {
    --bg-primary: #f7f8fa;
    --bg-secondary: #fff;
    --text-primary: #282b36;
    --text-secondary: #93a2bb;
    --border: #bfd6ec;
    --accent: #2d55b3;
    --bg-input: #f3f7fb;
    --bg-button: #2d55b3;
    --text-button: #fff;
    --shadow-light: rgba(45, 85, 179, 0.04);
    --shadow-hover: rgba(0, 0, 0, 0.2);
}

/* Modo oscuro */

.modo-oscuro {
    --bg-primary: #191919;
    --bg-secondary: #222;
    --text-primary: #efefef;
    --text-secondary: #888;
    --border: #444;
    --accent: #bb86fc;
    --bg-input: #222;
    --bg-button: #222;
    --text-button: #efefef;
    --shadow-light: rgba(0, 0, 0, 0.3);
    --shadow-hover: rgba(0, 0, 0, 0.3);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

html, body {
    height: 100%;
    margin: 0;
}

body {
    background-color: var(--bg-primary);
    color: var(--text-primary);
    font-size: 20px;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.boton-tema {
    position: fixed;
    right: 10px;
    border: none;
    font-size: 20px;
    cursor: pointer;
    padding: 0;
    width: 30px;
    height: 30px;

}

.modo-oscuro .boton-tema {
    color: var(--text-primary);
}

h1 {
    text-align: center;
    font-size: 30px;
    color: var(--accent);
    background: transparent;

}

.footer {
    background-color: var(--bg-secondary);
    border-top: 2px solid var(--border);
    color: var(--text-secondary);
    padding: 15px;
    text-align: center;
    font-size: 14px;
    margin-top: auto;
    width: 100%;
    box-sizing: border-box;
}

input,
select {
    padding: 6px 10px;
    border-radius: 5px;
    border: 1px solid var(--border);
    background-color: var(--bg-input);
    color: var(--text-primary);
    font-size: 1em;
}

input:focus,
select:focus {
    border: 1.5px solid var(--accent);
    outline: none;
}

input::placeholder {
    color: var(--text-secondary);
}

button,
.boton {
    background-color: var(--bg-button);
    color: var(--text-button);
    border: none;
    padding: 10px 28px;
    border-radius: 8px;
    font-size: 1em;
    font-weight: 500;
    cursor: pointer;
    margin-top: 16px;
    transition: all 0.3s ease;
    box-shadow: 0 4px 10px var(--shadow-hover);
}

.modo-oscuro button,
.modo-oscuro .boton {
    border: 2px solid var(--border);
}

button:hover,
.boton:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 14px var(--shadow-hover);
    background-color: var(--accent);
    color: #fff;
}
" >> "$styleFile"

scriptFile="./$projectName/script.js"
touch "$scriptFile"

echo "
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
" >> "$scriptFile"