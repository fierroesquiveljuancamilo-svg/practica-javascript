const cambiarColor1 = document.getElementById("cambiarColor1");
const cambiarColor2 = document.getElementById("cambiarColor2");
const cambiarColor3 = document.getElementById("cambiarColor3");

cambiarColor1.addEventListener("click", function () {
  document.body.style.backgroundColor = "rgb(0, 255, 8)";
});
cambiarColor2.addEventListener("click", function () {
  document.body.style.backgroundColor = "rgb(243, 0, 0)";
});
cambiarColor3.addEventListener("click", function () {
  document.body.style.backgroundColor = "rgb(0, 60, 255)";
});
