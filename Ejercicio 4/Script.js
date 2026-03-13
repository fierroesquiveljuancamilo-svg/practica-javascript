const Click1 = document.getElementById("Click1");
const contadortexto = document.getElementById("contador");

let contador = 0;

Click1.addEventListener("click", function () {
  contador++;
  contadortexto.innerHTML = "Clicks: " + contador;
});
