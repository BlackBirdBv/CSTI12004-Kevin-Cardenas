//conectado al formulario
const formulario = document.querySelector("#inscripcion form");
//cupos solicitados
const inputCupos = document.getElementById("personas");

// espera a hecr la lectura por el input
inputCupos.addEventListener("input", () => {
  console.log(inputCupos.value);
});

//evento de formulario
formulario.addEventListener("submit", (evento) => {
  //evita que se recargue el sitio
  evento.preventDefault();
  //extrae el nombre
  const nombre = document.getElementById("nombre").value.trim();
  //extrae los cupos
  const cupos = Number(inputCupos.value);

  //guarda los datos y actualiza
  controladorGrupo.inscribir(nombre, cupos);
  controladorGrupo.actualizar();
  formulario.reset();
});



