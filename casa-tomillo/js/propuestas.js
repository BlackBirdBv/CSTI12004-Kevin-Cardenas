//seccion de tarjetas
const seccion = document.getElementById("propuestas");
const cantidadTarjetas = seccion.querySelectorAll("#propuestas .tarjeta");
console.log(`Tarjetas en la página: ${cantidadTarjetas.length}`);
//recorrido de los titulos de tarjetas
for (const tarjeta of cantidadTarjetas) {
  const titulo = tarjeta.querySelector(".tarjeta-titulo");
  // const contenidoTexto = titulo.textContent;
  console.log(`Título: ${titulo.textContent}`);
}
//cantidad de parrafos
const parrafos = seccion.querySelectorAll("p");
console.log(`Párrafos en la sección: ${parrafos.length}`);

//insercion de etiqueta
const p = document.createElement("p");
p.textContent = `Matricula abierta ¢10 000 por persona`;
seccion.append(p);