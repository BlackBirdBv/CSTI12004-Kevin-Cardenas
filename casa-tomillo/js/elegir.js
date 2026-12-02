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
    fila.style.cursos = "pointer";
  });
  //lee el click
  fila.addEventListener("click", () => {
    elegido.textContent = `Elegido: ${nivel} · ${precio}`;
  });
});

