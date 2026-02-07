const listaTareas = [];

const inputNombre = document.getElementById("inputNombre");

function crearTarea() {
  const tarea = {
    texto: inputNombre.value,
    completada: false,
  };

  listaTareas.push(tarea);

  const label = document.createElement("label");
  label.className = "elemento-tarea";

  const input = document.createElement("input");

  const p = document.createElement("p");

  label.appendChild(input);
  label.appendChild(p);

  document.getElementById("lista").appendChild(label);

  inputNombre.value = "";
  inputNombre.focus();

  console.log(listaTareas);
}
