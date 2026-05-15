const boton = document.querySelector("#generar");
const fraseGenerada = document.querySelector("#frase-generada");

let listaDeFrases = [];

async function cargarFrases() {
  try {
    const respuesta = await fetch("../frases.json");
    listaDeFrases = await respuesta.json();
  } catch (error) {
    console.error("Error al cargar las frases:", error);
    fraseGenerada.textContent =
      "Error al cargar las frases. Por favor, inténtalo de nuevo más tarde.";
  }
}

cargarFrases();

boton.addEventListener("click", () => {
  if (listaDeFrases.length > 0) {
    const numeroAleatorio = Math.floor(Math.random() * listaDeFrases.length);
    fraseGenerada.textContent = listaDeFrases[numeroAleatorio];
  } else {
    fraseGenerada.textContent =
      "No se han cargado las frases. Por favor, inténtalo de nuevo más tarde.";
  }
});
