const agregar = document.getElementById("agregar");
const lista = document.getElementById("lista");
const tarea = document.getElementById("tarea");

agregar.addEventListener("click", function () {
  const texto = tarea.value;
  const li = document.createElement("li");
  li.innerHTML = texto + " ";
  const botonEliminar = document.createElement("button");
  botonEliminar.innerHTML = "Eliminar";
  botonEliminar.addEventListener("click", function () {
    li.remove();
  });
  li.appendChild(botonEliminar);
  lista.appendChild(li);
  tarea.value = "";
});
