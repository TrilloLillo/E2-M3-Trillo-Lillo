let listaDeTareas = [];
do {
    let nuevaTarea = prompt("Ingrese una nueva tarea:");
    
    // Aqui se exije que no haya campos vacíos //
    if (nuevaTarea && nuevaTarea.trim() !== "") {
        listaDeTareas.push(nuevaTarea.trim());
    } else {
        alert("La tarea no puede estar vacía. Intente nuevamente.");
    }

} while (confirm("¿Desea agregar otra tarea?"));

console.log("--- Lista de Tareas Pendientes ---");

listaDeTareas.forEach((tarea, index) => {
    console.log(`${index + 1}. ${tarea}`);
});