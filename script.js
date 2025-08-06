document.addEventListener('DOMContentLoaded', () => {
    cargarTareas();
    mostrarTareas();
});

function cargarTareas() {
    const tareasGuardadas = localStorage.getItem('tareas');
    if (tareasGuardadas) {
        tareas = JSON.parse(tareasGuardadas);
    }
}

// Funcion guardar tarea 

function guardarTareas() {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}


// Arreglo que mantiene todas las tareas en memoria
let tareas = [];

// Filtro actual: 'todas', 'pendientes' o 'completadas'
let filtro = 'todas';

/**
 * Agrega una nueva tarea al arreglo después de validar.
 * @param {string} texto - El texto de la tarea ingresada por el usuario.
 */
function agregarTarea(texto) {
  const txt = texto.trim();
  mostrarTareas();
    guardarTareas();

  // Validación: no permitir tareas vacías
  if (!txt) {
    alert("La tarea no puede estar vacía.");
    return;
  }

  // Crear objeto tarea con identificador único, fecha y estado
  tareas.push({
    id: Date.now() + Math.floor(Math.random() * 1000), // combinación de timestamp + aleatorio
    texto: txt,
    fecha: new Date().toLocaleString(), // fecha de creación con formato legible
    completada: false
  });

  // Actualizar la vista
  mostrarTareas();
}

/**
 * Elimina una tarea por su id.
 * @param {number} id - Identificador único de la tarea a eliminar.
 */
function eliminarTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  mostrarTareas();
  guardarTareas();
}

/**
 * Alterna el estado de completada/no completada de una tarea.
 * @param {number} id - Identificador de la tarea.
 */
function toggleCompletada(id) {
  const tarea = tareas.find(t => t.id === id);
  if (tarea) {
    tarea.completada = !tarea.completada;
  }
  mostrarTareas();
  guardarTareas();
}

/**
 * Muestra en el DOM las tareas aplicando el filtro actual.
 */
function mostrarTareas() {
  const lista = document.getElementById("listaTareas");
  lista.innerHTML = ""; // limpiar lista antes de renderizar

  // Aplicar filtro
  let tareasFiltradas = tareas;
  if (filtro === 'pendientes') {
    tareasFiltradas = tareas.filter(t => !t.completada);
  } else if (filtro === 'completadas') {
    tareasFiltradas = tareas.filter(t => t.completada);
  }

  // Recorrer y renderizar cada tarea
  tareasFiltradas.forEach(t => {
    const li = document.createElement("li");
    if (t.completada) li.classList.add("completada");

    // Checkbox para marcar/completar
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = t.completada;
    checkbox.setAttribute("aria-label", "Marcar como completada");
    checkbox.addEventListener("change", () => toggleCompletada(t.id));

    // Texto de la tarea con fecha
    const span = document.createElement("span");
    span.textContent = `${t.texto} (Agregada: ${t.fecha})`;

    // Botón para eliminar
    const btn = document.createElement("button");
    btn.textContent = "Eliminar";
    btn.setAttribute("aria-label", "Eliminar tarea");
    btn.addEventListener("click", () => eliminarTarea(t.id));

    // Armar la línea y agregar al DOM
    li.append(checkbox, span, btn);
    lista.appendChild(li);
  });
}

/**
 * Actualiza visualmente qué filtro está activo y vuelve a renderizar.
 */
function actualizarFiltro() {
  // Quitar clase active de todos los botones de filtro
  document.querySelectorAll('#filtros button').forEach(b => b.classList.remove('active'));

  // Agregar clase active al botón correspondiente
  if (filtro === 'todas') {
    document.getElementById("verTodas").classList.add('active');
  } else if (filtro === 'pendientes') {
    document.getElementById("verPendientes").classList.add('active');
  } else if (filtro === 'completadas') {
    document.getElementById("verCompletadas").classList.add('active');
  }

  // Renderizar de nuevo con el filtro aplicado
  mostrarTareas();
}

/* ------------------ Event Listeners ------------------ */

// Interceptar el submit para agregar tarea sin recargar
document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();
  const entrada = document.getElementById("nuevaTarea");
  agregarTarea(entrada.value);
  entrada.value = ""; // limpiar campo después de agregar
});

// Cambiar filtro al hacer clic en los botones
document.getElementById("verTodas").addEventListener("click", () => {
  filtro = 'todas';
  actualizarFiltro();
});
document.getElementById("verPendientes").addEventListener("click", () => {
  filtro = 'pendientes';
  actualizarFiltro();
});
document.getElementById("verCompletadas").addEventListener("click", () => {
  filtro = 'completadas';
  actualizarFiltro();
});

// Inicializar renderizado al cargar (por si hay tareas precargadas en el futuro)
mostrarTareas();
