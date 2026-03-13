const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const operacion = document.getElementById("operacion");
const calcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

calcular.addEventListener("click", function () {
  const n1 = Number(num1.value);
  const n2 = Number(num2.value);
  const op = operacion.value;
  let res;
  if (op === "+") {
    res = n1 + n2;
  } else if (op === "-") {
    res = n1 - n2;
  } else if (op === "*") {
    res = n1 * n2;
  } else if (op === "/") {
    res = n1 / n2;
  }
  resultado.innerHTML = "Resultado: " + res;
});
