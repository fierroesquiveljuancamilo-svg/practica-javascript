const tiempo = document.getElementById("tiempo");
const iniciar = document.getElementById("iniciar");
const detener = document.getElementById("detener");
const reiniciar = document.getElementById("reiniciar");
let contador = 0;
let intervalo = null;

iniciar.addEventListener("click", function () {
  if (intervalo === null) {
    intervalo = setInterval(function () {
      contador++;
      tiempo.innerHTML = contador;
    }, 1000);
  }
});
detener.addEventListener("click", function () {
  clearInterval(intervalo);
  intervalo = null;
});
reiniciar.addEventListener("click", function () {
  clearInterval(intervalo);
  intervalo = null;
  contador = 0;
  tiempo.innerHTML = contador;
});
