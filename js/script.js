// Ejemplo simple de JS
document.addEventListener("DOMContentLoaded", () => {
  console.log("Sitio cargado correctamente");

  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      alert(`Haz hecho clic en el componente ${index + 1}`);
    });
  });
});
