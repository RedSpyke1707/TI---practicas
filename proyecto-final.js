// Función para ocultar todas las vistas y mostrar solo la elegida
function mostrarSeccion(idSeccion) {
    // 1. Ocultar todas las secciones
    var secciones = document.querySelectorAll('.seccion-vista');
    secciones.forEach(function(sec) {
        sec.classList.remove('active');
    });

    // 2. Mostrar la sección seleccionada
    var seccionObjetivo = document.getElementById(idSeccion);
    if (seccionObjetivo) {
        seccionObjetivo.classList.add('active');
    }

    // 3. Ocultar dropdown de perfil si estuviera abierto
    var dropdown = document.getElementById('profileDropdown');
    if (dropdown) {
        dropdown.classList.remove('show');
    }
}

// Alternar menú desplegable de perfil
function togglePerfil(e) {
    e.stopPropagation();
    var dropdown = document.getElementById('profileDropdown');
    dropdown.classList.toggle('show');
}

// Cerrar dropdown al hacer clic en cualquier otra parte
document.addEventListener('click', function() {
    var dropdown = document.getElementById('profileDropdown');
    if (dropdown) {
        dropdown.classList.remove('show');
    }
});

// Lógica para la caja de búsqueda
function realizarBusqueda() {
    var input = document.getElementById('input-busqueda').value;
    var contenedorResultados = document.getElementById('resultados-busqueda');
    
    if (input.trim() !== '') {
        contenedorResultados.innerHTML = 'Resultados cargados para: <strong>' + input + '</strong>';
    } else {
        contenedorResultados.innerHTML = 'Por favor escribe algo para buscar.';
    }
}