const Agregar = document.getElementById("Agregar");
const lista = document.getElementById("lista");
const objeto = document.getElementById("objeto");

Agregar.addEventListener("click", function () {
  const nuevoObjeto = objeto.value;

  lista.innerHTML += "<li>" + nuevoObjeto + "</li>";
});
