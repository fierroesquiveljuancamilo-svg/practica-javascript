const numero_1 = document.getElementById("numero 1");
const numero_2 = document.getElementById("numero 2");
const btnMensaje = document.getElementById("btnMensaje");
const resultado = document.getElementById("resultado");

btnMensaje.addEventListener("click", function () {
  const suma = Number(numero_1.value) + Number(numero_2.value);

  resultado.innerHTML = suma;
});
