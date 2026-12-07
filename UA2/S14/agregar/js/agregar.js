// Ejercicio 4 · Botón habilitado solo con texto
const campoIdea = document.querySelector('#idea');
const botonAgregar = document.querySelector('#agregar');
const ideas = document.getElementById("ideas");

// revisa el input para ver si se activa el boton
function revisarBoton(){
  campoIdea.addEventListener("input", () =>{
    botonAgregar.disabled = campoIdea.value.trim() === "";
  });
}

// agrega a la lista 
function agregar() {
  // lee el click en el boton
  botonAgregar.addEventListener("click", () =>{
    // guarda el contenido
    const ideaTexto = campoIdea.value.trim();
    // crea e inserta el contenido en la lista
    const li = document.createElement("li");
    li.textContent = ideaTexto;
    ideas.append(li);
    // limpia el campo
    campoIdea.value = "";
    botonAgregar.disabled = campoIdea.value.trim() === "";
  });
}

document.addEventListener('DOMContentLoaded', () => {
  revisarBoton();
  agregar();
});

