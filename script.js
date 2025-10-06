document.addEventListener("DOMContentLoaded", () => {
  const name = document.querySelector("h1");
  name.style.transition = "0.8s";
  name.addEventListener("mouseover", () => {
    name.style.color = "#ff5722";
  });
  name.addEventListener("mouseout", () => {
    name.style.color = "#0078d7";
  });
});