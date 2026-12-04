document.addEventListener("DOMContentLoaded", () => {
  //selecciona seccion
  const seccionCalendario = document.querySelector("#calendario");
  // filas de la tabla
  const filas = document.querySelectorAll("tbody tr");

  //crea el etiqueta de contenido
  const elegido = document.createElement("p");
  seccionCalendario.append(elegido);

  //recorrido por filas de la tabla
  filas.forEach((fila) => {
    const nivel = fila.querySelector("th").textContent.trim();
    const precio = fila.lastElementChild.textContent.trim();

    //lee que el cursor
    fila.addEventListener("mouseover", () => {
      fila.style.cursor = "pointer";
      fila.classList.add("encima");
    });
    fila.addEventListener("mouseout", () => {
      fila.classList.remove("encima");
    });

    //al hacer click
    fila.addEventListener("click", () => {
      filas.forEach((f) => f.classList.remove("seleccionada"));
      fila.classList.add("seleccionada");

      const seleccionadas = document.querySelectorAll("tbody tr.seleccionada");
      console.log(`Elegido: ${nivel} · filas selelccionadas: ${seleccionadas.length}`);
      
      elegido.textContent = `Elegido: ${nivel} · ${precio}`;
    });
  });
});
