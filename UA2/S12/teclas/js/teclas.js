// Ejercicio 3 · Tecla pulsada
// evento para leer el DOm
document.addEventListener("DOMContentLoaded", () => {
  // contador inicializado
  let clicks = 0;

  // direccion para el keydown
  const contenido = document.querySelector("body");
  // lee las letras pulsadas
  contenido.addEventListener("keydown", (p) => {
    clicks++;
    
    // muesta el la tecla y el codigo
    const teclaTexto = document.getElementById("tecla");
    teclaTexto.textContent = `Tecla: ${p.key} · código: ${p.code}`;

    // muestra la cantidad de teclas
    const contadorTexto = document.getElementById("contador");
    contadorTexto.textContent = `Teclas pulsadas: ${clicks}`;
  });

  // muestra la ultima tecla pulsada en consola
  contenido.addEventListener("keyup", (t) => {
    console.log(`Se soltó la tecla: ${t.key}`);
  });
});