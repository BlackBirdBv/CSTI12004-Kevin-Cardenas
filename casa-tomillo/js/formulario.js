const opcionesNivel = document.querySelectorAll(".grupo-opciones .opcion");
console.log(`Opciones de nivel: ${opcionesNivel.length}`);

opcionesNivel.forEach((o) => {
  const campo = o.querySelector("input");
  console.log(`value de una opción: ${campo.value}`);
});

const cantInputs = document.querySelectorAll("input");
console.log(`Campos <input> en la página: ${cantInputs.length}`);

const talleres = document.getElementById("taller");
if (talleres) {
  const opcionesValidas = Array.from(talleres.options).filter(
    (op) => op.value.trim() !== ""
  );
  const primerTaller =
    opcionesValidas.length > 0 ? opcionesValidas[0].textContent.trim() : "";

  console.log(`Talleres en la lista: ${opcionesValidas.length}`);
  console.log(`Primer taller: ${primerTaller}`);
}


