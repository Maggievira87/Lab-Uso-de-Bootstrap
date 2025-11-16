document.addEventListener('DOMContentLoaded', () => {
    mostrarTareas();
});
function obtenerTareas() {
    return JSON.parse(localStorage.getItem('tareas')) || [];
}
function guardarTareas(tareas) {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}
function mostrarTareas() {
    const lista = document.getElementById('listaTareas');
    if (!lista) return; 

    const tareas = obtenerTareas();
    lista.innerHTML = '';

    tareas.forEach((tarea, index) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';

        li.innerHTML = `
            ${tarea}
            <button class="btn btn-danger btn-sm" onclick="eliminarTarea(${index})">
                <i class="bi bi-trash"></i>
            </button>
        `;
        lista.appendChild(li);
    });
}

function eliminarTarea(index) {
    let tareas = obtenerTareas();
    tareas.splice(index, 1);
    guardarTareas(tareas);
    mostrarTareas();
}

const form = document.getElementById('formTarea');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const input = document.getElementById('inputTarea');
        const alerta = document.getElementById('alertaExito');

        if (input.value.trim() === '') {
            input.classList.add('is-invalid');
            return;
        }
        input.classList.remove('is-invalid');
        let tareas = obtenerTareas();
        tareas.push(input.value.trim());
        guardarTareas(tareas);
        alerta.classList.remove('d-none');
        setTimeout(() => alerta.classList.add('d-none'), 2000);
        input.value = '';
    });
}