const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();
  if (nombre.value === "" || correo.value === "" || edad.value === "") {
    mensaje.innerHTML = "Debe completar todos los campos";
  } else {
    mensaje.innerHTML = "Formulario enviado correctamente";
  }
});
